export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'nido',
  persianName: 'نیدو',
  latinName: 'Nido Clothes',
  domainTitle: 'پوشاک راحتی، تیشرت، بافت و استایل روزمره',
  slogan: 'راحتی، سادگی و کیفیت در هر فصل',
  description:
    'پیش‌نمایش فروشگاه اینترنتی نیدو (Nido Clothes) برای ارائه انواع پوشاک شامل لباس راحتی، تیشرت، لباس بافت و استایل‌های روزمره با تمرکز بر نرمی پارچه، دوخت تمیز و طراحی ساده و جذاب.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/885665156_18154790563501994_4893119146697810825_n_fb083a9f.jpg`,
  palette: {
    primary: '#9b6772',
    primaryHover: '#82525c',
    primarySoft: 'rgba(160, 114, 123, 0.14)',
    secondary: '#5d7a6e',
    background: '#fbf8f9',
    surface: '#ffffff',
    surfaceAlt: '#f5ecee',
    text: '#2a1f23',
    muted: '#735e65',
    border: '#eadce0',
    dark: '#2d2125',
    darkElevated: '#3b2b31',
  },
  searchKeywords: [
    'ست لباس راحتی',
    'تیشرت نخی',
    'پلیور بافت',
    'کاردیگان',
    'پیراهن لینن',
    'هودی کژوال',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
