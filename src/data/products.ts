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
  eyewearMain:
    "https://lh3.googleusercontent.com/aida/ALJJyrCMRz3M45TRcX2a7Xl0Bb1B2kf29xNfeq0dl9foHbO9FYWwPAm6TIA5j22LJHX3um-wqo12w-lM6vavoxWCNmkcaAZz4rGLRhg5Z8ysYaHRkqTZyfTyIXA_kYTEs0Y3ED82-mgixoV8_hCkyat1LNIJYtnbsPkDszu5dFVvKfTpcyuH9_tNRXbtm07Sjws3QJfsG1tl_NkDIOyJ5d0TeeATpRG-OG_X-j5KIEs1fy8l",
  eyewearSilhouette:
    "https://lh3.googleusercontent.com/aida/ALJJyrCSHAGhbu9RIeAiDGuwb7e0D65Kb9mhHEi0iMCUiEHrge7mg9soHg_YfgY2TbkzRVB5CpwK17KuiYoT5CpQ1v0qcAOq4wvWGQ_CLZodzfY30j5JaJPmTF8UuKtTRKy0qZwSDU4gd9OUVGTDZvUpS_aKX3Bp56eNURjEy919dh0xWHumwwnxTea1-LGvH_7OZuZKtlQgzAxuWuSyta-pVlZzGCIHbXWkOGFyg2sxpO_b",
  coloredLens:
    "https://lh3.googleusercontent.com/aida/ALJJyrC_ZaAanbOR9Ym3WTdj7Hcq4Zen1P2fiXexwDpP9xmLibmq61_vimLXYM9ZeKCmAZfvXSZ9zuMtBYI50cpwK8R_PlcRsLyd29qkWgIn1qH5UuLlTKxW-M1uv79H90Ska7nHru5ttdYv0bOXmGMsNXQ5YkPTbuCRdscFiVCwOC_YXlJfVHyl6VXZ0ANwSeT6PeOn9s_0XEgD59AqTEOteCFzLzXDWuB_bPT3B9-aRkSm",
  clearLens:
    "https://lh3.googleusercontent.com/aida/ALJJyrDdz2DqgWDpdfaz2-qLkbj8W0Ux2SxoYkkn6QVQFwyCiXdNuOMhLaoe4PDg5pFRHoabsK58ThkrnMJACcUGhH0rpgXLsTiHiYmmZ1RD4rlQIsaus7rIOcKWH1z4aaXeJjq1BR_S-JGDwaLgZm8yDRiyx9b_0xBrL24NZCCV9JDnbsm8DFSh3i0laYm8U_kt9ayyLH8XbgXggrd5qdcjWJj7ZFV33E9RaDtn8aPJkvHj",
  promoSale:
    "https://lh3.googleusercontent.com/aida/ALJJyrCUB5jXcKwULp9VZ3T8RBNxMIab5NcaI-jcKTN6h13Wf26tUdgEt353opjL1WnVYaiQgJJq5C8WP3c2cPQ1JCirurn0H0Zjun_kMuBtbDVgFesIlqYSztIPidbo8uBhJyDdT7p5rvVLuB-GWX-xRPzn0yNenLOXf3EFZOEJJE6uB5D5f0KEa8todXEI2zXpAmOdoXTnfl0wny0msgn3z8cETsbtsCjxVVadpwJJ5dcs",
  promoBeautyEdit:
    "https://lh3.googleusercontent.com/aida/ALJJyrC43Ik6sYyWJXhIPdqq69XUDF_S0x5vvR1_VeLZdiYDU0ABeFpWg_v6V0a7lz9IgT9QBpArCJYl8418OSGdjXZG7_FdO8VIho0LuBhteRx3iNzsCfv6Bt1WA1GbfC6zJwweOApGAjpTA_WAp3fsR5GK_8h03cue5jZiPvrN9qy_otg6XRaYZHuhYBGEdYLFsJ6CaN-rlVFYBiT-2b446sIKfkaRPKQ3HL3QHcsQKBlo",
  clearBanner:
    "https://lh3.googleusercontent.com/aida/ALJJyrBSNpIEvHrj4y5dcmAQVTdEEl9SrSZA90mTk6EzyY063sk7EMKF5mvT_4bAVzbO3zjLxTDAx0yTxh_QHw4fOhPQlDIfGf40pPYP7J_u4mQvsDJNkIz4trpm2LfaG7WCg7hpeSOeZ9fZs7Z6wr1Y2O4puB_4BAPXABs96JHlderVjo5hzOwXHM6obzThbTjsTPtQENTSidGX1BtJF4K-eOTgeQLbWe9e--1KVRPVXl1S",
  lashesBanner1:
    "https://lh3.googleusercontent.com/aida/ALJJyrBE_8ogpDOQjTQkEC-mizPjTjKl-g0kfWq9s5Hc29yyxQTNKLkgefpvzHlXIujQIjJkWUI8qHX71WD4vlL4eYMIP5D8h-cbUOzgczP5__kERPVeAK9HJn1YDS6P28uRlTAm8wqv76MCD2qvPaN-Ik5MAoOfKlpjLI8sF9A-sie4DgCwlbl0wYpIOkYrOxsEXWDA9kc5n8QoEa0xmT_elnL5AOPi_jgxHXA13Kk6oA-E",
  lashesBanner2:
    "https://lh3.googleusercontent.com/aida/ALJJyrCgSKPN8-uD1sP9puv3l1ccdN_nav096vPQjr_p39izgO9nvJYLNpRmS7pQqJSwbWDH0qPtTrYy0_I6mgigYDGV6LBl5OR2dFYqpVNDHQTjItl9LIzcqbX_6cTE5pPKefc-zsAGSh4hR3xp8xjUxdRs7ufrxCo8x8vCOpy5qNXED6HsEAT-Z1Ub2zO4t0WNhQKT1gqgCNREecb3kvVCqifpWzanj98yGggKZNzl42xw",
  shadeBanner1:
    "https://lh3.googleusercontent.com/aida/ALJJyrBB6ElXoUbkoUk3fD4PmIMDSNKPq3R5R6QBW6fUGztr4SeH4XChZWdj0O7NDhptr5GQyJ8Lgh3mVPD731jQ_H5ckP64mlCT7aYPqPnHcTBMOWvsLPscAXxqqjjQjUsLl5RQjjQBo3hZd3EodhNhl00RMdHiYN1QLtVg1RREAfjsxm_JT9voIiy82KuTnRoJhJ5pkDfpI-Qnlm3jFqxYcsgLz__C93aCIiqRPGx6bVg",
  shadeBanner2:
    "https://lh3.googleusercontent.com/aida/ALJJyrCEcYnc2JK4COxl5K6_KVnITbT9J7f1PNhKZ5hdQjShntMCAf-1hXK6OR5KCkMtVVfb4JG0q2HjXyhhPclGTX1PRq_hPuD0E6F4-ox9mHLPg3W088-hBYVvylNxUaMP62qbWG9DzuIjUyRPNVBv1q7aTfYbbp5DyS4Bipot_vMHuMzWUlddn0QAdWenflWOV4LmSYta945muPqR4NSf9q7sidVT4FTov70u5rehREJ5",
  perfumeMain:
    "https://lh3.googleusercontent.com/aida/ALJJyrATJbrsknf9gzoNRocIrhFNXa_bdWkeO_8Y_SQY6sQZVacJA37oQR7nWkpQfdkPR2TFT1IeNQFWlCPa-MgCFNBGxgPEzCnsyTkmi1J9w0rXV2deQX7tIiuiuDsCcQkMoY_lr54Elb1Ao2UAE9JQRHvtcpmDcSeqZUH5ogGnMp6_iwW6LlbqxQckJlfizg7E4z-AnSxx2YZsS5vZ82sbP6chlPXdgClKAWyFZY246VY",
  makeupGloss:
    "https://lh3.googleusercontent.com/aida/ALJJyrBups1wOa7c9VH6s35__nS2pbI_-ZdBUPGcQU9wLjsSkgQF_kO7_lEMzY_xaK1nOudsyBtSKdistmcQqSOtQ-pnNrO38dAX43Jrsw_by-p5OzAZomBxnUMzUik_6m4GDUJR8MdXgk-wxT7VWUHbFQZzxVw76FICFXm4Qi2Afe_PNuEzVezFnoBpb2bBucxwFXyMLUQDFEihylnFUrH6VZ5oPxLdiFNnv-RoOvnn5dE",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBww-m8wKlncNX6jyFHXgo3eBaDgaPN1ZrFq-H6dXU2fOziSxxhijdzo70Kwi4s86x3LkmRgQeP-j5fNx4TuMVsVCL78JMGIspcye77ZhYbcLfO-4X0MXg8RKxK-Qe_zL98_Yjj4q9SctdZDX8earkzqCrYcqhEysDCmQI_NP6pVMz1W1IYOpnns7vLx8T0wI_ynsyllP7kAlwlvXveY0t2B6x9K0E4qV6D5JBUVI07",
  },
  {
    id: "colored-lenses",
    title: "Colored Lenses",
    subtitle: "120+ Natural Shades",
    image: BANNERS.coloredLens,
  },
  {
    id: "clear-lenses",
    title: "Clear Lenses",
    subtitle: "Astigmatism & Daily",
    image: BANNERS.clearLens,
  },
  {
    id: "beauty",
    title: "Lashes & Eyes",
    subtitle: "Silk & Magnetic",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBP574SuiSE7vTNklBDqJ9GoLpXzW13skd61PlALn9p4xp93P6LykZiqLx7Nd69hi1HOcjDuQCRLIUMnzYTXN19ON_h9QiinpryxYXr20Hnl5sIcUoiMe9G0BK8gzH8-iFutm3VLMBeXbOVUyTHezFRrW5_jEN2WHrXGyPD6yYj8q2SpqQT6XmaKQ3-uALEiB46kcHjcxP0J9iKVmwLYVIa0RWXEZA5ulEPFJzG39o",
  },
  {
    id: "beauty",
    title: "Beauty Studio",
    subtitle: "Brushes & Gloss",
    image: BANNERS.makeupGloss,
  },
  {
    id: "perfumes",
    title: "Luxury Perfumes",
    subtitle: "Oud & Dkhon Scents",
    image: BANNERS.perfumeMain,
  },
];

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
    image: BANNERS.eyewearSilhouette,
  },
  {
    id: "velo-nelson",
    name: "Velo Nelson Rimless",
    brand: "VELO EYEWEAR",
    category: "sunglasses",
    price: 460,
    rating: 4.8,
    reviews: 29,
    subtitle: "Architectural Rimless • UV400",
    image: BANNERS.eyewearMain,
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
    image: BANNERS.coloredLens,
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
    image: BANNERS.coloredLens,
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
    image: BANNERS.clearLens,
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAxuKXYYINN-CtK55IsccHTtQRF6zR0qUvFJzUen7efB7y8GQ3OE0iQ5d6Hv4ttwBAT6uuiCAoMhIzO61s1UUjUmOMMW9CIevoxTL_2kMHKqGsE1mCNvy53pbvfUl8olleWNzF4JXyjl-iLkk_OlNZH-yPyh29K_rJDwHwHP5ugUGQIHGhj0QPRSPVXpyI6JgC8rFOSeMIox_U6iEzMjOj3d76phan-7Vcb9B_cmxI",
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
    image: BANNERS.clearLens,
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
    id: "dkhon-kashkha",
    name: "Dkhon Kashkha Oud",
    brand: "ARABIAN SCENTS",
    category: "perfumes",
    price: 195,
    originalPrice: 240,
    rating: 4.9,
    reviews: 51,
    badge: "Luxury",
    subtitle: "Artisanal Bakhoor & Amber Notes",
    image: BANNERS.perfumeMain,
  },
  {
    id: "leather-vip",
    name: "Leather VIP Eau de Parfum",
    brand: "ARABIAN SCENTS",
    category: "perfumes",
    price: 280,
    rating: 4.9,
    reviews: 38,
    badge: "Signature",
    subtitle: "50ml • Deep Leather & Saffron",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCJEKgsLxvZDRu1lcVsuSMaGbHdAsJdxSvfuIQQ3RfQaezaA6h8Yl4bPc3DnN5I0FXbZT66Q8nQYX58l2vFHrmEJQk_-R8FmoYnS-F5g8F8Q7mV-BT4QttbEbc6vwuzvVjbrtiWYGWdJ7axki5mk1tAY_0oUi3Auh3SU2PZ5lIKsShgySNqSz3a0Ihwl_vPstOJo9ejeLOtPNDOYkkR2PrLosZxwDTBRCvZ9gC7jQwA",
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
    q: "How does the Home Eye-Test service work?",
    a: "Our licensed optometrists visit your home or office anywhere in Dubai, Abu Dhabi, or Sharjah with portable diagnostic equipment. Book a slot above and receive your verified prescription on the spot.",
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
