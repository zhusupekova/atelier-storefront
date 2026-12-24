export type Locale = 'ru' | 'kg';

export interface ImgAsset {
  src: string;
  alt: string;
  className?: string;
}

export interface ProductBadge {
  label: string;
  labelKg: string;
  kind: 'plain' | 'sale' | 'soldout';
}

export interface ProductVariant {
  id: string;
  color: string;
  colorKg: string;
  colorHex: string;
  size: string;
  available: boolean;
}

export interface ProductDetailRow {
  label: string;
  labelKg: string;
  body: string;
  bodyKg: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  type: string;
  typeKg: string;
  name: string;
  nameKg: string;
  price: number; // in KGS (сом)
  compareAtPrice?: number;
  badges: ProductBadge[];
  collectionSlugs: string[];
  images: ImgAsset[];
  colorImages?: Record<string, ImgAsset>;
  variants: ProductVariant[];
  details: ProductDetailRow[];
}

export interface CollectionItem {
  slug: string;
  name: string;
  nameKg: string;
  image: ImgAsset;
}

export const MEDIA = {
  heroSuit: import.meta.env.BASE_URL + 'src/assets/images/hero_campaign_suit_1797611882824.jpg',
  heroAutumn: import.meta.env.BASE_URL + 'src/assets/images/hero_autumn_layers_1797611884146.jpg',
  camelCoat: import.meta.env.BASE_URL + 'src/assets/images/product_camel_coat_1797611884402.jpg',
  charcoalCoat: import.meta.env.BASE_URL + 'src/assets/images/product_charcoal_coat_1797611883097.jpg',
  knitCardigan: import.meta.env.BASE_URL + 'src/assets/images/product_knit_cardigan_1797611883450.jpg',
  leatherGoods: import.meta.env.BASE_URL + 'src/assets/images/product_leather_goods_1797611883611.jpg',
  blackDress: import.meta.env.BASE_URL + 'src/assets/images/product_black_dress_1798007721806.jpg',
  oliveSuit: import.meta.env.BASE_URL + 'src/assets/images/product_olive_suit_1798007722179.jpg',
  stripedSweater: import.meta.env.BASE_URL + 'src/assets/images/product_striped_sweater_1798007722832.jpg',
  ochrePullover: import.meta.env.BASE_URL + 'src/assets/images/product_ochre_pullover_1798007723009.jpg',
  toteBag: import.meta.env.BASE_URL + 'src/assets/images/product_tote_bag_1798007722963.jpg',
  ankleBoots: import.meta.env.BASE_URL + 'src/assets/images/product_ankle_boots_1798007725148.jpg',
};

export const FREE_DELIVERY_THRESHOLD = 10000; // 10 000 сом
export const COUNTDOWN_DURATION_MS = 81 * 86400000 + 9 * 3600000 + 58 * 60000;
export const WHATSAPP_PHONE = '996000000000';
export const MBANK_PHONE = '+996000000000';
export const PROMO_CODES: Record<string, number> = {
  ATELIER10: 0.1,
  BISHKEK15: 0.15,
};
export const SHOWROOM_2GIS_URL = 'https://2gis.kg/bishkek/search/%D0%A2%D0%BE%D0%BA%D1%82%D0%BE%D0%B3%D1%83%D0%BB%D0%B0%20125';
export const FITTING_SLOTS = ['10:30', '12:00', '14:00', '16:00', '18:00', '19:15'];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const SIZE_GUIDE_CLOTHING = [
  { size: 'XS', ru: '40–42', chest: '80–84', waist: '60–64', hips: '86–90', height: '160–168' },
  { size: 'S', ru: '42–44', chest: '84–88', waist: '64–68', hips: '90–94', height: '162–172' },
  { size: 'M', ru: '44–46', chest: '88–94', waist: '68–74', hips: '94–100', height: '165–176' },
  { size: 'L', ru: '46–48', chest: '94–100', waist: '74–80', hips: '100–106', height: '168–180' },
  { size: 'XL', ru: '48–50', chest: '100–106', waist: '80–86', hips: '106–112', height: '170–185' },
];

export const SIZE_GUIDE_SHOES = [
  { eu: '37', footCm: '23.5' },
  { eu: '38', footCm: '24.2' },
  { eu: '39', footCm: '25.0' },
  { eu: '40', footCm: '25.7' },
  { eu: '41', footCm: '26.5' },
];

export const KYRGYZ_CITIES = [
  'Бишкек',
  'Ош',
  'Джалал-Абад',
  'Каракол',
  'Чолпон-Ата',
  'Токмок',
  'Нарын',
  'Талас',
  'Баткен',
];

const DEFAULT_DETAILS: ProductDetailRow[] = [
  {
    label: 'Состав и уход',
    labelKg: 'Курамы жана кам көрүү',
    body: 'Натуральная мериносовая шерсть, плотный хлопок и вискоза. Деликатная химчистка или ручная стирка при 30°C. Точный состав указан на внутренней бирке.',
    bodyKg: 'Табигый меринос жүнү, тыгыз пахта жана вискоза. Назик химиялык тазалоо же 30°C кол менен жуу сунушталат. Так курамы ички биркада көрсөтүлгөн.',
  },
  {
    label: 'Доставка и примерка',
    labelKg: 'Жеткирүү жана кийип көрүү',
    body: 'По Бишкеку — курьером за 2–4 часа с бесплатной примеркой до 2 размеров (бесплатно от 10 000 сом). В Ош, Каракол, Джалал-Абад и другие регионы КР — 1–3 рабочих дня.',
    bodyKg: 'Бишкек боюнча — курьер менен 2–4 саатта 2 өлчөмгө чейин акысыз кийип көрүү (10 000 сомдон жогору бекер). Ош, Каракол, Жалал-Абад жана аймактарга — 1–3 жумуш күнү.',
  },
  {
    label: 'Обмен и возврат',
    labelKg: 'Алмаштыруу жана кайтаруу',
    body: 'Бесплатный обмен размера и возврат в течение 14 дней в нашем шоуруме в Бишкеке (ул. Токтогула 125) или через курьера, при сохранении бирок.',
    bodyKg: 'Бишкектеги шоурумда (Токтогул көч., 125) же курьер аркылуу 14 күндүн ичинде өлчөмүн алмаштыруу же кайтаруу акысыз.',
  },
];

function makeVariants(
  color: string,
  colorKg: string,
  colorHex: string,
  prefix: string,
  sizes: string[],
  soldOut: string[] = []
): ProductVariant[] {
  const key = color.toLowerCase().replace(/\s+/g, '-');
  return sizes.map((size) => ({
    id: `${prefix}-${key}-${size.toLowerCase()}`,
    color,
    colorKg,
    colorHex,
    size,
    available: !soldOut.includes(size),
  }));
}

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: 'women',
    name: 'Женщинам',
    nameKg: 'Аялдар',
    image: { src: MEDIA.camelCoat, alt: 'Женская коллекция Atelier', className: 'img-pos-top' },
  },
  {
    slug: 'men',
    name: 'Мужчинам',
    nameKg: 'Эркектер',
    image: { src: MEDIA.charcoalCoat, alt: 'Мужская коллекция Atelier', className: 'img-pos-top' },
  },
  {
    slug: 'accessories',
    name: 'Аксессуары',
    nameKg: 'Аксессуарлар',
    image: { src: MEDIA.toteBag, alt: 'Кожаные сумки и обувь', className: 'img-pos-center' },
  },
  {
    slug: 'new-arrivals',
    name: 'Новинки',
    nameKg: 'Жаңы келгендер',
    image: { src: MEDIA.oliveSuit, alt: 'Новые поступления сезона', className: 'img-pos-top' },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p-cloud-cardigan',
    slug: 'cloud-cardigan',
    sku: 'AT-2401',
    type: 'Трикотаж',
    typeKg: 'Трикотаж',
    name: 'Кардиган Cloud Knit',
    nameKg: 'Cloud Knit кардиганы',
    price: 5400,
    badges: [{ label: 'Быстро разбирают', labelKg: 'Тез өтүүдө', kind: 'plain' }],
    collectionSlugs: ['women', 'new-arrivals'],
    images: [
      { src: MEDIA.knitCardigan, alt: 'Кремовый вязаный кардиган Cloud Knit', className: 'img-pos-top' },
      { src: MEDIA.knitCardigan, alt: 'Крупная вязка кардигана', className: 'img-zoom-knit' },
    ],
    colorImages: {
      Молочный: { src: MEDIA.knitCardigan, alt: 'Молочный кардиган', className: 'img-pos-top' },
      Небесный: { src: MEDIA.knitCardigan, alt: 'Небесный кардиган', className: 'img-tone-cool img-pos-top' },
      Пудровый: { src: MEDIA.knitCardigan, alt: 'Пудровый кардиган', className: 'img-tone-warm img-pos-top' },
    },
    variants: [
      ...makeVariants('Молочный', 'Сүт түстүү', '#f5f0dc', 'cardigan', ['S', 'M', 'L', 'XL'], ['XL']),
      ...makeVariants('Небесный', 'Көк түс', '#7ea8e1', 'cardigan', ['S', 'M', 'L']),
      ...makeVariants('Пудровый', 'Күлгүн', '#e9c8cd', 'cardigan', ['S', 'M']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-shadow-coat',
    slug: 'shadow-coat',
    sku: 'AT-2402',
    type: 'Верхняя одежда',
    typeKg: 'Сырт кийим',
    name: 'Длинное пальто Shadow',
    nameKg: 'Shadow узун пальтосу',
    price: 14900,
    badges: [{ label: 'Распродано', labelKg: 'Түгөндү', kind: 'soldout' }],
    collectionSlugs: ['men'],
    images: [
      { src: MEDIA.charcoalCoat, alt: 'Мужское пальто графитового цвета', className: 'img-pos-top' },
      { src: MEDIA.charcoalCoat, alt: 'Детали кроя пальто Shadow', className: 'img-zoom-charcoal-detail' },
    ],
    colorImages: {
      Графит: { src: MEDIA.charcoalCoat, alt: 'Графитовое пальто', className: 'img-pos-top' },
      Чёрный: { src: MEDIA.charcoalCoat, alt: 'Чёрное пальто', className: 'img-tone-dark img-pos-top' },
    },
    variants: [
      ...makeVariants('Графит', 'Графит', '#4a4a4a', 'shadow', ['M', 'L', 'XL'], ['M', 'L', 'XL']),
      ...makeVariants('Чёрный', 'Кара', '#1a1a1a', 'shadow', ['M', 'L'], ['M', 'L']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-dune-coat',
    slug: 'dune-coat',
    sku: 'AT-2403',
    type: 'Верхняя одежда',
    typeKg: 'Сырт кийим',
    name: 'Пальто Dune Longline',
    nameKg: 'Dune Longline пальтосу',
    price: 16500,
    compareAtPrice: 18900,
    badges: [{ label: 'Скидка', labelKg: 'Арзандатуу', kind: 'sale' }],
    collectionSlugs: ['women', 'new-arrivals'],
    images: [
      { src: MEDIA.camelCoat, alt: 'Удлинённое пальто оттенка кэмел', className: 'img-pos-top' },
      { src: MEDIA.camelCoat, alt: 'Пояс и лацкан пальто Dune', className: 'img-zoom-camel-detail' },
    ],
    colorImages: {
      Кэмел: { src: MEDIA.camelCoat, alt: 'Пальто цвета кэмел', className: 'img-pos-top' },
      Чёрный: { src: MEDIA.camelCoat, alt: 'Чёрное пальто Dune', className: 'img-tone-bw img-pos-top' },
      Песочный: { src: MEDIA.camelCoat, alt: 'Песочное пальто Dune', className: 'img-tone-warm img-pos-top' },
    },
    variants: [
      ...makeVariants('Кэмел', 'Кэмел', '#b98c5f', 'dune', ['S', 'M', 'L', 'XL']),
      ...makeVariants('Чёрный', 'Кара', '#1a1a1a', 'dune', ['S', 'M', 'L']),
      ...makeVariants('Песочный', 'Кум түс', '#e3d6b8', 'dune', ['M', 'L'], ['L']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-eclipse-coat',
    slug: 'eclipse-coat',
    sku: 'AT-2404',
    type: 'Верхняя одежда',
    typeKg: 'Сырт кийим',
    name: 'Шерстяное пальто Eclipse',
    nameKg: 'Eclipse жүн пальтосу',
    price: 15200,
    compareAtPrice: 17400,
    badges: [
      { label: 'Хит продаж', labelKg: 'Эң көп сатылган', kind: 'plain' },
      { label: 'Скидка', labelKg: 'Арзандатуу', kind: 'sale' },
    ],
    collectionSlugs: ['men', 'new-arrivals'],
    images: [
      { src: MEDIA.heroAutumn, alt: 'Двубортное шерстяное пальто Eclipse', className: 'img-zoom-couple-right' },
      { src: MEDIA.charcoalCoat, alt: 'Силуэт пальто Eclipse', className: 'img-tone-dark img-pos-top' },
    ],
    colorImages: {
      Угольный: { src: MEDIA.heroAutumn, alt: 'Угольное пальто Eclipse', className: 'img-zoom-couple-right' },
      Сланец: { src: MEDIA.charcoalCoat, alt: 'Сланцевое пальто Eclipse', className: 'img-tone-cool img-pos-top' },
    },
    variants: [
      ...makeVariants('Угольный', 'Көмүр түс', '#1e1e1e', 'eclipse', ['M', 'L', 'XL']),
      ...makeVariants('Сланец', 'Көк-боз', '#5d6770', 'eclipse', ['M', 'L'], ['XL']),
      ...makeVariants('Бордо', 'Бордо', '#8c2c25', 'eclipse', ['M']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-noir-dress',
    slug: 'noir-dress',
    sku: 'AT-2405',
    type: 'Костюмы и платья',
    typeKg: 'Костюмдар жана көйнөктөр',
    name: 'Платье на запах Noir',
    nameKg: 'Noir көйнөгү',
    price: 8900,
    badges: [],
    collectionSlugs: ['women'],
    images: [
      { src: MEDIA.blackDress, alt: 'Чёрное шерстяное платье на запах Noir', className: 'img-pos-top' },
      { src: MEDIA.blackDress, alt: 'Деталь пояса платья Noir', className: 'img-zoom-camel-detail' },
    ],
    colorImages: {
      Чёрный: { src: MEDIA.blackDress, alt: 'Чёрное платье Noir', className: 'img-pos-top' },
      'Тёмно-синий': { src: MEDIA.blackDress, alt: 'Тёмно-синее платье Noir', className: 'img-tone-cool img-pos-top' },
    },
    variants: [
      ...makeVariants('Чёрный', 'Кара', '#1a1a1a', 'noir', ['XS', 'S', 'M', 'L']),
      ...makeVariants('Тёмно-синий', 'Коюу көк', '#2c3e50', 'noir', ['S', 'M'], ['S']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-field-coords',
    slug: 'field-coords',
    sku: 'AT-2406',
    type: 'Костюмы и платья',
    typeKg: 'Костюмдар',
    name: 'Костюм двойка Field',
    nameKg: 'Field костюму',
    price: 9800,
    badges: [{ label: 'Тренд сезона', labelKg: 'Сезон тренди', kind: 'plain' }],
    collectionSlugs: ['women', 'new-arrivals'],
    images: [
      { src: MEDIA.oliveSuit, alt: 'Оливковый льняной костюм двойка Field', className: 'img-pos-top' },
      { src: MEDIA.heroSuit, alt: 'Молочный вариант костюма Field', className: 'img-pos-right' },
    ],
    colorImages: {
      Оливковый: { src: MEDIA.oliveSuit, alt: 'Оливковый костюм Field', className: 'img-pos-top' },
      Молочный: { src: MEDIA.heroSuit, alt: 'Молочный костюм Field', className: 'img-pos-right' },
    },
    variants: [
      ...makeVariants('Оливковый', 'Зайтун', '#7b8462', 'coords', ['S', 'M', 'L']),
      ...makeVariants('Молочный', 'Сүт түстүү', '#ede6d3', 'coords', ['S', 'M'], ['S']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-harbor-tote',
    slug: 'harbor-tote',
    sku: 'AT-2407',
    type: 'Аксессуары',
    typeKg: 'Аксессуарлар',
    name: 'Кожаная сумка-тоут Harbor',
    nameKg: 'Harbor булгаары сумкасы',
    price: 6400,
    badges: [],
    collectionSlugs: ['accessories'],
    images: [
      { src: MEDIA.toteBag, alt: 'Коньячная кожаная сумка-тоут Harbor', className: 'img-pos-center' },
      { src: MEDIA.leatherGoods, alt: 'Сумка Harbor в интерьере с аксессуарами', className: 'img-pos-center' },
    ],
    colorImages: {
      Коньячный: { src: MEDIA.toteBag, alt: 'Коньячная сумка Harbor', className: 'img-pos-center' },
      Чёрный: { src: MEDIA.toteBag, alt: 'Чёрная сумка Harbor', className: 'img-tone-bw img-pos-center' },
    },
    variants: [
      { id: 'tote-tan-os', color: 'Коньячный', colorKg: 'Коньяк', colorHex: '#8b5a2b', size: 'One size', available: true },
      { id: 'tote-black-os', color: 'Чёрный', colorKg: 'Кара', colorHex: '#1a1a1a', size: 'One size', available: true },
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-stride-boots',
    slug: 'stride-boots',
    sku: 'AT-2408',
    type: 'Обувь',
    typeKg: 'Бут кийим',
    name: 'Кожаные ботильоны Stride',
    nameKg: 'Stride булгаары ботильону',
    price: 7900,
    badges: [],
    collectionSlugs: ['accessories'],
    images: [
      { src: MEDIA.ankleBoots, alt: 'Чёрные кожаные ботильоны челси Stride', className: 'img-pos-center' },
      { src: MEDIA.leatherGoods, alt: 'Ботильоны Stride в капсуле кожи', className: 'img-zoom-boots' },
    ],
    colorImages: {
      Чёрный: { src: MEDIA.ankleBoots, alt: 'Чёрные ботильоны Stride', className: 'img-pos-center' },
      Шоколад: { src: MEDIA.ankleBoots, alt: 'Коричневые ботильоны Stride', className: 'img-tone-warm img-pos-center' },
    },
    variants: [
      ...makeVariants('Чёрный', 'Кара', '#1a1a1a', 'boots', ['37', '38', '39', '40', '41'], ['39']),
      ...makeVariants('Шоколад', 'Шоколад', '#5b3a29', 'boots', ['38', '39', '40']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-archives-bag',
    slug: 'archives-bag',
    sku: 'AT-2409',
    type: 'Аксессуары',
    typeKg: 'Аксессуарлар',
    name: 'Сумка кросс-боди Archives',
    nameKg: 'Archives сумкасы',
    price: 5800,
    badges: [],
    collectionSlugs: ['accessories'],
    images: [
      { src: MEDIA.leatherGoods, alt: 'Чёрная кожаная сумка через плечо Archives', className: 'img-zoom-bag' },
      { src: MEDIA.leatherGoods, alt: 'Фактура кожи Archives', className: 'img-pos-left' },
    ],
    variants: [
      { id: 'archives-black-os', color: 'Чёрный', colorKg: 'Кара', colorHex: '#1a1a1a', size: 'One size', available: true },
      { id: 'archives-tan-os', color: 'Коньячный', colorKg: 'Коньяк', colorHex: '#8b5a2b', size: 'One size', available: false },
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-column-pants',
    slug: 'column-pants',
    sku: 'AT-2410',
    type: 'Брюки',
    typeKg: 'Шымдар',
    name: 'Прямые брюки Column',
    nameKg: 'Column түз шымдары',
    price: 4900,
    badges: [],
    collectionSlugs: ['women'],
    images: [
      { src: MEDIA.ochrePullover, alt: 'Кремовые прямые шерстяные брюки Column', className: 'img-zoom-trousers' },
      { src: MEDIA.knitCardigan, alt: 'Песочный вариант брюк Column', className: 'img-zoom-trousers' },
    ],
    variants: [
      ...makeVariants('Молочный', 'Сүт түстүү', '#f3ecd9', 'column', ['S', 'M', 'L', 'XL']),
      ...makeVariants('Песочный', 'Кум түс', '#b98c5f', 'column', ['S', 'M', 'L']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-signal-sweater',
    slug: 'signal-sweater',
    sku: 'AT-2411',
    type: 'Трикотаж',
    typeKg: 'Трикотаж',
    name: 'Свитер в полоску Signal',
    nameKg: 'Signal свитери',
    price: 5200,
    badges: [],
    collectionSlugs: ['women', 'new-arrivals'],
    images: [
      { src: MEDIA.stripedSweater, alt: 'Свитер фактурной вязки в полоску Signal', className: 'img-pos-top' },
      { src: MEDIA.stripedSweater, alt: 'Тёплый оттенок свитера Signal', className: 'img-zoom-rust' },
    ],
    colorImages: {
      Экрю: { src: MEDIA.stripedSweater, alt: 'Экрю полосатый свитер Signal', className: 'img-pos-top' },
      Терракота: { src: MEDIA.stripedSweater, alt: 'Терракотовый свитер Signal', className: 'img-zoom-rust' },
    },
    variants: [
      ...makeVariants('Экрю', 'Экрю', '#f3ecd9', 'signal', ['S', 'M', 'L']),
      ...makeVariants('Терракота', 'Терракота', '#a02c25', 'signal', ['M', 'L'], ['M']),
    ],
    details: DEFAULT_DETAILS,
  },
  {
    id: 'p-solstice-pullover',
    slug: 'solstice-pullover',
    sku: 'AT-2412',
    type: 'Трикотаж',
    typeKg: 'Трикотаж',
    name: 'Кашемировый пуловер Solstice',
    nameKg: 'Solstice кашемир пуловери',
    price: 6200,
    badges: [{ label: 'Новинка', labelKg: 'Жаңы', kind: 'plain' }],
    collectionSlugs: ['women', 'new-arrivals'],
    images: [
      { src: MEDIA.ochrePullover, alt: 'Кашемировый пуловер цвета охры Solstice', className: 'img-pos-top' },
      { src: MEDIA.ochrePullover, alt: 'Детали вязки пуловера Solstice', className: 'img-zoom-knit' },
    ],
    variants: [
      ...makeVariants('Охра', 'Охра', '#d9b44a', 'solstice', ['S', 'M', 'L']),
      ...makeVariants('Пудровый', 'Күлгүн', '#e9c8cd', 'solstice', ['S', 'M']),
    ],
    details: DEFAULT_DETAILS,
  },
];

export const WORD_SCROLL_ROWS: Array<
  Array<{ type: 'text'; text: string; textKg: string } | { type: 'image'; image: ImgAsset }>
> = [
  [
    { type: 'text', text: 'Продуманно', textKg: 'Ойлонулган' },
    { type: 'text', text: 'До −30%', textKg: '−30% чейин' },
    { type: 'image', image: { src: MEDIA.oliveSuit, alt: '', className: 'img-pos-top' } },
    { type: 'text', text: 'На каждый день', textKg: 'Күнүмдүк' },
  ],
  [
    { type: 'text', text: 'Новинки недели', textKg: 'Жума жаңылыгы' },
    { type: 'image', image: { src: MEDIA.stripedSweater, alt: '', className: 'img-pos-top' } },
    { type: 'text', text: 'Идеальный крой', textKg: 'Так бычым' },
    { type: 'image', image: { src: MEDIA.blackDress, alt: '', className: 'img-pos-top' } },
    { type: 'text', text: 'Комфорт', textKg: 'Ыңгайлуулук' },
  ],
  [
    { type: 'image', image: { src: MEDIA.toteBag, alt: '', className: 'img-pos-center' } },
    { type: 'text', text: 'Фактура', textKg: 'Фактура' },
    { type: 'image', image: { src: MEDIA.ankleBoots, alt: '', className: 'img-pos-center' } },
    { type: 'text', text: 'Силуэт', textKg: 'Силуэт' },
  ],
];

export const UI_COPY = {
  ru: {
    brand: 'Atelier',
    skipLink: 'Перейти к содержимому',
    announcement: {
      messages: [
        'Сезонное обновление — промокод ATELIER10 даёт −10%',
        'Бесплатная доставка с примеркой 2 размеров по Бишкеку от 10 000 сом',
        'Доставка по всему Кыргызстану за 1–3 дня',
      ],
      days: 'дн',
      hours: 'ч',
      mins: 'мин',
      secs: 'сек',
      locale: 'RU / сом',
    },
    nav: [
      { label: 'Главная', href: '#/' },
      {
        label: 'Каталог',
        href: '#/collection',
        submenu: [
          { label: 'Все товары', href: '#/collection' },
          { label: 'Новинки', href: '#/collection?c=new-arrivals' },
          { label: 'Со скидкой', href: '#/collection?sale=1' },
          { label: 'Аксессуары', href: '#/collection?c=accessories' },
        ],
      },
      {
        label: 'Женщинам',
        href: '#/collection?c=women',
        submenu: [
          { label: 'Пальто и верхняя одежда', href: '#/collection?c=women' },
          { label: 'Костюмы и платья', href: '#/collection?c=women' },
          { label: 'Трикотаж', href: '#/collection?c=women' },
          { label: 'Брюки', href: '#/collection?c=women' },
        ],
      },
      {
        label: 'Мужчинам',
        href: '#/collection?c=men',
        submenu: [
          { label: 'Пальто', href: '#/collection?c=men' },
          { label: 'Классические костюмы', href: '#/collection?c=men' },
          { label: 'Трикотаж', href: '#/collection?c=men' },
        ],
      },
      { label: 'Лукбук', href: '#/#lookbook' },
      { label: 'Шоурум', href: '#/#showroom' },
    ],
    hero: {
      lookCode: 'Бишкек · Сезон Осень / Зима',
      slides: [
        {
          titleLines: ['Новая капсула', 'уже в Бишкеке'],
          cta: 'Смотреть каталог',
          href: '#/collection',
          image: { src: MEDIA.heroSuit, alt: 'Модель в кремовом костюме Atelier', className: 'img-pos-right' },
        },
        {
          titleLines: ['Тёплые слои,', 'чёткие линии'],
          cta: 'Перейти в раздел',
          href: '#/collection?c=new-arrivals',
          image: { src: MEDIA.heroAutumn, alt: 'Образы в горах Ала-Тоо', className: 'img-pos-center' },
        },
      ],
      chips: [
        { label: 'Городская классика', sub: 'Мужское', href: '#/collection?c=men', image: { src: MEDIA.charcoalCoat, alt: '', className: 'img-pos-top' } },
        { label: 'Мягкий минимализм', sub: 'Женское', href: '#/collection?c=women', image: { src: MEDIA.camelCoat, alt: '', className: 'img-pos-top' } },
      ],
    },
    trendHeading: 'Выбор этой недели',
    curatedHeading: 'Образы от стилистов',
    curatedCats: [
      { label: 'Мягкий тейлоринг', href: '#/collection?c=women', image: { src: MEDIA.blackDress, alt: 'Женская одежда', className: 'img-pos-top' } },
      { label: 'Городской стиль', href: '#/collection?c=men', image: { src: MEDIA.charcoalCoat, alt: 'Мужская одежда', className: 'img-pos-top' } },
      { label: 'Финальные акценты', href: '#/collection?c=accessories', image: { src: MEDIA.toteBag, alt: 'Аксессуары', className: 'img-pos-center' } },
    ],
    trio: {
      badge: 'Закрытый показ −30%',
      heading: 'Тихая роскошь',
      cta: 'Смотреть коллекцию',
    },
    promo: {
      marquee: 'Снова в наличии',
      heading: 'Почти раскуплено',
      body: 'Модели, за которыми возвращаются наши постоянные клиенты из Бишкека и Оша. Популярные размеры уходят за считанные дни — следующая поставка только к новому сезону.',
      cta: 'Выбрать модель +',
    },
    statement: {
      words: ['Многослойность', 'Фактуры', 'Силуэты', 'Детали', 'Характер'],
      body: 'Сильный гардероб не покупают случайно — его собирают. Начните с качественной базы, добавьте одно выверенное пальто и позвольте пропорциям говорить за вас.',
      cta: 'В каталог',
    },
    duo: {
      heading: 'Скроено для живого ритма',
      p1: 'Мы создаём вещи для погоды и ритма Кыргызстана: прохладных утренних встреч в Бишкеке, ветреных вечеров и поездок на Иссык-Куль. Каждый шов и карман работает незаметно.',
      p2: 'Мы выбираем плотную мериносовую шерсть, хлопок и кожу, которые с годами выглядят только благороднее.',
      cta: 'Подробнее о крое',
    },
    vibe: {
      heading: 'Одна вешалка — любой повод',
      body: 'Двенадцать вещей, которые идеально сочетаются между собой. Меньше раздумий по утрам — больше цельных образов.',
      links: [
        { label: 'Весь каталог', href: '#/collection' },
        { label: 'Женская линия', href: '#/collection?c=women' },
      ],
    },
    seasonHeading: 'Уже в шоуруме',
    editorialDark: {
      heading: 'Создано, чтобы носить годами',
      p1: 'Большая часть одежды создаётся для витрины. Наша — для жизни: чтобы её носили часто, любили и не меняли каждый сезон. Натуральные ткани и честный пошив без лишнего шума.',
      p2: 'Когда в шкафу меньше случайных вещей, утра становятся спокойнее, а стиль — узнаваемым.',
      cta: 'Собрать образ',
    },
    stripMarquee: 'Тёплый сезон −30% —',
    lookbook: {
      heading: 'Архив холодного сезона',
      body: 'Визуальный гид по коллекции: тяжёлые шерстяные пальто, уютный трикотаж, кожаные сумки и акценты для бишкекской осени и зимы.',
      tagSmall: 'Внутри капсулы',
      tagStrong: 'База холодного сезона',
    },
    lounge: {
      kicker: 'Новое поступление',
      heading: 'Выпуск о комфорте, −30% на этой неделе',
      p1: 'Вещи мягкой структуры для долгих дней дома, перелётов и прогулок по бульвару Эркиндик: плотный трикотаж, шерстяные кардиганы и брюки свободной посадки.',
      p2: 'Это любимая капсула нашей команды на выходные — самое время примерить её в шоуруме или с курьером.',
      cta: 'Смотреть все',
    },
    showroom: {
      kicker: 'Флагманский шоурум',
      heading: 'Ждём вас на примерку в Бишкеке',
      address: 'г. Бишкек, ул. Токтогула 125 (ориентир — бульвар Эркиндик)',
      hours: 'Ежедневно с 10:00 до 20:00 · Бесплатная парковка',
      phone: '+996000000000',
      mapBtn: 'Открыть в 2GIS',
      waBtn: 'Написать в WhatsApp',
      formTitle: 'Запись на индивидуальную примерку',
      formDesc: 'Подготовим выбранные размеры к вашему визиту, угостим кофе и поможем собрать образ.',
      namePlaceholder: 'Ваше имя',
      phonePlaceholder: '+996000000000',
      dateLabel: 'Дата визита',
      timeLabel: 'Время примерки',
      submitBtn: 'Записаться на примерку',
      successTitle: 'Вы записаны на примерку',
    },
    testimonials: {
      heading: 'Отзывы наших клиентов',
      items: [
        {
          heading: 'Село идеально',
          body: 'Пальто Dune выглядит так, будто шили прямо по моим меркам. Привезли курьером в центр Бишкека за 3 часа, я спокойно примерила два размера и оплатила через MBANK.',
          author: 'Айгерим Токтогулова',
          role: 'Стилист · Бишкек',
          avatar: { src: MEDIA.camelCoat, alt: 'Айгерим Токтогулова', className: 'img-pos-top' },
        },
        {
          heading: 'Тихая эстетика',
          body: 'Никаких громких логотипов — только очень хорошая шерсть и выверенные линии. Посылка в Ош доехала за два дня в аккуратной бумажной упаковке.',
          author: 'Малика Садыкова',
          role: 'Байер · Ош',
          avatar: { src: MEDIA.blackDress, alt: 'Малика Садыкова', className: 'img-pos-top' },
        },
        {
          heading: 'Качественный трикотаж',
          body: 'Заказывал пальто и свитер на прохладную осень. Шерсть плотная, мягкая и совсем не колется. Обязательно вернусь за новой капсулой.',
          author: 'Бакыт Асанов',
          role: 'Архитектор · Бишкек',
          avatar: { src: MEDIA.charcoalCoat, alt: 'Бакыт Асанов', className: 'img-pos-top' },
        },
      ],
    },
    newsletter: {
      heading: 'Подпишитесь и получите −10% на первый заказ',
      placeholder: 'your@email.kg',
      success: 'Спасибо! Промокод ATELIER10 активен в корзине.',
      invalid: 'Введите корректный email адрес.',
    },
    footer: {
      address: 'г. Бишкек, ул. Токтогула 125 · Ежедневно 10:00–20:00',
      emailLabel: 'Почта',
      emailValue: 'hello@example.com',
      phoneLabel: 'WhatsApp / Звонки',
      phoneValue: '+996000000000',
      socialHeading: 'Мы в соцсетях',
      copyright: '© 2026, Atelier Бишкек · Кыргызстан',
      columns: [
        {
          heading: 'Бренд',
          links: [
            { label: 'Хиты недели', href: '#/collection' },
            { label: 'Коллекции', href: '#/collection' },
            { label: 'Лукбук', href: '#/#lookbook' },
            { label: 'Шоурум и 2GIS', href: '#/#showroom' },
          ],
        },
        {
          heading: 'Разделы',
          links: [
            { label: 'Главная', href: '#/' },
            { label: 'Каталог', href: '#/collection' },
            { label: 'Женщинам', href: '#/collection?c=women' },
            { label: 'Мужчинам', href: '#/collection?c=men' },
            { label: 'Скидки', href: '#/collection?sale=1' },
          ],
        },
        {
          heading: 'Поддержка',
          links: [
            { label: 'Связаться в WhatsApp', href: buildWhatsAppUrl('Здравствуйте! Нужна консультация по каталогу Atelier.') },
            { label: 'Таблица размеров', href: '#/product/dune-coat' },
            { label: 'Обмен и возврат', href: '#/collection' },
            { label: 'Оплата через MBANK', href: '#/collection' },
          ],
        },
      ],
    },
    product: {
      vendor: 'Atelier Бишкек',
      addToCart: 'В корзину',
      soldOut: 'Нет в наличии',
      quickAdd: 'В корзину',
      quickView: 'Быстрый просмотр',
      color: 'Цвет',
      size: 'Размер',
      sizeGuide: 'Таблица размеров',
      secondSizeLabel: 'Добавить 2-й размер на примерку (бесплатно по Бишкеку)',
      secondSizeNone: 'Не нужно',
      whatsappBtn: 'Заказать в WhatsApp',
      installmentTitle: 'Рассрочка 0-0',
      restockTitle: 'Сообщить о поступлении размера',
      restockPlaceholder: 'WhatsApp (+996...) или email',
      restockBtn: 'Уведомить',
      restockSaved: 'Мы напишем вам, как только размер появится в Бишкеке!',
      qty: 'Количество',
      buyNow: 'Оформить сразу',
      tax: 'Все налоги включены. Бесплатная доставка с примеркой по Бишкеку от 10 000 сом.',
      inStock: 'В наличии в Бишкеке',
      related: 'Вам также понравится',
      hurry: 'Успейте забрать со скидкой',
      storiesHeading: 'Из примерочной',
      faqHeading: 'Частые вопросы',
      faq: [
        {
          label: 'Как подобрать точный размер?',
          body: 'Откройте таблицу размеров в сантиметрах или выберите 2 соседних размера — курьер по Бишкеку привезёт оба на бесплатную примерку.',
        },
        {
          label: 'Сколько идёт доставка по Кыргызстану?',
          body: 'По Бишкеку — 2–4 часа в день заказа. В Ош, Джалал-Абад, Каракол, Чолпон-Ату, Нарын, Талас и Баткен — 1–3 рабочих дня.',
        },
        {
          label: 'Какие способы оплаты доступны?',
          body: 'Принимаем MBANK (QR / перевод), O!Money, MegaPay, ЭЛСОМ, карты Элкарт / Visa / Mastercard, а также наличные курьеру после примерки.',
        },
      ],
    },
    collection: {
      title: 'Каталог',
      home: 'Главная',
      all: 'Все товары',
      sale: 'Скидки',
      sortBy: 'Сортировка:',
      loadMore: 'Показать ещё',
      empty: 'По выбранному фильтру товаров не найдено.',
      sorts: [
        { value: 'featured', label: 'Популярные' },
        { value: 'title', label: 'По названию А–Я' },
        { value: 'price-asc', label: 'Сначала дешевле' },
        { value: 'price-desc', label: 'Сначала дороже' },
      ],
    },
    search: {
      title: 'Поиск по каталогу',
      placeholder: 'Найти пальто, кардиган, сумку…',
      popular: 'Часто ищут',
      terms: ['Пальто', 'Кардиган', 'Сумка', 'Ботильоны', 'Свитер'],
      results: 'Результаты',
      empty: 'Ничего не найдено по вашему запросу.',
    },
    cart: {
      title: 'Ваша корзина',
      emptyTitle: 'Корзина пока пуста.',
      emptyBody: 'Добавьте понравившиеся модели из каталога.',
      subtotal: 'Итого',
      discount: 'Скидка по промокоду',
      promoPlaceholder: 'Промокод (ATELIER10)',
      promoApply: 'Применить',
      promoApplied: 'Промокод применён',
      promoInvalid: 'Неверный промокод. Попробуйте ATELIER10',
      checkout: 'Оформить заказ',
      remove: 'Удалить',
      freeLeft: 'До бесплатной доставки по Бишкеку осталось',
      freeDone: 'У вас бесплатная доставка и примерка по Бишкеку!',
      added: 'добавлено в корзину',
      orderTitle: 'Оформление заказа',
      backToCart: '← Назад в корзину',
      confirmOrder: 'Подтвердить заказ',
      nameLabel: 'Имя и фамилия',
      phoneLabel: 'Телефон (WhatsApp)',
      cityLabel: 'Город доставки',
      addressLabel: 'Адрес (улица, дом, кв.)',
      paymentLabel: 'Способ оплаты',
      payments: [
        { id: 'mbank', label: 'MBANK (QR)' },
        { id: 'omoney', label: 'O!Money' },
        { id: 'cash', label: 'Наличные с примеркой' },
        { id: 'elkart', label: 'Элкарт / Visa' },
      ],
    },
    account: {
      title: 'Личный кабинет',
      ordersTab: 'Мои заказы',
      wishlistTab: 'Избранное',
      empty: 'Вы ещё не оформляли заказы.',
      hint: 'Здесь сохраняется история всех ваших заказов на этом устройстве.',
      wishlistEmpty: 'В избранном пока пусто.',
      wishlistHint: 'Нажмите на сердечко на любой карточке товара, чтобы сохранить модель.',
    },
  },
  kg: {
    brand: 'Atelier',
    skipLink: 'Мазмунга өтүү',
    announcement: {
      messages: [
        'Сезондук жаңылануу — ATELIER10 промокоду −10% берет',
        'Бишкек боюнча 10 000 сомдон жогору бекер жеткирүү жана 2 өлчөм кийип көрүү',
        'Бүткүл Кыргызстан боюнча 1–3 күндө жеткирүү',
      ],
      days: 'күн',
      hours: 'с',
      mins: 'мүн',
      secs: 'сек',
      locale: 'KG / сом',
    },
    nav: [
      { label: 'Башкы бет', href: '#/' },
      {
        label: 'Каталог',
        href: '#/collection',
        submenu: [
          { label: 'Бардык товарлар', href: '#/collection' },
          { label: 'Жаңы келгендер', href: '#/collection?c=new-arrivals' },
          { label: 'Арзандатуулар', href: '#/collection?sale=1' },
          { label: 'Аксессуарлар', href: '#/collection?c=accessories' },
        ],
      },
      {
        label: 'Аялдар',
        href: '#/collection?c=women',
        submenu: [
          { label: 'Пальто жана сырт кийим', href: '#/collection?c=women' },
          { label: 'Костюмдар жана көйнөктөр', href: '#/collection?c=women' },
          { label: 'Трикотаж', href: '#/collection?c=women' },
          { label: 'Шымдар', href: '#/collection?c=women' },
        ],
      },
      {
        label: 'Эркектер',
        href: '#/collection?c=men',
        submenu: [
          { label: 'Пальтолор', href: '#/collection?c=men' },
          { label: 'Классикалык костюмдар', href: '#/collection?c=men' },
          { label: 'Трикотаж', href: '#/collection?c=men' },
        ],
      },
      { label: 'Лукбук', href: '#/#lookbook' },
      { label: 'Шоурум', href: '#/#showroom' },
    ],
    hero: {
      lookCode: 'Бишкек · Күз / Кыш сезону',
      slides: [
        {
          titleLines: ['Жаңы капсула', 'Бишкекте'],
          cta: 'Каталогду көрүү',
          href: '#/collection',
          image: { src: MEDIA.heroSuit, alt: 'Atelier кремовый костюм', className: 'img-pos-right' },
        },
        {
          titleLines: ['Жылуу катмарлар,', 'так сызыктар'],
          cta: 'Бөлүмгө өтүү',
          href: '#/collection?c=new-arrivals',
          image: { src: MEDIA.heroAutumn, alt: 'Ала-Тоо тоолорунун фонунда', className: 'img-pos-center' },
        },
      ],
      chips: [
        { label: 'Шаар классикасы', sub: 'Эркектер', href: '#/collection?c=men', image: { src: MEDIA.charcoalCoat, alt: '', className: 'img-pos-top' } },
        { label: 'Жумшак минимализм', sub: 'Аялдар', href: '#/collection?c=women', image: { src: MEDIA.camelCoat, alt: '', className: 'img-pos-top' } },
      ],
    },
    trendHeading: 'Бул жуманын тандоосу',
    curatedHeading: 'Стилисттердин образдары',
    curatedCats: [
      { label: 'Жумшак тейлоринг', href: '#/collection?c=women', image: { src: MEDIA.blackDress, alt: 'Аялдар кийими', className: 'img-pos-top' } },
      { label: 'Шаар стили', href: '#/collection?c=men', image: { src: MEDIA.charcoalCoat, alt: 'Эркектер кийими', className: 'img-pos-top' } },
      { label: 'Акыркы штрихтер', href: '#/collection?c=accessories', image: { src: MEDIA.toteBag, alt: 'Аксессуарлар', className: 'img-pos-center' } },
    ],
    trio: {
      badge: 'Жабык көрсөтүү −30%',
      heading: 'Тынч люкс',
      cta: 'Коллекцияны көрүү',
    },
    promo: {
      marquee: 'Кайрадан сатууда',
      heading: 'Дээрлик түгөндү',
      body: 'Бишкек жана Ош шаарларындагы туруктуу кардарларыбыз кайра-кайра тандаган моделдер. Өлчөмдөр тез өтүүдө.',
      cta: 'Моделди тандоо +',
    },
    statement: {
      words: ['Катмарлануу', 'Фактура', 'Силуэт', 'Деталдар', 'Мүнөз'],
      body: 'Сапаттуу гардероб кокус чогулбайт — ал ойлонулуп түзүлөт. Базалык буюмдардан баштап, өзгөчө пальто кошуңуз.',
      cta: 'Каталогго',
    },
    duo: {
      heading: 'Күнүмдүк ыргакка ылайыкташкан',
      p1: 'Биз Кыргызстандын аба ырайына ылайык кийимдерди жаратабыз: Бишкектин салкын эртеңки жолугушуулары жана Ысык-Көл сапарлары үчүн.',
      p2: 'Табигый меринос жүнү, пахта жана булгаары жыл өткөн сайын кооз көрүнөт.',
      cta: 'Кененирээк',
    },
    vibe: {
      heading: 'Бир илгич — ар кандай шылтоо',
      body: 'Бири-бирине мыкты айкалышкан он эки буюм. Эртең менен ойлонуу аз, образ көп.',
      links: [
        { label: 'Бардык каталог', href: '#/collection' },
        { label: 'Аялдар линиясы', href: '#/collection?c=women' },
      ],
    },
    seasonHeading: 'Шоурумда сатууда',
    editorialDark: {
      heading: 'Жылдап кийүү үчүн жасалган',
      p1: 'Биздин кийимдер бир сезонго эмес, узак жылдарга арналган. Табигый кездемелер жана таза тигүү.',
      p2: 'Шкафта кокус буюмдар аз болгондо, күнүңүз тынч жана стилиңиз айкын болот.',
      cta: 'Образ чогултуу',
    },
    stripMarquee: 'Жылуу сезон −30% —',
    lookbook: {
      heading: 'Суук сезон архиви',
      body: 'Коллекция боюнча визуалдык гид: жылуу жүн пальтолор, жумшак трикотаж жана булгаары сумкалар.',
      tagSmall: 'Капсула ичинде',
      tagStrong: 'Сезон базасы',
    },
    lounge: {
      kicker: 'Жаңы келди',
      heading: 'Ыңгайлуулук чыгарылышы, −30%',
      p1: 'Үйдө жана Эркиндик бульварында сейилдөө үчүн жумшак трикотаж, кардигандар жана кенен шымдар.',
      p2: 'Шоурумдан же курьер аркылуу кийип көрүңүз.',
      cta: 'Баарын көрүү',
    },
    showroom: {
      kicker: 'Флагмандык шоурум',
      heading: 'Бишкектеги шоурумга чакырабыз',
      address: 'Бишкек ш., Токтогул көч. 125 (Эркиндик бульварына жакын)',
      hours: 'Күн сайын 10:00–20:00 · Акысыз унаа токтотуучу жай',
      phone: '+996000000000',
      mapBtn: '2GISте ачуу',
      waBtn: 'WhatsAppка жазуу',
      formTitle: 'Жеке кийип көрүүгө жазылуу',
      formDesc: 'Сиз тандаган өлчөмдөрдү даярдап, стилисттин кеңешин сунуштайбыз.',
      namePlaceholder: 'Атыңыз',
      phonePlaceholder: '+996000000000',
      dateLabel: 'Келе турган күн',
      timeLabel: 'Убактысы',
      submitBtn: 'Жазылуу',
      successTitle: 'Сиз ийгиликтүү жазылдыңыз',
    },
    testimonials: {
      heading: 'Кардарлардын пикирлери',
      items: [
        {
          heading: 'Мыкты жарашты',
          body: 'Dune пальтосу мага атайын тигилгендей отурду. Бишкекке 3 саатта жеткиришти, эки өлчөмүн кийип көрүп MBANK аркылуу төлөдүм.',
          author: 'Айгерим Токтогулова',
          role: 'Стилист · Бишкек',
          avatar: { src: MEDIA.camelCoat, alt: 'Айгерим Токтогулова', className: 'img-pos-top' },
        },
        {
          heading: 'Тынч эстетика',
          body: 'Ашыкча логотип жок — мыкты жүн жана таза сызыктар. Ош шаарына эки күндө жетти.',
          author: 'Малика Садыкова',
          role: 'Байер · Ош',
          avatar: { src: MEDIA.blackDress, alt: 'Малика Садыкова', className: 'img-pos-top' },
        },
        {
          heading: 'Сапаттуу трикотаж',
          body: 'Салкын күзгө пальто жана свитер алдым. Жүнү тыгыз, жумшак жана кычыштырбайт.',
          author: 'Бакыт Асанов',
          role: 'Архитектор · Бишкек',
          avatar: { src: MEDIA.charcoalCoat, alt: 'Бакыт Асанов', className: 'img-pos-top' },
        },
      ],
    },
    newsletter: {
      heading: 'Катталып, биринчи буйрутмага −10% алыңыз',
      placeholder: 'your@email.kg',
      success: 'Рахмат! ATELIER10 промокоду себетте иштейт.',
      invalid: 'Туура email дарек жазыңыз.',
    },
    footer: {
      address: 'Бишкек ш., Токтогул көч. 125 · Күн сайын 10:00–20:00',
      emailLabel: 'Почта',
      emailValue: 'hello@example.com',
      phoneLabel: 'WhatsApp / Чалуу',
      phoneValue: '+996000000000',
      socialHeading: 'Социалдык тармактар',
      copyright: '© 2026, Atelier Бишкек · Кыргызстан',
      columns: [
        {
          heading: 'Бренд',
          links: [
            { label: 'Жума хиттери', href: '#/collection' },
            { label: 'Коллекциялар', href: '#/collection' },
            { label: 'Лукбук', href: '#/#lookbook' },
            { label: 'Шоурум жана 2GIS', href: '#/#showroom' },
          ],
        },
        {
          heading: 'Бөлүмдөр',
          links: [
            { label: 'Башкы бет', href: '#/' },
            { label: 'Каталог', href: '#/collection' },
            { label: 'Аялдар', href: '#/collection?c=women' },
            { label: 'Эркектер', href: '#/collection?c=men' },
            { label: 'Арзандатуу', href: '#/collection?sale=1' },
          ],
        },
        {
          heading: 'Колдоо',
          links: [
            { label: 'WhatsApp аркылуу байланыш', href: buildWhatsAppUrl('Саламатсызбы! Atelier каталогу боюнча кеңеш керек эле.') },
            { label: 'Өлчөм таблицасы', href: '#/product/dune-coat' },
            { label: 'Алмаштыруу жана кайтаруу', href: '#/collection' },
            { label: 'MBANK төлөмү', href: '#/collection' },
          ],
        },
      ],
    },
    product: {
      vendor: 'Atelier Бишкек',
      addToCart: 'Себетке салуу',
      soldOut: 'Жок',
      quickAdd: 'Себетке',
      quickView: 'Тез көрүү',
      color: 'Түс',
      size: 'Өлчөм',
      sizeGuide: 'Өлчөм таблицасы',
      secondSizeLabel: 'Кийип көрүүгө 2-өлчөмдү кошуу (Бишкекте акысыз)',
      secondSizeNone: 'Кереги жок',
      whatsappBtn: 'WhatsAppтан буйрутма',
      installmentTitle: 'Бөлүп төлөө 0-0',
      restockTitle: 'Өлчөм келгенде кабарлоо',
      restockPlaceholder: 'WhatsApp (+996...) же email',
      restockBtn: 'Кабарла',
      restockSaved: 'Бул өлчөм келери менен сизге жазабыз!',
      qty: 'Саны',
      buyNow: 'Дароо алуу',
      tax: 'Бардык салыктар киргизилген. Бишкекке 10 000 сомдон жогору бекер жеткирүү.',
      inStock: 'Бишкекте бар',
      related: 'Сизге да жагышы мүмкүн',
      hurry: 'Арзандатуу менен жетишип калыңыз',
      storiesHeading: 'Кийип көрүү бөлмөсүнөн',
      faqHeading: 'Көп берилүүчү суроолор',
      faq: [
        {
          label: 'Туура өлчөмдү кантип тандайм?',
          body: 'Өлчөм таблицасын ачыңыз же 2 жакын өлчөмдү тандаңыз — Бишкек боюнча курьер экөөнү тең бекер кийип көрүүгө алып келет.',
        },
        {
          label: 'Кыргызстан боюнча жеткирүү канча күн?',
          body: 'Бишкек боюнча 2–4 саат. Ош, Каракол, Жалал-Абад, Нарын, Талас, Баткен — 1–3 жумуш күнү.',
        },
        {
          label: 'Кандай төлөм ыкмалары бар?',
          body: 'MBANK (QR), O!Money, MegaPay, ЭЛСОМ, Элкарт / Visa карталары жана курьерге накталай төлөө.',
        },
      ],
    },
    collection: {
      title: 'Каталог',
      home: 'Башкы бет',
      all: 'Бардык товарлар',
      sale: 'Арзандатуу',
      sortBy: 'Иреттөө:',
      loadMore: 'Дагы көрсөтүү',
      empty: 'Тандалган чыпка боюнча товар табылган жок.',
      sorts: [
        { value: 'featured', label: 'Популярдуу' },
        { value: 'title', label: 'Аталышы А–Я' },
        { value: 'price-asc', label: 'Арзаныраагы биринчи' },
        { value: 'price-desc', label: 'Кымбатыраагы биринчи' },
      ],
    },
    search: {
      title: 'Каталогдон издөө',
      placeholder: 'Пальто, кардиган, сумка издөө…',
      popular: 'Көп изделгендер',
      terms: ['Пальто', 'Кардиган', 'Сумка', 'Ботильон', 'Свитер'],
      results: 'Натыйжалар',
      empty: 'Сиздин сурооңуз боюнча эч нерсе табылган жок.',
    },
    cart: {
      title: 'Сиздин себет',
      emptyTitle: 'Себет бош.',
      emptyBody: 'Каталогдон жаккан моделдерди кошуңуз.',
      subtotal: 'Жалпысы',
      discount: 'Промокод арзандатуусу',
      promoPlaceholder: 'Промокод (ATELIER10)',
      promoApply: 'Колдонуу',
      promoApplied: 'Промокод колдонулду',
      promoInvalid: 'Туура эмес промокод. ATELIER10 жазыңыз',
      checkout: 'Буйрутма берүү',
      remove: 'Өчүрүү',
      freeLeft: 'Бишкекке бекер жеткирүүгө калганы',
      freeDone: 'Бишкек боюнча бекер жеткирүү жана кийип көрүү!',
      added: 'себетке кошулду',
      orderTitle: 'Буйрутманы тариздөө',
      backToCart: '← Себетке кайтуу',
      confirmOrder: 'Буйрутманы ырастоо',
      nameLabel: 'Аты-жөнүңүз',
      phoneLabel: 'Телефон (WhatsApp)',
      cityLabel: 'Жеткирүү шаары',
      addressLabel: 'Дареги (көчө, үй, батир)',
      paymentLabel: 'Төлөм ыкмасы',
      payments: [
        { id: 'mbank', label: 'MBANK (QR)' },
        { id: 'omoney', label: 'O!Money' },
        { id: 'cash', label: 'Накталай (кийип көрүү)' },
        { id: 'elkart', label: 'Элкарт / Visa' },
      ],
    },
    account: {
      title: 'Жеке кабинет',
      ordersTab: 'Буйрутмаларым',
      wishlistTab: 'Тандалгандар',
      empty: 'Сиз азырынча буйрутма бере элексиз.',
      hint: 'Бардык буйрутмалардын тарыхы ушул жерде сакталат.',
      wishlistEmpty: 'Тандалгандар тизмеси бош.',
      wishlistHint: 'Моделди сактоо үчүн жүрөкчөнү басыңыз.',
    },
  },
};

export function formatSom(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} сом`;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFirstAvailableVariant(product: Product): ProductVariant | undefined {
  return product.variants.find((v) => v.available);
}
