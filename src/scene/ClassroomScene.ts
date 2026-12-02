import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import * as xb from 'xrblocks';
import {THEME_PALETTES} from '../core/state';
import {
  CHARACTER_PORTRAIT_URLS,
  CLASSROOM_BACKDROP_SRC,
} from '../data/characterPortraits';
import {
  CHARACTER_VISUAL_SPECS,
  EXPRESSION_LABELS,
} from '../data/characterSpecs';
import {
  PRIMARY_CHARACTER_PRODUCTION,
  type CharacterProductionSpec,
  isPrimaryCharacter,
} from '../data/characterProduction';
import {CHARACTERS} from '../data/dialogueScript';
import {AI_SPECIALISTS} from '../data/specialists';
import type {
  CharacterExpression,
  CharacterId,
  LanguageCode,
  ResolvedTheme,
} from '../types';

// Module-scope scratch math objects to avoid per-frame allocations
const _scratchMat = new THREE.Matrix4();
const _scratchPos = new THREE.Vector3();
const _scratchQuat = new THREE.Quaternion();
const _scratchScale = new THREE.Vector3(1, 1, 1);
const _scratchEuler = new THREE.Euler();
const _scratchColor = new THREE.Color();

export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createWoodFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#C9D8EB';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const shade = 200 + ((row * 13) % 20);
    ctx.fillStyle = `rgb(${shade - 12}, ${shade}, ${shade + 16})`;
    ctx.fillRect(0, y, 512, plankH - 2);
    ctx.fillStyle = 'rgba(15, 43, 91, 0.14)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);

    const jointX = ((row * 173 + 64) % 440) + 32;
    ctx.fillRect(jointX, y, 2, plankH);

    ctx.strokeStyle = 'rgba(24, 100, 217, 0.06)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 6; g++) {
      const gy = y + 10 + g * 9;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(512, gy + (g % 2 === 0 ? 2 : -2));
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(11, 27, 48, 0.45)');
  grad.addColorStop(0.6, 'rgba(11, 27, 48, 0.16)');
  grad.addColorStop(1, 'rgba(11, 27, 48, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Flood-fills from outer image borders to key out the uniform cool-ice backdrop
 * (#E8F1FC) while preserving interior white shirts, skulls, and highlights
 * enclosed inside ink outlines.
 */
function renderCutoutStandeeToCanvas(
  img: HTMLImageElement,
  canvas: HTMLCanvasElement,
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Draw image preserving aspect ratio anchored at bottom center
  const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const targetAspect = w / h;
  let drawW = w;
  let drawH = h;
  if (imgAspect > targetAspect) {
    drawH = Math.round(w / imgAspect);
  } else {
    drawW = Math.round(h * imgAspect);
  }
  const offsetX = Math.round((w - drawW) / 2);
  const offsetY = h - drawH;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // Sample corner color as reference background
  const refR = data[0];
  const refG = data[1];
  const refB = data[2];

  const isBackgroundPixel = (idx: number): boolean => {
    const a = data[idx + 3];
    if (a < 16) return true;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max - min;
    const lum = (r + g + b) / 3;
    const dist =
      Math.abs(r - refR) + Math.abs(g - refG) + Math.abs(b - refB);
    // Cool-ice / studio light-grey outer backdrop (connected to border only)
    return (
      (dist < 92 && sat < 48) ||
      (lum > 178 && b >= r - 6 && sat < 42)
    );
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const tryEnqueue = (x: number, y: number) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const pos = y * w + x;
    if (visited[pos]) return;
    const idx = pos * 4;
    if (!isBackgroundPixel(idx)) return;
    visited[pos] = 1;
    queue[tail++] = pos;
  };

  for (let x = 0; x < w; x++) {
    tryEnqueue(x, 0);
    tryEnqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    tryEnqueue(0, y);
    tryEnqueue(w - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    const idx = pos * 4;
    data[idx + 3] = 0;
    const x = pos % w;
    const y = (pos - x) / w;
    tryEnqueue(x + 1, y);
    tryEnqueue(x - 1, y);
    tryEnqueue(x, y + 1);
    tryEnqueue(x, y - 1);
  }

  // Soften 1px fringe adjacent to keyed background
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const pos = y * w + x;
      if (visited[pos]) continue;
      const hasBgNeighbor =
        visited[pos - 1] ||
        visited[pos + 1] ||
        visited[pos - w] ||
        visited[pos + w];
      if (hasBgNeighbor) {
        const idx = pos * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const lum = (r + g + b) / 3;
        if (lum > 185) {
          data[idx + 3] = Math.round(data[idx + 3] * 0.45);
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

function drawStandeePlaceholder(
  canvas: HTMLCanvasElement,
  label: string,
  accentHex: string,
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Clean cel-shaded silhouette card until portrait bitmap loads
  ctx.fillStyle = '#0F2B5B';
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(70, 40, w - 140, h - 60, 48);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F0F6FC';
  ctx.font = '700 36px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, w / 2, h / 2);
}

function drawBadgeCanvas(
  canvas: HTMLCanvasElement,
  name: string,
  expressionLabel: string,
  accentColor: string,
  isSpeaking: boolean,
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Pill plate in deep navy + gold/electric border
  ctx.fillStyle = isSpeaking ? '#0F2B5B' : 'rgba(15, 43, 91, 0.88)';
  ctx.strokeStyle = isSpeaking ? '#D99B16' : accentColor;
  ctx.lineWidth = isSpeaking ? 5 : 3;
  ctx.beginPath();
  ctx.roundRect(8, 8, w - 16, h - 16, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F0F6FC';
  ctx.font = '700 26px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(name, w / 2, 42);

  // Expression tag
  ctx.fillStyle = isSpeaking ? '#F97316' : '#1864D9';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 74, 54, 148, 28, 10);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(expressionLabel.toUpperCase(), w / 2, 74);
}

interface CharacterStandeeRig {
  id: CharacterId;
  production: CharacterProductionSpec | null;
  root: THREE.Group;
  standeeGroup: THREE.Group;
  haloMesh: THREE.Mesh;
  standeeTex: THREE.CanvasTexture;
  badgeCanvas: HTMLCanvasElement;
  badgeTex: THREE.CanvasTexture;
  expression: CharacterExpression;
  expressionPulse: number;
  baseY: number;
  phase: number;
}

export class ClassroomScene extends xb.Script {
  private isSoftwareGl = false;
  private pmremGenerator: THREE.PMREMGenerator | null = null;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private controls: OrbitControls | null = null;
  private hemiLight: THREE.HemisphereLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private fillLight: THREE.DirectionalLight | null = null;

  private floorTex: THREE.CanvasTexture | null = null;
  private shadowTex: THREE.CanvasTexture | null = null;
  private backdropTex: THREE.Texture | null = null;
  private boardCanvas: HTMLCanvasElement;
  private boardCtx: CanvasRenderingContext2D;
  private boardTex: THREE.CanvasTexture;
  private floorMat: THREE.MeshStandardMaterial | null = null;
  private rugMat: THREE.MeshStandardMaterial | null = null;
  private wallMat: THREE.MeshStandardMaterial | null = null;
  private deskTopMat: THREE.MeshStandardMaterial | null = null;

  private characterRigs = new Map<CharacterId, CharacterStandeeRig>();
  private superbrainNodes: THREE.InstancedMesh | null = null;
  private superbrainCore: THREE.Group | null = null;
  private activeSpeaker: CharacterId = 'pak_idan';
  private activeLanguage: LanguageCode = 'id';
  private activeTheme: ResolvedTheme = 'light';
  private activeTopicText = 'Opening Ruang Kelas';
  private activeSpeakerText = 'Pak Guru A Idan';
  private activeDialogueText = 'Selamat datang di LYCEUM|IX!';
  private activeNameplateFlash = false;

  // Spatial XR Blocks UI Card
  private spatialCard: xb.UICard | null = null;
  private spatialSpeakerText: xb.UIText | null = null;
  private spatialBodyText: xb.UIText | null = null;

  // Disposable resource tracking
  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];
  private textures: THREE.Texture[] = [];

  // Callbacks wired from AppShell
  public onNavigateDialogue?: (delta: number) => void;

  constructor() {
    super();
    this.boardCanvas = document.createElement('canvas');
    this.boardCanvas.width = 1024;
    this.boardCanvas.height = 512;
    this.boardCtx = this.boardCanvas.getContext('2d')!;
    this.boardTex = new THREE.CanvasTexture(this.boardCanvas);
    this.boardTex.colorSpace = THREE.SRGBColorSpace;
  }

  init() {
    this.isSoftwareGl = detectSoftwareWebGL();
    const renderer = xb.core.renderer as THREE.WebGLRenderer;
    const scene = xb.core.scene;
    const camera = xb.core.camera as THREE.PerspectiveCamera;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.shadowMap.enabled = !this.isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.pmremGenerator = new THREE.PMREMGenerator(renderer);
    this.envRenderTarget = this.pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    );
    scene.environment = this.envRenderTarget.texture;

    const aspect =
      camera.aspect || window.innerWidth / Math.max(window.innerHeight, 1);
    camera.fov = aspect < 1 ? 68 : 48;
    camera.position.set(0, 1.85, aspect < 1 ? 4.75 : 3.95);
    camera.updateProjectionMatrix();

    this.controls = new OrbitControls(camera, renderer.domElement);
    this.controls.target.set(0, 1.15, -1.4);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 7.5;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.minPolarAngle = Math.PI * 0.16;
    this.controls.update();

    this.floorTex = createWoodFloorTexture();
    this.floorTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    this.shadowTex = createSoftShadowTexture();
    this.boardTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const loader = new THREE.TextureLoader();
    this.backdropTex = loader.load(CLASSROOM_BACKDROP_SRC);
    this.backdropTex.colorSpace = THREE.SRGBColorSpace;

    this.setupLighting(scene);
    this.buildClassroomEnvironment();
    this.buildCharacterStandees();
    this.buildAinunSuperbrainConstellation();
    this.buildSpatialCard();
    this.applyTheme(this.activeTheme);
    this.redrawBoard();
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.geometries.push(geo);
    return geo;
  }

  private trackMat<T extends THREE.Material>(mat: T): T {
    this.materials.push(mat);
    return mat;
  }

  private trackTex<T extends THREE.Texture>(tex: T): T {
    this.textures.push(tex);
    return tex;
  }

  private setupLighting(scene: THREE.Scene) {
    const palette = THEME_PALETTES[this.activeTheme];
    this.hemiLight = new THREE.HemisphereLight(
      palette.hemiSkyHex,
      palette.hemiGroundHex,
      1.4,
    );
    this.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff1dc, 2.0);
    this.keyLight.position.set(3.5, 6.2, 4.0);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.left = -5;
    this.keyLight.shadow.camera.right = 5;
    this.keyLight.shadow.camera.top = 5;
    this.keyLight.shadow.camera.bottom = -5;
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 16;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.02;
    this.add(this.keyLight);

    this.fillLight = new THREE.DirectionalLight(0xa5d8ff, 0.9);
    this.fillLight.position.set(-4.2, 3.8, -3.5);
    this.add(this.fillLight);

    scene.background = new THREE.Color(palette.sceneBgHex);
    scene.fog = new THREE.Fog(palette.sceneFogHex, 9, 24);
  }

  private buildBookshelfUnit(
    x: number,
    z: number,
    rotY: number,
    frameMat: THREE.Material,
  ): THREE.Group {
    const shelf = new THREE.Group();
    shelf.position.set(x, 0, z);
    shelf.rotation.y = rotY;

    const woodMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1e3a6d,
        roughness: 0.58,
        metalness: 0.14,
      }),
    );
    const goldMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd99b16,
        roughness: 0.3,
        metalness: 0.65,
      }),
    );

    // Frame back, sides, and 4 shelves
    const back = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(1.55, 2.55, 0.06)),
      woodMat,
    );
    back.position.set(0, 1.28, -0.18);
    shelf.add(back);

    for (const sx of [-0.74, 0.74]) {
      const side = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.07, 2.55, 0.42)),
        woodMat,
      );
      side.position.set(sx, 1.28, 0);
      shelf.add(side);
    }

    const paletteColors = [0x1864d9, 0xd99b16, 0xf0f6fc, 0xf97316, 0x0f2b5b];
    const bookGeo = this.trackGeo(new THREE.BoxGeometry(0.085, 0.34, 0.24));

    for (let row = 0; row < 4; row++) {
      const sy = 0.22 + row * 0.62;
      const plank = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(1.48, 0.05, 0.4)),
        frameMat,
      );
      plank.position.set(0, sy, 0);
      shelf.add(plank);

      const trim = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(1.48, 0.018, 0.02)),
        goldMat,
      );
      trim.position.set(0, sy, 0.2);
      shelf.add(trim);

      // Populate colorful book spines along each shelf
      for (let b = 0; b < 11; b++) {
        if ((row + b) % 5 === 4) continue; // Breathing gaps
        const colorHex = paletteColors[(row * 3 + b) % paletteColors.length];
        const bookMat = this.trackMat(
          new THREE.MeshStandardMaterial({
            color: colorHex,
            roughness: 0.65,
            metalness: 0.08,
          }),
        );
        const book = new THREE.Mesh(bookGeo, bookMat);
        const hScale = 0.82 + ((row + b) % 3) * 0.14;
        book.scale.set(1, hScale, 1);
        book.position.set(-0.56 + b * 0.11, sy + 0.025 + 0.17 * hScale, 0.02);
        shelf.add(book);
      }
    }

    const topCap = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(1.6, 0.07, 0.44)),
      woodMat,
    );
    topCap.position.set(0, 2.56, 0);
    shelf.add(topCap);

    return shelf;
  }

  private buildClassroomEnvironment() {
    const stageGroup = new THREE.Group();
    stageGroup.name = 'RelaxedBookshelfClassroom';

    // 1. Main wood-plank floor
    const floorMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: this.floorTex,
        roughness: 0.62,
        metalness: 0.06,
      }),
    );
    this.floorMat = floorMat;
    const floorMesh = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(10.4, 0.16, 8.2)),
      floorMat,
    );
    floorMesh.position.set(0, -0.08, -1.2);
    floorMesh.receiveShadow = true;
    stageGroup.add(floorMesh);

    // 2. Woven classroom rug
    const rugMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xdbeafe,
        roughness: 0.92,
        metalness: 0.02,
      }),
    );
    this.rugMat = rugMat;
    const rugMesh = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(2.55, 2.58, 0.025, 48)),
      rugMat,
    );
    rugMesh.position.set(0, 0.014, -1.25);
    rugMesh.receiveShadow = true;
    stageGroup.add(rugMesh);

    // 3. Back wall + illustrated bookshelf mural + chalkboard
    const wallMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2ecf8,
        roughness: 0.85,
        metalness: 0.04,
      }),
    );
    this.wallMat = wallMat;
    const backWall = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(9.6, 3.8, 0.18)),
      wallMat,
    );
    backWall.position.set(0, 1.9, -4.05);
    backWall.receiveShadow = true;
    stageGroup.add(backWall);

    // 2D Cel-shaded illustrated bookshelf wall backdrop behind the board
    if (this.backdropTex) {
      const muralMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          map: this.backdropTex,
        }),
      );
      const mural = new THREE.Mesh(
        this.trackGeo(new THREE.PlaneGeometry(8.8, 3.45)),
        muralMat,
      );
      mural.position.set(0, 1.82, -3.93);
      stageGroup.add(mural);
    }

    const frameMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f2b5b,
        roughness: 0.34,
        metalness: 0.55,
      }),
    );
    const goldTrimMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd99b16,
        roughness: 0.25,
        metalness: 0.78,
      }),
    );

    // Flanking 3D lively bookshelves
    stageGroup.add(this.buildBookshelfUnit(-3.15, -3.4, 0.22, frameMat));
    stageGroup.add(this.buildBookshelfUnit(3.15, -3.4, -0.22, frameMat));

    // Center Media Board with navy & gold frame elevated cleanly above standee badges
    const boardFrame = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(3.22, 1.58, 0.08)),
      frameMat,
    );
    boardFrame.position.set(0, 2.34, -3.82);
    stageGroup.add(boardFrame);

    const boardFaceMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: this.boardTex,
        roughness: 0.35,
        metalness: 0.05,
      }),
    );
    const boardFace = new THREE.Mesh(
      this.trackGeo(new THREE.PlaneGeometry(3.08, 1.46)),
      boardFaceMat,
    );
    boardFace.position.set(0, 2.34, -3.77);
    stageGroup.add(boardFace);

    // 4. Relaxed round café/class tables on the flanks (keeping clear sightline for 2D standees)
    const deskTopMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf0f6fc,
        roughness: 0.4,
        metalness: 0.05,
      }),
    );
    this.deskTopMat = deskTopMat;
    const deskPositions: Array<[number, number, number]> = [
      [-2.55, -0.75, 0.45],
      [2.55, -0.75, -0.45],
    ];
    for (const [dx, dz, rotY] of deskPositions) {
      const desk = new THREE.Group();
      desk.position.set(dx, 0, dz);
      desk.rotation.y = rotY;
      const top = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.74, 0.04, 0.46)),
        deskTopMat,
      );
      top.position.y = 0.64;
      top.receiveShadow = true;
      desk.add(top);

      const legGeo = this.trackGeo(
        new THREE.CylinderGeometry(0.02, 0.02, 0.62, 10),
      );
      for (const [lx, lz] of [
        [-0.3, -0.17],
        [0.3, -0.17],
        [-0.3, 0.17],
        [0.3, 0.17],
      ]) {
        const leg = new THREE.Mesh(legGeo, frameMat);
        leg.position.set(lx, 0.31, lz);
        desk.add(leg);
      }

      const mug = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.038, 0.034, 0.085, 16)),
        goldTrimMat,
      );
      mug.position.set(0.2, 0.7, -0.06);
      desk.add(mug);
      stageGroup.add(desk);
    }

    // 5. Hanging pendant lamps
    for (const px of [-2.1, 0, 2.1]) {
      const lamp = new THREE.Group();
      lamp.position.set(px, 3.55, -1.65);
      const cord = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.68, 8)),
        frameMat,
      );
      cord.position.y = -0.34;
      const shade = new THREE.Mesh(
        this.trackGeo(new THREE.ConeGeometry(0.22, 0.18, 20, 1, true)),
        frameMat,
      );
      shade.position.y = -0.72;
      const bulb = new THREE.Mesh(
        this.trackGeo(new THREE.SphereGeometry(0.058, 12, 12)),
        this.trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xfef3c7,
            emissive: 0xfbbf24,
            emissiveIntensity: 0.75,
            roughness: 0.2,
          }),
        ),
      );
      bulb.position.y = -0.78;
      lamp.add(cord, shade, bulb);
      stageGroup.add(lamp);
    }

    this.add(stageGroup);
  }

  private buildCharacterStandees() {
    const placements: Array<{
      id: CharacterId;
      x: number;
      z: number;
      rotY: number;
      scale: number;
    }> = [
      {id: 'pak_idan', x: -1.16, z: -2.42, rotY: 0.16, scale: 1.02},
      {id: 'ainun', x: 0.0, z: -2.62, rotY: 0, scale: 0.98},
      {id: 'teteh_yoona', x: 1.16, z: -2.42, rotY: -0.16, scale: 0.98},
      {id: 'asep_wacana', x: -2.46, z: -1.52, rotY: 0.44, scale: 0.88},
      {id: 'kogoro_mouri', x: -1.66, z: -0.78, rotY: 0.24, scale: 0.88},
      {id: 'kristoper_asnawi', x: 1.66, z: -0.78, rotY: -0.24, scale: 0.92},
      {id: 'asep_sekelekton', x: 2.46, z: -1.52, rotY: -0.44, scale: 0.92},
    ];

    const shadowMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        map: this.shadowTex,
        transparent: true,
        depthWrite: false,
      }),
    );

    const pedestalBaseMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f2b5b,
        roughness: 0.35,
        metalness: 0.55,
      }),
    );
    const pedestalGoldMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd99b16,
        roughness: 0.25,
        metalness: 0.78,
      }),
    );

    placements.forEach((p, idx) => {
      const profile = CHARACTERS[p.id];
      const spec = CHARACTER_VISUAL_SPECS[p.id];
      const production = isPrimaryCharacter(p.id)
        ? PRIMARY_CHARACTER_PRODUCTION[p.id]
        : null;
      const accentHex = new THREE.Color(profile.accentColor);
      const root = new THREE.Group();
      root.position.set(p.x, 0, p.z);
      root.rotation.y = p.rotY;

      // Ground contact shadow above rug
      const shadowDisc = new THREE.Mesh(
        this.trackGeo(new THREE.CircleGeometry(0.42, 24)),
        shadowMat,
      );
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.y = 0.03;
      root.add(shadowDisc);

      // Active speaker ground halo ring
      const haloMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          color: accentHex,
          transparent: true,
          opacity: 0.24,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const haloMesh = new THREE.Mesh(
        this.trackGeo(new THREE.RingGeometry(0.35, 0.44, 32)),
        haloMat,
      );
      haloMesh.rotation.x = -Math.PI / 2;
      haloMesh.position.y = 0.033;
      root.add(haloMesh);

      const standeeGroup = new THREE.Group();
      standeeGroup.scale.setScalar(p.scale);

      // Studio pedestal base for the 2D cel-shaded cutout standee
      const pedestal = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.3, 0.34, 0.08, 28)),
        pedestalBaseMat,
      );
      pedestal.position.y = 0.04;
      const pedestalRim = new THREE.Mesh(
        this.trackGeo(new THREE.TorusGeometry(0.305, 0.014, 10, 32)),
        pedestalGoldMat,
      );
      pedestalRim.rotation.x = Math.PI / 2;
      pedestalRim.position.y = 0.082;
      standeeGroup.add(pedestal, pedestalRim);

      // 2D Cel-Shaded Cutout Plane
      const standeeCanvas = document.createElement('canvas');
      standeeCanvas.width = 512;
      standeeCanvas.height = 680;
      drawStandeePlaceholder(
        standeeCanvas,
        spec.nickname,
        profile.accentColor,
      );
      const standeeTex = this.trackTex(new THREE.CanvasTexture(standeeCanvas));
      standeeTex.colorSpace = THREE.SRGBColorSpace;
      standeeTex.anisotropy = 4;

      const portraitSrc = CHARACTER_PORTRAIT_URLS[p.id];
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        renderCutoutStandeeToCanvas(img, standeeCanvas);
        standeeTex.needsUpdate = true;
      };
      img.src = portraitSrc;

      const cutoutMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          map: standeeTex,
          transparent: true,
          alphaTest: 0.08,
          side: THREE.DoubleSide,
        }),
      );
      const cutoutMesh = new THREE.Mesh(
        this.trackGeo(new THREE.PlaneGeometry(0.98, 1.3)),
        cutoutMat,
      );
      cutoutMesh.position.set(0, 0.73, 0);
      cutoutMesh.name = `Standee-${p.id}`;
      standeeGroup.add(cutoutMesh);

      // Overhead Expression & Name Badge
      const badgeCanvas = document.createElement('canvas');
      badgeCanvas.width = 320;
      badgeCanvas.height = 96;
      const defaultExpr: CharacterExpression =
        p.id === 'asep_sekelekton' ? 'waspada' : 'santai';
      drawBadgeCanvas(
        badgeCanvas,
        profile.displayName,
        EXPRESSION_LABELS[defaultExpr][this.activeLanguage],
        profile.accentColor,
        p.id === this.activeSpeaker,
      );
      const badgeTex = this.trackTex(new THREE.CanvasTexture(badgeCanvas));
      badgeTex.colorSpace = THREE.SRGBColorSpace;
      const badgeMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          map: badgeTex,
          transparent: true,
          side: THREE.DoubleSide,
        }),
      );
      const badgeMesh = new THREE.Mesh(
        this.trackGeo(new THREE.PlaneGeometry(0.64, 0.192)),
        badgeMat,
      );
      badgeMesh.position.set(0, 1.46, 0.03);
      standeeGroup.add(badgeMesh);

      root.add(standeeGroup);
      this.add(root);
      this.characterRigs.set(p.id, {
        id: p.id,
        production,
        root,
        standeeGroup,
        haloMesh,
        standeeTex,
        badgeCanvas,
        badgeTex,
        expression: defaultExpr,
        expressionPulse: 0,
        baseY: 0,
        phase: idx * 1.15,
      });
    });
  }

  private buildAinunSuperbrainConstellation() {
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 3.06, -2.52);

    const corePoly = new THREE.Mesh(
      this.trackGeo(new THREE.IcosahedronGeometry(0.15, 1)),
      this.trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x1864d9,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.65,
          roughness: 0.18,
          metalness: 0.85,
        }),
      ),
    );
    const orbitRing = new THREE.Mesh(
      this.trackGeo(new THREE.TorusGeometry(0.36, 0.012, 10, 48)),
      this.trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xd99b16,
          roughness: 0.22,
          metalness: 0.88,
        }),
      ),
    );
    orbitRing.rotation.x = Math.PI * 0.42;
    coreGroup.add(corePoly, orbitRing);
    this.add(coreGroup);
    this.superbrainCore = coreGroup;

    const nodeGeo = this.trackGeo(new THREE.OctahedronGeometry(0.04, 0));
    const nodeMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.25,
        metalness: 0.75,
      }),
    );
    const instanced = new THREE.InstancedMesh(
      nodeGeo,
      nodeMat,
      AI_SPECIALISTS.length,
    );
    instanced.frustumCulled = false;

    AI_SPECIALISTS.forEach((sp, i) => {
      _scratchColor.set(sp.accentColor);
      instanced.setColorAt(i, _scratchColor);
    });
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;

    this.add(instanced);
    this.superbrainNodes = instanced;
  }

  private buildSpatialCard() {
    this.spatialSpeakerText = new xb.UIText({
      text: 'Pak Guru A Idan',
      style: {fontSize: 22, fontWeight: 'bold', textAlign: 'center'},
    });
    this.spatialBodyText = new xb.UIText({
      text: 'LYCEUM|IX — Kelas Santai Pak Guru A Idan',
      style: {fontSize: 16, lineHeight: 1.3, textAlign: 'center'},
    });

    this.spatialCard = new xb.UICard({
      size: {width: 0.78, height: 'auto'},
      manipulation: true,
      edge: true,
      style: {
        flexDirection: 'column',
        gap: 10,
        padding: 16,
        borderRadius: 18,
      },
      children: [
        this.spatialSpeakerText,
        this.spatialBodyText,
        new xb.UIPanel({
          style: {width: '100%', flexDirection: 'row', gap: 10},
          children: [
            new xb.UIButton({
              label: 'Prev',
              style: {flexGrow: 1},
              onClick: () => this.onNavigateDialogue?.(-1),
            }),
            new xb.UIButton({
              label: 'Next',
              style: {flexGrow: 1},
              onClick: () => this.onNavigateDialogue?.(1),
            }),
          ],
        }),
      ],
    });
    this.spatialCard.position.set(1.75, 1.55, -2.1);
    this.spatialCard.rotation.y = -0.35;
    this.spatialCard.visible = false;
    this.add(this.spatialCard);
  }

  onXRSessionStarted() {
    if (this.spatialCard) {
      this.spatialCard.visible = true;
    }
    if (this.controls) {
      this.controls.enabled = false;
    }
  }

  onXRSessionEnded() {
    if (this.spatialCard) {
      this.spatialCard.visible = false;
    }
    if (this.controls) {
      this.controls.enabled = true;
    }
  }

  public applyTheme(theme: ResolvedTheme) {
    this.activeTheme = theme;
    const palette = THEME_PALETTES[theme];
    const scene = xb.core?.scene;
    if (scene) {
      scene.background = new THREE.Color(palette.sceneBgHex);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.setHex(palette.sceneFogHex);
      }
    }
    if (this.hemiLight) {
      this.hemiLight.color.setHex(palette.hemiSkyHex);
      this.hemiLight.groundColor.setHex(palette.hemiGroundHex);
    }
    if (this.floorMat) {
      this.floorMat.color.setHex(theme === 'light' ? 0xf0f6fc : 0x354969);
    }
    if (this.rugMat) {
      this.rugMat.color.setHex(theme === 'light' ? 0xd6e6fa : 0x162a48);
    }
    if (this.wallMat) {
      this.wallMat.color.setHex(theme === 'light' ? 0xd0e0f4 : 0x101e34);
    }
    if (this.deskTopMat) {
      this.deskTopMat.color.setHex(theme === 'light' ? 0xe4effa : 0x1e3252);
    }
    xb.ui.setTheme({
      colors: {
        surface: theme === 'light' ? '#F0F6FC' : '#0F1A2E',
        text: palette.textPrimary,
      },
    });
    this.redrawBoard();
  }

  public setCharacterExpression(
    id: CharacterId,
    expression: CharacterExpression,
    language: LanguageCode = this.activeLanguage,
  ) {
    this.activeLanguage = language;
    const rig = this.characterRigs.get(id);
    if (!rig) return;
    rig.expression = expression;
    rig.expressionPulse = 1.0;
    const profile = CHARACTERS[id];
    drawBadgeCanvas(
      rig.badgeCanvas,
      profile.displayName,
      EXPRESSION_LABELS[expression][language],
      profile.accentColor,
      id === this.activeSpeaker,
    );
    rig.badgeTex.needsUpdate = true;
  }

  public setExpressionsMap(
    expressions: Record<CharacterId, CharacterExpression>,
    language: LanguageCode,
  ) {
    this.activeLanguage = language;
    this.characterRigs.forEach((rig, id) => {
      rig.expression = expressions[id] ?? rig.expression;
      const profile = CHARACTERS[id];
      drawBadgeCanvas(
        rig.badgeCanvas,
        profile.displayName,
        EXPRESSION_LABELS[rig.expression][language],
        profile.accentColor,
        id === this.activeSpeaker,
      );
      rig.badgeTex.needsUpdate = true;
    });
  }

  public syncDialogueState(params: {
    speaker: CharacterId;
    speakerLabel: string;
    topic: string;
    line: string;
    nameplateFlash: boolean;
    expression?: CharacterExpression;
    language?: LanguageCode;
  }) {
    this.activeSpeaker = params.speaker;
    if (params.language) {
      this.activeLanguage = params.language;
    }
    this.activeSpeakerText = params.speakerLabel;
    this.activeTopicText = params.topic;
    this.activeDialogueText = params.line;
    this.activeNameplateFlash = params.nameplateFlash;

    if (params.expression) {
      const activeRig = this.characterRigs.get(params.speaker);
      if (activeRig) activeRig.expression = params.expression;
    }

    // Refresh all character badges so active speaker highlight stays crisp
    this.characterRigs.forEach((rig, id) => {
      const profile = CHARACTERS[id];
      drawBadgeCanvas(
        rig.badgeCanvas,
        profile.displayName,
        EXPRESSION_LABELS[rig.expression][this.activeLanguage],
        profile.accentColor,
        id === this.activeSpeaker,
      );
      rig.badgeTex.needsUpdate = true;
    });

    if (this.spatialSpeakerText) {
      this.spatialSpeakerText.text = params.speakerLabel;
    }
    if (this.spatialBodyText) {
      this.spatialBodyText.text = params.line;
    }
    this.redrawBoard();
  }

  private redrawBoard() {
    const ctx = this.boardCtx;
    const w = this.boardCanvas.width;
    const h = this.boardCanvas.height;
    const isLight = this.activeTheme === 'light';

    ctx.fillStyle = isLight ? '#0F2B5B' : '#081326';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = isLight ? '#163B7A' : '#102242';
    ctx.fillRect(0, 0, w, 92);

    // Gold top accent stripe
    ctx.fillStyle = '#D99B16';
    ctx.fillRect(0, 88, w, 4);

    ctx.fillStyle = '#F0F6FC';
    ctx.font = '700 28px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('LYCEUM|IX  ·  KELAS SANTAI PAK GURU A IDAN', 44, 56);

    ctx.fillStyle = '#F97316';
    ctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(this.activeTopicText, 44, 165);

    if (this.activeNameplateFlash) {
      ctx.fillStyle = '#F5B82E';
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(
        'Papan Nama Sekilas: Dr. Anak Kiri Demograzy, S. Pd. M. Phil.',
        44,
        215,
      );
    }

    ctx.fillStyle = '#93C5FD';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`→ ${this.activeSpeakerText}`, 44, 275);

    ctx.fillStyle = '#F0F6FC';
    ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
    const words = this.activeDialogueText.split(' ');
    let line = '';
    let y = 330;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > w - 88) {
        ctx.fillText(line, 44, y);
        line = word;
        y += 38;
        if (y > 460) break;
      } else {
        line = test;
      }
    }
    if (line && y <= 460) {
      ctx.fillText(line, 44, y);
    }

    this.boardTex.needsUpdate = true;
  }

  update() {
    const rawDt = xb.getDeltaTime();
    const dt =
      Number.isFinite(rawDt) && rawDt > 0 ? Math.min(rawDt, 0.05) : 0.016;
    const rawElapsed = xb.core.elapsedTime;
    const elapsed = Number.isFinite(rawElapsed) ? rawElapsed : 0;
    const cam = xb.core.camera as THREE.PerspectiveCamera;
    if (cam && cam.isPerspectiveCamera) {
      const targetFov = cam.aspect < 1 ? 68 : 48;
      if (Math.abs(cam.fov - targetFov) > 0.5) {
        cam.fov = targetFov;
        cam.position.z = cam.aspect < 1 ? 4.75 : 3.95;
        cam.updateProjectionMatrix();
      }
    }

    if (this.controls?.enabled) {
      this.controls.update();
    }

    // Animate 7 2D cel-shaded standee rigs cleanly
    this.characterRigs.forEach((rig) => {
      const isSpeaking = rig.id === this.activeSpeaker;
      if (rig.expressionPulse > 0) {
        rig.expressionPulse = Math.max(0, rig.expressionPulse - dt * 2.2);
      }

      const production = rig.production;
      const pulseDuration = production?.animation.expressionPulseSec ?? 0.45;
      const pulseBoost = Math.sin(
        Math.min(1, rig.expressionPulse / pulseDuration) * Math.PI,
      ) * 0.08;
      const targetScale = (isSpeaking ? 1.09 : 1.0) + pulseBoost;
      const targetY = isSpeaking
        ? Math.abs(
            Math.sin((elapsed * (production?.animation.speakingBobHz ?? 4.8)) + rig.phase),
          ) * (production?.pose.speakingLift ?? 0.045)
        : Math.sin((elapsed * (production?.animation.idleBobHz ?? 1.4)) + rig.phase) * 0.01;

      const damp = 1 - Math.exp(-8 * dt);
      const nextY = THREE.MathUtils.lerp(
        rig.standeeGroup.position.y,
        targetY,
        damp,
      );
      rig.standeeGroup.position.y = THREE.MathUtils.clamp(nextY, -0.04, 0.14);

      const nextScale = THREE.MathUtils.lerp(
        rig.standeeGroup.scale.x,
        targetScale,
        damp,
      );
      rig.standeeGroup.scale.setScalar(
        THREE.MathUtils.clamp(nextScale, 0.85, 1.28),
      );

      // Expressive subtle tilt during speech or expression change
      const targetRotZ = (production?.pose.baseRotationZ ?? 0) +
        (isSpeaking
          ? Math.sin(elapsed * 3.1 + rig.phase) * (production?.pose.speakingTilt ?? 0.032)
          : 0);
      rig.standeeGroup.rotation.z = THREE.MathUtils.lerp(
        rig.standeeGroup.rotation.z,
        targetRotZ,
        damp,
      );

      const haloMat = rig.haloMesh.material as THREE.MeshBasicMaterial;
      haloMat.opacity = THREE.MathUtils.lerp(
        haloMat.opacity,
        isSpeaking ? 0.82 : 0.18,
        damp,
      );
    });

    // Animate Ainun Superbrain core & 30 orbiting specialist nodes
    if (this.superbrainCore) {
      this.superbrainCore.rotation.y += dt * 0.55;
      this.superbrainCore.position.y = 3.06 + Math.sin(elapsed * 1.8) * 0.04;
    }
    if (this.superbrainNodes) {
      const count = AI_SPECIALISTS.length;
      for (let i = 0; i < count; i++) {
        const angle =
          (i / count) * Math.PI * 2 + elapsed * (i % 2 === 0 ? 0.35 : -0.28);
        const radius = 0.58 + (i % 3) * 0.14;
        const yOff =
          Math.sin(elapsed * 1.7 + i * 0.7) * 0.11 +
          (i % 2 === 0 ? 0.06 : -0.06);
        _scratchPos.set(
          Math.cos(angle) * radius,
          3.06 + yOff,
          -2.52 + Math.sin(angle) * radius * 0.65,
        );
        _scratchEuler.set(elapsed + i, elapsed * 0.8, 0);
        _scratchQuat.setFromEuler(_scratchEuler);
        _scratchScale.setScalar(i < 2 ? 1.45 : 1.0);
        _scratchMat.compose(_scratchPos, _scratchQuat, _scratchScale);
        this.superbrainNodes.setMatrixAt(i, _scratchMat);
      }
      this.superbrainNodes.instanceMatrix.needsUpdate = true;
    }
  }

  dispose() {
    this.controls?.dispose();
    this.floorTex?.dispose();
    this.shadowTex?.dispose();
    this.backdropTex?.dispose();
    this.boardTex.dispose();
    this.envRenderTarget?.dispose();
    this.pmremGenerator?.dispose();
    this.textures.forEach((t) => t.dispose());
    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
  }
}
