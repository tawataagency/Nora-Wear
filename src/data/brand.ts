import noraLogoImg from '../assets/images/nora_logo.jpg';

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
  latinSlogan: string;
  foundedYear: string;
  orderMethod: string;
  shippingCoverage: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  logoSurface: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'nora_wear',
  persianName: 'نُورا',
  latinName: 'NORA WEAR',
  domainTitle: 'شال موهر، بیگ اسکارف، پانچو و پوشاک پاییزه و زمستانه زنانه',
  slogan: 'برای تمام زنان متمایز سرزمینم',
  latinSlogan: 'CREATED TO BE REMEMBERED',
  foundedYear: 'EST 2026',
  orderMethod: 'دایرکت اینستاگرام',
  shippingCoverage: 'سراسر ایران',
  description:
    'نُورا (Nora Wear) با تمرکز بر کالکشن‌های محدود (Limited Edition)، شال‌های موهر، بیگ اسکارف، پانچو و پوشاک پاییزه و زمستانه با استایل مینیمال، کلاسیک و متمایز را با امکان ثبت سفارش از طریق دایرکت اینستاگرام و ارسال به سراسر ایران ارائه می‌دهد.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و شرایط خرید نمونه هستند و ثبت نهایی سفارش در این نسخه شبیه‌سازی نشده است.',
  logoUrl: noraLogoImg,
  logoSurface: '#e9e9e8',
  palette: {
    primary: '#1f1d1b',
    primaryHover: '#383430',
    primarySoft: 'rgba(31, 29, 27, 0.08)',
    secondary: '#6b5e53',
    background: '#f3f2f0',
    surface: '#ffffff',
    surfaceAlt: '#e9e9e8',
    text: '#141414',
    muted: '#63605b',
    border: '#dfddd8',
    dark: '#161514',
    darkElevated: '#242220',
  },
  searchKeywords: [
    'شال موهر',
    'بیگ اسکارف',
    'پانچو پشمی',
    'شال کشمیر',
    'ژاکت بافتنی',
    'کالکشن محدود',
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
