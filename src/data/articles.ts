import heroCampaignImg from '../assets/images/hero_nora_mohair_campaign_1797753407725.jpg';
import mohairOatImg from '../assets/images/product_mohair_shawl_oat_1797753408213.jpg';
import bigScarfCharcoalImg from '../assets/images/product_big_scarf_charcoal_1797753407499.jpg';
import woolPonchoCamelImg from '../assets/images/product_wool_poncho_camel_1797753407680.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-mohair-guide',
    title: 'چگونه شال موهر مناسب استایل پاییزه و زمستانه را انتخاب کنیم؟',
    excerpt:
      'نکات ساده برای شناخت بافت، انتخاب قواره متناسب و هماهنگ‌کردن رنگ‌های خنثی با پالتوهای تیره و روشن.',
    content: [
      'شال‌های موهر به دلیل الیاف سبک اما گرم، یکی از کاربردی‌ترین گزینه‌ها برای روزهای خنک پاییز و زمستان هستند.',
      'اگر پالتو یا کت شما رنگ‌های تیره مانند مشکی، ذغالی یا قهوه‌ای اسپرسو دارد، طیف‌های کرم سنگی و اوت‌میل تضاد آرام و لوکسی ایجاد می‌کنند.',
      'برای استایل‌های لایه‌ای و مینیمال، انتخاب قواره‌های بزرگ‌تر کمک می‌کند شال را هم روی شانه بیندازید و هم به‌صورت دورگردنی حجیم ببندید.',
    ],
    author: 'تحریریه نُورا',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: heroCampaignImg,
    featured: true,
  },
  {
    id: 'art-care-wool',
    title: 'اصول نگهداری و شست‌وشوی شال‌های موهر و کشمیر در خانه',
    excerpt:
      'با رعایت چند نکته ساده، لطافت و فرم بافت شال‌های پشمی و موهر را برای فصل‌های طولانی حفظ کنید.',
    content: [
      'بهترین روش شست‌وشوی شال موهر و کشمیر، استفاده از آب سرد و شوینده ملایم مخصوص بافت‌های ظریف است.',
      'پس از آبکشی، شال را نچلانید؛ آب اضافی آن را بین دو حوله خشک بگیرید و به‌صورت صاف دور از نور مستقیم خورشید پهن کنید.',
    ],
    author: 'مجله نُورا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: mohairOatImg,
  },
  {
    id: 'art-big-scarf-styling',
    title: 'سه روش کلاسیک و مدرن برای بستن بیگ اسکارف‌های چهارخانه',
    excerpt:
      'از حالت افتاده روی شانه تا گره پاریسی ساده برای هماهنگی با استایل‌های روزمره و رسمی.',
    content: [
      'بیگ اسکارف‌های چهارخانه در طیف ذغالی و عاجی به‌سادگی نقطه کانونی یک استایل تک‌رنگ می‌شوند.',
      'قرار دادن شال به‌صورت نامتقارن روی کت و ثابت‌کردن آن در یک سمت، ظاهری مرتب و متفاوت در عین سادگی می‌سازد.',
    ],
    author: 'تحریریه نُورا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: bigScarfCharcoalImg,
  },
  {
    id: 'art-poncho-layering',
    title: 'راهنمای لایه‌سازی با پانچوهای پشمی در روزهای سرد سال',
    excerpt:
      'ترکیب پانچوهای مینیمال با یقه اسکی‌های جذب و بوت‌های چرم در پالت رنگ‌های زمین.',
    content: [
      'پانچوهای برش آزاد تعادل زیبایی در کنار لباس‌های پایه جذب مانند بلوزهای یقه اسکی ایجاد می‌کنند.',
      'نگهداری پانچو به شکل تاشده در کمد باعث می‌شود سرشانه و لبه نامتقارن آن همیشه ایستایی اولیه خود را حفظ کند.',
    ],
    author: 'مجله نُورا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: woolPonchoCamelImg,
  },
];
