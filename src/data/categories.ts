export type CategoryId =
  | 'all'
  | 'mohair-shawl'
  | 'big-scarf'
  | 'poncho'
  | 'autumn-wear';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام آثار منتخب کالکشن پاییزه و زمستانه نُورا',
  },
  {
    id: 'mohair-shawl',
    title: 'شال موهر و کشمیر',
    shortTitle: 'شال موهر',
    description: 'شال‌های برس‌خورده موهر و کشمیر لطیف در رنگ‌های خنثی و اصیل',
  },
  {
    id: 'big-scarf',
    title: 'بیگ اسکارف',
    shortTitle: 'بیگ اسکارف',
    description: 'بیگ اسکارف‌های گرم و حجیم با بافت کلاسیک و ریشه‌دوزی ظریف',
  },
  {
    id: 'poncho',
    title: 'پانچو و شال‌شنل',
    shortTitle: 'پانچو',
    description: 'پانچوهای پشمی مینیمال با فرم آزاد و تن‌خور خاص',
  },
  {
    id: 'autumn-wear',
    title: 'پوشاک پاییزه و زمستانه',
    shortTitle: 'پوشاک فصل',
    description: 'ژاکت‌های بافتنی و ست‌های کالکشن محدود ویژه روزهای سرد',
  },
];
