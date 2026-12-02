export type CategoryId =
  | "all"
  | "sunglasses"
  | "colored-lenses"
  | "clear-lenses"
  | "beauty";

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

export const HERO_IMAGES = {
  eyewearMain:
    "https://lh3.googleusercontent.com/aida/ALJJyrCMRz3M45TRcX2a7Xl0Bb1B2kf29xNfeq0dl9foHbO9FYWwPAm6TIA5j22LJHX3um-wqo12w-lM6vavoxWCNmkcaAZz4rGLRhg5Z8ysYaHRkqTZyfTyIXA_kYTEs0Y3ED82-mgixoV8_hCkyat1LNIJYtnbsPkDszu5dFVvKfTpcyuH9_tNRXbtm07Sjws3QJfsG1tl_NkDIOyJ5d0TeeATpRG-OG_X-j5KIEs1fy8l",
  eyewearSilhouette:
    "https://lh3.googleusercontent.com/aida/ALJJyrCSHAGhbu9RIeAiDGuwb7e0D65Kb9mhHEi0iMCUiEHrge7mg9soHg_YfgY2TbkzRVB5CpwK17KuiYoT5CpQ1v0qcAOq4wvWGQ_CLZodzfY30j5JaJPmTF8UuKtTRKy0qZwSDU4gd9OUVGTDZvUpS_aKX3Bp56eNURjEy919dh0xWHumwwnxTea1-LGvH_7OZuZKtlQgzAxuWuSyta-pVlZzGCIHbXWkOGFyg2sxpO_b",
  coloredLens:
    "https://lh3.googleusercontent.com/aida/ALJJyrC_ZaAanbOR9Ym3WTdj7Hcq4Zen1P2fiXexwDpP9xmLibmq61_vimLXYM9ZeKCmAZfvXSZ9zuMtBYI50cpwK8R_PlcRsLyd29qkWgIn1qH5UuLlTKxW-M1uv79H90Ska7nHru5ttdYv0bOXmGMsNXQ5YkPTbuCRdscFiVCwOC_YXlJfVHyl6VXZ0ANwSeT6PeOn9s_0XEgD59AqTEOteCFzLzXDWuB_bPT3B9-aRkSm",
  clearLens:
    "https://lh3.googleusercontent.com/aida/ALJJyrDdz2DqgWDpdfaz2-qLkbj8W0Ux2SxoYkkn6QVQFwyCiXdNuOMhLaoe4PDg5pFRHoabsK58ThkrnMJACcUGhH0rpgXLsTiHiYmmZ1RD4rlQIsaus7rIOcKWH1z4aaXeJjq1BR_S-JGDwaLgZm8yDRiyx9b_0xBrL24NZCCV9JDnbsm8DFSh3i0laYm8U_kt9ayyLH8XbgXggrd5qdcjWJj7ZFV33E9RaDtn8aPJkvHj",
};

export const PRODUCTS: Product[] = [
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBww-m8wKlncNX6jyFHXgo3eBaDgaPN1ZrFq-H6dXU2fOziSxxhijdzo70Kwi4s86x3LkmRgQeP-j5fNx4TuMVsVCL78JMGIspcye77ZhYbcLfO-4X0MXg8RKxK-Qe_zL98_Yjj4q9SctdZDX8earkzqCrYcqhEysDCmQI_NP6pVMz1W1IYOpnns7vLx8T0wI_ynsyllP7kAlwlvXveY0t2B6x9K0E4qV6D5JBUVI07",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBvU9tjhGfbyIG-GmBUbVa4g7JG4N6i5jtCcdRywnlt5MVo5vM0l-c4avvZkVKMfXf8aKpnOCRSlFbTqB0kuvADjC5uaBW3C5TasipgYfeggkE3UV6-6n7wgG19ftxTeJbWd4Dcz5j-2umpmdsQ5zyI3ECh0qs4IBDnI0gI8hg_IOi2gA1VyatZkzE-LeuPpqpoG7zcWyoc1fQrggbfT9YQ9i2PxjouAPvvijfud3ZW",
  },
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC_ZaAanbOR9Ym3WTdj7Hcq4Zen1P2fiXexwDpP9xmLibmq61_vimLXYM9ZeKCmAZfvXSZ9zuMtBYI50cpwK8R_PlcRsLyd29qkWgIn1qH5UuLlTKxW-M1uv79H90Ska7nHru5ttdYv0bOXmGMsNXQ5YkPTbuCRdscFiVCwOC_YXlJfVHyl6VXZ0ANwSeT6PeOn9s_0XEgD59AqTEOteCFzLzXDWuB_bPT3B9-aRkSm",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDCfnxfsEwFwu8F7Ygo3nBSfF7q7HOYFnsHQLvkEmIoTubIBYC0JT5a4OTM0vsJ1S3Zc-cTwJea3gEkG_f43sGazH8JlKZJH_kjp3U8T5xNjUGseQ6nZ3M8ZfVsosXaW1kVCSQAdqWuCB7_o1J1ocZ5n4Lk4YwZyq3vYUxo7oPcAHUAcgSOuzuJqoqV_-Wf-NjUwQmxg9lW4dV86xX680uPnX1wJS95yzkuoeiW0mc",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAyUZ22JIo-g--p4IAHrGIdlmBv3kXSceMc-PTvBcuUSDRFKmHxdS6xeb58tjoXBGIveOprlEUF0kJlfWz1eS9zZsk3ZZzzL2OM7A2h5rH5dhz-RMYbYEK-xUuWgSCzWQEmr4OUpXf3aKUXKRSOIOSdu5GqYuFEjgY9_PxH62MiP7MuymGXRuLFy5jaItwe1vn5VoBCsI5EP3IPtYxKsfR0NICnrD76MX3Pf_A54C_9",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAmvoyryZYCaWvadxz3yg2J-rQONzsG7b0adJLL91CMg87l0fd1s9ncEfmmjxKbCG4ArY4FH-Gy4wwhGYI78agHH1b5-mr-UF0vzlmsRo2hLNF0bK3bPUD8K5LarcGWB6b3QK9SS8cAcY-tbjAdGQK9cvPUoM3iLkj2h7Wz5caCvjjK1QpQkYNPaEE_wEt1abpir5q6kPxDVwNlOXdS2Nxc_W2myawFNI2ljubtaRU",
  },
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDdz2DqgWDpdfaz2-qLkbj8W0Ux2SxoYkkn6QVQFwyCiXdNuOMhLaoe4PDg5pFRHoabsK58ThkrnMJACcUGhH0rpgXLsTiHiYmmZ1RD4rlQIsaus7rIOcKWH1z4aaXeJjq1BR_S-JGDwaLgZm8yDRiyx9b_0xBrL24NZCCV9JDnbsm8DFSh3i0laYm8U_kt9ayyLH8XbgXggrd5qdcjWJj7ZFV33E9RaDtn8aPJkvHj",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAxuKXYYINN-CtK55IsccHTtQRF6zR0qUvFJzUen7efB7y8GQ3OE0iQ5d6Hv4ttwBAT6uuiCAoMhIzO61s1UUjUmOMMW9CIevoxTL_2kMHKqGsE1mCNvy53pbvfUl8olleWNzF4JXyjl-iLkk_OlNZH-yPyh29K_rJDwHwHP5ugUGQIHGhj0QPRSPVXpyI6JgC8rFOSeMIox_U6iEzMjOj3d76phan-7Vcb9B_cmxI",
  },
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBP574SuiSE7vTNklBDqJ9GoLpXzW13skd61PlALn9p4xp93P6LykZiqLx7Nd69hi1HOcjDuQCRLIUMnzYTXN19ON_h9QiinpryxYXr20Hnl5sIcUoiMe9G0BK8gzH8-iFutm3VLMBeXbOVUyTHezFRrW5_jEN2WHrXGyPD6yYj8q2SpqQT6XmaKQ3-uALEiB46kcHjcxP0J9iKVmwLYVIa0RWXEZA5ulEPFJzG39o",
  },
  {
    id: "home-brush-set",
    name: "Cloud Dancer Brush Edit",
    brand: "HOME BEAUTY",
    category: "beauty",
    price: 165,
    rating: 4.8,
    reviews: 27,
    subtitle: "Ultra-Soft Vegan Bristles • 12 Pieces",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrApdoWY4is5qf3u1i0oY16DkgeLzsJWLx2Hyzv5hSh6dx4OOasOaBC3c1WXtoriYOxF9l7_G3nh1tS5rL8Asg9lSp_7pdFPwFgDCAneAuxStwjM2X7xGTZS8equpbYw77DcNfVcXY6rUGDIq3rd_8FFYBkS6sPYzlSzXfQmC7v4VVRvbnTn6aoM1i-74RsTDjIMhhU1R8w-mBoimP5RFxIiaegx7_HofpbsoJyXVDAs",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC_ZaAanbOR9Ym3WTdj7Hcq4Zen1P2fiXexwDpP9xmLibmq61_vimLXYM9ZeKCmAZfvXSZ9zuMtBYI50cpwK8R_PlcRsLyd29qkWgIn1qH5UuLlTKxW-M1uv79H90Ska7nHru5ttdYv0bOXmGMsNXQ5YkPTbuCRdscFiVCwOC_YXlJfVHyl6VXZ0ANwSeT6PeOn9s_0XEgD59AqTEOteCFzLzXDWuB_bPT3B9-aRkSm",
  },
  {
    id: "velo-koda",
    name: "Velo Koda Minimalist",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 445,
    originalPrice: 510,
    rating: 4.9,
    reviews: 33,
    badge: "Exclusive",
    subtitle: "Featherweight Optical Grade • Cobalt Tint",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCSHAGhbu9RIeAiDGuwb7e0D65Kb9mhHEi0iMCUiEHrge7mg9soHg_YfgY2TbkzRVB5CpwK17KuiYoT5CpQ1v0qcAOq4wvWGQ_CLZodzfY30j5JaJPmTF8UuKtTRKy0qZwSDU4gd9OUVGTDZvUpS_aKX3Bp56eNURjEy919dh0xWHumwwnxTea1-LGvH_7OZuZKtlQgzAxuWuSyta-pVlZzGCIHbXWkOGFyg2sxpO_b",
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
  "ACUVUE",
  "AMARA",
  "JOTA",
  "VELO",
  "BIOTRUE",
  "DAILIES",
  "BIOFINITY",
  "HOME BEAUTY",
];

export const FAQS = [
  {
    q: "How does the Home Eye-Test service work?",
    a: "Our licensed optometrists visit your home or office anywhere in Dubai, Abu Dhabi, or Sharjah with portable diagnostic equipment. Book a slot below and receive your verified prescription on the spot.",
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
    a: "Absolutely. Our optical concierge confirms your exact SPH, CYL, and Axis values for each eye before dispatch so your vision is crystal clear.",
  },
];
