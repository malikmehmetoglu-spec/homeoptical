export type CategoryId =
  | "all"
  | "sunglasses"
  | "colored-lenses"
  | "clear-lenses"
  | "beauty"
  | "perfumes";

export type ShadeId = "all" | "gray" | "hazel" | "brown" | "blue" | "green";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, "all">;
  shade?: Exclude<ShadeId, "all">;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  subtitle: string;
  image: string;
}

export const BANNERS = {
  eyewearMain: "/images/hero-eyewear.jpg",
  eyewearLuxury: "/images/banner-luxury-eyewear.jpg",
  eyewearSilhouette: "/images/prod-rimless.jpg",
  coloredLens: "/images/prod-lens-gray.jpg",
  clearLens: "/images/prod-clear-lenses.jpg",
  promoSale: "/images/banner-optical-sale.jpg",
  promoBeautyEdit: "/images/banner-beauty-oud.jpg",
  clearBanner: "/images/banner-clear-vision.jpg",
  lashesBanner1: "/images/banner-beauty-oud.jpg",
  lashesBanner2: "/images/banner-shade-studio.jpg",
  shadeBanner1: "/images/banner-shade-studio.jpg",
  shadeBanner2: "/images/banner-luxury-eyewear.jpg",
  perfumeMain: "/images/prod-oud-perfume.jpg",
};

export const CATEGORY_TILES: {
  id: CategoryId;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    id: "sunglasses",
    title: "Sunglasses",
    subtitle: "Velo & Designer",
    image: "/images/prod-acetate.jpg",
  },
  {
    id: "colored-lenses",
    title: "Colored Lenses",
    subtitle: "120+ Natural Shades",
    image: "/images/prod-lens-gray.jpg",
  },
  {
    id: "clear-lenses",
    title: "Clear Lenses",
    subtitle: "Astigmatism & Daily",
    image: "/images/prod-clear-lenses.jpg",
  },
  {
    id: "sunglasses",
    title: "Rimless Edit",
    subtitle: "Titanium & Cobalt",
    image: "/images/prod-rimless.jpg",
  },
  {
    id: "beauty",
    title: "Lashes & Beauty",
    subtitle: "Silk & Magnetic",
    image: "/images/prod-lashes.jpg",
  },
  {
    id: "perfumes",
    title: "Luxury Perfumes",
    subtitle: "Oud & Dkhon Scents",
    image: "/images/prod-oud-perfume.jpg",
  },
];

export const PRODUCTS: Product[] = [
  // SUNGLASSES (6)
  {
    id: "velo-drake",
    name: "Velo Drake Aviator",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 420,
    originalPrice: 520,
    rating: 4.9,
    reviews: 64,
    badge: "New Season",
    subtitle: "UV400 Polarized • Titanium Frame",
    image: "/images/hero-eyewear.jpg",
  },
  {
    id: "velo-lucca",
    name: "Velo Lucca Acetate",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 390,
    rating: 4.8,
    reviews: 41,
    badge: "Bestseller",
    subtitle: "Italian Acetate • Anti-Glare",
    image: "/images/prod-acetate.jpg",
  },
  {
    id: "velo-koda",
    name: "Velo Koda Rimless",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 445,
    originalPrice: 510,
    rating: 4.9,
    reviews: 33,
    badge: "Exclusive",
    subtitle: "Featherweight Optical Grade • Cobalt Tint",
    image: "/images/prod-rimless.jpg",
  },
  {
    id: "velo-nelson",
    name: "Velo Nelson Architectural",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 460,
    rating: 4.8,
    reviews: 29,
    subtitle: "Sculpted Navy Frame • UV400",
    image: "/images/banner-optical-sale.jpg",
  },
  {
    id: "velo-solaris",
    name: "Velo Solaris Titanium",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 495,
    originalPrice: 580,
    rating: 5.0,
    reviews: 37,
    badge: "-15%",
    subtitle: "Brushed Titanium • Polarized Lens",
    image: "/images/banner-luxury-eyewear.jpg",
  },

  // COLORED LENSES (6)
  {
    id: "jota-gray",
    name: "Jota Luminous Gray",
    brand: "JOTA LENSES",
    category: "colored-lenses",
    shade: "gray",
    price: 135,
    originalPrice: 150,
    rating: 5.0,
    reviews: 104,
    badge: "-10%",
    subtitle: "Natural Soft Ring • Monthly",
    image: "/images/prod-lens-gray.jpg",
  },
  {
    id: "jota-ocre",
    name: "Jota Ocre Hazel",
    brand: "JOTA LENSES",
    category: "colored-lenses",
    shade: "hazel",
    price: 135,
    originalPrice: 150,
    rating: 4.8,
    reviews: 52,
    badge: "Popular",
    subtitle: "Warm Honey Blend • Breathable",
    image: "/images/prod-lens-hazel.jpg",
  },
  {
    id: "jota-brownes",
    name: "Jota Deep Brownes",
    brand: "JOTA LENSES",
    category: "colored-lenses",
    shade: "brown",
    price: 135,
    originalPrice: 150,
    rating: 4.9,
    reviews: 59,
    subtitle: "Rich Espresso Tone • High Comfort",
    image: "/images/prod-lens-hazel.jpg",
  },
  {
    id: "jota-eitan",
    name: "Jota Eitan Emerald",
    brand: "JOTA LENSES",
    category: "colored-lenses",
    shade: "green",
    price: 135,
    originalPrice: 150,
    rating: 4.9,
    reviews: 48,
    badge: "Limited",
    subtitle: "Olive-Green Fusion • Daily Wear",
    image: "/images/banner-shade-studio.jpg",
  },
  {
    id: "amara-azure",
    name: "Amara Sapphire Blue",
    brand: "AMARA",
    category: "colored-lenses",
    shade: "blue",
    price: 115,
    rating: 4.9,
    reviews: 44,
    badge: "Signature",
    subtitle: "Cool Ocean Hue • UV Protection",
    image: "/images/prod-lens-gray.jpg",
  },
  {
    id: "amara-mist",
    name: "Amara Silver Mist",
    brand: "AMARA",
    category: "colored-lenses",
    shade: "gray",
    price: 110,
    originalPrice: 130,
    rating: 4.8,
    reviews: 36,
    subtitle: "Ultra-Soft Perimeter • Daily Comfort",
    image: "/images/banner-shade-studio.jpg",
  },

  // CLEAR & MEDICAL LENSES (4)
  {
    id: "acuvue-oasys-max",
    name: "Oasys Max 1-Day Astigmatism",
    brand: "ACUVUE",
    category: "clear-lenses",
    price: 310,
    rating: 4.9,
    reviews: 87,
    badge: "Doctor Pick",
    subtitle: "30 Lenses • TearStable & Blue-Light Filter",
    image: "/images/prod-clear-lenses.jpg",
  },
  {
    id: "acuvue-oasys-1day",
    name: "Oasys 1-Day For Astigmatism",
    brand: "ACUVUE",
    category: "clear-lenses",
    price: 290,
    rating: 4.8,
    reviews: 61,
    subtitle: "30 Lenses • HydraLuxe UV Blocking",
    image: "/images/banner-clear-vision.jpg",
  },
  {
    id: "biotrue-90",
    name: "BioTrue 1-Day Value Pack",
    brand: "BIOTRUE",
    category: "clear-lenses",
    price: 387,
    originalPrice: 430,
    rating: 4.8,
    reviews: 73,
    badge: "-10%",
    subtitle: "90 Lenses • 78% Water HyperGel",
    image: "/images/prod-clear-lenses.jpg",
  },
  {
    id: "biofinity-6",
    name: "Biofinity Monthly 6-Pack",
    brand: "BIOFINITY",
    category: "clear-lenses",
    price: 215,
    rating: 4.9,
    reviews: 54,
    subtitle: "Breathable Silicone Hydrogel",
    image: "/images/banner-clear-vision.jpg",
  },

  // BEAUTY & LASHES (3)
  {
    id: "home-lash-trio",
    name: "Home Silk Lash Trio",
    brand: "HOME BEAUTY",
    category: "beauty",
    price: 129,
    originalPrice: 200,
    rating: 4.7,
    reviews: 39,
    badge: "-35%",
    subtitle: "2 Natural Corner + 1 Magnetic Set",
    image: "/images/prod-lashes.jpg",
  },
  {
    id: "home-bella-lashes",
    name: "Soft Bella Silk Lashes",
    brand: "HOME BEAUTY",
    category: "beauty",
    price: 59,
    originalPrice: 95,
    rating: 4.8,
    reviews: 42,
    badge: "Bestseller",
    subtitle: "Featherlight Everyday Volume",
    image: "/images/prod-lashes.jpg",
  },
  {
    id: "home-studio-edit",
    name: "Cloud Dancer Studio Edit",
    brand: "HOME BEAUTY",
    category: "beauty",
    price: 165,
    rating: 4.8,
    reviews: 27,
    subtitle: "Handcrafted Eye & Lash Essentials",
    image: "/images/banner-beauty-oud.jpg",
  },

  // PERFUMES (2)
  {
    id: "dkhon-kashkha",
    name: "Royal Cobalt Oud Reserve",
    brand: "ARABIAN SCENTS",
    category: "perfumes",
    price: 195,
    originalPrice: 240,
    rating: 4.9,
    reviews: 51,
    badge: "Luxury",
    subtitle: "Artisanal Bakhoor & Amber Notes",
    image: "/images/prod-oud-perfume.jpg",
  },
  {
    id: "leather-vip",
    name: "Midnight Oud Eau de Parfum",
    brand: "ARABIAN SCENTS",
    category: "perfumes",
    price: 280,
    rating: 4.9,
    reviews: 38,
    badge: "Signature",
    subtitle: "50ml • Deep Leather & Saffron",
    image: "/images/banner-beauty-oud.jpg",
  },
];

export const SHADES: { id: ShadeId; label: string; swatch: string }[] = [
  { id: "all", label: "All Shades", swatch: "linear-gradient(135deg, #1649D8, #38BDF8)" },
  { id: "gray", label: "Gray", swatch: "radial-gradient(circle, #e2e8f0 20%, #64748b 70%, #1e293b 100%)" },
  { id: "hazel", label: "Hazel", swatch: "radial-gradient(circle, #fde047 15%, #b45309 65%, #3f2606 100%)" },
  { id: "brown", label: "Brown", swatch: "radial-gradient(circle, #d97706 20%, #78350f 70%, #291205 100%)" },
  { id: "blue", label: "Blue", swatch: "radial-gradient(circle, #93c5fd 20%, #1649d8 65%, #0b132b 100%)" },
  { id: "green", label: "Green", swatch: "radial-gradient(circle, #86efac 20%, #15803d 65%, #052e16 100%)" },
];

export const BRANDS = [
  "LENSME",
  "AMARA",
  "JOTA",
  "VELO",
  "ACUVUE",
  "DAILIES",
  "BIOTRUE",
  "BIOFINITY",
  "HOME BEAUTY",
];

export const FAQS = [
  {
    q: "How can I choose the right frame size or lens diameter?",
    a: "Every eyewear frame and contact lens product page lists exact millimeter dimensions and base curves. You can also message our team via the contact form below for personalized sizing guidance.",
  },
  {
    q: "Are all contact lenses and frames 100% authentic?",
    a: "Yes. Every frame and contact lens box at Home Optical is sourced directly from authorized regional distributors and includes manufacturer authenticity verification.",
  },
  {
    q: "How fast is delivery across the UAE?",
    a: "Orders placed before 4:00 PM in Dubai enjoy same-day express delivery. Orders across Abu Dhabi, Sharjah, and other Emirates arrive within 24 hours. Free shipping applies on orders over 200 AED.",
  },
  {
    q: "Can I order different prescriptions for my left and right eyes?",
    a: "Absolutely. Our optical support team confirms your exact SPH, CYL, and Axis values for each eye before dispatch so your vision is crystal clear.",
  },
];
