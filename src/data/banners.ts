import type { CategoryId } from './categories';

import heroCollectionImg from '../assets/images/hero_nido_collection_1796653793282.jpg';
import loungeSetImg from '../assets/images/product_lounge_set_1796653794090.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1796653793720.jpg';
import cottonTshirtImg from '../assets/images/product_cotton_tshirt_1796653794090.jpg';
import linenShirtImg from '../assets/images/product_linen_shirt_1796653795070.jpg';
import cardiganKnitImg from '../assets/images/product_cardigan_knit_1796653794971.jpg';
import knitShawlSvg from '../assets/images/product_knit_shawl.svg';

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

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن جدید نیدو · Nido Clothes',
    title: 'پوشاک راحت، ساده و خوش‌دوخت',
    subtitle: 'از ست‌های راحتی خانگی تا بافت‌های نرم و تیشرت‌های نخی — راحتی و زیبایی در هر فصل',
    ctaLabel: 'مشاهده ست آرامش',
    targetProductId: 'nido-lounge-set-rose',
    image: heroCollectionImg,
    gradientBg: 'from-[#2D2125] via-[#3E2B32] to-[#5B3D46]',
  },
  {
    id: 'slide-knitwear',
    eyebrow: 'گرمای لطیف پاییز و زمستان',
    title: 'پلیورها و کاردیگان‌های بافت نیدو',
    subtitle: 'بافت‌های کبریتی و ظریف با رنگ‌های گرم و خنثی برای لایه‌پوشی روزمره',
    ctaLabel: 'بررسی لباس‌های بافت',
    targetCategory: 'knitwear',
    image: knitSweaterImg,
    gradientBg: 'from-[#2D2125] via-[#433036] to-[#6E4D57]',
  },
  {
    id: 'slide-basics',
    eyebrow: 'الیاف طبیعی و تنفس‌پذیر',
    title: 'تیشرت‌های نخی و پیراهن‌های لینن',
    subtitle: 'طراحی مینیمال با پارچه‌های لطیف برای استایل‌های روزمره و کژوال',
    ctaLabel: 'مشاهده تیشرت‌ها',
    targetCategory: 'tshirts',
    image: cottonTshirtImg,
    gradientBg: 'from-[#332429] via-[#4A343B] to-[#7A545E]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-lounge',
    tag: 'استراحت و خانه',
    title: 'ست‌های لباس راحتی',
    subtitle: 'نرم، آزاد و تنفس‌پذیر',
    categoryId: 'loungewear',
    image: loungeSetImg,
    surfaceGradient: 'from-[#3A292F] via-[#533A42] to-[#7C545E]',
  },
  {
    id: 'quad-knit',
    tag: 'فصل خنک',
    title: 'پلیور و کاردیگان بافت',
    subtitle: 'گرمای لطیف با رنگ‌های خنثی',
    categoryId: 'knitwear',
    image: cardiganKnitImg,
    surfaceGradient: 'from-[#36282C] via-[#4E3B3F] to-[#6E5650]',
  },
  {
    id: 'quad-tshirts',
    tag: 'استایل روزمره',
    title: 'تیشرت‌های نخ‌پنبه',
    subtitle: 'ساده و خوش‌تن‌خور',
    categoryId: 'tshirts',
    image: cottonTshirtImg,
    surfaceGradient: 'from-[#3B2A30] via-[#573F47] to-[#875D67]',
  },
  {
    id: 'quad-seasonal',
    tag: 'تکمیل استایل',
    title: 'شال و پوشاک لینن',
    subtitle: 'جزئیات لطیف چهارفصل',
    categoryId: 'seasonal',
    image: knitShawlSvg,
    surfaceGradient: 'from-[#2F2327] via-[#46343A] to-[#6D4F58]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-lounge', name: 'Cozy Lounge', subtitle: 'لباس‌های راحتی خانگی' },
  { id: 'c-cotton', name: 'Combed Cotton', subtitle: 'تیشرت‌های نخ‌پنبه لطیف' },
  { id: 'c-knit', name: 'Soft Knitwear', subtitle: 'پلیور و کاردیگان بافت' },
  { id: 'c-linen', name: 'Everyday Linen', subtitle: 'پیراهن‌های خنک روزمره' },
  { id: 'c-relaxed', name: 'Relaxed Fit', subtitle: 'قواره‌های آزاد و راحت' },
  { id: 'c-palette', name: 'Dusty Rose', subtitle: 'پالت رنگ آرام و مینیمال' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-seasons', name: 'Four Seasons', subtitle: 'مناسب تمام فصل‌های سال' },
  { id: 'c-breathable', name: 'Breathable', subtitle: 'پارچه‌های تنفس‌پذیر و سبک' },
  { id: 'c-layers', name: 'Layered Style', subtitle: 'ترکیب آسان در استایل روزانه' },
  { id: 'c-simple', name: 'Simple Lines', subtitle: 'برش‌های ساده و تمیز' },
  { id: 'c-capsule', name: 'Capsule Closet', subtitle: 'آیتم‌های کاربردی کمد لباس' },
  { id: 'c-nido', name: 'Nido Clothes', subtitle: 'انتخاب روزمره باکیفیت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-lounge',
    title: 'لباس‌های راحتی و ست‌های خانگی',
    subtitle: 'پارچه‌های لطیف نخی برای حس آرامش در تمام روز',
    categoryId: 'loungewear',
    image: loungeSetImg,
  },
  {
    id: 'spot-everyday',
    title: 'پوشاک روزمره، پیراهن و تونیک',
    subtitle: 'استایل‌های ساده و کاربردی با تن‌خور راحت',
    categoryId: 'everyday',
    image: linenShirtImg,
  },
];
