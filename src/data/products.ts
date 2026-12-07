import type { CategoryId } from './categories';

import loungeSetImg from '../assets/images/product_lounge_set_1796653794090.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1796653793720.jpg';
import cottonTshirtImg from '../assets/images/product_cotton_tshirt_1796653794090.jpg';
import linenShirtImg from '../assets/images/product_linen_shirt_1796653795070.jpg';
import cardiganKnitImg from '../assets/images/product_cardigan_knit_1796653794971.jpg';
import hoodieCasualSvg from '../assets/images/product_hoodie_casual.svg';
import joggersComfortSvg from '../assets/images/product_joggers_comfort.svg';
import tunicEverydaySvg from '../assets/images/product_tunic_everyday.svg';
import knitShawlSvg from '../assets/images/product_knit_shawl.svg';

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
    id: 'nido-lounge-set-rose',
    title: 'ست لباس راحتی دو تکه نیدو مدل آرامش',
    englishModel: 'Nido Cozy Lounge Set',
    brandName: 'Nido Clothes',
    categoryId: 'loungewear',
    categoryLabel: 'لباس راحتی',
    image: loungeSetImg,
    gallery: [loungeSetImg, joggersComfortSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب فصل',
    bestSellerRank: 1,
    shortDescription:
      'ست بلوز یقه گرد و شلوار کمرکش از جنس نخ‌پنبه لطیف و تنفس‌پذیر مناسب استراحت و استفاده روزانه.',
    fullDescription:
      'این محصول نمونه برای نمایش تجربه انتخاب رنگ و سایز پوشاک راحتی در فروشگاه نیدو طراحی شده است. پارچه نخی لطیف با کشسانی ملایم و برش آزاد، آزادی حرکت و نرمی دلپذیری روی پوست ایجاد می‌کند.',
    variants: [
      {
        id: 'lounge-rose-sm',
        label: 'رز خاکی · سایز S/M',
        colorName: 'رز خاکی',
        colorHex: '#A0727B',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'S / M (قواره آزاد)',
        price: 1480000,
        originalPrice: 1720000,
        stock: 9,
        image: loungeSetImg,
      },
      {
        id: 'lounge-rose-lxl',
        label: 'رز خاکی · سایز L/XL',
        colorName: 'رز خاکی',
        colorHex: '#A0727B',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L / XL (قواره آزاد)',
        price: 1480000,
        originalPrice: 1720000,
        stock: 6,
        image: loungeSetImg,
      },
      {
        id: 'lounge-oat-sm',
        label: 'کرم نباتی · سایز S/M',
        colorName: 'کرم نباتی',
        colorHex: '#E5DDD5',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'S / M (قواره آزاد)',
        price: 1520000,
        stock: 0,
        image: loungeSetImg,
      },
    ],
    specs: [
      { label: 'نوع محصول (نمونه)', value: 'ست دو تکه بلوز و شلوار راحتی' },
      { label: 'جنس پارچه', value: 'نخ‌پنبه شانه‌شده با الیاف تنفس‌پذیر' },
      { label: 'تن‌خور / قواره', value: 'راحت و آزاد (Relaxed Fit)' },
      { label: 'فصل مناسب', value: 'چهارفصل — مناسب خانه و استراحت' },
      { label: 'پیشنهاد شست‌وشو', value: 'شست‌وشو با آب ۳۰ درجه و دور ملایم' },
    ],
    faqs: [
      {
        question: 'قواره این ست راحتی چگونه است؟',
        answer:
          'این مدل نمونه با قواره آزاد طراحی شده است تا در استفاده طولانی‌مدت در خانه احساس کشیدگی یا تنگی ایجاد نکند.',
      },
      {
        question: 'آیا بلوز و شلوار با هم عرضه می‌شوند؟',
        answer: 'بله، در این آیتم نمایشی بلوز و شلوار به‌صورت یک ست هماهنگ دو تکه تعریف شده‌اند.',
      },
    ],
  },
  {
    id: 'nido-knit-pullover-oat',
    title: 'پلیور بافت کبریتی نیدو مدل اوت‌میل',
    englishModel: 'Nido Ribbed Knit Pullover',
    brandName: 'Nido Clothes',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitSweaterImg,
    gallery: [knitSweaterImg, cardiganKnitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پلیور بافت کبریتی با بافت نرم و گرم، سرآستین کشباف و طراحی ساده قابل ست‌کردن در پاییز و زمستان.',
    fullDescription:
      'پلیور اوت‌میل نیدو با بافت عمودی ظریف و یقه گرد کلاسیک، برای لایه‌پوشی روی تیشرت یا استفاده به‌تنهایی در روزهای خنک سال ایده‌آل است. رنگ‌های خنثی و لطیف این مدل به‌راحتی با انواع شلوار و پالتو هماهنگ می‌شوند.',
    variants: [
      {
        id: 'knit-oat-m',
        label: 'کرم اوت‌میل · سایز M',
        colorName: 'کرم اوت‌میل',
        colorHex: '#DDD2C4',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (مناسب سایز ۳۸ تا ۴۲)',
        price: 1690000,
        originalPrice: 1950000,
        stock: 11,
        image: knitSweaterImg,
      },
      {
        id: 'knit-oat-l',
        label: 'کرم اوت‌میل · سایز L',
        colorName: 'کرم اوت‌میل',
        colorHex: '#DDD2C4',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L (مناسب سایز ۴۲ تا ۴۶)',
        price: 1690000,
        originalPrice: 1950000,
        stock: 5,
        image: knitSweaterImg,
      },
      {
        id: 'knit-blush-m',
        label: 'رز پودری · سایز M',
        colorName: 'رز پودری',
        colorHex: '#CEA9B0',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (مناسب سایز ۳۸ تا ۴۲)',
        price: 1740000,
        stock: 4,
        image: knitSweaterImg,
      },
    ],
    specs: [
      { label: 'نوع بافت (نمونه)', value: 'بافت کبریتی متوسط با نخ لطیف ضدحساسیت' },
      { label: 'مدل یقه', value: 'گرد کشباف کلاسیک' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و اوایل بهار' },
      { label: 'نحوه نگهداری', value: 'خشک‌کردن به‌صورت پهن‌شدگی برای حفظ فرم بافت' },
    ],
    faqs: [
      {
        question: 'آیا بافت کبریتی این مدل پرزدهی دارد؟',
        answer:
          'در این محصول نمونه از نخ تابیده‌شده با تراکم مناسب در نظر گرفته شده که در صورت شست‌وشوی ملایم فرم و لطافت خود را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'nido-tshirt-combed-ivory',
    title: 'تیشرت نخ‌پنبه روزمره نیدو مدل کلاسیک',
    englishModel: 'Nido Combed Cotton Tee',
    brandName: 'Nido Clothes',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت نخی',
    image: cottonTshirtImg,
    gallery: [cottonTshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'تیشرت ساده و خوش‌فرم از نخ‌پنبه با گرماژ متعادل، یقه دوخته‌شده تمیز و لمس نرم.',
    fullDescription:
      'تیشرت روزمره نیدو یکی از پایه‌های اصلی کمد لباس کژوال است؛ هم برای استفاده در منزل و هم برای استایل بیرونی زیر کاردیگان یا پیراهن لینن به‌خوبی می‌نشیند.',
    variants: [
      {
        id: 'tee-ivory-m',
        label: 'شیری گرم · سایز M',
        colorName: 'شیری گرم',
        colorHex: '#F3ECE4',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (قواره استاندارد)',
        price: 680000,
        originalPrice: 790000,
        stock: 16,
        image: cottonTshirtImg,
      },
      {
        id: 'tee-blush-l',
        label: 'صورتی چرک · سایز L',
        colorName: 'صورتی چرک',
        colorHex: '#D7A4A7',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L (قواره استاندارد)',
        price: 680000,
        originalPrice: 790000,
        stock: 12,
        image: cottonTshirtImg,
      },
      {
        id: 'tee-blush-xl',
        label: 'صورتی چرک · سایز XL',
        colorName: 'صورتی چرک',
        colorHex: '#D7A4A7',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'XL (قواره استاندارد)',
        price: 710000,
        stock: 7,
        image: cottonTshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۱۰۰٪ نخ‌پنبه سوپر کامب' },
      { label: 'گرماژ پارچه', value: '۲۰۰ گرم بر مترمربع (غیربدن‌نما)' },
      { label: 'یقه و دوخت', value: 'یقه گرد کشباف با نوار دوزی تقویتی داخلی' },
      { label: 'کاربرد', value: 'استفاده روزمره، لایه‌پوشی و لباس راحتی' },
    ],
    faqs: [
      {
        question: 'آیا رنگ شیری بدن‌نما است؟',
        answer: 'به‌دلیل گرماژ متعادل پارچه، ضخامت تیشرت برای استفاده روزمره مناسب و پوشیده است.',
      },
    ],
  },
  {
    id: 'nido-linen-shirt-sand',
    title: 'پیراهن روزمره لینن و نخ نیدو مدل نسیم',
    englishModel: 'Nido Everyday Linen Shirt',
    brandName: 'Nido Clothes',
    categoryId: 'everyday',
    categoryLabel: 'پوشاک روزمره',
    image: linenShirtImg,
    gallery: [linenShirtImg, tunicEverydaySvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پیراهن دکمه‌دار خنک با ترکیب الیاف لینن و پنبه، جیب سینه و برش آزاد برای استایل‌های کژوال.',
    fullDescription:
      'پیراهن نسیم نیدو با الهام از استایل‌های مینیمال روزمره طراحی شده است. ایستایی طبیعی پارچه لینن-پنبه در کنار دکمه‌های هم‌رنگ، این لباس را برای مهمانی‌های دوستانه، محیط کار کژوال و سفر به گزینه‌ای همه‌کاره تبدیل می‌کند.',
    variants: [
      {
        id: 'linen-sand-m',
        label: 'شنی گرم · سایز M',
        colorName: 'شنی گرم',
        colorHex: '#D1BEA5',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (آزاد و راحت)',
        price: 1580000,
        originalPrice: 1840000,
        stock: 8,
        image: linenShirtImg,
      },
      {
        id: 'linen-sand-l',
        label: 'شنی گرم · سایز L',
        colorName: 'شنی گرم',
        colorHex: '#D1BEA5',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L (آزاد و راحت)',
        price: 1580000,
        stock: 5,
        image: linenShirtImg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف (نمونه)', value: 'ترکیب لینن طبیعی و نخ‌پنبه برای کاهش چروک' },
      { label: 'جزئیات طراحی', value: 'یقه کلاسیک، یک جیب سینه و آستین قابل تا زدن' },
      { label: 'فصل مناسب', value: 'بهار، تابستان و اوایل پاییز' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان این پیراهن را به‌صورت رویه روی تیشرت پوشید؟',
        answer: 'بله، برش آزاد آن امکان پوشیدن به‌تنهایی یا به‌عنوان رویه روی تیشرت‌های نخی را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'nido-cardigan-taupe',
    title: 'کاردیگان بافت دکمه‌دار نیدو مدل کاکائویی',
    englishModel: 'Nido Soft Knit Cardigan',
    brandName: 'Nido Clothes',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: cardiganKnitImg,
    gallery: [cardiganKnitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ژاکت بافت یقه هفت با دکمه‌های کلاسیک، بافت نرم و گرم مناسب استایل لایه‌ای روزمره.',
    fullDescription:
      'کاردیگان کاکائویی نیدو با بافت ظریف و تن‌خور متعادل، به‌راحتی روی تیشرت، شومیز یا لباس راحتی پوشیده می‌شود و گرمای مطبوعی بدون سنگینی اضافه فراهم می‌کند.',
    variants: [
      {
        id: 'cardigan-taupe-m',
        label: 'قهوه‌ای تاوپ · سایز M',
        colorName: 'قهوه‌ای تاوپ',
        colorHex: '#7D635B',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (مناسب سایز ۳۸ تا ۴۲)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 7,
        image: cardiganKnitImg,
      },
      {
        id: 'cardigan-plum-l',
        label: 'بادمجانی دودی · سایز L',
        colorName: 'بادمجانی دودی',
        colorHex: '#4F3C43',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L (مناسب سایز ۴۲ تا ۴۶)',
        price: 1850000,
        stock: 6,
        image: cardiganKnitImg,
      },
    ],
    specs: [
      { label: 'نوع لباس (نمونه)', value: 'کاردیگان یقه هفت دکمه‌دار' },
      { label: 'بافت', value: 'بافت ریز و لطیف با حاشیه کشباف سرآستین و پایین تنه' },
      { label: 'کاربرد', value: 'استایل پاییزه، محیط کار و استفاده روزمره' },
    ],
    faqs: [
      {
        question: 'دکمه‌های کاردیگان از چه جنسی هستند؟',
        answer: 'دکمه‌های مات هم‌رنگ با بدنه لباس برای حفظ ظاهر مینیمال و یکدست طراحی شده‌اند.',
      },
    ],
  },
  {
    id: 'nido-hoodie-oversize',
    title: 'هودی کژوال نیدو مدل آستین‌راحت',
    englishModel: 'Nido Relaxed Hoodie',
    brandName: 'Nido Clothes',
    categoryId: 'everyday',
    categoryLabel: 'پوشاک روزمره',
    image: hoodieCasualSvg,
    gallery: [hoodieCasualSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'هودی نخی-دورس با جیب کانگورویی، کلاه دولایه و قواره راحت مناسب پیاده‌روی و دورهمی.',
    fullDescription:
      'مدل نمونه هودی کژوال نیدو با دوخت محکم درزها و بند کلاه هم‌رنگ، همراه همیشگی استایل‌های خیابانی و روزهای خنک است.',
    variants: [
      {
        id: 'hoodie-mauve-m',
        label: 'رز دودی · سایز M',
        colorName: 'رز دودی',
        colorHex: '#B59097',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (اورسایز ملایم)',
        price: 1390000,
        originalPrice: 1590000,
        stock: 10,
        image: hoodieCasualSvg,
      },
      {
        id: 'hoodie-charcoal-l',
        label: 'زغالی گرم · سایز L',
        colorName: 'زغالی گرم',
        colorHex: '#3B3034',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L (اورسایز ملایم)',
        price: 1390000,
        stock: 4,
        image: hoodieCasualSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه‌ای لطیف' },
      { label: 'مدل جیب', value: 'جیب کانگورویی جلویی' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان' },
    ],
    faqs: [
      {
        question: 'آیا کلاه این هودی آستر دارد؟',
        answer: 'در طراحی نمونه کلاه به‌صورت دولایه با ایستایی مناسب در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'nido-joggers-cotton',
    title: 'شلوار راحتی کمرکش نیدو مدل دورس سبک',
    englishModel: 'Nido Comfort Joggers',
    brandName: 'Nido Clothes',
    categoryId: 'loungewear',
    categoryLabel: 'لباس راحتی',
    image: joggersComfortSvg,
    gallery: [joggersComfortSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'شلوار راحتی با کمر کشی پهن، بند تنظیم‌کننده و جیب‌های کناری کاربردی.',
    fullDescription:
      'شلوار دورس سبک نیدو گزینه‌ای راحت برای خانه، سفر و کارهای روزانه است و به‌خوبی با تیشرت‌ها و هودی‌های کالکشن ست می‌شود.',
    variants: [
      {
        id: 'jogger-sand-m',
        label: 'خاکی روشن · سایز M',
        colorName: 'خاکی روشن',
        colorHex: '#CFC0B8',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M (دمپا کشباف)',
        price: 960000,
        originalPrice: 1120000,
        stock: 14,
        image: joggersComfortSvg,
      },
      {
        id: 'jogger-plum-l',
        label: 'دودی گرم · سایز L',
        colorName: 'دودی گرم',
        colorHex: '#4D4347',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L (دمپا کشباف)',
        price: 960000,
        stock: 9,
        image: joggersComfortSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس دونخ پنبه‌ای سبک' },
      { label: 'کمر و دمپا', value: 'کمر کشی همراه بند و دمپا کشباف نرم' },
      { label: 'کاربرد', value: 'لباس راحتی منزل، پیاده‌روی و سفر' },
    ],
    faqs: [],
  },
  {
    id: 'nido-tunic-everyday',
    title: 'تونیک نخی روزمره نیدو مدل مینیمال',
    englishModel: 'Nido Minimal Cotton Tunic',
    brandName: 'Nido Clothes',
    categoryId: 'everyday',
    categoryLabel: 'پوشاک روزمره',
    image: tunicEverydaySvg,
    gallery: [tunicEverydaySvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'تونیک نخی بلند با برش ساده، یقه دکمه‌دار ظریف و پارچه خنک مناسب استفاده روزانه.',
    fullDescription:
      'تونیک مینیمال نیدو با قد مناسب و تن‌خور آزاد، انتخابی راحت و مرتب برای روزهای گرم و بهاری است که هم در منزل و هم در استایل بیرون کاربرد دارد.',
    variants: [
      {
        id: 'tunic-blush-std',
        label: 'صورتی ملایم · سایز آزاد (M/L)',
        colorName: 'صورتی ملایم',
        colorHex: '#DFC8CC',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M / L (فری‌سایز استاندارد)',
        price: 1120000,
        stock: 11,
        image: tunicEverydaySvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'وال نخی لطیف و تنفس‌پذیر' },
      { label: 'تن‌خور', value: 'راحت و آزاد' },
      { label: 'فصل مناسب', value: 'بهار و تابستان' },
    ],
    faqs: [],
  },
  {
    id: 'nido-tshirt-oversize-drop',
    title: 'تیشرت اورسایز سرشانه‌افتاده نیدو',
    englishModel: 'Nido Drop-Shoulder Tee',
    brandName: 'Nido Clothes',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت نخی',
    image: cottonTshirtImg,
    gallery: [cottonTshirtImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'تیشرت قواره آزاد با افتادگی ملایم سرشانه و پارچه نرم نخی برای استایل کژوال.',
    fullDescription:
      'اگر طرفدار استایل‌های ساده و آزاد هستید، تیشرت سرشانه‌افتاده نیدو با فرم راحت و رنگ‌های الهام‌گرفته از پالت برند، گزینه‌ای کاربردی در تمام سال است.',
    variants: [
      {
        id: 'drop-rose-free',
        label: 'رز چرک · فری‌سایز',
        colorName: 'رز چرک',
        colorHex: '#C48F98',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 740000,
        originalPrice: 860000,
        stock: 15,
        image: cottonTshirtImg,
      },
      {
        id: 'drop-ivory-free',
        label: 'شیری · فری‌سایز',
        colorName: 'شیری',
        colorHex: '#F3ECE6',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 740000,
        stock: 9,
        image: cottonTshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌پنبه یک‌رو با لطافت بالا' },
      { label: 'طراحی سرشانه', value: 'سرشانه افتاده (Drop-Shoulder)' },
      { label: 'فصل مناسب', value: 'چهارفصل' },
    ],
    faqs: [],
  },
  {
    id: 'nido-knit-shawl',
    title: 'شال بافت لطیف چهارفصل نیدو',
    englishModel: 'Nido Soft Knit Shawl',
    brandName: 'Nido Clothes',
    categoryId: 'seasonal',
    categoryLabel: 'شال و اکسسوری',
    image: knitShawlSvg,
    gallery: [knitShawlSvg],
    hasVariants: true,
    shortDescription:
      'شال سبک و نرم با ریشه‌های ظریف در دو رنگ هماهنگ با پالت رز خاکی و بژ نیدو.',
    fullDescription:
      'شال لطیف نیدو تکمیل‌کننده استایل‌های بافت و روزمره است و بدون ایجاد سنگینی، ایستایی زیبایی روی سر و شانه دارد.',
    variants: [
      {
        id: 'shawl-blush',
        label: 'بژ صورتی · تک‌سایز',
        colorName: 'بژ صورتی',
        colorHex: '#E7C9CE',
        optionGroupLabel: 'ابعاد (نمونه)',
        optionValue: '۱۹۰ × ۷۵ سانتی‌متر',
        price: 490000,
        originalPrice: 580000,
        stock: 18,
        image: knitShawlSvg,
      },
      {
        id: 'shawl-mauve',
        label: 'رز خاکی · تک‌سایز',
        colorName: 'رز خاکی',
        colorHex: '#A0727B',
        optionGroupLabel: 'ابعاد (نمونه)',
        optionValue: '۱۹۰ × ۷۵ سانتی‌متر',
        price: 490000,
        stock: 10,
        image: knitShawlSvg,
      },
    ],
    specs: [
      { label: 'ابعاد (نمونه)', value: '۱۹۰ × ۷۵ سانتی‌متر' },
      { label: 'جنس', value: 'بافت نخی-اکریلیک سبک و ضدپرز' },
      { label: 'جزئیات', value: 'ریشه‌های ظریف در لبه‌ها' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
