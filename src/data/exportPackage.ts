import type {
  GeneratedEpisode,
  LanguageCode,
  TrailerSlot,
  VideoExportFormat,
  VideoResolution,
} from '../types';
import {VISUAL_STYLE_ANCHOR_TEXT, VISUAL_STYLE_PALETTE} from './characterSpecs';
import {CHARACTERS} from './dialogueScript';
import {computeTotalSequenceDuration} from './trailerSequence';
import {UI_TRANSLATIONS} from './translations';

export interface ResolutionSpec {
  id: VideoResolution;
  width: number;
  height: number;
  bitrateMbps: number;
  label: string;
}

export const VIDEO_RESOLUTIONS: Record<VideoResolution, ResolutionSpec> = {
  '720p': {
    id: '720p',
    width: 1280,
    height: 720,
    bitrateMbps: 4,
    label: 'HD 720p (1280×720)',
  },
  '1080p': {
    id: '1080p',
    width: 1920,
    height: 1080,
    bitrateMbps: 8,
    label: 'Full HD 1080p (1920×1080)',
  },
  '4k': {
    id: '4k',
    width: 3840,
    height: 2160,
    bitrateMbps: 18,
    label: '4K UHD (3840×2160)',
  },
};

export function getResolutionDimensions(
  resolution: VideoResolution,
): ResolutionSpec {
  return VIDEO_RESOLUTIONS[resolution];
}

export interface FormatSupportAssessment {
  requestedFormat: VideoExportFormat;
  actualExtension: 'mp4' | 'webm';
  mimeType: string;
  isExactContainerMatch: boolean;
  noteKey: 'webmNative' | 'mp4Native' | 'mp4FallbackWebm' | 'movTranscodeNote';
}

const MP4_MIME_CANDIDATES = [
  'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
  'video/mp4;codecs=avc1.42E01E',
  'video/mp4',
] as const;

const WEBM_MIME_CANDIDATES = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8',
  'video/webm',
] as const;

export function assessFormatSupport(
  requestedFormat: VideoExportFormat,
  isTypeSupported: (mime: string) => boolean,
): FormatSupportAssessment {
  const pick = (candidates: readonly string[]) =>
    candidates.find((c) => {
      try {
        return isTypeSupported(c);
      } catch {
        return false;
      }
    });

  const webmMime = pick(WEBM_MIME_CANDIDATES) ?? 'video/webm';
  const mp4Mime = pick(MP4_MIME_CANDIDATES);

  if (requestedFormat === 'webm') {
    return {
      requestedFormat,
      actualExtension: 'webm',
      mimeType: webmMime,
      isExactContainerMatch: true,
      noteKey: 'webmNative',
    };
  }

  if (requestedFormat === 'mp4') {
    if (mp4Mime) {
      return {
        requestedFormat,
        actualExtension: 'mp4',
        mimeType: mp4Mime,
        isExactContainerMatch: true,
        noteKey: 'mp4Native',
      };
    }
    return {
      requestedFormat,
      actualExtension: 'webm',
      mimeType: webmMime,
      isExactContainerMatch: false,
      noteKey: 'mp4FallbackWebm',
    };
  }

  // MOV QuickTime container is not natively muxed by browser MediaRecorder.
  if (mp4Mime) {
    return {
      requestedFormat,
      actualExtension: 'mp4',
      mimeType: mp4Mime,
      isExactContainerMatch: false,
      noteKey: 'movTranscodeNote',
    };
  }

  return {
    requestedFormat,
    actualExtension: 'webm',
    mimeType: webmMime,
    isExactContainerMatch: false,
    noteKey: 'movTranscodeNote',
  };
}

export interface ExportPackageData {
  platform: 'LYCEUM|IX';
  exportedAtIso: string;
  language: LanguageCode;
  visualBenchmark: {
    seriesName: string;
    styleGuide: string;
    palette: typeof VISUAL_STYLE_PALETTE;
  };
  trailerSequence: {
    title: 'Come Back Stronger';
    totalDurationSec: number;
    slots: Array<{
      order: number;
      id: string;
      role: TrailerSlot['role'];
      title: string;
      caption: string;
      quote: string;
      durationSec: number;
      naturalDurationSec?: number;
      transition: TrailerSlot['transition'];
      mediaSource: 'auto-animation' | 'optional-user-upload';
      fileName?: string;
    }>;
  };
  episode: {
    id: string;
    title: string;
    topic: string;
    tone: string;
    specialistsUsed: string[];
    dialogueScript: Array<{
      index: number;
      speakerId: string;
      speakerName: string;
      expression: string;
      topicTag: string;
      line: string;
    }>;
    storyboardPrompts: Array<{
      sceneNumber: number;
      speakerName: string;
      shotFraming: string;
      backdropCue: string;
      visualPrompt: string;
    }>;
  };
}

export function buildExportPackageData(params: {
  slots: readonly TrailerSlot[];
  episode: GeneratedEpisode;
  language: LanguageCode;
  exportedAtIso?: string;
}): ExportPackageData {
  const {slots, episode, language} = params;
  const t = UI_TRANSLATIONS[language];

  return {
    platform: 'LYCEUM|IX',
    exportedAtIso: params.exportedAtIso ?? new Date().toISOString(),
    language,
    visualBenchmark: {
      seriesName: 'Kelas Santai Pak Guru A Idan',
      styleGuide: VISUAL_STYLE_ANCHOR_TEXT[language],
      palette: VISUAL_STYLE_PALETTE,
    },
    trailerSequence: {
      title: 'Come Back Stronger',
      totalDurationSec: computeTotalSequenceDuration(slots),
      slots: slots.map((slot) => {
        const copy = t.slotCopy[slot.role];
        return {
          order: slot.order,
          id: slot.id,
          role: slot.role,
          title: copy.title,
          caption: copy.caption,
          quote: copy.quote,
          durationSec: slot.durationSec,
          naturalDurationSec: slot.naturalDurationSec,
          transition: slot.transition,
          mediaSource:
            slot.mediaKind === 'procedural'
              ? 'auto-animation'
              : 'optional-user-upload',
          fileName: slot.fileName,
        };
      }),
    },
    episode: {
      id: episode.id,
      title: episode.title,
      topic: episode.topic,
      tone: episode.tone,
      specialistsUsed: episode.specialistsUsed,
      dialogueScript: episode.beats.map((beat, idx) => ({
        index: idx + 1,
        speakerId: beat.speaker,
        speakerName: CHARACTERS[beat.speaker].displayName,
        expression: beat.expression ?? 'santai',
        topicTag: beat.topicTag[language],
        line: beat.line[language],
      })),
      storyboardPrompts: episode.scenes.map((sc) => ({
        sceneNumber: sc.sceneNumber,
        speakerName: CHARACTERS[sc.speaker].displayName,
        shotFraming: sc.shotFraming,
        backdropCue: sc.backdropCue,
        visualPrompt: sc.visualPrompt,
      })),
    },
  };
}

export function formatExportPackageTxt(data: ExportPackageData): string {
  const lines: string[] = [];
  lines.push('================================================================');
  lines.push(`LYCEUM|IX PRODUCTION PACKAGE — ${data.visualBenchmark.seriesName}`);
  lines.push(`Language: ${data.language.toUpperCase()} | Exported: ${data.exportedAtIso}`);
  lines.push('================================================================');
  lines.push('');
  lines.push('[1] VISUAL BENCHMARK & PALETTE');
  lines.push(data.visualBenchmark.styleGuide);
  lines.push(
    `Palette: ${data.visualBenchmark.palette.map((p) => `${p.name} (${p.hex})`).join(' · ')}`,
  );
  lines.push('');
  lines.push(
    `[2] OPENING TRAILER SEQUENCE — ${data.trailerSequence.title} (Total: ${data.trailerSequence.totalDurationSec}s)`,
  );
  for (const s of data.trailerSequence.slots) {
    lines.push(
      `  #${s.order} ${s.title} | Duration: ${s.durationSec}s | Transition: ${s.transition.toUpperCase()} | Source: ${s.mediaSource}${s.fileName ? ` (${s.fileName})` : ''}`,
    );
    lines.push(`     Caption: ${s.caption}`);
    lines.push(`     Quote: ${s.quote}`);
  }
  lines.push('');
  lines.push(`[3] EPISODE SCRIPT — ${data.episode.title}`);
  lines.push(`Topic: ${data.episode.topic} | Tone: ${data.episode.tone}`);
  lines.push(`Ainun Superbrain Crew: ${data.episode.specialistsUsed.join(', ')}`);
  lines.push('');
  for (const b of data.episode.dialogueScript) {
    lines.push(
      `  [${b.index}] ${b.speakerName} (${b.expression}) — ${b.topicTag}`,
    );
    lines.push(`      "${b.line}"`);
  }
  lines.push('');
  lines.push('[4] SCENE-BY-SCENE STORYBOARD & VISUAL PROMPTS');
  for (const sc of data.episode.storyboardPrompts) {
    lines.push(
      `  Scene ${sc.sceneNumber} | ${sc.speakerName} | ${sc.shotFraming} | ${sc.backdropCue}`,
    );
    lines.push(`  Prompt: ${sc.visualPrompt}`);
    lines.push('');
  }
  return lines.join('\n');
}
