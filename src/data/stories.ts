import type { CategoryId } from './categories';

import heroCampaignImg from '../assets/images/hero_nora_mohair_campaign_1797753407725.jpg';
import mohairOatImg from '../assets/images/product_mohair_shawl_oat_1797753408213.jpg';
import bigScarfCharcoalImg from '../assets/images/product_big_scarf_charcoal_1797753407499.jpg';
import woolPonchoCamelImg from '../assets/images/product_wool_poncho_camel_1797753407680.jpg';
import cashmereEspressoImg from '../assets/images/product_cashmere_wrap_espresso_1797753407873.jpg';
import cardiganStoneImg from '../assets/images/product_autumn_cardigan_stone_1797753407766.jpg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-limited',
    title: 'کالکشن محدود',
    coverImage: heroCampaignImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'برای تمام زنان متمایز سرزمینم',
        caption: 'منتخب شال‌های موهر و پانچوهای ذغالی با طراحی مینیمال و عرضه در تعداد محدود.',
        accentLabel: 'کمپین نُورا',
        targetProductId: 'nora-set-editorial',
        gradientClass: 'from-[#161514] via-[#262320] to-[#141414]',
      },
      {
        id: 'st-1-2',
        headline: 'ثبت سفارش از طریق دایرکت اینستاگرام',
        caption: 'برای راهنمایی رنگ و ابعاد، در دایرکت کنار شما هستیم و سفارش‌ها به سراسر ایران ارسال می‌شوند.',
        accentLabel: 'نحوه سفارش',
        targetProductId: 'nora-set-editorial',
        gradientClass: 'from-[#1f1d1b] via-[#342f2a] to-[#161514]',
      },
    ],
  },
  {
    id: 'story-mohair',
    title: 'شال موهر',
    coverImage: mohairOatImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'بافت لطیف و گرم موهر اوت‌میل',
        caption: 'طیف طبیعی کرم سنگی که در کنار پالتوهای مشکی، طوسی و قهوه‌ای می‌درخشد.',
        accentLabel: 'شال موهر',
        targetProductId: 'nora-mohair-oat',
        gradientClass: 'from-[#1e1b18] via-[#352f29] to-[#1a1816]',
      },
    ],
  },
  {
    id: 'story-big-scarf',
    title: 'بیگ اسکارف',
    coverImage: bigScarfCharcoalImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'چهارخانه کلاسیک ذغالی و عاجی',
        caption: 'قواره بزرگ و بافت حجیم مناسب روزهای سرد و استایل‌های شهری مینیمال.',
        accentLabel: 'بیگ اسکارف',
        targetProductId: 'nora-big-scarf-houndstooth',
        gradientClass: 'from-[#141414] via-[#262625] to-[#191918]',
      },
    ],
  },
  {
    id: 'story-poncho',
    title: 'پانچو پشمی',
    coverImage: woolPonchoCamelImg,
    badge: 'محدود',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پانچو نامتقارن شتری ملایم',
        caption: 'افتادگی آزاد و سرآستین کشباف برای لایه‌سازی راحت و بسیار شیک.',
        accentLabel: 'پانچو',
        targetProductId: 'nora-poncho-camel',
        gradientClass: 'from-[#1d1815] via-[#3a3027] to-[#1c1a17]',
      },
    ],
  },
  {
    id: 'story-cashmere',
    title: 'کشمیر اسپرسو',
    coverImage: cashmereEspressoImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'رنگ عمیق اسپرسو با لطافت مات',
        caption: 'یکدست، کلاسیک و مناسب برای تکمیل استایل‌های روزمره و مجلسی پاییزه.',
        accentLabel: 'کشمیر',
        targetProductId: 'nora-cashmere-espresso',
        gradientClass: 'from-[#1a1412] via-[#332722] to-[#181412]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'بافت پاییزه',
    coverImage: cardiganStoneImg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'ژاکت کبریتی طوسی سنگی',
        caption: 'دکمه‌های تیره و بافت منظم برای ترکیب با شال‌های روشن و تیره کالکشن.',
        accentLabel: 'پوشاک فصل',
        targetProductId: 'nora-cardigan-stone',
        gradientClass: 'from-[#191918] via-[#32302d] to-[#161514]',
      },
    ],
  },
];
