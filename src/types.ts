export type LanguageCode = 'id' | 'su' | 'en' | 'ar' | 'ru' | 'zh' | 'ja' | 'ko';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type ResolvedTheme = 'light' | 'dark';

export type ExperienceStage = 'trailer' | 'classroom' | 'superbrain';

export type CharacterId =
  | 'pak_idan'
  | 'asep_wacana'
  | 'kogoro_mouri'
  | 'kristoper_asnawi'
  | 'asep_sekelekton'
  | 'ainun'
  | 'teteh_yoona';

export type CharacterExpression =
  | 'santai'
  | 'satir'
  | 'serius'
  | 'kaget'
  | 'waspada';

export type StudioTone = 'satir_santai' | 'kritis_data' | 'komedi_waspada';

export type TransitionType = 'cut' | 'crossfade' | 'slide' | 'zoom';

export type VideoExportFormat = 'mp4' | 'webm' | 'mov';
export type VideoResolution = '720p' | '1080p' | '4k';
export type VideoExportSource = 'trailer' | 'combined';

export type TrailerSlotRole =
  | 'wapres_imagine'
  | 'jokowi_clip'
  | 'bahlil_clip'
  | 'wapres_return'
  | 'classroom_opening';

export interface TrailerSlot {
  id: string;
  role: TrailerSlotRole;
  order: number;
  mediaKind: 'procedural' | 'image' | 'video';
  mediaUrl?: string;
  fileName?: string;
  durationSec: number;
  naturalDurationSec?: number;
  transition: TransitionType;
  defaultMediaType: 'photo' | 'video' | 'scene';
}

export interface CharacterProfile {
  id: CharacterId;
  displayName: string;
  shortTitle: string;
  formalNameplate?: string;
  accentColor: string;
  badgeCode: string;
}

export interface CharacterVisualSpec {
  id: CharacterId;
  nickname: string;
  artStyle: Record<LanguageCode, string>;
  costumeNotes: Record<LanguageCode, string>;
  portraitUrl?: string;
  paletteHexes: readonly [string, string, string];
  expressionCaptions: Record<CharacterExpression, Record<LanguageCode, string>>;
}

export interface DialogueChoice {
  id: string;
  label: Record<LanguageCode, string>;
  replySpeaker: CharacterId;
  replyText: Record<LanguageCode, string>;
  specialistId: string;
}

export interface DialogueBeat {
  id: string;
  speaker: CharacterId;
  topicTag: Record<LanguageCode, string>;
  line: Record<LanguageCode, string>;
  specialistId: string;
  expression?: CharacterExpression;
  showBriefNameplate?: boolean;
  isClosingSignature?: boolean;
  isFinalWarning?: boolean;
  choices?: DialogueChoice[];
}

export interface AiSpecialist {
  id: string;
  index: number;
  code: string;
  name: string;
  division: 'orchestrator' | 'finance' | 'civic' | 'media' | 'tech' | 'field';
  role: Record<LanguageCode, string>;
  assignedCharacter: string;
  specialtySummary: Record<LanguageCode, string>;
  accentColor: string;
  isCoreLead?: boolean;
}

export interface StoryboardScene {
  sceneNumber: number;
  beatId: string;
  speaker: CharacterId;
  expression: CharacterExpression;
  shotFraming: string;
  backdropCue: string;
  dialogueLine: string;
  visualPrompt: string;
}

export interface GeneratedEpisode {
  id: string;
  title: string;
  topic: string;
  tone: StudioTone;
  language: LanguageCode;
  visualStyleAnchor: string;
  specialistsUsed: string[];
  beats: DialogueBeat[];
  scenes: StoryboardScene[];
}

export interface SpecialistAvatarOverride {
  url: string;
  fileName: string;
}

export interface AppState {
  stage: ExperienceStage;
  language: LanguageCode;
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  trailerIndex: number;
  trailerPlaying: boolean;
  trailerSlots: TrailerSlot[];
  dialogueIndex: number;
  activeBeats: readonly DialogueBeat[];
  customEpisodeTitle: string | null;
  selectedChoiceReply: {
    speaker: CharacterId;
    text: string;
    specialistId: string;
  } | null;
  nameplateFlashActive: boolean;
  characterExpressions: Record<CharacterId, CharacterExpression>;
  expressionDrawerOpen: boolean;
  superbrainTab: 'matrix' | 'studio';
  superbrainFilter: 'all' | AiSpecialist['division'];
  superbrainQuery: string;
  selectedSpecialistId: string;
  specialistAvatars: Record<string, SpecialistAvatarOverride>;
  studioTopic: string;
  studioTone: StudioTone;
  studioSceneCount: 5 | 6 | 7;
  generatedEpisode: GeneratedEpisode | null;
  copiedPromptId: string | null;
  videoExportFormat: VideoExportFormat;
  videoExportResolution: VideoResolution;
  videoExportSource: VideoExportSource;
  videoRendering: boolean;
  videoRenderProgress: number;
  videoRenderStageLabel: string;
  videoRenderNotice: string | null;
  lastRenderedVideoUrl: string | null;
  lastRenderedFileName: string | null;
  consultationLog: Array<{
    id: string;
    question: string;
    ainunSynthesis: string;
    specialistsUsed: string[];
    yoonaFiscalNote: string;
  }>;
  xrActive: boolean;
  hudCollapsed: boolean;
}
