import * as xb from 'xrblocks';
import {
  parseInitialAutostart,
  resolveTheme,
  SUPPORTED_LANGUAGES,
  THEME_PALETTES,
} from '../core/state';
import {CHARACTER_PORTRAIT_URLS} from '../data/characterPortraits';
import {
  CHARACTER_VISUAL_SPECS,
  EXPRESSION_LABELS,
  EXPRESSION_ORDER,
  VISUAL_STYLE_ANCHOR_TEXT,
  VISUAL_STYLE_PALETTE,
} from '../data/characterSpecs';
import {CHARACTERS, DIALOGUE_BEATS} from '../data/dialogueScript';
import {
  assessFormatSupport,
  buildExportPackageData,
  formatExportPackageTxt,
  VIDEO_RESOLUTIONS,
} from '../data/exportPackage';
import {
  AI_SPECIALISTS,
  consultAinunSuperbrain,
  filterSpecialists,
} from '../data/specialists';
import {
  generateSatiricalEpisode,
  STUDIO_TOPIC_PRESETS,
} from '../data/studioGenerator';
import {
  assignSlotMedia,
  clearSlotMedia,
  computeTotalSequenceDuration,
  createDefaultTrailerSlots,
  renderProceduralTrailerFrame,
  reorderTrailerSlot,
  TRANSITION_TYPES,
  updateSlotDuration,
  updateSlotTransition,
} from '../data/trailerSequence';
import {UI_TRANSLATIONS} from '../data/translations';
import type {ClassroomScene} from '../scene/ClassroomScene';
import {renderSequenceVideo} from '../services/videoExporter';
import type {
  AiSpecialist,
  AppState,
  CharacterExpression,
  CharacterId,
  ExperienceStage,
  LanguageCode,
  StudioTone,
  ThemeMode,
  TransitionType,
  VideoExportFormat,
  VideoExportSource,
  VideoResolution,
} from '../types';

const SEED_QUESTIONS: Record<LanguageCode, string> = {
  id: 'Kenapa Generasi Emas harus anti-apatis?',
  su: 'Naha Generasi Emas kudu anti-apatis?',
  en: 'Why must the Golden Generation reject apathy?',
  ar: 'لماذا يجب على الجيل الذهبي رفض اللامبالاة؟',
  ru: 'Почему Золотое поколение должно отвергать апатию?',
  zh: '为什么黄金一代必须拒绝冷漠？',
  ja: 'なぜ黄金世代は無関心を拒むべきなのか？',
  ko: '왜 황금세대는 무관심을 거부해야 할까요?',
};

const EXPRESSION_CARD_CAST: readonly CharacterId[] = [
  'pak_idan',
  'kristoper_asnawi',
  'asep_sekelekton',
  'ainun',
  'teteh_yoona',
];

const DEFAULT_EXPRESSIONS: Record<CharacterId, CharacterExpression> = {
  pak_idan: 'santai',
  kristoper_asnawi: 'santai',
  asep_sekelekton: 'waspada',
  ainun: 'serius',
  teteh_yoona: 'serius',
  asep_wacana: 'satir',
  kogoro_mouri: 'kaget',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export class AppShell {
  private root: HTMLElement;
  private scene: ClassroomScene;
  private state: AppState;
  private mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  private trailerTimer: number | null = null;
  private proceduralAnimFrame: number | null = null;
  private proceduralStartMs = performance.now();
  private nameplateTimeout: number | null = null;
  private noticeTimeout: number | null = null;
  private copiedTimeout: number | null = null;
  private videoAbortController: AbortController | null = null;
  private xrNoticeText: string | null = null;
  private objectUrls: string[] = [];

  constructor(root: HTMLElement, scene: ClassroomScene) {
    this.root = root;
    this.scene = scene;

    const autostart = parseInitialAutostart(window.location.search);
    const initialTheme: ThemeMode = 'light';
    const resolvedTheme = resolveTheme(initialTheme, this.mediaQuery.matches);
    const initialTopic = STUDIO_TOPIC_PRESETS[0].label.id;

    this.state = {
      stage: autostart ? 'classroom' : 'trailer',
      language: 'id',
      themeMode: initialTheme,
      resolvedTheme,
      trailerIndex: 0,
      trailerPlaying: false,
      trailerSlots: createDefaultTrailerSlots(),
      dialogueIndex: 0,
      activeBeats: DIALOGUE_BEATS,
      customEpisodeTitle: null,
      selectedChoiceReply: null,
      nameplateFlashActive: true,
      characterExpressions: {...DEFAULT_EXPRESSIONS},
      expressionDrawerOpen: false,
      superbrainTab: 'matrix',
      superbrainFilter: 'all',
      superbrainQuery: '',
      selectedSpecialistId: AI_SPECIALISTS[0].id,
      specialistAvatars: {},
      studioTopic: initialTopic,
      studioTone: 'satir_santai',
      studioSceneCount: 6,
      generatedEpisode: generateSatiricalEpisode({
        topic: initialTopic,
        tone: 'satir_santai',
        sceneCount: 6,
        language: 'id',
      }),
      copiedPromptId: null,
      videoExportFormat: 'webm',
      videoExportResolution: '1080p',
      videoExportSource: 'trailer',
      videoRendering: false,
      videoRenderProgress: 0,
      videoRenderStageLabel: '',
      videoRenderNotice: null,
      lastRenderedVideoUrl: null,
      lastRenderedFileName: null,
      consultationLog: [
        {
          id: 'seed-consult',
          question: SEED_QUESTIONS.id,
          ...consultAinunSuperbrain(SEED_QUESTIONS.id, 'id'),
        },
      ],
      xrActive: false,
      hudCollapsed: false,
    };

    this.scene.onNavigateDialogue = (delta) => this.stepDialogue(delta);
    this.mediaQuery.addEventListener('change', this.handleSystemThemeChange);

    this.applyThemeToDocument();
    this.syncSceneState();
    this.render();
    if (this.state.stage === 'classroom') {
      this.triggerBriefNameplateIfBeatZero();
    }
  }

  private handleSystemThemeChange = () => {
    if (this.state.themeMode !== 'auto') return;
    this.state.resolvedTheme = resolveTheme('auto', this.mediaQuery.matches);
    this.applyThemeToDocument();
    this.scene.applyTheme(this.state.resolvedTheme);
    this.render();
  };

  private applyThemeToDocument() {
    const palette = THEME_PALETTES[this.state.resolvedTheme];
    document.documentElement.setAttribute(
      'data-theme',
      this.state.resolvedTheme,
    );
    document.documentElement.setAttribute('lang', this.state.language);
    document.documentElement.setAttribute('dir', this.state.language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-stage', this.state.stage);
    document.documentElement.setAttribute(
      'data-beat',
      String(this.state.dialogueIndex + 1),
    );
    document.body.style.backgroundColor = palette.bgPrimary;
  }

  private setThemeMode(mode: ThemeMode) {
    this.state.themeMode = mode;
    this.state.resolvedTheme = resolveTheme(mode, this.mediaQuery.matches);
    this.applyThemeToDocument();
    this.scene.applyTheme(this.state.resolvedTheme);
    this.render();
  }

  private setLanguage(lang: LanguageCode) {
    const prevLang = this.state.language;
    this.state.language = lang;

    const matchedPreset = STUDIO_TOPIC_PRESETS.find(
      (p) => p.label[prevLang] === this.state.studioTopic,
    );
    if (matchedPreset) {
      this.state.studioTopic = matchedPreset.label[lang];
    }

    if (this.state.generatedEpisode) {
      this.state.generatedEpisode = generateSatiricalEpisode({
        topic: this.state.studioTopic,
        tone: this.state.studioTone,
        sceneCount: this.state.studioSceneCount,
        language: lang,
      });
      if (this.state.customEpisodeTitle !== null) {
        this.state.activeBeats = this.state.generatedEpisode.beats;
        this.state.customEpisodeTitle = this.state.generatedEpisode.title;
      }
    }

    this.state.consultationLog = this.state.consultationLog.map((entry) =>
      entry.id === 'seed-consult'
        ? {
            id: 'seed-consult',
            question: SEED_QUESTIONS[lang],
            ...consultAinunSuperbrain(SEED_QUESTIONS[lang], lang),
          }
        : entry,
    );

    this.applyThemeToDocument();
    this.scene.setExpressionsMap(this.state.characterExpressions, lang);
    this.syncSceneState();
    this.render();
  }

  private setStage(stage: ExperienceStage) {
    this.stopTrailerPlayback();
    this.state.stage = stage;
    this.applyThemeToDocument();
    if (stage === 'classroom') {
      this.triggerBriefNameplateIfBeatZero();
    }
    this.syncSceneState();
    this.render();
  }

  private triggerBriefNameplateIfBeatZero() {
    if (this.nameplateTimeout !== null) {
      window.clearTimeout(this.nameplateTimeout);
      this.nameplateTimeout = null;
    }
    const beat = this.state.activeBeats[this.state.dialogueIndex];
    if (beat?.showBriefNameplate) {
      this.state.nameplateFlashActive = true;
      this.nameplateTimeout = window.setTimeout(() => {
        this.state.nameplateFlashActive = false;
        this.syncSceneState();
        this.render();
      }, 3600);
    } else {
      this.state.nameplateFlashActive = false;
    }
  }

  private stepDialogue(delta: number) {
    const beats = this.state.activeBeats;
    const next = Math.max(
      0,
      Math.min(beats.length - 1, this.state.dialogueIndex + delta),
    );
    if (next === this.state.dialogueIndex) return;
    this.state.dialogueIndex = next;
    this.state.selectedChoiceReply = null;
    this.triggerBriefNameplateIfBeatZero();
    this.applyThemeToDocument();
    this.syncSceneState();
    this.render();
  }

  private jumpToBeat(index: number) {
    const beats = this.state.activeBeats;
    this.state.dialogueIndex = Math.max(0, Math.min(beats.length - 1, index));
    this.state.selectedChoiceReply = null;
    this.triggerBriefNameplateIfBeatZero();
    this.applyThemeToDocument();
    this.syncSceneState();
    this.render();
  }

  private syncSceneState() {
    const beat =
      this.state.activeBeats[this.state.dialogueIndex] ??
      this.state.activeBeats[0];
    if (!beat) return;
    const lang = this.state.language;
    const activeCharId = this.state.selectedChoiceReply
      ? this.state.selectedChoiceReply.speaker
      : beat.speaker;
    const speakerProfile = CHARACTERS[activeCharId];
    const lineText = this.state.selectedChoiceReply
      ? this.state.selectedChoiceReply.text
      : beat.line[lang];

    const expr =
      beat.expression ??
      this.state.characterExpressions[activeCharId] ??
      'santai';

    this.scene.syncDialogueState({
      speaker: activeCharId,
      speakerLabel: speakerProfile.displayName,
      topic: beat.topicTag[lang],
      line: lineText,
      nameplateFlash: this.state.nameplateFlashActive,
      expression: expr,
      language: lang,
    });
  }

  private toggleTrailerPlayback() {
    if (this.state.trailerPlaying) {
      this.stopTrailerPlayback();
    } else {
      this.state.trailerPlaying = true;
      this.scheduleNextTrailerSlot();
    }
    this.render();
  }

  private stopTrailerPlayback() {
    this.state.trailerPlaying = false;
    if (this.trailerTimer !== null) {
      window.clearTimeout(this.trailerTimer);
      this.trailerTimer = null;
    }
  }

  private advanceTrailerPlayback() {
    if (!this.state.trailerPlaying) return;
    if (this.state.trailerIndex < this.state.trailerSlots.length - 1) {
      this.state.trailerIndex += 1;
      this.proceduralStartMs = performance.now();
      this.render();
      this.scheduleNextTrailerSlot();
    } else {
      this.stopTrailerPlayback();
      this.setStage('classroom');
    }
  }

  private scheduleNextTrailerSlot() {
    if (this.trailerTimer !== null) {
      window.clearTimeout(this.trailerTimer);
      this.trailerTimer = null;
    }
    if (!this.state.trailerPlaying) return;
    const currentSlot = this.state.trailerSlots[this.state.trailerIndex];
    // For uploaded videos using their natural full length, video.onended drives progression
    // with a generous safety fallback so clips are never forcibly cut short.
    const ms = Math.round((currentSlot?.durationSec ?? 3.8) * 1000);
    const delayMs =
      currentSlot?.mediaKind === 'video' ? ms + 1200 : ms;
    this.trailerTimer = window.setTimeout(() => {
      this.advanceTrailerPlayback();
    }, delayMs);
  }

  private async handleSlotUpload(slotId: string, file: File) {
    const url = URL.createObjectURL(file);
    this.objectUrls.push(url);
    const kind: 'image' | 'video' = file.type.startsWith('video/')
      ? 'video'
      : 'image';

    let naturalDurationSec: number | undefined;
    if (kind === 'video') {
      naturalDurationSec = await new Promise<number | undefined>((resolve) => {
        const probe = document.createElement('video');
        probe.preload = 'metadata';
        probe.onloadedmetadata = () => {
          const d = probe.duration;
          resolve(Number.isFinite(d) && d > 0 ? d : undefined);
        };
        probe.onerror = () => resolve(undefined);
        probe.src = url;
      });
    }

    this.state.trailerSlots = assignSlotMedia(
      this.state.trailerSlots,
      slotId,
      kind,
      url,
      file.name,
      naturalDurationSec,
    );
    const idx = this.state.trailerSlots.findIndex((s) => s.id === slotId);
    if (idx !== -1) this.state.trailerIndex = idx;
    this.proceduralStartMs = performance.now();
    this.render();
  }

  private handleSpecialistAvatarUpload(specialistId: string, file: File) {
    const url = URL.createObjectURL(file);
    this.objectUrls.push(url);
    this.state.specialistAvatars = {
      ...this.state.specialistAvatars,
      [specialistId]: {
        url,
        fileName: file.name,
      },
    };
    this.render();
  }

  private handleSpecialistAvatarReset(specialistId: string) {
    const next = {...this.state.specialistAvatars};
    delete next[specialistId];
    this.state.specialistAvatars = next;
    this.render();
  }

  private handleAskAinun(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;
    const res = consultAinunSuperbrain(trimmed, this.state.language);
    this.state.consultationLog = [
      {
        id: `consult-${Date.now()}`,
        question: trimmed,
        ...res,
      },
      ...this.state.consultationLog,
    ].slice(0, 6);
    this.render();
  }

  private handleGenerateStudioEpisode() {
    const ep = generateSatiricalEpisode({
      topic: this.state.studioTopic,
      tone: this.state.studioTone,
      sceneCount: this.state.studioSceneCount,
      language: this.state.language,
    });
    this.state.generatedEpisode = ep;
    this.render();
  }

  private handlePlayGeneratedEpisodeInClassroom() {
    if (!this.state.generatedEpisode) {
      this.handleGenerateStudioEpisode();
    }
    const ep = this.state.generatedEpisode;
    if (!ep) return;
    this.state.activeBeats = ep.beats;
    this.state.customEpisodeTitle = ep.title;
    this.state.dialogueIndex = 0;
    this.state.selectedChoiceReply = null;
    this.setStage('classroom');
  }

  private handleResetDefaultEpisode() {
    this.state.activeBeats = DIALOGUE_BEATS;
    this.state.customEpisodeTitle = null;
    this.state.dialogueIndex = 0;
    this.state.selectedChoiceReply = null;
    this.triggerBriefNameplateIfBeatZero();
    this.applyThemeToDocument();
    this.syncSceneState();
    this.render();
  }

  private handleCopyPrompt(promptId: string, promptText: string) {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(promptText).catch(() => undefined);
    }
    this.state.copiedPromptId = promptId;
    if (this.copiedTimeout !== null) window.clearTimeout(this.copiedTimeout);
    this.copiedTimeout = window.setTimeout(() => {
      this.state.copiedPromptId = null;
      this.render();
    }, 2000);
    this.render();
  }

  private triggerBlobDownload(blob: Blob, fileName: string) {
    const url = URL.createObjectURL(blob);
    this.objectUrls.push(url);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  private handleDownloadPackage(kind: 'json' | 'txt') {
    if (!this.state.generatedEpisode) {
      this.handleGenerateStudioEpisode();
    }
    const ep = this.state.generatedEpisode;
    if (!ep) return;

    const data = buildExportPackageData({
      slots: this.state.trailerSlots,
      episode: ep,
      language: this.state.language,
    });

    const stamp = new Date().toISOString().slice(0, 10);
    if (kind === 'json') {
      const jsonStr = JSON.stringify(data, null, 2);
      this.triggerBlobDownload(
        new Blob([jsonStr], {type: 'application/json;charset=utf-8'}),
        `lyceum-ix-package-${stamp}.json`,
      );
      this.showNotice(`Paket JSON diunduh: lyceum-ix-package-${stamp}.json`);
    } else {
      const txtStr = formatExportPackageTxt(data);
      this.triggerBlobDownload(
        new Blob([txtStr], {type: 'text/plain;charset=utf-8'}),
        `lyceum-ix-script-storyboard-${stamp}.txt`,
      );
      this.showNotice(
        `Naskah & prompt TXT diunduh: lyceum-ix-script-storyboard-${stamp}.txt`,
      );
    }
  }

  private updateProgressDomOnly(percent: number, stageLabel: string) {
    this.state.videoRenderProgress = percent;
    this.state.videoRenderStageLabel = stageLabel;
    const fill = this.root.querySelector<HTMLElement>(
      '[data-testid="video-progress-fill"]',
    );
    const text = this.root.querySelector<HTMLElement>(
      '[data-testid="video-progress-text"]',
    );
    if (fill) fill.style.width = `${percent}%`;
    if (text) text.textContent = `${percent}% · ${stageLabel}`;
  }

  private async handleRenderAndDownloadVideo() {
    if (this.state.videoRendering) return;
    if (!this.state.generatedEpisode) {
      this.handleGenerateStudioEpisode();
    }
    const t = UI_TRANSLATIONS[this.state.language];
    this.videoAbortController = new AbortController();
    this.state.videoRendering = true;
    this.state.videoRenderProgress = 2;
    this.state.videoRenderStageLabel = t.videoPreparingLabel;
    this.state.videoRenderNotice = null;
    this.render();

    try {
      const result = await renderSequenceVideo({
        slots: this.state.trailerSlots,
        episode: this.state.generatedEpisode,
        source: this.state.videoExportSource,
        format: this.state.videoExportFormat,
        resolution: this.state.videoExportResolution,
        language: this.state.language,
        theme: this.state.resolvedTheme,
        signal: this.videoAbortController.signal,
        onProgress: (pct, lbl) => this.updateProgressDomOnly(pct, lbl),
      });

      this.objectUrls.push(result.url);
      this.state.lastRenderedVideoUrl = result.url;
      this.state.lastRenderedFileName = result.fileName;
      this.state.videoRenderNotice = `${result.fileName} (${result.resolutionSpec.label})`;

      const a = document.createElement('a');
      a.href = result.url;
      a.download = result.fileName;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.state.videoRenderNotice = msg;
    } finally {
      this.state.videoRendering = false;
      this.videoAbortController = null;
      this.render();
    }
  }

  private handleCancelVideoRender() {
    this.videoAbortController?.abort();
  }

  private createPortraitImage(
    charId: CharacterId,
    className: string,
    alt: string,
  ): HTMLElement {
    const img = document.createElement('img');
    img.src = CHARACTER_PORTRAIT_URLS[charId];
    img.alt = alt;
    img.className = className;
    img.setAttribute('referrerpolicy', 'no-referrer');
    img.addEventListener('error', () => {
      img.classList.add('is-fallback');
    });
    return img;
  }

  private async handleEnterXR() {
    try {
      const sessionMgr = xb.core?.webXRSessionManager;
      if (sessionMgr && sessionMgr.isXRSupported() === true) {
        await sessionMgr.startSession();
        return;
      }
      this.showNotice(
        'WebXR headset not detected on this browser — 3D classroom preview is active on desktop.',
      );
    } catch {
      this.showNotice('Unable to start WebXR session on this device.');
    }
  }

  private showNotice(msg: string) {
    this.xrNoticeText = msg;
    if (this.noticeTimeout !== null) window.clearTimeout(this.noticeTimeout);
    this.noticeTimeout = window.setTimeout(() => {
      this.xrNoticeText = null;
      this.render();
    }, 3800);
    this.render();
  }

  private render() {
    if (this.proceduralAnimFrame !== null) {
      cancelAnimationFrame(this.proceduralAnimFrame);
      this.proceduralAnimFrame = null;
    }

    const t = UI_TRANSLATIONS[this.state.language];
    this.root.replaceChildren();

    const header = this.buildHeader(t);
    const main = document.createElement('main');
    main.className = 'lx-main';

    if (this.state.stage === 'trailer') {
      main.appendChild(this.buildTrailerView(t));
    } else if (this.state.stage === 'classroom') {
      main.appendChild(this.buildClassroomOverlay(t));
    } else {
      main.appendChild(this.buildSuperbrainView(t));
    }

    this.root.append(header, main);

    if (this.xrNoticeText) {
      const notice = document.createElement('div');
      notice.className = 'lx-xr-notice';
      notice.setAttribute('role', 'status');
      notice.textContent = this.xrNoticeText;
      this.root.appendChild(notice);
    }
  }

  private buildHeader(t: (typeof UI_TRANSLATIONS)['id']): HTMLElement {
    const header = document.createElement('header');
    header.className = 'lx-header';

    const brand = document.createElement('div');
    brand.className = 'lx-brand';
    const logo = document.createElement('div');
    logo.className = 'lx-logo';
    logo.innerHTML = 'LYCEUM<span>|IX</span>';
    const sub = document.createElement('span');
    sub.className = 'lx-subbadge';
    sub.textContent = t.appSubtitle;
    brand.append(logo, sub);

    const nav = document.createElement('nav');
    nav.className = 'lx-nav';
    nav.setAttribute('aria-label', 'Main sections');

    const stages: Array<{id: ExperienceStage; label: string}> = [
      {id: 'trailer', label: t.navTrailer},
      {id: 'classroom', label: t.navClassroom},
      {id: 'superbrain', label: t.navSuperbrain},
    ];
    for (const s of stages) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-tab-btn${this.state.stage === s.id ? ' is-active' : ''}`;
      btn.textContent = s.label;
      btn.addEventListener('click', () => this.setStage(s.id));
      nav.appendChild(btn);
    }

    const controls = document.createElement('div');
    controls.className = 'lx-controls';

    const langSelect = document.createElement('select');
    langSelect.className = 'lx-select';
    langSelect.setAttribute('aria-label', 'Language selector');
    for (const lang of SUPPORTED_LANGUAGES) {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = `${lang.flagLabel} · ${lang.nativeName}`;
      opt.selected = this.state.language === lang.code;
      langSelect.appendChild(opt);
    }
    langSelect.addEventListener('change', () => {
      this.setLanguage(langSelect.value as LanguageCode);
    });

    const themeGroup = document.createElement('div');
    themeGroup.className = 'lx-theme-group';
    themeGroup.setAttribute('role', 'group');
    themeGroup.setAttribute('aria-label', 'Theme mode');

    const themes: Array<{mode: ThemeMode; label: string}> = [
      {mode: 'light', label: t.themeLight},
      {mode: 'dark', label: t.themeDark},
      {mode: 'auto', label: t.themeAuto},
    ];
    for (const th of themes) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-theme-btn${this.state.themeMode === th.mode ? ' is-active' : ''}`;
      btn.textContent = th.label;
      btn.setAttribute('aria-pressed', String(this.state.themeMode === th.mode));
      btn.addEventListener('click', () => this.setThemeMode(th.mode));
      themeGroup.appendChild(btn);
    }

    const xrBtn = document.createElement('button');
    xrBtn.type = 'button';
    xrBtn.className = 'lx-btn-secondary';
    xrBtn.textContent = t.enterXr;
    xrBtn.addEventListener('click', () => void this.handleEnterXR());

    controls.append(langSelect, themeGroup, xrBtn);
    header.append(brand, nav, controls);
    return header;
  }

  private buildTrailerView(t: (typeof UI_TRANSLATIONS)['id']): HTMLElement {
    const shell = document.createElement('section');
    shell.className = 'lx-trailer-shell';
    shell.setAttribute('aria-label', t.trailerTitle);

    const slot =
      this.state.trailerSlots[this.state.trailerIndex] ??
      this.state.trailerSlots[0];
    const slotCopy = t.slotCopy[slot.role];
    const totalSec = computeTotalSequenceDuration(this.state.trailerSlots);

    const viewer = document.createElement('div');
    viewer.className = 'lx-trailer-viewer';

    const head = document.createElement('div');
    head.className = 'lx-trailer-head';
    const eyebrow = document.createElement('div');
    eyebrow.className = 'lx-eyebrow';
    eyebrow.textContent = t.trailerBadge;
    const h1 = document.createElement('h1');
    h1.className = 'lx-h1';
    h1.textContent = t.trailerTitle;
    const sub = document.createElement('p');
    sub.className = 'lx-muted';
    sub.textContent = t.trailerSubtitle;
    head.append(eyebrow, h1, sub);

    const frame = document.createElement('div');
    frame.className = `lx-stage-frame is-trans-${slot.transition}`;

    if (slot.mediaKind === 'image' && slot.mediaUrl) {
      const img = document.createElement('img');
      img.src = slot.mediaUrl;
      img.alt = slotCopy.title;
      img.setAttribute('referrerpolicy', 'no-referrer');
      frame.appendChild(img);
    } else if (slot.mediaKind === 'video' && slot.mediaUrl) {
      const vid = document.createElement('video');
      vid.src = slot.mediaUrl;
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      vid.addEventListener('ended', () => {
        if (this.state.trailerPlaying) {
          this.advanceTrailerPlayback();
        }
      });
      frame.appendChild(vid);
    } else {
      const canvas = document.createElement('canvas');
      canvas.width = 960;
      canvas.height = 540;
      frame.appendChild(canvas);
      const ctx = canvas.getContext('2d')!;
      const draw = () => {
        const elapsed = (performance.now() - this.proceduralStartMs) / 1000;
        renderProceduralTrailerFrame(
          ctx,
          canvas.width,
          canvas.height,
          slot,
          this.state.language,
          this.state.resolvedTheme,
          elapsed,
        );
        if (this.state.stage === 'trailer' && slot.mediaKind === 'procedural') {
          this.proceduralAnimFrame = requestAnimationFrame(draw);
        }
      };
      draw();
    }

    const captionBox = document.createElement('div');
    captionBox.className = 'lx-stage-caption';
    const capTitle = document.createElement('div');
    capTitle.className = 'lx-stage-caption-title';
    capTitle.textContent = `${this.state.trailerIndex + 1}/5 · ${slotCopy.title} · ${slot.durationSec}s · ${t.transitionNames[slot.transition]}`;
    const capDesc = document.createElement('p');
    capDesc.className = 'lx-muted';
    capDesc.textContent = `${slotCopy.caption} ${slotCopy.quote}`;
    captionBox.append(capTitle, capDesc);

    const actions = document.createElement('div');
    actions.className = 'lx-trailer-actions';

    const leftBtns = document.createElement('div');
    leftBtns.className = 'lx-btn-row';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lx-btn-secondary';
    prevBtn.textContent = t.trailerPrev;
    prevBtn.disabled = this.state.trailerIndex === 0;
    prevBtn.addEventListener('click', () => {
      this.stopTrailerPlayback();
      this.state.trailerIndex = Math.max(0, this.state.trailerIndex - 1);
      this.proceduralStartMs = performance.now();
      this.render();
    });

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'lx-btn-primary';
    playBtn.textContent = this.state.trailerPlaying
      ? t.trailerPause
      : t.trailerPlay;
    playBtn.addEventListener('click', () => this.toggleTrailerPlayback());

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lx-btn-secondary';
    nextBtn.textContent = t.trailerNext;
    nextBtn.disabled =
      this.state.trailerIndex >= this.state.trailerSlots.length - 1;
    nextBtn.addEventListener('click', () => {
      this.stopTrailerPlayback();
      this.state.trailerIndex = Math.min(
        this.state.trailerSlots.length - 1,
        this.state.trailerIndex + 1,
      );
      this.proceduralStartMs = performance.now();
      this.render();
    });

    leftBtns.append(prevBtn, playBtn, nextBtn);

    const enterClassBtn = document.createElement('button');
    enterClassBtn.type = 'button';
    enterClassBtn.className = 'lx-btn-primary';
    enterClassBtn.textContent = t.trailerEnterClass;
    enterClassBtn.addEventListener('click', () => this.setStage('classroom'));

    actions.append(leftBtns, enterClassBtn);

    // Primary Auto-Production + Optional Upload note & quick Studio/Export link
    const manualNote = document.createElement('div');
    manualNote.className = 'lx-manual-note';
    manualNote.setAttribute('data-testid', 'trailer-manual-note');
    const noteTitle = document.createElement('div');
    noteTitle.className = 'lx-manual-note-title';
    noteTitle.textContent = t.trailerManualNoteTitle;
    const noteBody = document.createElement('p');
    noteBody.className = 'lx-muted';
    noteBody.textContent = t.trailerManualNoteBody;

    const noteBtns = document.createElement('div');
    noteBtns.className = 'lx-btn-row';
    const openStudioBtn = document.createElement('button');
    openStudioBtn.type = 'button';
    openStudioBtn.className = 'lx-mini-btn';
    openStudioBtn.textContent = t.trailerOpenStudioBtn;
    openStudioBtn.addEventListener('click', () => {
      this.state.superbrainTab = 'studio';
      this.setStage('superbrain');
    });

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'lx-mini-btn is-active';
    exportBtn.setAttribute('data-testid', 'trailer-export-jump-btn');
    exportBtn.textContent = t.trailerExportVideoBtn;
    exportBtn.addEventListener('click', () => {
      this.state.superbrainTab = 'studio';
      this.setStage('superbrain');
      requestAnimationFrame(() => {
        document
          .querySelector('[data-testid="separated-downloads"]')
          ?.scrollIntoView({behavior: 'smooth'});
      });
    });

    noteBtns.append(exportBtn, openStudioBtn);
    manualNote.append(noteTitle, noteBody, noteBtns);

    viewer.append(head, frame, captionBox, actions, manualNote);

    const studio = document.createElement('aside');
    studio.className = 'lx-studio-panel';

    const studioHead = document.createElement('div');
    studioHead.className = 'lx-studio-header';
    const titleMeta = document.createElement('div');
    const sTitle = document.createElement('h2');
    sTitle.className = 'lx-studio-title';
    sTitle.textContent = t.trailerStudioHeading;
    const totalBadge = document.createElement('div');
    totalBadge.className = 'lx-total-runtime';
    totalBadge.setAttribute('data-testid', 'trailer-total-duration');
    totalBadge.textContent = `${t.totalDurationLabel}: ${totalSec}s`;
    titleMeta.append(sTitle, totalBadge);

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'lx-mini-btn';
    resetBtn.textContent = t.resetSequenceBtn;
    resetBtn.addEventListener('click', () => {
      this.stopTrailerPlayback();
      this.state.trailerSlots = createDefaultTrailerSlots();
      this.state.trailerIndex = 0;
      this.proceduralStartMs = performance.now();
      this.render();
    });
    studioHead.append(titleMeta, resetBtn);

    const sHint = document.createElement('p');
    sHint.className = 'lx-muted';
    sHint.textContent = t.trailerStudioHint;

    const list = document.createElement('div');
    list.className = 'lx-slot-list';

    this.state.trailerSlots.forEach((item, index) => {
      const itemCopy = t.slotCopy[item.role];
      const card = document.createElement('div');
      card.className = `lx-slot-card${index === this.state.trailerIndex ? ' is-current' : ''}`;
      card.setAttribute('data-slot-id', item.id);

      const top = document.createElement('div');
      top.className = 'lx-slot-top';

      const selectBtn = document.createElement('button');
      selectBtn.type = 'button';
      selectBtn.className = 'lx-slot-select-btn';
      selectBtn.textContent = `#${index + 1} · ${itemCopy.title}`;
      selectBtn.addEventListener('click', () => {
        this.stopTrailerPlayback();
        this.state.trailerIndex = index;
        this.proceduralStartMs = performance.now();
        this.render();
      });

      const status = document.createElement('span');
      status.className = 'lx-slot-status';
      status.textContent =
        item.mediaKind === 'image'
          ? t.statusUploadedPhoto
          : item.mediaKind === 'video'
            ? t.statusUploadedVideo
            : t.statusProcedural;

      top.append(selectBtn, status);

      // Explicit duration + transition controls per slot
      const timingRow = document.createElement('div');
      timingRow.className = 'lx-slot-timing-row';

      const durWrap = document.createElement('label');
      durWrap.className = 'lx-inline-field';
      const durText = document.createElement('span');
      durText.textContent = t.durationLabel;
      const durInput = document.createElement('input');
      durInput.type = 'number';
      durInput.min = '0.5';
      durInput.max = '3600';
      durInput.step = '0.5';
      durInput.className = 'lx-num-input';
      durInput.value = String(item.durationSec);
      durInput.setAttribute('data-testid', `slot-duration-${item.id}`);
      durInput.setAttribute(
        'aria-label',
        `${t.durationLabel} ${itemCopy.title}`,
      );
      durInput.addEventListener('change', () => {
        const parsed = parseFloat(durInput.value);
        if (Number.isFinite(parsed)) {
          this.state.trailerSlots = updateSlotDuration(
            this.state.trailerSlots,
            item.id,
            parsed,
          );
          this.render();
        }
      });
      durWrap.append(durText, durInput);

      const transWrap = document.createElement('label');
      transWrap.className = 'lx-inline-field';
      const transText = document.createElement('span');
      transText.textContent = t.transitionLabel;
      const transSelect = document.createElement('select');
      transSelect.className = 'lx-mini-select';
      transSelect.setAttribute('data-testid', `slot-transition-${item.id}`);
      transSelect.setAttribute(
        'aria-label',
        `${t.transitionLabel} ${itemCopy.title}`,
      );
      for (const tr of TRANSITION_TYPES) {
        const opt = document.createElement('option');
        opt.value = tr;
        opt.textContent = t.transitionNames[tr];
        opt.selected = item.transition === tr;
        transSelect.appendChild(opt);
      }
      transSelect.addEventListener('change', () => {
        this.state.trailerSlots = updateSlotTransition(
          this.state.trailerSlots,
          item.id,
          transSelect.value as TransitionType,
        );
        this.render();
      });
      transWrap.append(transText, transSelect);

      timingRow.append(durWrap, transWrap);

      if (item.naturalDurationSec) {
        const natNote = document.createElement('div');
        natNote.className = 'lx-natural-badge';
        natNote.textContent = `${t.naturalDurationTag}: ${item.naturalDurationSec}s`;
        timingRow.appendChild(natNote);
      }

      const tools = document.createElement('div');
      tools.className = 'lx-slot-tools';

      const fileLabel = document.createElement('label');
      fileLabel.className = 'lx-file-label';
      fileLabel.textContent = item.fileName
        ? `${t.uploadSlotBtn}: ${item.fileName.slice(0, 18)}`
        : t.uploadSlotBtn;
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.jpg,.jpeg,.png,.webp,.mp4,.webm,image/*,video/*';
      input.className = 'lx-file-input';
      input.setAttribute(
        'aria-label',
        `${t.uploadSlotBtn} ${itemCopy.title}`,
      );
      input.addEventListener('change', () => {
        const file = input.files?.[0];
        if (file) void this.handleSlotUpload(item.id, file);
      });
      fileLabel.appendChild(input);

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'lx-mini-btn';
      upBtn.textContent = `↑ ${t.moveUpBtn}`;
      upBtn.ariaLabel = `${t.moveUpBtn} ${itemCopy.title}`;
      upBtn.disabled = index === 0;
      upBtn.addEventListener('click', () => {
        this.state.trailerSlots = reorderTrailerSlot(
          this.state.trailerSlots,
          index,
          'up',
        );
        if (this.state.trailerIndex === index) {
          this.state.trailerIndex = index - 1;
        }
        this.render();
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'lx-mini-btn';
      downBtn.textContent = `↓ ${t.moveDownBtn}`;
      downBtn.ariaLabel = `${t.moveDownBtn} ${itemCopy.title}`;
      downBtn.disabled = index === this.state.trailerSlots.length - 1;
      downBtn.addEventListener('click', () => {
        this.state.trailerSlots = reorderTrailerSlot(
          this.state.trailerSlots,
          index,
          'down',
        );
        if (this.state.trailerIndex === index) {
          this.state.trailerIndex = index + 1;
        }
        this.render();
      });

      tools.append(fileLabel, upBtn, downBtn);
      if (item.mediaKind !== 'procedural') {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'lx-mini-btn';
        clearBtn.textContent = '×';
        clearBtn.setAttribute('aria-label', `Clear ${itemCopy.title}`);
        clearBtn.addEventListener('click', () => {
          this.state.trailerSlots = clearSlotMedia(
            this.state.trailerSlots,
            item.id,
          );
          this.render();
        });
        tools.appendChild(clearBtn);
      }

      card.append(top, timingRow, tools);
      list.appendChild(card);
    });

    studio.append(studioHead, sHint, list);
    shell.append(viewer, studio);
    return shell;
  }

  private buildExpressionDrawer(
    t: (typeof UI_TRANSLATIONS)['id'],
  ): HTMLElement {
    const lang = this.state.language;
    const drawer = document.createElement('section');
    drawer.className = 'lx-expression-drawer';
    drawer.setAttribute('data-testid', 'expression-drawer');
    drawer.setAttribute('aria-label', t.expressionsTitle);

    const head = document.createElement('div');
    head.className = 'lx-expression-head';
    const titleWrap = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'lx-expression-title';
    title.textContent = t.expressionsTitle;
    const sub = document.createElement('p');
    sub.className = 'lx-muted';
    sub.textContent = t.expressionsSubtitle;
    titleWrap.append(title, sub);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lx-mini-btn';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close expression guide');
    closeBtn.addEventListener('click', () => {
      this.state.expressionDrawerOpen = false;
      this.render();
    });
    head.append(titleWrap, closeBtn);

    const grid = document.createElement('div');
    grid.className = 'lx-expression-grid';

    for (const charId of EXPRESSION_CARD_CAST) {
      const profile = CHARACTERS[charId];
      const spec = CHARACTER_VISUAL_SPECS[charId];
      const activeExpr = this.state.characterExpressions[charId] ?? 'santai';

      const card = document.createElement('article');
      card.className = 'lx-char-card';
      card.setAttribute('data-char-card', charId);

      const top = document.createElement('div');
      top.className = 'lx-char-card-top';
      const portrait = this.createPortraitImage(
        charId,
        'lx-char-thumb',
        `${profile.displayName} (${spec.nickname})`,
      );
      const info = document.createElement('div');
      info.className = 'lx-char-info';
      const name = document.createElement('div');
      name.className = 'lx-char-name';
      name.textContent = profile.displayName;
      const styleTag = document.createElement('div');
      styleTag.className = 'lx-char-style';
      styleTag.textContent = `${spec.nickname} · ${spec.artStyle[lang]}`;
      info.append(name, styleTag);
      top.append(portrait, info);

      const exprRow = document.createElement('div');
      exprRow.className = 'lx-expr-btn-row';
      for (const expr of EXPRESSION_ORDER) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `lx-expr-btn${activeExpr === expr ? ' is-active' : ''}`;
        btn.textContent = EXPRESSION_LABELS[expr][lang];
        btn.setAttribute('data-expr', expr);
        btn.addEventListener('click', () => {
          this.state.characterExpressions[charId] = expr;
          this.scene.setCharacterExpression(charId, expr, lang);
          this.render();
        });
        exprRow.appendChild(btn);
      }

      const caption = document.createElement('p');
      caption.className = 'lx-char-caption';
      caption.textContent = spec.expressionCaptions[activeExpr][lang];

      card.append(top, exprRow, caption);
      grid.appendChild(card);
    }

    drawer.append(head, grid);
    return drawer;
  }

  private buildClassroomOverlay(t: (typeof UI_TRANSLATIONS)['id']): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'lx-classroom-overlay';

    const beats = this.state.activeBeats;
    const beat = beats[this.state.dialogueIndex] ?? beats[0];
    const lang = this.state.language;
    const speaker = CHARACTERS[beat.speaker];
    const linkedAi =
      AI_SPECIALISTS.find((s) => s.id === beat.specialistId) ??
      AI_SPECIALISTS[0];

    const topZone = document.createElement('div');
    topZone.className = 'lx-top-zone';
    if (this.state.nameplateFlashActive && speaker.formalNameplate) {
      const toast = document.createElement('div');
      toast.className = 'lx-nameplate-toast';
      toast.setAttribute('data-testid', 'brief-nameplate');
      const lbl = document.createElement('div');
      lbl.className = 'lx-nameplate-label';
      lbl.textContent = 'Papan Nama Sekilas';
      const title = document.createElement('div');
      title.className = 'lx-nameplate-title';
      title.textContent = speaker.formalNameplate;
      toast.append(lbl, title);
      topZone.appendChild(toast);
    }

    if (this.state.expressionDrawerOpen) {
      topZone.appendChild(this.buildExpressionDrawer(t));
    }

    const dockWrap = document.createElement('div');
    dockWrap.className = 'lx-dock-wrap';

    const dockControls = document.createElement('div');
    dockControls.className = 'lx-dock-controls';

    const exprBtn = document.createElement('button');
    exprBtn.type = 'button';
    exprBtn.className = `lx-dock-toggle${this.state.expressionDrawerOpen ? ' is-active' : ''}`;
    exprBtn.setAttribute('data-testid', 'toggle-expressions');
    exprBtn.textContent = t.expressionsBtn;
    exprBtn.addEventListener('click', () => {
      this.state.expressionDrawerOpen = !this.state.expressionDrawerOpen;
      this.render();
    });

    if (this.state.customEpisodeTitle) {
      const resetEpBtn = document.createElement('button');
      resetEpBtn.type = 'button';
      resetEpBtn.className = 'lx-dock-toggle';
      resetEpBtn.textContent = `${t.customEpisodeBadge} · ${t.resetDefaultEpisode}`;
      resetEpBtn.addEventListener('click', () =>
        this.handleResetDefaultEpisode(),
      );
      dockControls.appendChild(resetEpBtn);
    }

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'lx-dock-toggle';
    toggleBtn.textContent = this.state.hudCollapsed ? t.showHud : t.hideHud;
    toggleBtn.addEventListener('click', () => {
      this.state.hudCollapsed = !this.state.hudCollapsed;
      this.render();
    });

    dockControls.append(exprBtn, toggleBtn);

    const dock = document.createElement('section');
    dock.className = `lx-dialogue-dock${this.state.hudCollapsed ? ' is-collapsed' : ''}`;
    dock.setAttribute('aria-label', t.classroomTitle);

    const meta = document.createElement('div');
    meta.className = 'lx-dialogue-meta';

    const speakerPill = document.createElement('div');
    speakerPill.className = 'lx-speaker-pill';
    const thumb = this.createPortraitImage(
      beat.speaker,
      'lx-speaker-avatar',
      speaker.displayName,
    );
    const dot = document.createElement('span');
    dot.className = 'lx-speaker-dot';
    dot.style.backgroundColor = speaker.accentColor;
    const sName = document.createElement('span');
    sName.className = 'lx-speaker-name';
    sName.textContent = speaker.displayName;
    const sRole = document.createElement('span');
    sRole.className = 'lx-speaker-role';
    sRole.textContent = `· ${linkedAi.code} ${linkedAi.name} (${linkedAi.role[lang]})`;
    speakerPill.append(thumb, dot, sName, sRole);

    const counter = document.createElement('span');
    counter.className = 'lx-beat-counter';
    counter.textContent = `${beat.topicTag[lang]} · ${this.state.dialogueIndex + 1}/${beats.length}`;
    meta.append(speakerPill, counter);

    const text = document.createElement('p');
    text.className = `lx-dialogue-text${beat.isFinalWarning ? ' is-warning' : ''}`;
    text.textContent = beat.line[lang];

    dock.append(meta, text);

    if (beat.choices && beat.choices.length > 0) {
      const choicesRow = document.createElement('div');
      choicesRow.className = 'lx-choices-row';
      for (const ch of beat.choices) {
        const cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.className = 'lx-choice-btn';
        cBtn.textContent = ch.label[lang];
        cBtn.addEventListener('click', () => {
          this.state.selectedChoiceReply = {
            speaker: ch.replySpeaker,
            text: ch.replyText[lang],
            specialistId: ch.specialistId,
          };
          this.syncSceneState();
          this.render();
        });
        choicesRow.appendChild(cBtn);
      }
      dock.appendChild(choicesRow);
    }

    if (this.state.selectedChoiceReply) {
      const replySpeaker = CHARACTERS[this.state.selectedChoiceReply.speaker];
      const replyBox = document.createElement('div');
      replyBox.className = 'lx-reply-box';
      replyBox.textContent = `${replySpeaker.displayName}: ${this.state.selectedChoiceReply.text}`;
      dock.appendChild(replyBox);
    }

    const latestConsult = this.state.consultationLog[0];
    if (
      latestConsult &&
      latestConsult.id !== 'seed-consult' &&
      this.state.dialogueIndex > 0
    ) {
      const replyBox = document.createElement('div');
      replyBox.className = 'lx-reply-box';
      replyBox.textContent = `${latestConsult.ainunSynthesis} | ${latestConsult.yoonaFiscalNote}`;
      dock.appendChild(replyBox);
    }

    const footer = document.createElement('div');
    footer.className = 'lx-dock-footer';

    const askForm = document.createElement('form');
    askForm.className = 'lx-ask-form';
    const askInput = document.createElement('input');
    askInput.type = 'text';
    askInput.className = 'lx-input';
    askInput.placeholder = t.askAinunPlaceholder;
    askInput.setAttribute('aria-label', t.askAinunPlaceholder);
    const askBtn = document.createElement('button');
    askBtn.type = 'submit';
    askBtn.className = 'lx-btn-secondary';
    askBtn.textContent = t.askAinunBtn;
    askForm.append(askInput, askBtn);
    askForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleAskAinun(askInput.value);
    });

    const navBtns = document.createElement('div');
    navBtns.className = 'lx-btn-row';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lx-btn-secondary';
    prevBtn.textContent = t.prevBeat;
    prevBtn.disabled = this.state.dialogueIndex === 0;
    prevBtn.addEventListener('click', () => this.stepDialogue(-1));

    const closingBtn = document.createElement('button');
    closingBtn.type = 'button';
    closingBtn.className = 'lx-btn-secondary';
    closingBtn.textContent = t.jumpClosing;
    closingBtn.addEventListener('click', () =>
      this.jumpToBeat(Math.max(0, beats.length - 2)),
    );

    const isLast = this.state.dialogueIndex >= beats.length - 1;
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lx-btn-primary';
    nextBtn.textContent = isLast ? t.restartClass : t.nextBeat;
    nextBtn.addEventListener('click', () => {
      if (isLast) this.jumpToBeat(0);
      else this.stepDialogue(1);
    });

    navBtns.append(prevBtn, closingBtn, nextBtn);
    footer.append(askForm, navBtns);
    dock.appendChild(footer);

    dockWrap.append(dockControls, dock);
    wrap.append(topZone, dockWrap);
    return wrap;
  }

  private buildSuperbrainView(t: (typeof UI_TRANSLATIONS)['id']): HTMLElement {
    const shell = document.createElement('section');
    shell.className = 'lx-superbrain-shell';
    shell.setAttribute('aria-label', t.superbrainTitle);

    const lang = this.state.language;
    const header = document.createElement('div');
    header.className = 'lx-superbrain-head';

    const titleBlock = document.createElement('div');
    const h1 = document.createElement('h1');
    h1.className = 'lx-h1';
    h1.textContent = t.superbrainTitle;
    const sub = document.createElement('p');
    sub.className = 'lx-muted';
    sub.textContent = t.superbrainSubtitle;
    titleBlock.append(h1, sub);

    const subTabs = document.createElement('div');
    subTabs.className = 'lx-nav';

    const matrixBtn = document.createElement('button');
    matrixBtn.type = 'button';
    matrixBtn.className = `lx-tab-btn${this.state.superbrainTab === 'matrix' ? ' is-active' : ''}`;
    matrixBtn.setAttribute('data-testid', 'subtab-matrix');
    matrixBtn.textContent = t.matrixTabBtn;
    matrixBtn.addEventListener('click', () => {
      this.state.superbrainTab = 'matrix';
      this.render();
    });

    const studioBtn = document.createElement('button');
    studioBtn.type = 'button';
    studioBtn.className = `lx-tab-btn${this.state.superbrainTab === 'studio' ? ' is-active' : ''}`;
    studioBtn.setAttribute('data-testid', 'subtab-studio');
    studioBtn.textContent = t.studioTabBtn;
    studioBtn.addEventListener('click', () => {
      this.state.superbrainTab = 'studio';
      this.render();
    });

    subTabs.append(matrixBtn, studioBtn);
    header.append(titleBlock, subTabs);

    const leads = document.createElement('div');
    leads.className = 'lx-core-leads';
    for (const sp of AI_SPECIALISTS.slice(0, 2)) {
      const charId: CharacterId =
        sp.id === 'teteh-yoona' ? 'teteh_yoona' : 'ainun';
      const customAvatar = this.state.specialistAvatars[sp.id];
      const card = document.createElement('article');
      card.className = `lx-lead-card${sp.id === 'teteh-yoona' ? ' is-yoona' : ''}`;

      let thumb: HTMLElement;
      if (customAvatar) {
        const img = document.createElement('img');
        img.src = customAvatar.url;
        img.alt = sp.name;
        img.className = 'lx-lead-thumb';
        img.setAttribute('referrerpolicy', 'no-referrer');
        thumb = img;
      } else {
        thumb = this.createPortraitImage(charId, 'lx-lead-thumb', sp.name);
      }

      const copy = document.createElement('div');
      copy.className = 'lx-lead-copy';
      const badge = document.createElement('span');
      badge.className = 'lx-eyebrow';
      badge.textContent = `${sp.code} · ${sp.role[lang]}`;
      const title = document.createElement('div');
      title.className = 'lx-sp-name';
      title.textContent = `${sp.name} (${sp.assignedCharacter})`;
      const desc = document.createElement('p');
      desc.className = 'lx-muted';
      desc.textContent = sp.specialtySummary[lang];
      copy.append(badge, title, desc);
      card.append(thumb, copy);
      leads.appendChild(card);
    }

    shell.append(header, leads);

    if (this.state.superbrainTab === 'studio') {
      shell.appendChild(this.buildStudioWorkspace(t));
      return shell;
    }

    const consultForm = document.createElement('form');
    consultForm.className = 'lx-ask-form';
    const consultInput = document.createElement('input');
    consultInput.type = 'text';
    consultInput.className = 'lx-input';
    consultInput.placeholder = t.askAinunPlaceholder;
    consultInput.setAttribute('aria-label', t.askAinunPlaceholder);
    const consultBtn = document.createElement('button');
    consultBtn.type = 'submit';
    consultBtn.className = 'lx-btn-primary';
    consultBtn.textContent = t.askAinunBtn;
    consultForm.append(consultInput, consultBtn);
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleAskAinun(consultInput.value);
    });

    const latest = this.state.consultationLog[0];
    const consultBox = document.createElement('div');
    consultBox.className = 'lx-consult-card';
    consultBox.innerHTML = `<strong>Ainun:</strong> ${latest.ainunSynthesis}<br><strong>Teteh Yoona:</strong> ${latest.yoonaFiscalNote}`;

    const filterBar = document.createElement('div');
    filterBar.className = 'lx-filter-bar';

    const divisionTabs = document.createElement('div');
    divisionTabs.className = 'lx-nav';
    const divisions: Array<{
      id: 'all' | AiSpecialist['division'];
      label: string;
    }> = [
      {id: 'all', label: t.filterAll},
      {id: 'orchestrator', label: t.filterOrchestrator},
      {id: 'finance', label: t.filterFinance},
      {id: 'civic', label: t.filterCivic},
      {id: 'media', label: t.filterMedia},
      {id: 'tech', label: t.filterTech},
      {id: 'field', label: t.filterField},
    ];
    for (const d of divisions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-tab-btn${this.state.superbrainFilter === d.id ? ' is-active' : ''}`;
      btn.textContent = d.label;
      btn.addEventListener('click', () => {
        this.state.superbrainFilter = d.id;
        this.render();
      });
      divisionTabs.appendChild(btn);
    }

    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'lx-input lx-search-input';
    searchInput.placeholder = t.searchPlaceholder;
    searchInput.value = this.state.superbrainQuery;
    searchInput.setAttribute('aria-label', t.searchPlaceholder);
    searchInput.addEventListener('input', () => {
      this.state.superbrainQuery = searchInput.value;
      this.renderSpecialistGridOnly(grid, t);
    });

    filterBar.append(divisionTabs, searchInput);

    const grid = document.createElement('div');
    grid.className = 'lx-specialist-grid';
    grid.setAttribute('data-testid', 'specialist-grid');
    this.renderSpecialistGridOnly(grid, t);

    shell.append(consultForm, consultBox, filterBar, grid);
    return shell;
  }

  private buildSeparatedDownloads(
    t: (typeof UI_TRANSLATIONS)['id'],
  ): HTMLElement {
    const downloadsGrid = document.createElement('div');
    downloadsGrid.className = 'lx-downloads-grid';
    downloadsGrid.setAttribute('data-testid', 'separated-downloads');

    // SECTION A: Video Download (Format + Resolution + Render Progress)
    const videoCard = document.createElement('section');
    videoCard.className = 'lx-download-card';
    videoCard.setAttribute('data-testid', 'video-download-section');

    const vTitle = document.createElement('h2');
    vTitle.className = 'lx-studio-title';
    vTitle.textContent = t.videoDownloadHeading;
    const vSub = document.createElement('p');
    vSub.className = 'lx-muted';
    vSub.textContent = t.videoDownloadSubtitle;

    // Render Scope selector
    const scopeGroup = document.createElement('div');
    scopeGroup.className = 'lx-field-group';
    const scopeLbl = document.createElement('span');
    scopeLbl.className = 'lx-field-label';
    scopeLbl.textContent = t.videoSourceLabel;
    const scopeRow = document.createElement('div');
    scopeRow.className = 'lx-btn-row';
    const sources: Array<{id: VideoExportSource; label: string}> = [
      {id: 'trailer', label: t.videoSourceTrailer},
      {id: 'combined', label: t.videoSourceCombined},
    ];
    for (const src of sources) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-mini-btn${this.state.videoExportSource === src.id ? ' is-active' : ''}`;
      btn.textContent = src.label;
      btn.disabled = this.state.videoRendering;
      btn.addEventListener('click', () => {
        this.state.videoExportSource = src.id;
        this.render();
      });
      scopeRow.appendChild(btn);
    }
    scopeGroup.append(scopeLbl, scopeRow);

    // Format + Resolution selectors
    const fmtResRow = document.createElement('div');
    fmtResRow.className = 'lx-studio-options-row';

    const fmtGroup = document.createElement('div');
    fmtGroup.className = 'lx-field-group';
    const fmtLbl = document.createElement('span');
    fmtLbl.className = 'lx-field-label';
    fmtLbl.textContent = t.videoFormatLabel;
    const fmtRow = document.createElement('div');
    fmtRow.className = 'lx-btn-row';
    const formats: VideoExportFormat[] = ['mp4', 'webm', 'mov'];
    for (const fmt of formats) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-mini-btn${this.state.videoExportFormat === fmt ? ' is-active' : ''}`;
      btn.setAttribute('data-testid', `format-${fmt}`);
      btn.textContent = fmt.toUpperCase();
      btn.disabled = this.state.videoRendering;
      btn.addEventListener('click', () => {
        this.state.videoExportFormat = fmt;
        this.render();
      });
      fmtRow.appendChild(btn);
    }
    fmtGroup.append(fmtLbl, fmtRow);

    const resGroup = document.createElement('div');
    resGroup.className = 'lx-field-group';
    const resLbl = document.createElement('span');
    resLbl.className = 'lx-field-label';
    resLbl.textContent = t.videoResolutionLabel;
    const resRow = document.createElement('div');
    resRow.className = 'lx-btn-row';
    const resolutions: VideoResolution[] = ['720p', '1080p', '4k'];
    for (const res of resolutions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-mini-btn${this.state.videoExportResolution === res ? ' is-active' : ''}`;
      btn.setAttribute('data-testid', `res-${res}`);
      btn.textContent = VIDEO_RESOLUTIONS[res].label;
      btn.disabled = this.state.videoRendering;
      btn.addEventListener('click', () => {
        this.state.videoExportResolution = res;
        this.render();
      });
      resRow.appendChild(btn);
    }
    resGroup.append(resLbl, resRow);

    fmtResRow.append(fmtGroup, resGroup);

    // Honest browser encoder technical note
    const assessment = assessFormatSupport(
      this.state.videoExportFormat,
      (mime) =>
        typeof MediaRecorder !== 'undefined' &&
        MediaRecorder.isTypeSupported(mime),
    );
    const noteBox = document.createElement('div');
    noteBox.className = 'lx-encoder-note';
    noteBox.setAttribute('data-testid', 'video-format-note');
    noteBox.textContent = t.videoNotes[assessment.noteKey];

    // Render Progress indicator
    const progressWrap = document.createElement('div');
    progressWrap.className = 'lx-progress-wrap';
    progressWrap.setAttribute('data-testid', 'video-render-progress');

    const progressTrack = document.createElement('div');
    progressTrack.className = 'lx-progress-track';
    const progressFill = document.createElement('div');
    progressFill.className = 'lx-progress-fill';
    progressFill.setAttribute('data-testid', 'video-progress-fill');
    progressFill.style.width = `${this.state.videoRenderProgress}%`;
    progressTrack.appendChild(progressFill);

    const progressText = document.createElement('div');
    progressText.className = 'lx-progress-text';
    progressText.setAttribute('data-testid', 'video-progress-text');
    progressText.textContent = this.state.videoRendering
      ? `${this.state.videoRenderProgress}% · ${this.state.videoRenderStageLabel}`
      : this.state.videoRenderProgress === 100
        ? `100% · ${t.videoDoneLabel}`
        : `0% · ${VIDEO_RESOLUTIONS[this.state.videoExportResolution].label} (${assessment.actualExtension.toUpperCase()})`;

    progressWrap.append(progressTrack, progressText);

    // Render / Download actions
    const vActions = document.createElement('div');
    vActions.className = 'lx-btn-row';

    const renderBtn = document.createElement('button');
    renderBtn.type = 'button';
    renderBtn.className = 'lx-btn-primary';
    renderBtn.setAttribute('data-testid', 'download-video-btn');
    renderBtn.disabled = this.state.videoRendering;
    renderBtn.textContent = this.state.videoRendering
      ? t.videoRenderingBtn
      : t.videoRenderBtn;
    renderBtn.addEventListener('click', () => {
      void this.handleRenderAndDownloadVideo();
    });
    vActions.appendChild(renderBtn);

    if (this.state.videoRendering) {
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'lx-btn-secondary';
      cancelBtn.setAttribute('data-testid', 'cancel-video-btn');
      cancelBtn.textContent = t.videoCancelBtn;
      cancelBtn.addEventListener('click', () => this.handleCancelVideoRender());
      vActions.appendChild(cancelBtn);
    }

    if (
      this.state.lastRenderedVideoUrl &&
      this.state.lastRenderedFileName &&
      !this.state.videoRendering
    ) {
      const dlLink = document.createElement('a');
      dlLink.href = this.state.lastRenderedVideoUrl;
      dlLink.download = this.state.lastRenderedFileName;
      dlLink.className = 'lx-mini-btn';
      dlLink.setAttribute('data-testid', 'video-redownload-link');
      dlLink.textContent = `${t.videoReadyLink} (${this.state.lastRenderedFileName})`;
      vActions.appendChild(dlLink);
    }

    if (this.state.videoRenderNotice) {
      const statusMsg = document.createElement('p');
      statusMsg.className = 'lx-muted';
      statusMsg.textContent = this.state.videoRenderNotice;
      videoCard.append(
        vTitle,
        vSub,
        scopeGroup,
        fmtResRow,
        noteBox,
        progressWrap,
        vActions,
        statusMsg,
      );
    } else {
      videoCard.append(
        vTitle,
        vSub,
        scopeGroup,
        fmtResRow,
        noteBox,
        progressWrap,
        vActions,
      );
    }

    // SECTION B: Separated Script, Storyboard & Prompt Package Download
    const packageCard = document.createElement('section');
    packageCard.className = 'lx-download-card';
    packageCard.setAttribute('data-testid', 'package-download-section');

    const pTitle = document.createElement('h2');
    pTitle.className = 'lx-studio-title';
    pTitle.textContent = t.packageDownloadHeading;
    const pSub = document.createElement('p');
    pSub.className = 'lx-muted';
    pSub.textContent = t.packageDownloadSubtitle;

    const totalSec = computeTotalSequenceDuration(this.state.trailerSlots);
    const ep = this.state.generatedEpisode;
    const metaList = document.createElement('div');
    metaList.className = 'lx-package-meta';
    metaList.textContent = `${this.state.trailerSlots.length} Sequence (${totalSec}s) · ${ep?.beats.length ?? 0} Dialog · ${ep?.scenes.length ?? 0} Storyboard Prompts`;

    const pActions = document.createElement('div');
    pActions.className = 'lx-btn-row';

    const jsonBtn = document.createElement('button');
    jsonBtn.type = 'button';
    jsonBtn.className = 'lx-btn-primary';
    jsonBtn.setAttribute('data-testid', 'download-package-json');
    jsonBtn.textContent = t.downloadJsonBtn;
    jsonBtn.addEventListener('click', () => this.handleDownloadPackage('json'));

    const txtBtn = document.createElement('button');
    txtBtn.type = 'button';
    txtBtn.className = 'lx-btn-secondary';
    txtBtn.setAttribute('data-testid', 'download-package-txt');
    txtBtn.textContent = t.downloadTxtBtn;
    txtBtn.addEventListener('click', () => this.handleDownloadPackage('txt'));

    pActions.append(jsonBtn, txtBtn);
    packageCard.append(pTitle, pSub, metaList, pActions);

    downloadsGrid.append(videoCard, packageCard);
    return downloadsGrid;
  }

  private buildStudioWorkspace(t: (typeof UI_TRANSLATIONS)['id']): HTMLElement {
    const lang = this.state.language;
    const workspace = document.createElement('div');
    workspace.className = 'lx-studio-workspace';
    workspace.setAttribute('data-testid', 'studio-workspace');

    const benchmark = document.createElement('div');
    benchmark.className = 'lx-benchmark-card';
    const bText = document.createElement('div');
    bText.className = 'lx-benchmark-copy';
    const bTitle = document.createElement('div');
    bTitle.className = 'lx-studio-title';
    bTitle.textContent = t.studioTitle;
    const bDesc = document.createElement('p');
    bDesc.className = 'lx-muted';
    bDesc.textContent = VISUAL_STYLE_ANCHOR_TEXT[lang];
    bText.append(bTitle, bDesc);

    const swatchRow = document.createElement('div');
    swatchRow.className = 'lx-swatch-row';
    for (const sw of VISUAL_STYLE_PALETTE) {
      const chip = document.createElement('div');
      chip.className = 'lx-swatch-item';
      const box = document.createElement('span');
      box.className = 'lx-swatch-box';
      box.style.backgroundColor = sw.hex;
      const lbl = document.createElement('span');
      lbl.className = 'lx-swatch-label';
      lbl.textContent = `${sw.name} (${sw.hex})`;
      chip.append(box, lbl);
      swatchRow.appendChild(chip);
    }
    benchmark.append(bText, swatchRow);

    const form = document.createElement('form');
    form.className = 'lx-studio-form';
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleGenerateStudioEpisode();
    });

    const topicGroup = document.createElement('div');
    topicGroup.className = 'lx-field-group';
    const topicLbl = document.createElement('label');
    topicLbl.className = 'lx-field-label';
    topicLbl.textContent = t.studioTopicLabel;
    const topicInput = document.createElement('input');
    topicInput.type = 'text';
    topicInput.className = 'lx-input';
    topicInput.value = this.state.studioTopic;
    topicInput.placeholder = t.studioTopicPlaceholder;
    topicInput.setAttribute('data-testid', 'studio-topic-input');
    topicInput.addEventListener('input', () => {
      this.state.studioTopic = topicInput.value;
    });

    const presetRow = document.createElement('div');
    presetRow.className = 'lx-btn-row';
    for (const preset of STUDIO_TOPIC_PRESETS) {
      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = `lx-mini-btn${this.state.studioTopic === preset.label[lang] ? ' is-active' : ''}`;
      pBtn.textContent = preset.label[lang];
      pBtn.addEventListener('click', () => {
        this.state.studioTopic = preset.label[lang];
        this.handleGenerateStudioEpisode();
      });
      presetRow.appendChild(pBtn);
    }
    topicGroup.append(topicLbl, topicInput, presetRow);

    const optionsRow = document.createElement('div');
    optionsRow.className = 'lx-studio-options-row';

    const toneWrap = document.createElement('div');
    toneWrap.className = 'lx-field-group';
    const toneLbl = document.createElement('span');
    toneLbl.className = 'lx-field-label';
    toneLbl.textContent = t.studioToneLabel;
    const toneBtns = document.createElement('div');
    toneBtns.className = 'lx-btn-row';
    const tones: StudioTone[] = [
      'satir_santai',
      'kritis_data',
      'komedi_waspada',
    ];
    for (const tn of tones) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-mini-btn${this.state.studioTone === tn ? ' is-active' : ''}`;
      btn.textContent = t.toneLabels[tn];
      btn.addEventListener('click', () => {
        this.state.studioTone = tn;
        this.render();
      });
      toneBtns.appendChild(btn);
    }
    toneWrap.append(toneLbl, toneBtns);

    const countWrap = document.createElement('div');
    countWrap.className = 'lx-field-group';
    const countLbl = document.createElement('span');
    countLbl.className = 'lx-field-label';
    countLbl.textContent = t.studioScenesLabel;
    const countBtns = document.createElement('div');
    countBtns.className = 'lx-btn-row';
    for (const cnt of [5, 6, 7] as const) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lx-mini-btn${this.state.studioSceneCount === cnt ? ' is-active' : ''}`;
      btn.textContent = `${cnt}`;
      btn.addEventListener('click', () => {
        this.state.studioSceneCount = cnt;
        this.render();
      });
      countBtns.appendChild(btn);
    }
    countWrap.append(countLbl, countBtns);

    const actionWrap = document.createElement('div');
    actionWrap.className = 'lx-btn-row';
    const genBtn = document.createElement('button');
    genBtn.type = 'submit';
    genBtn.className = 'lx-btn-primary';
    genBtn.setAttribute('data-testid', 'studio-generate-btn');
    genBtn.textContent = t.studioGenerateBtn;

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'lx-btn-secondary';
    playBtn.setAttribute('data-testid', 'play-studio-episode');
    playBtn.textContent = t.studioPlayInClassBtn;
    playBtn.addEventListener('click', () =>
      this.handlePlayGeneratedEpisodeInClassroom(),
    );

    actionWrap.append(genBtn, playBtn);
    optionsRow.append(toneWrap, countWrap, actionWrap);
    form.append(topicGroup, optionsRow);

    workspace.append(benchmark, form, this.buildSeparatedDownloads(t));

    const ep = this.state.generatedEpisode;
    if (ep) {
      const output = document.createElement('div');
      output.className = 'lx-studio-output';

      const scriptPanel = document.createElement('div');
      scriptPanel.className = 'lx-studio-col';
      const scHeading = document.createElement('h2');
      scHeading.className = 'lx-studio-title';
      scHeading.textContent = `${t.studioScriptHeading} (${ep.beats.length})`;
      const scTeam = document.createElement('p');
      scTeam.className = 'lx-muted';
      scTeam.textContent = ep.specialistsUsed.join(' · ');

      const scriptList = document.createElement('div');
      scriptList.className = 'lx-script-list';
      ep.beats.forEach((beat, idx) => {
        const sp = CHARACTERS[beat.speaker];
        const expr = beat.expression ?? 'santai';
        const row = document.createElement('div');
        row.className = 'lx-script-row';
        const rowTop = document.createElement('div');
        rowTop.className = 'lx-slot-top';
        const who = document.createElement('span');
        who.className = 'lx-sp-name';
        who.textContent = `${idx + 1}. ${sp.displayName}`;
        const badge = document.createElement('span');
        badge.className = 'lx-slot-status';
        badge.textContent = EXPRESSION_LABELS[expr][lang];
        rowTop.append(who, badge);

        const body = document.createElement('p');
        body.className = `lx-muted${beat.isFinalWarning ? ' is-warning' : ''}`;
        body.textContent = beat.line[lang];
        row.append(rowTop, body);
        scriptList.appendChild(row);
      });
      scriptPanel.append(scHeading, scTeam, scriptList);

      const boardPanel = document.createElement('div');
      boardPanel.className = 'lx-studio-col';
      const sbHeading = document.createElement('h2');
      sbHeading.className = 'lx-studio-title';
      sbHeading.textContent = `${t.studioStoryboardHeading} (${ep.scenes.length})`;

      const sbGrid = document.createElement('div');
      sbGrid.className = 'lx-storyboard-grid';
      for (const scene of ep.scenes) {
        const card = document.createElement('article');
        card.className = 'lx-storyboard-card';
        card.setAttribute('data-scene-number', String(scene.sceneNumber));

        const cardHead = document.createElement('div');
        cardHead.className = 'lx-slot-top';
        const thumb = this.createPortraitImage(
          scene.speaker,
          'lx-speaker-avatar',
          CHARACTERS[scene.speaker].displayName,
        );
        const framing = document.createElement('div');
        framing.className = 'lx-slot-select-btn';
        framing.textContent = `#${scene.sceneNumber} · ${scene.shotFraming}`;

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'lx-mini-btn';
        const promptId = `prompt-${scene.sceneNumber}`;
        copyBtn.textContent =
          this.state.copiedPromptId === promptId
            ? t.studioCopiedLabel
            : t.studioCopyPromptBtn;
        copyBtn.addEventListener('click', () =>
          this.handleCopyPrompt(promptId, scene.visualPrompt),
        );

        const titleSide = document.createElement('div');
        titleSide.className = 'lx-speaker-pill';
        titleSide.append(thumb, framing);
        cardHead.append(titleSide, copyBtn);

        const promptBox = document.createElement('p');
        promptBox.className = 'lx-prompt-code';
        promptBox.textContent = scene.visualPrompt;

        card.append(cardHead, promptBox);
        sbGrid.appendChild(card);
      }
      boardPanel.append(sbHeading, sbGrid);

      output.append(scriptPanel, boardPanel);
      workspace.appendChild(output);
    }

    return workspace;
  }

  private renderSpecialistGridOnly(
    grid: HTMLElement,
    t: (typeof UI_TRANSLATIONS)['id'],
  ) {
    const lang = this.state.language;
    const filtered = filterSpecialists(
      AI_SPECIALISTS,
      this.state.superbrainFilter,
      this.state.superbrainQuery,
    );
    grid.replaceChildren();

    for (const sp of filtered) {
      const card = document.createElement('article');
      card.className = 'lx-sp-card';
      card.setAttribute('data-specialist-id', sp.id);

      const customAvatar = this.state.specialistAvatars[sp.id];
      const defaultCharPortrait =
        sp.id === 'ainun-orchestrator'
          ? CHARACTER_PORTRAIT_URLS.ainun
          : sp.id === 'teteh-yoona'
            ? CHARACTER_PORTRAIT_URLS.teteh_yoona
            : null;

      const top = document.createElement('div');
      top.className = 'lx-sp-top';

      const identity = document.createElement('div');
      identity.className = 'lx-sp-identity';

      if (customAvatar || defaultCharPortrait) {
        const avatarImg = document.createElement('img');
        avatarImg.src = customAvatar?.url ?? defaultCharPortrait!;
        avatarImg.alt = sp.name;
        avatarImg.className = 'lx-sp-avatar-img';
        avatarImg.setAttribute('referrerpolicy', 'no-referrer');
        identity.appendChild(avatarImg);
      } else {
        const badge = document.createElement('div');
        badge.className = 'lx-sp-avatar-badge';
        badge.style.backgroundColor = `${sp.accentColor}22`;
        badge.style.borderColor = sp.accentColor;
        badge.style.color = sp.accentColor;
        badge.setAttribute('data-testid', `specialist-placeholder-${sp.id}`);
        badge.textContent = getInitials(sp.name);
        identity.appendChild(badge);
      }

      const nameWrap = document.createElement('div');
      nameWrap.className = 'lx-sp-name-wrap';
      const name = document.createElement('span');
      name.className = 'lx-sp-name';
      name.textContent = sp.name;
      const statusHint = document.createElement('span');
      statusHint.className = 'lx-sp-avatar-tag';
      statusHint.textContent = customAvatar
        ? t.specialistCustomTag
        : defaultCharPortrait
          ? sp.code
          : t.specialistPlaceholderTag;
      nameWrap.append(name, statusHint);
      identity.appendChild(nameWrap);

      const code = document.createElement('span');
      code.className = 'lx-sp-code';
      code.style.backgroundColor = sp.accentColor;
      code.textContent = sp.code;
      top.append(identity, code);

      const role = document.createElement('div');
      role.className = 'lx-sp-role';
      role.textContent = sp.role[lang];

      const assigned = document.createElement('div');
      assigned.className = 'lx-sp-assigned';
      assigned.textContent = `${t.assignedToLabel}: ${sp.assignedCharacter}`;

      const summary = document.createElement('p');
      summary.className = 'lx-sp-summary';
      summary.textContent = sp.specialtySummary[lang];

      const uploadRow = document.createElement('div');
      uploadRow.className = 'lx-sp-avatar-actions';

      const uploadLabel = document.createElement('label');
      uploadLabel.className = 'lx-file-label lx-sp-upload-btn';
      uploadLabel.textContent = customAvatar
        ? t.specialistReplaceBtn
        : t.specialistUploadBtn;

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.jpg,.jpeg,.png,.webp,image/*';
      fileInput.className = 'lx-file-input';
      fileInput.setAttribute('data-testid', `specialist-upload-${sp.id}`);
      fileInput.setAttribute('aria-label', `${t.specialistUploadBtn} ${sp.name}`);
      fileInput.addEventListener('change', () => {
        const file = fileInput.files?.[0];
        if (file) this.handleSpecialistAvatarUpload(sp.id, file);
      });
      uploadLabel.appendChild(fileInput);
      uploadRow.appendChild(uploadLabel);

      if (customAvatar) {
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'lx-mini-btn';
        resetBtn.setAttribute('data-testid', `specialist-reset-${sp.id}`);
        resetBtn.textContent = t.specialistResetBtn;
        resetBtn.addEventListener('click', () =>
          this.handleSpecialistAvatarReset(sp.id),
        );
        uploadRow.appendChild(resetBtn);
      }

      card.append(top, role, assigned, summary, uploadRow);
      grid.appendChild(card);
    }
  }

  dispose() {
    this.stopTrailerPlayback();
    this.videoAbortController?.abort();
    if (this.nameplateTimeout !== null) window.clearTimeout(this.nameplateTimeout);
    if (this.noticeTimeout !== null) window.clearTimeout(this.noticeTimeout);
    if (this.copiedTimeout !== null) window.clearTimeout(this.copiedTimeout);
    if (this.proceduralAnimFrame !== null) {
      cancelAnimationFrame(this.proceduralAnimFrame);
    }
    this.mediaQuery.removeEventListener('change', this.handleSystemThemeChange);
    for (const url of this.objectUrls) {
      URL.revokeObjectURL(url);
    }
  }
}
