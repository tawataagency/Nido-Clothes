import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'lounge'
  | 'knit'
  | 'tshirt'
  | 'linen'
  | 'cardigan'
  | 'hoodie'
  | 'joggers'
  | 'shawl';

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
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-lounge',
    title: 'ست راحتی',
    icon: 'lounge',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ست دو تکه آرامش در رنگ رز خاکی',
        caption: 'ترکیب لطافت نخ‌پنبه و برش آزاد برای استراحت و استفاده روزمره در خانه.',
        accentLabel: 'لباس راحتی',
        targetProductId: 'nido-lounge-set-rose',
        gradientClass: 'from-[#2D2125] via-[#4C333B] to-[#2D2125]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز و رنگ متناسب با سلیقه شما',
        caption: 'تنوع رنگ و راهنمای سایز نمونه در صفحه جزئیات هر محصول قابل مشاهده است.',
        accentLabel: 'تنوع کالکشن',
        targetProductId: 'nido-lounge-set-rose',
        gradientClass: 'from-[#36272C] via-[#5F3F48] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'پلیور بافت',
    icon: 'knit',
    badge: 'فصل',
    slides: [
      {
        id: 'st-2-1',
        headline: 'بافت کبریتی نرم با رنگ‌های خنثی',
        caption: 'پلیور اوت‌میل نیدو با گرمای متعادل، گزینه‌ای شیک برای استایل پاییز و زمستان.',
        accentLabel: 'لباس بافت',
        targetProductId: 'nido-knit-pullover-oat',
        gradientClass: 'from-[#352927] via-[#57453F] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-tshirt',
    title: 'تیشرت نخی',
    icon: 'tshirt',
    slides: [
      {
        id: 'st-3-1',
        headline: 'تیشرت نخ‌پنبه با دوخت تمیز',
        caption: 'پارچه تنفس‌پذیر با گرماژ متعادل برای استفاده چهارفصل و ست‌کردن آسان.',
        accentLabel: 'بیسیک روزمره',
        targetProductId: 'nido-tshirt-combed-ivory',
        gradientClass: 'from-[#38272C] via-[#66454E] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'پیراهن لینن',
    icon: 'linen',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'خنکی و سادگی با پیراهن نسیم',
        caption: 'الیاف ترکیبی لینن و نخ با تن‌خور آزاد برای روزهای معتدل و گرم.',
        accentLabel: 'پوشاک روزمره',
        targetProductId: 'nido-linen-shirt-sand',
        gradientClass: 'from-[#342A25] via-[#59483D] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگان',
    icon: 'cardigan',
    slides: [
      {
        id: 'st-5-1',
        headline: 'استایل لایه‌ای با کاردیگان کاکائویی',
        caption: 'بافت ظریف با دکمه‌های هم‌رنگ که به‌سادگی روی تیشرت یا شومیز قرار می‌گیرد.',
        accentLabel: 'بافت روزمره',
        targetProductId: 'nido-cardigan-taupe',
        gradientClass: 'from-[#302424] via-[#543E3A] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی کژوال',
    icon: 'hoodie',
    slides: [
      {
        id: 'st-6-1',
        headline: 'هودی دورس لطیف برای روزهای خنک',
        caption: 'طراحی ساده با جیب کانگورویی و کلاه دولایه در رنگ‌های آرام نیدو.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'nido-hoodie-oversize',
        gradientClass: 'from-[#332429] via-[#5A3D47] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-joggers',
    title: 'شلوار راحتی',
    icon: 'joggers',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شلوار دورس سبک کمرکش',
        caption: 'آزادی حرکت و نرمی دلپذیر برای استراحت در منزل و پیاده‌روی روزانه.',
        accentLabel: 'لباس راحتی',
        targetProductId: 'nido-joggers-cotton',
        gradientClass: 'from-[#2F2527] via-[#4D3D40] to-[#2D2125]',
      },
    ],
  },
  {
    id: 'story-shawl',
    title: 'شال لطیف',
    icon: 'shawl',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شال بافت چهارفصل در پالت رز و بژ',
        caption: 'سبک و نرم برای تکمیل هماهنگی رنگی پوشاک روزمره.',
        accentLabel: 'اکسسوری',
        targetProductId: 'nido-knit-shawl',
        gradientClass: 'from-[#38272D] via-[#684651] to-[#2D2125]',
      },
    ],
  },
];
