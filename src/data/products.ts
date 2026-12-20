import type { CategoryId } from './categories';

import heroCampaignImg from '../assets/images/hero_nora_mohair_campaign_1797753407725.jpg';
import mohairOatImg from '../assets/images/product_mohair_shawl_oat_1797753408213.jpg';
import bigScarfCharcoalImg from '../assets/images/product_big_scarf_charcoal_1797753407499.jpg';
import woolPonchoCamelImg from '../assets/images/product_wool_poncho_camel_1797753407680.jpg';
import cashmereEspressoImg from '../assets/images/product_cashmere_wrap_espresso_1797753407873.jpg';
import cardiganStoneImg from '../assets/images/product_autumn_cardigan_stone_1797753407766.jpg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nora-mohair-oat',
    title: 'شال موهر برس‌خورده نُورا مدل اوت‌میل',
    englishModel: 'NORA Oatmeal Mohair Shawl',
    brandName: 'NORA WEAR',
    categoryId: 'mohair-shawl',
    categoryLabel: 'شال موهر و کشمیر',
    image: mohairOatImg,
    gallery: [mohairOatImg, heroCampaignImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تعداد محدود',
    bestSellerRank: 1,
    shortDescription:
      'شال موهر لطیف با بافت پرزدار گرم و ریشه‌های بلند دست‌تاب در طیف کرم سنگی (Oatmeal).',
    fullDescription:
      'این مدل نمونه از کالکشن پاییزه و زمستانه نُورا با هدف نمایش بافت لطیف موهر و رنگ‌های طبیعی و خنثی طراحی شده است. ابعاد بزرگ آن امکان استفاده به‌صورت شال، دورگردنی یا شنل سبک روی پالتو را فراهم می‌کند. اطلاعات قیمت و موجودی این صفحه نمایشی است.',
    variants: [
      {
        id: 'mohair-oat-std',
        label: 'اوت‌میل سنگی · ۲۰۰ × ۷۰ سانتی‌متر',
        colorName: 'اوت‌میل سنگی',
        colorHex: '#c8bfb2',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۰۰ × ۷۰ سانتی‌متر (قواره بزرگ)',
        price: 1680000,
        stock: 6,
        image: mohairOatImg,
      },
      {
        id: 'mohair-sand-xl',
        label: 'کرم شنی · ۲۲۰ × ۸۰ سانتی‌متر',
        colorName: 'کرم شنی',
        colorHex: '#d8cfc4',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۲۰ × ۸۰ سانتی‌متر (بیگ‌شال)',
        price: 1920000,
        stock: 3,
        image: mohairOatImg,
      },
      {
        id: 'mohair-ash-std',
        label: 'خاکستری گرم · ۲۰۰ × ۷۰ سانتی‌متر',
        colorName: 'خاکستری گرم',
        colorHex: '#8d8780',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۰۰ × ۷۰ سانتی‌متر (قواره بزرگ)',
        price: 1680000,
        stock: 0,
        image: mohairOatImg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'ترکیب موهر و پشم لطیف برس‌خورده' },
      { label: 'نوع طراحی', value: 'کالکشن محدود (Limited Edition)' },
      { label: 'جزئیات لبه', value: 'ریشه‌دوزی بلند و متوازن' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
      { label: 'نحوه نگهداری', value: 'شست‌وشوی ملایم دستی با آب سرد و خشک‌کردن روی سطح صاف' },
      { label: 'نحوه ثبت سفارش', value: 'هماهنگی و ثبت سفارش از طریق دایرکت اینستاگرام' },
    ],
    faqs: [
      {
        question: 'چگونه می‌توانم این شال موهر را سفارش دهم؟',
        answer:
          'در نسخه اصلی فروشگاه نُورا، ثبت سفارش با ارسال نام مدل یا تصویر سبد خرید در دایرکت اینستاگرام انجام می‌شود و ارسال به سراسر ایران صورت می‌گیرد.',
      },
      {
        question: 'روش صحیح شست‌وشو و نگهداری شال موهر چیست؟',
        answer:
          'برای حفظ لطافت و حالت پف‌دار الیاف موهر، بهتر است شال را با آب سرد و شوینده مخصوص پشم به‌آرامی بشویید، از چلاندن آن خودداری کنید و روی یک حوله صاف خشک کنید.',
      },
    ],
  },
  {
    id: 'nora-big-scarf-houndstooth',
    title: 'بیگ اسکارف پشمی نُورا طرح چهارخانه ذغالی',
    englishModel: 'NORA Classic Houndstooth Big Scarf',
    brandName: 'NORA WEAR',
    categoryId: 'big-scarf',
    categoryLabel: 'بیگ اسکارف',
    image: bigScarfCharcoalImg,
    gallery: [bigScarfCharcoalImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن محدود',
    bestSellerRank: 2,
    shortDescription:
      'بیگ اسکارف کلاسیک با بافت ریز چهارخانه ذغالی و عاجی؛ گرم، خوش‌فرم و هماهنگ با استایل‌های مینیمال.',
    fullDescription:
      'بیگ اسکارف طرح کلاسیک ذغالی یکی از آیتم‌های شاخص برای تکمیل استایل روزمره و رسمی در فصل سرد است. رنگ‌بندی خنثی مشکی، طوسی و کرم آن به‌سادگی با پالتوهای مشکی، شتری و طوسی ست می‌شود. مشخصات و اعداد درج‌شده جنبه نمایشی دارند.',
    variants: [
      {
        id: 'scarf-charcoal-lg',
        label: 'ذغالی و عاجی · ۲۱۰ × ۶۵ سانتی‌متر',
        colorName: 'ذغالی و عاجی',
        colorHex: '#2e2f30',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۱۰ × ۶۵ سانتی‌متر',
        price: 1850000,
        stock: 5,
        image: bigScarfCharcoalImg,
      },
      {
        id: 'scarf-slate-xl',
        label: 'خاکستری و کرم · ۲۲۵ × ۷۵ سانتی‌متر',
        colorName: 'خاکستری و کرم',
        colorHex: '#6c6b67',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۲۵ × ۷۵ سانتی‌متر (اورسایز)',
        price: 2050000,
        stock: 4,
        image: bigScarfCharcoalImg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'بافت پشمی نرم با تراکم بالا' },
      { label: 'طرح و بافت', value: 'چهارخانه کلاسیک ریز (Houndstooth)' },
      { label: 'فرم قرارگیری', value: 'حجیم و ایستاده مناسب پیچیدن دور گردن یا شانه' },
      { label: 'مناسب فصل', value: 'پاییز و روزهای سرد زمستان' },
      { label: 'نحوه نگهداری', value: 'خشکشویی ملایم یا بخاردهی سبک با فاصله' },
    ],
    faqs: [
      {
        question: 'آیا این بیگ اسکارف برای استفاده روی پالتوهای بلند مناسب است؟',
        answer:
          'بله، قواره بزرگ و وزن متوازن این مدل کمک می‌کند هم به‌صورت گره ساده و هم به‌صورت افتاده روی شانه جلوه‌ای کلاسیک و منظم ایجاد کند.',
      },
    ],
  },
  {
    id: 'nora-poncho-camel',
    title: 'پانچو پشمی مینیمال نُورا رنگ شتری ملایم',
    englishModel: 'NORA Asymmetrical Wool Poncho',
    brandName: 'NORA WEAR',
    categoryId: 'poncho',
    categoryLabel: 'پانچو و شال‌شنل',
    image: woolPonchoCamelImg,
    gallery: [woolPonchoCamelImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تعداد محدود',
    bestSellerRank: 3,
    shortDescription:
      'پانچو بافتنی زنانه با لبه نامتقارن، یقه و سرآستین کشباف و ایستایی آزاد و شکیل.',
    fullDescription:
      'پانچو شتری ملایم نُورا برای لایه‌سازی مینیمال روی بافت‌های یقه اسکی، پیراهن و کت‌های سبک طراحی شده است. برش نامتقارن پایین لباس حرکتی ظریف و مدرن به استایل می‌دهد. قیمت و موجودی این محصول به‌عنوان داده نمونه نمایش داده شده‌اند.',
    variants: [
      {
        id: 'poncho-camel-free',
        label: 'شتری ملایم · فری‌سایز (۳۶ تا ۴۶)',
        colorName: 'شتری ملایم',
        colorHex: '#a9917b',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۶)',
        price: 2790000,
        stock: 4,
        image: woolPonchoCamelImg,
      },
      {
        id: 'poncho-taupe-tall',
        label: 'تاپ خاکی · فری‌سایز قد بلند',
        colorName: 'تاپ خاکی',
        colorHex: '#8d7b6b',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز بلند (قد ۷۸ سانتی‌متر)',
        price: 2950000,
        stock: 2,
        image: woolPonchoCamelImg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'بافت پشمی نرم و لطیف بدون ایجاد خارش' },
      { label: 'مدل برش', value: 'آزاد با لبه نامتقارن و حاشیه کشباف' },
      { label: 'سایز', value: 'فری‌سایز (مناسب استایل لایه‌ای)' },
      { label: 'استایل پیشنهادی', value: 'مینیمال روزمره، کافه‌گردی و دورهمی‌های پاییزه' },
      { label: 'نحوه نگهداری', value: 'نگهداری تاشده در کمد جهت حفظ فرم سرشانه‌ها' },
    ],
    faqs: [
      {
        question: 'آیا پانچو را باید روی چوب‌لباسی آویزان کرد؟',
        answer:
          'برای جلوگیری از تغییر فرم و کشیدگی بافت، پیشنهاد می‌شود پانچوها و ژاکت‌های پشمی به‌صورت تاشده در کشو یا طبقه کمد نگهداری شوند.',
      },
    ],
  },
  {
    id: 'nora-cashmere-espresso',
    title: 'شال کشمیر کلاسیک نُورا رنگ اسپرسو تیره',
    englishModel: 'NORA Espresso Cashmere Wrap',
    brandName: 'NORA WEAR',
    categoryId: 'mohair-shawl',
    categoryLabel: 'شال موهر و کشمیر',
    image: cashmereEspressoImg,
    gallery: [cashmereEspressoImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شال لطیف و سبک در طیف قهوه‌ای اسپرسو تیره با بافت یکدست و درخشندگی بسیار ملایم و مات.',
    fullDescription:
      'رنگ قهوه‌ای اسپرسو یکی از اصیل‌ترین طیف‌های فصل پاییز و زمستان است. این شال کشمیر ساده و بی‌تکلف برای تکمیل استایل‌های تک‌رنگ و ترکیب با کرم، عاجی و مشکی انتخابی ماندگار خواهد بود. داده‌های عددی این صفحه نمایشی هستند.',
    variants: [
      {
        id: 'cashmere-espresso-std',
        label: 'اسپرسو تیره · ۲۰۰ × ۷۰ سانتی‌متر',
        colorName: 'اسپرسو تیره',
        colorHex: '#433530',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۰۰ × ۷۰ سانتی‌متر',
        price: 1980000,
        stock: 7,
        image: cashmereEspressoImg,
      },
      {
        id: 'cashmere-cocoa-lg',
        label: 'کاکائویی گرم · ۲۲۰ × ۸۰ سانتی‌متر',
        colorName: 'کاکائویی گرم',
        colorHex: '#5a4942',
        optionGroupLabel: 'ابعاد و قواره',
        optionValue: '۲۲۰ × ۸۰ سانتی‌متر (بیگ‌شال)',
        price: 2240000,
        stock: 3,
        image: cashmereEspressoImg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'بافت لطیف شبه کشمیر / پشم ظریف' },
      { label: 'رنگ‌بندی', value: 'اسپرسو تیره و کاکائویی مات' },
      { label: 'وزن حدودی', value: 'سبک با گرمای مطلوب برای روز و شب پاییز' },
      { label: 'لبه کار', value: 'ریشه نازک تابیده هم‌رنگ پارچه' },
    ],
    faqs: [
      {
        question: 'آیا این شال برای استایل رسمی و مجلسی پاییزه هم مناسب است؟',
        answer:
          'بله، بافت یکدست و رنگ عمیق اسپرسو در کنار افتادگی لطیف پارچه، آن را برای استایل‌های کلاسیک و رسمی نیز مناسب می‌سازد.',
      },
    ],
  },
  {
    id: 'nora-cardigan-stone',
    title: 'ژاکت بافتنی پاییزه نُورا رنگ طوسی سنگی',
    englishModel: 'NORA Stone Ribbed Knit Cardigan',
    brandName: 'NORA WEAR',
    categoryId: 'autumn-wear',
    categoryLabel: 'پوشاک پاییزه و زمستانه',
    image: cardiganStoneImg,
    gallery: [cardiganStoneImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ژاکت بافتنی کبریتی با دکمه‌های تیره طرح شاخ و رنگ طوسی سنگی خنثی، مناسب استایل‌های لایه‌ای.',
    fullDescription:
      'ژاکت کبریتی نُورا با گره‌بافت منظم و یقه گرد کلاسیک، یک لایه گرم و بسیار کاربردی برای کمد لباس پاییز و زمستان است. جزئیات دکمه‌های تیره کنتراست زیبایی در کنار رنگ طوسی سنگی ایجاد می‌کنند. مشخصات و قیمت‌ها نمونه هستند.',
    variants: [
      {
        id: 'cardigan-stone-sm',
        label: 'طوسی سنگی · سایز S/M',
        colorName: 'طوسی سنگی',
        colorHex: '#9d9890',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 2450000,
        stock: 5,
        image: cardiganStoneImg,
      },
      {
        id: 'cardigan-stone-ml',
        label: 'طوسی سنگی · سایز M/L',
        colorName: 'طوسی سنگی',
        colorHex: '#9d9890',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M / L (مناسب ۴۰ تا ۴۴)',
        price: 2450000,
        stock: 4,
        image: cardiganStoneImg,
      },
      {
        id: 'cardigan-charcoal-sm',
        label: 'ذغالی مات · سایز S/M',
        colorName: 'ذغالی مات',
        colorHex: '#33312f',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 2550000,
        stock: 2,
        image: cardiganStoneImg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'بافت کبریتی درشت با الیاف گرم و نرم' },
      { label: 'نحوه بسته شدن', value: 'دکمه‌های کلاسیک تیره' },
      { label: 'فرم تن‌خور', value: 'راحت و نیمه‌آزاد (Relaxed Fit)' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
      { label: 'نحوه نگهداری', value: 'شست‌وشوی ملایم و خشک‌کردن روی سطح افقی' },
    ],
    faqs: [
      {
        question: 'چه شالی بهترین ترکیب رنگی را با ژاکت طوسی سنگی دارد؟',
        answer:
          'شال موهر اوت‌میل، بیگ اسکارف چهارخانه ذغالی و شال کشمیر اسپرسو همگی هماهنگی چشم‌نوازی با طیف طوسی سنگی دارند.',
      },
    ],
  },
  {
    id: 'nora-set-editorial',
    title: 'ست شال موهر و پانچو ذغالی کالکشن محدود نُورا',
    englishModel: 'NORA Limited Editorial Pairing',
    brandName: 'NORA WEAR',
    categoryId: 'poncho',
    categoryLabel: 'پانچو و شال‌شنل',
    image: heroCampaignImg,
    gallery: [heroCampaignImg, mohairOatImg],
    hasVariants: true,
    specialBadge: 'نسخه محدود',
    bestSellerRank: 6,
    shortDescription:
      'ترکیب منتخب کمپین فصلی نُورا شامل شال موهر اوت‌میل و پانچو پشمی ذغالی برای استایل یکپارچه و متمایز.',
    fullDescription:
      'این ست نمایشی برای الهام‌بخشی در ست‌کردن شال‌های روشن موهر با پانچو و پوشاک تیره ذغالی طراحی شده است. در سفارش واقعی از طریق دایرکت اینستاگرام می‌توانید هر قطعه را جداگانه یا به‌صورت ست انتخاب کنید.',
    variants: [
      {
        id: 'set-editorial-full',
        label: 'ست کامل · شال اوت‌میل + پانچو ذغالی',
        colorName: 'ذغالی و اوت‌میل',
        colorHex: '#2c2e2d',
        optionGroupLabel: 'ترکیب انتخابی',
        optionValue: 'ست کامل دو‌تکه (فری‌سایز)',
        price: 4280000,
        stock: 2,
        image: heroCampaignImg,
      },
      {
        id: 'set-editorial-poncho',
        label: 'پانچو پشمی ذغالی · فری‌سایز',
        colorName: 'ذغالی عمیق',
        colorHex: '#1f2120',
        optionGroupLabel: 'ترکیب انتخابی',
        optionValue: 'فقط پانچو (فری‌سایز)',
        price: 2850000,
        stock: 3,
        image: heroCampaignImg,
      },
    ],
    specs: [
      { label: 'اقلام ست نمایشی', value: 'شال موهر اوت‌میل + پانچو پشمی ذغالی' },
      { label: 'تولید و عرضه', value: 'کالکشن فصلی با تعداد محدود' },
      { label: 'سایزبندی پانچو', value: 'فری‌سایز با افتادگی آزاد روی شانه' },
      { label: 'ارسال', value: 'ارسال به سراسر ایران پس از هماهنگی در دایرکت' },
    ],
    faqs: [
      {
        question: 'آیا امکان خرید تکی شال یا پانچو از این ست وجود دارد؟',
        answer:
          'بله، در بخش انتخاب ترکیب می‌توانید نسخه تک‌تکه پانچو یا از صفحه شال موهر اوت‌میل نسخه شال را جداگانه انتخاب کنید.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
