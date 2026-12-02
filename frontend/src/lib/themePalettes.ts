export type ThemePaletteId = 'default' | 'palette1' | 'palette2' | 'palette3';

export interface ThemePaletteConfig {
  id: ThemePaletteId;
  name: string;
  shortLabel: string;
  subtitle: string;
  swatches: [string, string, string];
  inkHex: string;
  canvasHex: string;
  accentHex: string;
  accentInkHex: string;
  accent2Hex: string;
  mutedHex: string;
  monoEyeHex: string;
  monoBodyGradient: string;
  themeColor: string;
}

export const THEME_PALETTES: ThemePaletteConfig[] = [
  {
    id: 'default',
    name: 'Default · Haute Editorial',
    shortLabel: 'Default',
    subtitle: 'Obsidian · Warm Cream · Bronze Taupe',
    swatches: ['#000000', '#FAF8F5', '#9F8170'],
    inkHex: '#000000',
    canvasHex: '#FAF8F5',
    accentHex: '#9F8170',
    accentInkHex: '#FFFFFF',
    accent2Hex: '#9F8170',
    mutedHex: '#9F8170',
    monoEyeHex: '#FAF8F5',
    monoBodyGradient: 'linear-gradient(145deg, #1E1D1C 0%, #090909 55%, #000000 100%)',
    themeColor: '#9F8170',
  },
  {
    id: 'palette1',
    name: 'Palette 1 · Espresso & Sky',
    shortLabel: 'Palette 1',
    subtitle: '#382418 · #F2E8DA · #8EC5FF',
    swatches: ['#382418', '#F2E8DA', '#8EC5FF'],
    inkHex: '#382418',
    canvasHex: '#F2E8DA',
    accentHex: '#8EC5FF',
    accentInkHex: '#382418',
    accent2Hex: '#8EC5FF',
    mutedHex: '#6B4F3F',
    monoEyeHex: '#8EC5FF',
    monoBodyGradient: 'linear-gradient(145deg, #4B3222 0%, #382418 58%, #26170F 100%)',
    themeColor: '#382418',
  },
  {
    id: 'palette2',
    name: 'Palette 2 · Sage & Vermilion',
    shortLabel: 'Palette 2',
    subtitle: '#9CAF88 · #F7F5EF · #E8412C',
    swatches: ['#9CAF88', '#F7F5EF', '#E8412C'],
    inkHex: '#1C2419',
    canvasHex: '#F7F5EF',
    accentHex: '#E8412C',
    accentInkHex: '#F7F5EF',
    accent2Hex: '#9CAF88',
    mutedHex: '#5A6E4D',
    monoEyeHex: '#9CAF88',
    monoBodyGradient: 'linear-gradient(145deg, #2B3626 0%, #1C2419 58%, #11170F 100%)',
    themeColor: '#9CAF88',
  },
  {
    id: 'palette3',
    name: 'Palette 3 · Graphite & Gold',
    shortLabel: 'Palette 3',
    subtitle: '#2B2D31 · #D9DADC · #FFC93C',
    swatches: ['#2B2D31', '#D9DADC', '#FFC93C'],
    inkHex: '#2B2D31',
    canvasHex: '#D9DADC',
    accentHex: '#FFC93C',
    accentInkHex: '#2B2D31',
    accent2Hex: '#FFC93C',
    mutedHex: '#555961',
    monoEyeHex: '#FFC93C',
    monoBodyGradient: 'linear-gradient(145deg, #3A3D42 0%, #2B2D31 58%, #1E2023 100%)',
    themeColor: '#2B2D31',
  },
];

export const PALETTE_STORAGE_KEY = 'monolith_theme_palette';

export function getSavedPalette(): ThemePaletteId {
  if (typeof window === 'undefined') return 'default';
  try {
    const val = localStorage.getItem(PALETTE_STORAGE_KEY) as ThemePaletteId | null;
    if (val && THEME_PALETTES.some((p) => p.id === val)) {
      return val;
    }
  } catch {
    // ignore storage errors
  }
  return 'default';
}

export function getActivePaletteConfig(): ThemePaletteConfig {
  const id =
    (typeof document !== 'undefined'
      ? (document.documentElement.getAttribute('data-palette') as ThemePaletteId | null)
      : null) || getSavedPalette();
  return THEME_PALETTES.find((p) => p.id === id) || THEME_PALETTES[0];
}

export function applyPalette(id: ThemePaletteId): void {
  if (typeof document === 'undefined') return;
  const config = THEME_PALETTES.find((p) => p.id === id) || THEME_PALETTES[0];
  document.documentElement.setAttribute('data-palette', config.id);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', config.themeColor);
  }
  try {
    localStorage.setItem(PALETTE_STORAGE_KEY, config.id);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent('monolith-palette-change', { detail: config.id }));
}
