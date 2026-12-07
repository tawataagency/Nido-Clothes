export type CategoryId =
  | 'all'
  | 'loungewear'
  | 'tshirts'
  | 'knitwear'
  | 'everyday'
  | 'seasonal';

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
    description: 'نمایش تمام پوشاک نمونه فروشگاه نیدو در استایل‌های روزمره و راحتی',
  },
  {
    id: 'loungewear',
    title: 'لباس راحتی',
    shortTitle: 'راحتی',
    description: 'ست‌های دو تکه و شلوارهای نخی نرم برای استفاده در خانه و استراحت',
  },
  {
    id: 'tshirts',
    title: 'تیشرت نخی',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های نخ‌پنبه با تن‌خور راحت و رنگ‌بندی مینیمال برای هر فصل',
  },
  {
    id: 'knitwear',
    title: 'لباس بافت',
    shortTitle: 'بافت',
    description: 'پلیورهای کبریتی و کاردیگان‌های لطیف مناسب روزهای خنک سال',
  },
  {
    id: 'everyday',
    title: 'پوشاک روزمره',
    shortTitle: 'روزمره',
    description: 'پیراهن‌های لینن، هودی و تونیک‌های ساده با دوخت تمیز و کاربردی',
  },
  {
    id: 'seasonal',
    title: 'شال و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'شال‌های بافت سبک و تکمیل‌کننده‌های استایل روزمره نیدو',
  },
];
