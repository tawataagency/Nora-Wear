import type { CategoryId } from './categories';

import heroCampaignImg from '../assets/images/hero_nora_mohair_campaign_1797753407725.jpg';
import mohairOatImg from '../assets/images/product_mohair_shawl_oat_1797753408213.jpg';
import bigScarfCharcoalImg from '../assets/images/product_big_scarf_charcoal_1797753407499.jpg';
import woolPonchoCamelImg from '../assets/images/product_wool_poncho_camel_1797753407680.jpg';
import cashmereEspressoImg from '../assets/images/product_cashmere_wrap_espresso_1797753407873.jpg';
import cardiganStoneImg from '../assets/images/product_autumn_cardigan_stone_1797753407766.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface BrandPillar {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-campaign',
    eyebrow: 'کالکشن محدود پاییز و زمستان · نُورا',
    title: 'برای تمام زنان متمایز سرزمینم',
    subtitle:
      'شال‌های موهر، بیگ اسکارف و پانچوهای خاص در تیراژ محدود با استایل مینیمال و کلاسیک',
    ctaLabel: 'مشاهده ست کالکشن',
    targetProductId: 'nora-set-editorial',
    image: heroCampaignImg,
    gradientBg: 'from-[#161514] via-[#22201e] to-[#322e2a]',
  },
  {
    id: 'slide-mohair',
    eyebrow: 'لطافت بافت و رنگ‌های خنثی',
    title: 'شال موهر اوت‌میل',
    subtitle:
      'بافت برس‌خورده گرم و ریشه‌های ظریف در رنگ‌های طبیعی سنگ، کرم و اسپرسو',
    ctaLabel: 'بررسی شال‌های موهر',
    targetCategory: 'mohair-shawl',
    image: mohairOatImg,
    gradientBg: 'from-[#1a1816] via-[#2c2723] to-[#473f37]',
  },
  {
    id: 'slide-poncho',
    eyebrow: 'لایه‌سازی اصیل و آرام',
    title: 'پانچو و بیگ اسکارف‌های فصل',
    subtitle:
      'ترکیب‌های کم‌یاب و چشم‌نواز برای تکمیل استایل شخصی با ارسال به سراسر ایران',
    ctaLabel: 'مشاهده پانچوها',
    targetCategory: 'poncho',
    image: woolPonchoCamelImg,
    gradientBg: 'from-[#191715] via-[#2f2822] to-[#1f1d1b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-mohair',
    tag: 'بافت لطیف و گرم',
    title: 'شال موهر و کشمیر',
    subtitle: 'رنگ‌های خنثی و اصیل',
    categoryId: 'mohair-shawl',
    image: mohairOatImg,
    surfaceGradient: 'from-[#1c1b19] via-[#2b2824] to-[#4a423a]',
  },
  {
    id: 'quad-scarf',
    tag: 'استایل کلاسیک',
    title: 'بیگ اسکارف پشمی',
    subtitle: 'طرح چهارخانه ذغالی',
    categoryId: 'big-scarf',
    image: bigScarfCharcoalImg,
    surfaceGradient: 'from-[#141414] via-[#242423] to-[#3a3a37]',
  },
  {
    id: 'quad-poncho',
    tag: 'تن‌خور خاص',
    title: 'پانچو و شال‌شنل',
    subtitle: 'طراحی نامتقارن مینیمال',
    categoryId: 'poncho',
    image: woolPonchoCamelImg,
    surfaceGradient: 'from-[#1f1b18] via-[#342c25] to-[#52453a]',
  },
  {
    id: 'quad-wear',
    tag: 'کالکشن فصل',
    title: 'پوشاک پاییزه و زمستانه',
    subtitle: 'ژاکت بافتنی کبریتی',
    categoryId: 'autumn-wear',
    image: cardiganStoneImg,
    surfaceGradient: 'from-[#191918] via-[#2d2c29] to-[#44413c]',
  },
];

export const BRAND_PILLARS_ROW_1: BrandPillar[] = [
  { id: 'p-1', name: 'Limited Edition', subtitle: 'عرضه در تعداد محدود' },
  { id: 'p-2', name: 'Mohair Texture', subtitle: 'بافت لطیف و گرم موهر' },
  { id: 'p-3', name: 'Big Scarf', subtitle: 'قواره بزرگ و خوش‌فرم' },
  { id: 'p-4', name: 'Wool Poncho', subtitle: 'پانچوهای خاص و متمایز' },
  { id: 'p-5', name: 'Minimal Style', subtitle: 'سادگی اصیل و زنانه' },
  { id: 'p-6', name: 'Earth Palette', subtitle: 'پالت رنگ‌های طبیعی فصل' },
];

export const BRAND_PILLARS_ROW_2: BrandPillar[] = [
  { id: 'p-7', name: 'Classic Cut', subtitle: 'فرم‌های ماندگار و شیک' },
  { id: 'p-8', name: 'Winter Layers', subtitle: 'مناسب استایل لایه‌ای' },
  { id: 'p-9', name: 'NORA WEAR', subtitle: 'برای تمام زنان متمایز سرزمینم' },
  { id: 'p-10', name: 'Direct Order', subtitle: 'ثبت سفارش در دایرکت اینستاگرام' },
  { id: 'p-11', name: 'Iran Shipping', subtitle: 'ارسال به سراسر ایران' },
  { id: 'p-12', name: 'Small Batch', subtitle: 'انتخاب‌های کمیاب و متفاوت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-shawl',
    title: 'شال موهر و کشمیر',
    subtitle: 'از طیف اوت‌میل سنگی تا اسپرسو تیره',
    categoryId: 'mohair-shawl',
    image: cashmereEspressoImg,
  },
  {
    id: 'spot-wear',
    title: 'پانچو و بافت‌های پاییزه',
    subtitle: 'لایه‌های گرم برای استایل کلاسیک و مینیمال',
    categoryId: 'autumn-wear',
    image: cardiganStoneImg,
  },
];
