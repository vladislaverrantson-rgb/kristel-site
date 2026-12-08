export type Category = {
  slug: string;
  title: string;
  shortTitle: string;
  note: string;
};

export type Product = {
  id: string;
  title: string;
  slug: string;
  category: string;
  brand?: string;
  country?: string;
  composition?: string;
  size?: string;
  description?: string;
  price?: number | null;
  images: string[];
  featured?: boolean;
  isDemo?: boolean;
};

export const categories: Category[] = [
  { slug: "bedding", title: "Постельное бельё", shortTitle: "Спальня", note: "Комплекты и отдельные предметы" },
  { slug: "bath", title: "Полотенца и ванная", shortTitle: "Ванная", note: "Полотенца и коврики" },
  { slug: "table", title: "Скатерти для кухни", shortTitle: "Столовая", note: "Скатерти и текстиль для стола" },
  { slug: "living", title: "Плед и декор", shortTitle: "Гостиная", note: "Фактура, цвет и уют" },
  { slug: "beach", title: "Купальники и туники", shortTitle: "Отпуск", note: "Подбор фасона и примерка" },
  { slug: "gifts", title: "Подарки", shortTitle: "Подарки", note: "Вещи, которые приятно дарить" },
];

export const salon = {
  phoneDisplay: "+7 (913) 066-77-22",
  phoneHref: "tel:+79130667722",
  whatsappPhone: "79130667722",
  telegramUrl: "https://t.me/kristel_nsk",
  address: "Новосибирск, ул. Кирова, 25, ТЦ «Галерея №1», 2 этаж",
  hours: "Ежедневно, 11:00–20:00",
  mapUrl: "https://2gis.ru/novosibirsk/firm/141265770991774",
  mapEmbedUrl: "https://yandex.ru/map-widget/v1/?ll=82.9419622%2C55.01836&z=16&pt=82.9419622,55.01836,pm2gnm",
};

export function whatsappUrl(message = "Здравствуйте! Хочу уточнить ассортимент салона Kristel.") {
  return `https://wa.me/${salon.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export const demoProducts: Product[] = [
  {
    id: "demo-bedding",
    title: "Комплект постельного белья",
    slug: "primer-postelnogo-belya",
    category: "bedding",
    composition: "Состав и размер появятся в карточке",
    images: ["/images/bedding-red.jpg"],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-table",
    title: "Скатерть для столовой",
    slug: "primer-skateri",
    category: "table",
    composition: "Фактура и размер появятся в карточке",
    images: ["/images/kitchen-white.jpg"],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-living",
    title: "Плед или декоративная подушка",
    slug: "primer-pledov-i-podushek",
    category: "living",
    composition: "Материал и цвет появятся в карточке",
    images: ["/images/hero-bedroom.jpg"],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-beach",
    title: "Купальник и туника к отпуску",
    slug: "primer-kupalnika-i-tuniki",
    category: "beach",
    composition: "Модель и размер появятся в карточке",
    images: ["/images/beach.jpg"],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-bath",
    title: "Набор полотенец",
    slug: "primer-polotenec",
    category: "bath",
    composition: "Состав и размер появятся в карточке",
    images: [],
    isDemo: true,
  },
  {
    id: "demo-gift",
    title: "Подарок для дома",
    slug: "primer-podarka",
    category: "gifts",
    composition: "Подберём после короткого разговора",
    images: ["/images/salon-bedroom.jpg"],
    isDemo: true,
  },
];

export function categoryTitle(slug: string) {
  return categories.find((category) => category.slug === slug)?.title || "Каталог";
}

export function formatPrice(price?: number | null) {
  if (price == null) return "Цена по запросу";
  return `${new Intl.NumberFormat("ru-RU").format(price)} ₽`;
}
