import type {
  LanguageCode,
  ResolvedTheme,
  ThemeMode,
} from '../types';

export interface ThemePalette {
  mode: ResolvedTheme;
  bgPrimary: string;
  bgSurface: string;
  bgElevated: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  goldAccent: string;
  orangeAccent: string;
  accentSoft: string;
  sceneBgHex: number;
  sceneFogHex: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
}

/**
 * Light theme intentionally uses cool ice / bluish-white tones (#F0F6FC / #FFFFFF / #E4EFFA)
 * paired with electric blue, gold, and vibrant orange accents—avoiding warm cream or yellow whites.
 */
export const THEME_PALETTES: Record<ResolvedTheme, ThemePalette> = {
  light: {
    mode: 'light',
    bgPrimary: '#F0F6FC',
    bgSurface: '#FFFFFF',
    bgElevated: '#E4EFFA',
    borderSubtle: '#C5D9EE',
    textPrimary: '#0B1B30',
    textSecondary: '#365274',
    accent: '#1864D9',
    goldAccent: '#D99B16',
    orangeAccent: '#F97316',
    accentSoft: '#DAE9FC',
    sceneBgHex: 0xe8f1fc,
    sceneFogHex: 0xe8f1fc,
    hemiSkyHex: 0xdbeafe,
    hemiGroundHex: 0x8eaac9,
  },
  dark: {
    mode: 'dark',
    bgPrimary: '#08101D',
    bgSurface: '#0F1A2E',
    bgElevated: '#162540',
    borderSubtle: '#263B61',
    textPrimary: '#ECF3FC',
    textSecondary: '#9AB2D4',
    accent: '#4FA3FF',
    goldAccent: '#F5B82E',
    orangeAccent: '#FB923C',
    accentSoft: '#162F54',
    sceneBgHex: 0x091322,
    sceneFogHex: 0x091322,
    hemiSkyHex: 0x3b6399,
    hemiGroundHex: 0x101829,
  },
};

export const SUPPORTED_LANGUAGES: ReadonlyArray<{
  code: LanguageCode;
  nativeName: string;
  flagLabel: string;
}> = [
  {code: 'id', nativeName: 'Indonesia', flagLabel: 'ID'},
  {code: 'su', nativeName: 'Sunda', flagLabel: 'SU'},
  {code: 'en', nativeName: 'English', flagLabel: 'EN'},
  {code: 'ar', nativeName: 'العربية', flagLabel: 'AR'},
  {code: 'ru', nativeName: 'Русский', flagLabel: 'RU'},
  {code: 'zh', nativeName: '中文', flagLabel: 'ZH'},
  {code: 'ja', nativeName: '日本語', flagLabel: 'JA'},
  {code: 'ko', nativeName: '한국어', flagLabel: 'KO'},
];

export function resolveTheme(
  mode: ThemeMode,
  prefersDark: boolean,
): ResolvedTheme {
  if (mode === 'auto') {
    return prefersDark ? 'dark' : 'light';
  }
  return mode;
}

export function isCoolBluishWhite(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return b >= r && b >= g && (r + g + b) / 3 >= 210;
}

export function parseInitialAutostart(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
