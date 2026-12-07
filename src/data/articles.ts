import heroCollectionImg from '../assets/images/hero_nido_collection_1796653793282.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1796653793720.jpg';
import cottonTshirtImg from '../assets/images/product_cotton_tshirt_1796653794090.jpg';
import linenShirtImg from '../assets/images/product_linen_shirt_1796653795070.jpg';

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
    id: 'art-capsule-wardrobe',
    title: 'چطور یک کمد لباس کژوال و راحت برای تمام فصل‌های سال بسازیم؟',
    excerpt:
      'انتخاب آیتم‌های پایه با رنگ‌های خنثی و پارچه‌های باکیفیت، ست‌کردن استایل روزمره را ساده و لذت‌بخش می‌کند.',
    content: [
      'داشتن کمد لباسی کاربردی به معنای شلوغ‌بودن کمد نیست؛ بلکه انتخاب چند قطعه خوش‌دوخت در رنگ‌های هماهنگ مثل کرم، شیری، رز خاکی و زغالی می‌تواند ده‌ها ترکیب ساده و شیک بسازد.',
      'تیشرت‌های نخ‌پنبه باکیفیت پایه اصلی این ترکیب هستند که در روزهای گرم به‌تنهایی و در پاییز زیر کاردیگان یا پیراهن لینن استفاده می‌شوند.',
      'در کنار آن، یک ست لباس راحتی لطیف و یک پلیور بافت کبریتی کمک می‌کند در خانه و بیرون از خانه همیشه احساس راحتی و آراستگی داشته باشید.',
    ],
    author: 'تحریریه نیدو',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroCollectionImg,
    featured: true,
  },
  {
    id: 'art-knitwear-care',
    title: 'اصول نگهداری و شست‌وشوی لباس‌های بافت برای حفظ لطافت و فرم',
    excerpt: 'چند نکته ساده برای جلوگیری از کش‌آمدن یا پرزدهی پلیورها و کاردیگان‌های محبوبتان.',
    content: [
      'لباس‌های بافت بهتر است با آب سرد یا ولرم (حداکثر ۳۰ درجه) و شوینده ملایم شسته شوند تا الیاف آن‌ها سفت نشود.',
      'پس از شست‌وشو به‌جای آویزان‌کردن روی چوب‌لباسی، لباس بافت را به‌صورت افقی روی حوله تمیز پهن کنید تا وزن آب باعث کشیدگی سرشانه‌ها نشود.',
    ],
    author: 'راهنمای استایل نیدو',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: knitSweaterImg,
  },
  {
    id: 'art-cotton-quality',
    title: 'شناخت پارچه نخ‌پنبه باکیفیت در خرید تیشرت و لباس راحتی',
    excerpt: 'گرماژ پارچه، لطافت بافت و دوخت یقه چه نقشی در ماندگاری لباس‌های روزمره دارند؟',
    content: [
      'پنبه شانه‌شده (Combed Cotton) الیاف کوتاه و زبر را حذف می‌کند و سطحی یکدست، نرم و تنفس‌پذیر به لباس می‌دهد.',
      'توجه به دوخت سرشانه و نوار داخلی یقه نیز باعث می‌شود تیشرت پس از شست‌وشوهای مکرر فرم مرتب خود را از دست ندهد.',
    ],
    author: 'تحریریه نیدو',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: cottonTshirtImg,
  },
  {
    id: 'art-linen-breathability',
    title: 'چرا ترکیب لینن و پنبه برای پوشاک روزمره انتخابی ایده‌آل است؟',
    excerpt: 'تعادل میان خنکی و گردش هوای لینن با نرمی و چروک‌پذیری کمتر الیاف پنبه.',
    content: [
      'پارچه لینن به‌طور طبیعی هوا را به‌خوبی عبور می‌دهد و رطوبت را جذب می‌کند؛ وقتی با پنبه ترکیب شود، لطافت بیشتری پیدا کرده و اتوکشی آن بسیار آسان‌تر می‌شود.',
    ],
    author: 'راهنمای استایل نیدو',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: linenShirtImg,
  },
];
