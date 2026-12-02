import type {
  GeneratedEpisode,
  LanguageCode,
  ResolvedTheme,
  TrailerSlot,
  TransitionType,
  VideoExportFormat,
  VideoExportSource,
  VideoResolution,
} from '../types';
import {
  assessFormatSupport,
  type FormatSupportAssessment,
  getResolutionDimensions,
  type ResolutionSpec,
} from '../data/exportPackage';
import {CHARACTERS} from '../data/dialogueScript';
import {renderProceduralTrailerFrame} from '../data/trailerSequence';
import {UI_TRANSLATIONS} from '../data/translations';

export interface VideoExportOptions {
  slots: readonly TrailerSlot[];
  episode: GeneratedEpisode | null;
  source: VideoExportSource;
  format: VideoExportFormat;
  resolution: VideoResolution;
  language: LanguageCode;
  theme: ResolvedTheme;
  signal?: AbortSignal;
  onProgress: (percent: number, stageLabel: string) => void;
}

export interface VideoExportResult {
  blob: Blob;
  url: string;
  fileName: string;
  assessment: FormatSupportAssessment;
  resolutionSpec: ResolutionSpec;
}

type RenderSegment =
  | {
      kind: 'trailer';
      slot: TrailerSlot;
      durationSec: number;
      title: string;
      quote: string;
    }
  | {
      kind: 'episode_scene';
      sceneNumber: number;
      totalScenes: number;
      speakerName: string;
      shotFraming: string;
      dialogueLine: string;
      durationSec: number;
      transition: TransitionType;
    };

function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function loadHtmlVideo(src: string): Promise<HTMLVideoElement | null> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.crossOrigin = 'anonymous';
    const done = (ok: boolean) => resolve(ok ? video : null);
    video.onloadeddata = () => done(true);
    video.onerror = () => done(false);
    video.src = src;
    video.load();
  });
}

function drawCoverMedia(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement,
  sourceW: number,
  sourceH: number,
  canvasW: number,
  canvasH: number,
) {
  if (!sourceW || !sourceH) return;
  const scale = Math.max(canvasW / sourceW, canvasH / sourceH);
  const drawW = sourceW * scale;
  const drawH = sourceH * scale;
  const dx = (canvasW - drawW) / 2;
  const dy = (canvasH - drawH) / 2;
  ctx.drawImage(source, dx, dy, drawW, drawH);
}

function applySegmentTransition(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  transition: TransitionType,
  elapsedSec: number,
  theme: ResolvedTheme,
) {
  const windowSec = 0.5;
  const progress = Math.min(1, Math.max(0, elapsedSec / windowSec));
  if (transition === 'cut' || progress >= 1) return;
  const ease = 1 - Math.pow(1 - progress, 3);
  if (transition === 'crossfade') {
    ctx.fillStyle = theme === 'light' ? '#E6F0FC' : '#071120';
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = ease;
  } else if (transition === 'slide') {
    ctx.translate((1 - ease) * width * 0.25, 0);
    ctx.globalAlpha = Math.max(0.3, ease);
  } else if (transition === 'zoom') {
    const scale = 1.12 - 0.12 * ease;
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-width / 2, -height / 2);
  }
}

function drawCaptionOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  headerText: string,
  bodyText: string,
  theme: ResolvedTheme,
) {
  const s = width / 960;
  const isLight = theme === 'light';
  const padX = 40 * s;
  const boxH = 98 * s;
  const boxY = height - 134 * s;
  const radius = 16 * s;

  ctx.fillStyle = isLight ? 'rgba(255,255,255,0.92)' : 'rgba(11,22,40,0.9)';
  ctx.beginPath();
  ctx.roundRect(padX, boxY, width - padX * 2, boxH, radius);
  ctx.fill();
  ctx.strokeStyle = isLight ? '#C5D9EE' : '#263B61';
  ctx.lineWidth = Math.max(1.5, 1.5 * s);
  ctx.stroke();

  ctx.fillStyle = isLight ? '#1864D9' : '#4FA3FF';
  ctx.font = `700 ${Math.round(13 * s)}px "Bricolage Grotesque", sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(headerText, 64 * s, height - 102 * s);

  ctx.fillStyle = isLight ? '#0B1B30' : '#ECF3FC';
  ctx.font = `700 ${Math.round(21 * s)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(bodyText, 64 * s, height - 68 * s, width - 128 * s);
}

function drawEpisodeSceneFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  seg: Extract<RenderSegment, {kind: 'episode_scene'}>,
  episodeTitle: string,
  theme: ResolvedTheme,
  elapsedSec: number,
) {
  const s = width / 960;
  const isLight = theme === 'light';

  ctx.save();
  applySegmentTransition(ctx, width, height, seg.transition, elapsedSec, theme);

  const grad = ctx.createLinearGradient(0, 0, width, height);
  if (isLight) {
    grad.addColorStop(0, '#EBF3FC');
    grad.addColorStop(1, '#D3E5F9');
  } else {
    grad.addColorStop(0, '#091426');
    grad.addColorStop(1, '#102444');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Studio frame border
  ctx.strokeStyle = isLight ? '#1864D9' : '#4FA3FF';
  ctx.lineWidth = 3 * s;
  ctx.strokeRect(28 * s, 26 * s, width - 56 * s, height - 52 * s);

  // Header badge
  ctx.fillStyle = isLight ? '#0F2B5B' : '#93C5FD';
  ctx.font = `700 ${Math.round(15 * s)}px "Bricolage Grotesque", sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `LYCEUM|IX · ${episodeTitle.toUpperCase()} · SCENE ${seg.sceneNumber}/${seg.totalScenes}`,
    54 * s,
    66 * s,
  );

  // Speaker headline
  ctx.fillStyle = isLight ? '#D99B16' : '#F5B82E';
  ctx.font = `700 ${Math.round(28 * s)}px "Bricolage Grotesque", sans-serif`;
  ctx.fillText(seg.speakerName, 54 * s, 128 * s);

  ctx.fillStyle = isLight ? '#395577' : '#9AB2D4';
  ctx.font = `600 ${Math.round(16 * s)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(seg.shotFraming, 54 * s, 160 * s);

  // Word-wrapped dialogue line
  ctx.fillStyle = isLight ? '#0B1B30' : '#ECF3FC';
  ctx.font = `600 ${Math.round(26 * s)}px "Plus Jakarta Sans", sans-serif`;
  const words = seg.dialogueLine.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  const maxW = width - 120 * s;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  let y = 230 * s;
  for (const l of lines.slice(0, 5)) {
    ctx.fillText(l, 54 * s, y);
    y += 38 * s;
  }

  ctx.restore();
}

export async function renderSequenceVideo(
  options: VideoExportOptions,
): Promise<VideoExportResult> {
  if (
    typeof MediaRecorder === 'undefined' ||
    typeof HTMLCanvasElement.prototype.captureStream !== 'function'
  ) {
    throw new Error(
      'Browser MediaRecorder / canvas.captureStream tidak tersedia di lingkungan ini.',
    );
  }

  const resolutionSpec = getResolutionDimensions(options.resolution);
  const assessment = assessFormatSupport(options.format, (mime) =>
    MediaRecorder.isTypeSupported(mime),
  );
  const t = UI_TRANSLATIONS[options.language];

  const canvas = document.createElement('canvas');
  canvas.width = resolutionSpec.width;
  canvas.height = resolutionSpec.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Tidak dapat menginisialisasi canvas render 2D.');
  }

  const segments: RenderSegment[] = options.slots.map((slot) => {
    const copy = t.slotCopy[slot.role];
    return {
      kind: 'trailer',
      slot,
      durationSec: Math.max(0.5, slot.durationSec || 3.5),
      title: copy.title,
      quote: copy.quote,
    };
  });

  if (options.source === 'combined' && options.episode) {
    const totalScenes = options.episode.scenes.length;
    for (const sc of options.episode.scenes) {
      segments.push({
        kind: 'episode_scene',
        sceneNumber: sc.sceneNumber,
        totalScenes,
        speakerName: CHARACTERS[sc.speaker].displayName,
        shotFraming: sc.shotFraming,
        dialogueLine: sc.dialogueLine,
        durationSec: 2.6,
        transition: 'crossfade',
      });
    }
  }

  // Preload any optional uploaded images / videos
  const imageCache = new Map<string, HTMLImageElement>();
  const videoCache = new Map<string, HTMLVideoElement>();
  options.onProgress(3, t.videoPreparingLabel);

  for (const seg of segments) {
    if (options.signal?.aborted) throw new Error('Render dibatalkan.');
    if (seg.kind !== 'trailer' || !seg.slot.mediaUrl) continue;
    if (seg.slot.mediaKind === 'image') {
      const img = await loadHtmlImage(seg.slot.mediaUrl);
      if (img) imageCache.set(seg.slot.id, img);
    } else if (seg.slot.mediaKind === 'video') {
      const vid = await loadHtmlVideo(seg.slot.mediaUrl);
      if (vid) {
        if (
          Number.isFinite(vid.duration) &&
          vid.duration > 0 &&
          !seg.slot.naturalDurationSec
        ) {
          seg.durationSec = Math.max(seg.durationSec, vid.duration);
        }
        videoCache.set(seg.slot.id, vid);
      }
    }
  }

  const totalSec = Math.max(
    1,
    segments.reduce((acc, seg) => acc + seg.durationSec, 0),
  );

  const stream = canvas.captureStream(30);
  const chunks: BlobPart[] = [];
  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(stream, {
      mimeType: assessment.mimeType,
      videoBitsPerSecond: resolutionSpec.bitrateMbps * 1_000_000,
    });
  } catch {
    recorder = new MediaRecorder(stream);
  }

  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size > 0) {
      chunks.push(event.data);
    }
  };

  const stoppedPromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, {type: recorder.mimeType || assessment.mimeType}));
    };
    recorder.onerror = () => {
      reject(new Error('MediaRecorder gagal merekam frame video.'));
    };
  });

  recorder.start(250);

  let renderedBeforeSec = 0;

  try {
    for (let idx = 0; idx < segments.length; idx++) {
      const seg = segments[idx];
      const segDurationMs = Math.round(seg.durationSec * 1000);
      const stageLabel =
        seg.kind === 'trailer'
          ? `${t.videoRenderingSceneLabel} ${idx + 1}/${segments.length}: ${seg.title}`
          : `${t.videoRenderingSceneLabel} ${idx + 1}/${segments.length}: ${seg.speakerName}`;

      const vid =
        seg.kind === 'trailer' ? videoCache.get(seg.slot.id) : undefined;
      if (vid) {
        try {
          vid.currentTime = 0;
          await vid.play();
        } catch {
          // Ignore autoplay promise rejection in muted canvas draw loop
        }
      }

      const segStartMs = performance.now();

      await new Promise<void>((resolve, reject) => {
        const tick = () => {
          if (options.signal?.aborted) {
            reject(new Error('Render dibatalkan.'));
            return;
          }
          const nowMs = performance.now();
          const elapsedMs = nowMs - segStartMs;
          const elapsedSec = elapsedMs / 1000;

          if (seg.kind === 'trailer') {
            const img = imageCache.get(seg.slot.id);
            if (vid && vid.readyState >= 2) {
              ctx.save();
              applySegmentTransition(
                ctx,
                canvas.width,
                canvas.height,
                seg.slot.transition,
                elapsedSec,
                options.theme,
              );
              drawCoverMedia(
                ctx,
                vid,
                vid.videoWidth,
                vid.videoHeight,
                canvas.width,
                canvas.height,
              );
              drawCaptionOverlay(
                ctx,
                canvas.width,
                canvas.height,
                `SEQUENCE ${seg.slot.order}/5 · ${seg.title.toUpperCase()}`,
                seg.quote,
                options.theme,
              );
              ctx.restore();
            } else if (img) {
              ctx.save();
              applySegmentTransition(
                ctx,
                canvas.width,
                canvas.height,
                seg.slot.transition,
                elapsedSec,
                options.theme,
              );
              drawCoverMedia(
                ctx,
                img,
                img.naturalWidth,
                img.naturalHeight,
                canvas.width,
                canvas.height,
              );
              drawCaptionOverlay(
                ctx,
                canvas.width,
                canvas.height,
                `SEQUENCE ${seg.slot.order}/5 · ${seg.title.toUpperCase()}`,
                seg.quote,
                options.theme,
              );
              ctx.restore();
            } else {
              renderProceduralTrailerFrame(
                ctx,
                canvas.width,
                canvas.height,
                seg.slot,
                options.language,
                options.theme,
                elapsedSec,
              );
            }
          } else {
            drawEpisodeSceneFrame(
              ctx,
              canvas.width,
              canvas.height,
              seg,
              options.episode?.title ?? 'Kelas Santai Pak Guru A Idan',
              options.theme,
              elapsedSec,
            );
          }

          const overallPct = Math.min(
            99,
            Math.max(
              4,
              Math.round(
                ((renderedBeforeSec + Math.min(elapsedSec, seg.durationSec)) /
                  totalSec) *
                  96 +
                  3,
              ),
            ),
          );
          options.onProgress(overallPct, stageLabel);

          const videoFinishedNaturally = vid ? vid.ended : false;
          if (elapsedMs >= segDurationMs || videoFinishedNaturally) {
            if (vid) vid.pause();
            resolve();
          } else {
            window.setTimeout(tick, 33);
          }
        };
        tick();
      });

      renderedBeforeSec += seg.durationSec;
    }

    if (recorder.state !== 'inactive') {
      recorder.stop();
    }
    const blob = await stoppedPromise;
    options.onProgress(100, t.videoDoneLabel);

    const url = URL.createObjectURL(blob);
    const stamp = new Date().toISOString().slice(0, 10);
    const fileName = `lyceum-ix-${options.resolution}-${stamp}.${assessment.actualExtension}`;

    return {
      blob,
      url,
      fileName,
      assessment,
      resolutionSpec,
    };
  } catch (err) {
    if (recorder.state !== 'inactive') {
      try {
        recorder.stop();
      } catch {
        // Ignore stop cleanup errors
      }
    }
    throw err;
  } finally {
    stream.getTracks().forEach((tr) => tr.stop());
  }
}
