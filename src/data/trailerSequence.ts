import type {
  LanguageCode,
  ResolvedTheme,
  TrailerSlot,
  TransitionType,
} from '../types';
import {UI_TRANSLATIONS} from './translations';

export const TRANSITION_TYPES: readonly TransitionType[] = [
  'cut',
  'crossfade',
  'slide',
  'zoom',
];

const DEFAULT_SLOT_DURATIONS: Record<TrailerSlot['role'], number> = {
  wapres_imagine: 3.6,
  jokowi_clip: 3.8,
  bahlil_clip: 3.4,
  wapres_return: 3.2,
  classroom_opening: 4.0,
};

export function createDefaultTrailerSlots(): TrailerSlot[] {
  return [
    {
      id: 'slot-wapres-imagine',
      role: 'wapres_imagine',
      order: 1,
      mediaKind: 'procedural',
      durationSec: DEFAULT_SLOT_DURATIONS.wapres_imagine,
      transition: 'crossfade',
      defaultMediaType: 'photo',
    },
    {
      id: 'slot-jokowi-clip',
      role: 'jokowi_clip',
      order: 2,
      mediaKind: 'procedural',
      durationSec: DEFAULT_SLOT_DURATIONS.jokowi_clip,
      transition: 'cut',
      defaultMediaType: 'video',
    },
    {
      id: 'slot-bahlil-clip',
      role: 'bahlil_clip',
      order: 3,
      mediaKind: 'procedural',
      durationSec: DEFAULT_SLOT_DURATIONS.bahlil_clip,
      transition: 'zoom',
      defaultMediaType: 'video',
    },
    {
      id: 'slot-wapres-return',
      role: 'wapres_return',
      order: 4,
      mediaKind: 'procedural',
      durationSec: DEFAULT_SLOT_DURATIONS.wapres_return,
      transition: 'crossfade',
      defaultMediaType: 'photo',
    },
    {
      id: 'slot-classroom-opening',
      role: 'classroom_opening',
      order: 5,
      mediaKind: 'procedural',
      durationSec: DEFAULT_SLOT_DURATIONS.classroom_opening,
      transition: 'slide',
      defaultMediaType: 'scene',
    },
  ];
}

export function reorderTrailerSlot(
  slots: readonly TrailerSlot[],
  index: number,
  direction: 'up' | 'down',
): TrailerSlot[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (
    index < 0 ||
    index >= slots.length ||
    targetIndex < 0 ||
    targetIndex >= slots.length
  ) {
    return [...slots];
  }
  const next = slots.map((s) => ({...s}));
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next.map((slot, idx) => ({...slot, order: idx + 1}));
}

export function assignSlotMedia(
  slots: readonly TrailerSlot[],
  slotId: string,
  mediaKind: 'image' | 'video',
  mediaUrl: string,
  fileName: string,
  naturalDurationSec?: number,
): TrailerSlot[] {
  return slots.map((slot) => {
    if (slot.id !== slotId) return slot;
    const validNatural =
      typeof naturalDurationSec === 'number' &&
      Number.isFinite(naturalDurationSec) &&
      naturalDurationSec > 0
        ? Math.round(naturalDurationSec * 10) / 10
        : undefined;
    return {
      ...slot,
      mediaKind,
      mediaUrl,
      fileName,
      naturalDurationSec: validNatural,
      // Never forcefully truncate an uploaded video clip: adopt its full natural duration.
      durationSec: validNatural ?? slot.durationSec,
    };
  });
}

export function updateSlotDuration(
  slots: readonly TrailerSlot[],
  slotId: string,
  durationSec: number,
): TrailerSlot[] {
  if (!Number.isFinite(durationSec)) return [...slots];
  const clamped = Math.round(Math.max(0.5, Math.min(3600, durationSec)) * 10) / 10;
  return slots.map((slot) =>
    slot.id === slotId ? {...slot, durationSec: clamped} : slot,
  );
}

export function updateSlotTransition(
  slots: readonly TrailerSlot[],
  slotId: string,
  transition: TransitionType,
): TrailerSlot[] {
  return slots.map((slot) =>
    slot.id === slotId ? {...slot, transition} : slot,
  );
}

export function clearSlotMedia(
  slots: readonly TrailerSlot[],
  slotId: string,
): TrailerSlot[] {
  return slots.map((slot) =>
    slot.id === slotId
      ? {
          ...slot,
          mediaKind: 'procedural',
          mediaUrl: undefined,
          fileName: undefined,
          naturalDurationSec: undefined,
          durationSec: DEFAULT_SLOT_DURATIONS[slot.role],
        }
      : slot,
  );
}

export function computeTotalSequenceDuration(
  slots: readonly TrailerSlot[],
): number {
  const total = slots.reduce((sum, s) => sum + (s.durationSec || 0), 0);
  return Math.round(total * 10) / 10;
}

/**
 * Draws an expressive, zero-404 procedural storyboard frame onto a 16:9 canvas
 * whenever a trailer slot uses automatic animation rather than an optional manual upload.
 * Supports smooth transition entrance interpolation (crossfade, slide, zoom, cut).
 */
export function renderProceduralTrailerFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  slot: TrailerSlot,
  language: LanguageCode,
  theme: ResolvedTheme,
  elapsedSec: number,
): void {
  const copy = UI_TRANSLATIONS[language].slotCopy[slot.role];
  const isLight = theme === 'light';
  const transWindowSec = 0.55;
  const transProgress = Math.min(1, Math.max(0, elapsedSec / transWindowSec));

  ctx.save();

  // Apply transition transform for procedural & canvas renders
  if (slot.transition === 'crossfade' && transProgress < 1) {
    ctx.fillStyle = isLight ? '#E6F0FC' : '#071120';
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = transProgress;
  } else if (slot.transition === 'slide' && transProgress < 1) {
    const ease = 1 - Math.pow(1 - transProgress, 3);
    ctx.translate((1 - ease) * width * 0.25, 0);
    ctx.globalAlpha = Math.max(0.25, ease);
  } else if (slot.transition === 'zoom' && transProgress < 1) {
    const ease = 1 - Math.pow(1 - transProgress, 3);
    const scale = 1.12 - 0.12 * ease;
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-width / 2, -height / 2);
  }

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  if (isLight) {
    grad.addColorStop(0, '#E6F0FC');
    grad.addColorStop(0.55, '#F5F9FF');
    grad.addColorStop(1, '#D6E7FA');
  } else {
    grad.addColorStop(0, '#071120');
    grad.addColorStop(0.55, '#0F1E36');
    grad.addColorStop(1, '#081529');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  const scaleFactor = width / 960;
  ctx.strokeStyle = isLight
    ? 'rgba(24, 100, 217, 0.08)'
    : 'rgba(79, 163, 255, 0.09)';
  ctx.lineWidth = Math.max(1, scaleFactor);
  const step = 48 * scaleFactor;
  for (let x = 0; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const cx = width * 0.5;
  const cy = height * 0.44;
  const pulse = Math.sin(elapsedSec * 2.2);

  // Editorial cel-shaded illustration per slot role
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scaleFactor, scaleFactor);
  ctx.translate(-cx, -cy);

  if (slot.role === 'wapres_imagine' || slot.role === 'wapres_return') {
    ctx.strokeStyle = isLight
      ? 'rgba(24,100,217,0.22)'
      : 'rgba(100,175,255,0.25)';
    ctx.lineWidth = 3;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.arc(cx, cy + 120, 120 + r * 48, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }
    ctx.fillStyle = isLight ? '#18365C' : '#93C5FD';
    ctx.beginPath();
    ctx.roundRect(cx - 56, cy - 52, 112, 120, 14);
    ctx.fill();

    ctx.fillStyle = isLight ? '#0B1B30' : '#E0EEFF';
    ctx.beginPath();
    ctx.arc(cx, cy - 30, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cx - 34, cy - 4, 68, 56, 16);
    ctx.fill();

    if (slot.role === 'wapres_imagine') {
      const drift = pulse * 6;
      ctx.fillStyle = isLight ? '#1864D9' : '#4FA3FF';
      ctx.beginPath();
      ctx.arc(cx + 58, cy - 58 + drift * 0.4, 7, 0, Math.PI * 2);
      ctx.arc(cx + 82, cy - 84 + drift * 0.7, 11, 0, Math.PI * 2);
      ctx.arc(cx + 126, cy - 114 + drift, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?!', cx + 126, cy - 108 + drift);
    }
  } else if (slot.role === 'jokowi_clip') {
    const ringScale = 1 + Math.abs(pulse) * 0.16;
    ctx.strokeStyle = isLight
      ? 'rgba(220,38,38,0.28)'
      : 'rgba(248,113,113,0.35)';
    ctx.lineWidth = 4;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy - 10, 56 * i * ringScale * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = isLight ? '#0B1B30' : '#E8F1FC';
    ctx.beginPath();
    ctx.arc(cx, cy - 46, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cx - 32, cy - 20, 64, 58, 12);
    ctx.fill();
    ctx.fillStyle = isLight ? '#1864D9' : '#3B82F6';
    ctx.beginPath();
    ctx.roundRect(cx - 72, cy + 28, 144, 66, 10);
    ctx.fill();
  } else if (slot.role === 'bahlil_clip') {
    const pointShift = pulse * 10;
    ctx.fillStyle = isLight ? '#0B1B30' : '#E8F1FC';
    ctx.beginPath();
    ctx.arc(cx - 55, cy - 35, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cx - 88, cy - 8, 66, 74, 14);
    ctx.fill();
    ctx.strokeStyle = isLight ? '#1864D9' : '#60A5FA';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 30, cy + 6);
    ctx.lineTo(cx + 84 + pointShift, cy - 18);
    ctx.stroke();
    ctx.fillStyle = isLight ? '#F97316' : '#FB923C';
    ctx.beginPath();
    ctx.moveTo(cx + 122 + pointShift, cy - 26);
    ctx.lineTo(cx + 88 + pointShift, cy - 42);
    ctx.lineTo(cx + 94 + pointShift, cy - 4);
    ctx.closePath();
    ctx.fill();
  } else {
    // Classroom opening with bookshelves + golden accent rays
    const openFrac = 0.55 + Math.sin(elapsedSec * 1.5) * 0.15;
    const doorW = 90;
    ctx.fillStyle = isLight ? '#1864D9' : '#38BDF8';
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.roundRect(cx - doorW, cy - 88, doorW * 2, 168, 12);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = isLight ? '#D99B16' : '#F5B82E';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - doorW, cy - 88, doorW * 2, 168);

    ctx.fillStyle = isLight ? '#0F294A' : '#1E3A63';
    ctx.fillRect(cx - doorW, cy - 88, doorW * (1 - openFrac * 0.65), 168);
    ctx.fillRect(
      cx + doorW * (openFrac * 0.65),
      cy - 88,
      doorW * (1 - openFrac * 0.65),
      168,
    );
  }
  ctx.restore();

  // Bottom editorial quote & sequence chip scaled cleanly to target canvas dimensions
  const padX = 40 * scaleFactor;
  const boxH = 98 * scaleFactor;
  const boxY = height - 134 * scaleFactor;
  const radius = 16 * scaleFactor;

  ctx.fillStyle = isLight ? 'rgba(255,255,255,0.92)' : 'rgba(11,22,40,0.9)';
  ctx.beginPath();
  ctx.roundRect(padX, boxY, width - padX * 2, boxH, radius);
  ctx.fill();
  ctx.strokeStyle = isLight ? '#C5D9EE' : '#263B61';
  ctx.lineWidth = Math.max(1.5, 1.5 * scaleFactor);
  ctx.stroke();

  ctx.fillStyle = isLight ? '#1864D9' : '#4FA3FF';
  ctx.font = `700 ${Math.round(13 * scaleFactor)}px "Bricolage Grotesque", sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `SEQUENCE ${slot.order}/5 · ${copy.title.toUpperCase()} · ${slot.transition.toUpperCase()} (${slot.durationSec}s)`,
    64 * scaleFactor,
    height - 102 * scaleFactor,
  );

  ctx.fillStyle = isLight ? '#0B1B30' : '#ECF3FC';
  ctx.font = `700 ${Math.round(22 * scaleFactor)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(
    copy.quote,
    64 * scaleFactor,
    height - 68 * scaleFactor,
    width - 128 * scaleFactor,
  );

  ctx.restore();
}
