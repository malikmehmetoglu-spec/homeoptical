"use client";

import { useMemo, useState } from "react";
import {
  BANNERS,
  BRANDS,
  CATEGORY_TILES,
  CategoryId,
  FAQS,
  Product,
  PRODUCTS,
  ShadeId,
  SHADES,
} from "@/data/products";

interface CartItem {
  product: Product;
  quantity: number;
}

const CATEGORIES: { id: CategoryId; label: string; icon: string }[] = [
  { id: "all", label: "All Collection", icon: "grid_view" },
  { id: "sunglasses", label: "Sunglasses", icon: "eyeglasses" },
  { id: "colored-lenses", label: "Colored Lenses", icon: "visibility" },
  { id: "clear-lenses", label: "Clear & Medical", icon: "medical_services" },
  { id: "beauty", label: "Lashes & Beauty", icon: "auto_awesome" },
  { id: "perfumes", label: "Perfumes", icon: "spa" },
];

export function Storefront() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [activeShade, setActiveShade] = useState<ShadeId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState<string[]>(["velo-drake", "jota-gray"]);
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);

  // Standard Contact Form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesShade =
        activeShade === "all" || item.shade === activeShade;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q);
      return matchesCategory && matchesShade && matchesSearch;
    });
  }, [activeCategory, activeShade, searchQuery]);

  const sunglassesProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === "sunglasses").slice(0, 4),
    []
  );
  const clearLensProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === "clear-lenses"),
    []
  );
  const beautyAndPerfumeProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.category === "beauty" || p.category === "perfumes"
      ).slice(0, 4),
    []
  );

  const toggleWishlist = (id: string, name: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? `Removed ${name} from saved` : `Saved ${name}`);
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.product.id === id ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingRemaining = Math.max(0, 200 - cartTotal);

  const renderProductCard = (product: Product) => {
    const isSaved = wishlist.includes(product.id);
    return (
      <div
        key={product.id}
        className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#1649D8]/30 hover:shadow-xl hover:shadow-[#1649D8]/5"
      >
        <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#F4F7FB]">
          {product.badge && (
            <span className="absolute top-3 left-3 z-10 rounded-full bg-[#0B132B] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
              {product.badge}
            </span>
          )}
          <button
            type="button"
            aria-label="Toggle wishlist"
            onClick={() => toggleWishlist(product.id, product.name)}
            className={`absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition ${
              isSaved
                ? "bg-[#1649D8] text-white"
                : "bg-white/85 text-slate-500 hover:text-[#1649D8]"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              favorite
            </span>
          </button>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-widest text-[#1649D8] uppercase">
              {product.brand}
            </span>
            <span className="flex items-center gap-0.5 text-xs font-semibold text-slate-600">
              <span className="material-symbols-outlined text-[14px] text-amber-500">
                star
              </span>
              {product.rating.toFixed(1)}
              <span className="text-[11px] font-normal text-slate-400">
                ({product.reviews})
              </span>
            </span>
          </div>

          <h3 className="mt-1 font-headline-sm text-base font-bold text-[#0B132B] transition group-hover:text-[#1649D8]">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">{product.subtitle}</p>

          <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <span className="font-headline-sm text-base font-bold text-[#0B132B]">
                {product.price} AED
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-xs text-slate-400 line-through">
                  {product.originalPrice} AED
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1649D8] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0F339C] active:scale-95"
            >
              <span className="material-symbols-outlined text-[15px]">add</span>
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0B132B] selection:bg-[#1649D8] selection:text-white">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-2xl bg-[#0B132B] px-5 py-3.5 text-sm font-medium text-white shadow-2xl ring-1 ring-white/10">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP UTILITY STRIP */}
      <div className="bg-gradient-to-r from-[#0B132B] via-[#132557] to-[#1649D8] text-white">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-[11px] font-medium tracking-wider uppercase sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
            <span className="text-slate-100">
              Same-Day Express Delivery in Dubai • Free Shipping Over 200 AED
            </span>
          </div>
          <div className="hidden items-center gap-5 text-slate-200 md:flex">
            <a
              href="tel:+971500000000"
              className="flex items-center gap-1.5 transition hover:text-white"
            >
              <span className="material-symbols-outlined text-[15px]">call</span>
              <span>+971 50 000 0000</span>
            </a>
            <a
              href="mailto:hello@homeoptical.example"
              className="flex items-center gap-1.5 transition hover:text-white"
            >
              <span className="material-symbols-outlined text-[15px]">mail</span>
              <span>hello@homeoptical.example</span>
            </a>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              AED • UAE
            </span>
          </div>
        </div>
      </div>

      {/* FLOATING GLASS HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-24 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#" className="flex items-center gap-3 py-2">
            <img
              src="/logo.png"
              alt="Home Optical"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
            <a href="#sunglasses" className="transition hover:text-[#1649D8]">
              Sunglasses
            </a>
            <a
              href="#catalog"
              onClick={() => {
                setActiveCategory("colored-lenses");
                setActiveShade("all");
              }}
              className="transition hover:text-[#1649D8]"
            >
              Colored Lenses
            </a>
            <a
              href="#clear-lenses"
              className="transition hover:text-[#1649D8]"
            >
              Clear &amp; Medical
            </a>
            <a
              href="#beauty-perfumes"
              className="transition hover:text-[#1649D8]"
            >
              Beauty &amp; Perfumes
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1649D8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1649D8] transition hover:bg-[#1649D8] hover:text-white"
            >
              <span className="material-symbols-outlined text-[15px]">
                mail
              </span>
              Contact Us
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[18px] text-slate-400">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search frames, lenses, oud..."
                className="w-52 rounded-full border border-slate-200 bg-[#F4F7FB] py-2 pr-4 pl-10 text-xs text-[#0B132B] placeholder:text-slate-400 transition focus:w-64 focus:border-[#1649D8] focus:bg-white focus:outline-none"
              />
            </div>

            <a
              href="#catalog"
              aria-label="Saved items"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#1649D8] hover:text-[#1649D8]"
            >
              <span className="material-symbols-outlined text-[20px]">
                favorite
              </span>
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#1649D8] text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2.5 rounded-full bg-[#1649D8] px-4 py-2 text-white shadow-md shadow-[#1649D8]/20 transition hover:bg-[#0F339C] active:scale-95"
            >
              <span className="material-symbols-outlined text-[19px]">
                shopping_bag
              </span>
              <span className="text-xs font-semibold">
                {cartCount} • {cartTotal} AED
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 1. ASYMMETRIC SPLIT EDITORIAL HERO + BENTO */}
      <section className="relative overflow-hidden bg-white pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#1649D8]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#38BDF8]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1649D8]/20 bg-[#1649D8]/5 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#1649D8] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#1649D8]" />
              Home Optical Store • UAE
            </span>

            <h1 className="font-display-hero text-4xl leading-[1.08] font-bold tracking-tight text-[#0B132B] sm:text-5xl lg:text-[58px]">
              Precision Vision.{" "}
              <span className="bg-gradient-to-r from-[#1649D8] to-[#0284C7] bg-clip-text text-transparent">
                Iconic Eyewear.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-slate-600">
              Architectural designer sunglasses, ophthalmologist-approved daily
              lenses, natural colored lenses, and curated Arabian beauty —
              delivered express across the UAE.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#1649D8] px-7 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-[#1649D8]/25 transition hover:bg-[#0F339C] active:scale-95"
              >
                <span>Shop Collection</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-bold tracking-widest text-[#0B132B] uppercase transition hover:border-[#1649D8] hover:text-[#1649D8]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  support_agent
                </span>
                <span>Contact Us</span>
              </a>
            </div>

            <div className="mt-3 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <p className="font-headline-md text-2xl font-bold text-[#1649D8]">
                  120+
                </p>
                <p className="text-xs text-slate-500">Luxury Lens Shades</p>
              </div>
              <div>
                <p className="font-headline-md text-2xl font-bold text-[#0B132B]">
                  Same-Day
                </p>
                <p className="text-xs text-slate-500">Dubai Express Delivery</p>
              </div>
              <div>
                <p className="font-headline-md text-2xl font-bold text-[#0B132B]">
                  100%
                </p>
                <p className="text-xs text-slate-500">Authorized Authentic</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="group relative col-span-7 overflow-hidden rounded-3xl bg-[#0B132B] shadow-xl">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={BANNERS.eyewearMain}
                  alt="Home Optical Signature Eyewear"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
                <span className="text-[10px] font-bold tracking-widest text-[#1649D8] uppercase">
                  Featured Frame
                </span>
                <div className="mt-1 flex items-center justify-between">
                  <p className="font-headline-sm text-sm font-bold text-[#0B132B]">
                    Velo Drake Aviator
                  </p>
                  <span className="text-sm font-bold text-[#1649D8]">
                    420 AED
                  </span>
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-4">
              <div className="group relative flex-1 overflow-hidden rounded-3xl bg-[#F4F7FB] shadow-md">
                <img
                  src={BANNERS.coloredLens}
                  alt="Colored Contact Lenses"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/75 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 text-white">
                  <p className="text-[10px] font-bold tracking-widest text-[#93C5FD] uppercase">
                    Natural Shades
                  </p>
                  <p className="font-headline-sm text-base font-bold">
                    Colored Lenses
                  </p>
                </div>
              </div>

              <div className="group relative flex-1 overflow-hidden rounded-3xl bg-[#1649D8] p-5 text-white shadow-md">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wider uppercase">
                      Medical Grade
                    </span>
                    <span className="material-symbols-outlined text-[22px] text-[#93C5FD]">
                      verified
                    </span>
                  </div>
                  <div className="my-3 flex items-center gap-3">
                    <img
                      src={BANNERS.clearLens}
                      alt="Clear Daily Lenses"
                      className="h-14 w-14 rounded-2xl bg-white object-contain p-1.5"
                    />
                    <div>
                      <p className="font-headline-sm text-sm font-bold">
                        Daily Clear Lenses
                      </p>
                      <p className="text-xs text-blue-100">
                        Astigmatism &amp; UV Filter
                      </p>
                    </div>
                  </div>
                  <a
                    href="#clear-lenses"
                    className="inline-flex items-center gap-1 text-xs font-bold text-white hover:underline"
                  >
                    <span>Explore Medical Lenses</span>
                    <span className="material-symbols-outlined text-[15px]">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION HIGHLIGHTS BAR */}
      <section className="mx-auto -mt-6 max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:grid-cols-4 lg:gap-6">
          {[
            {
              icon: "local_shipping",
              title: "Free Express Shipping",
              sub: "Orders over 200 AED across UAE",
            },
            {
              icon: "verified_user",
              title: "Secure & Flexible Pay",
              sub: "Apple Pay, Tabby & Tamara",
            },
            {
              icon: "workspace_premium",
              title: "100% Authentic Optical",
              sub: "Authorized brand guarantee",
            },
            {
              icon: "published_with_changes",
              title: "7-Day Easy Exchange",
              sub: "Hassle-free optical returns",
            },
          ].map((v) => (
            <div key={v.title} className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[#1649D8]/10 text-[#1649D8]">
                <span className="material-symbols-outlined text-[22px]">
                  {v.icon}
                </span>
              </div>
              <div>
                <h4 className="font-headline-sm text-sm font-bold text-[#0B132B]">
                  {v.title}
                </h4>
                <p className="text-xs text-slate-500">{v.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY VISUAL TILES + BRAND MARQUEE */}
      <section className="mx-auto max-w-[1380px] px-5 pt-14 pb-6 sm:px-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1649D8] uppercase">
              Departments
            </span>
            <h2 className="mt-1 font-headline-lg text-2xl font-bold text-[#0B132B] sm:text-3xl">
              Shop By Category
            </h2>
          </div>
          <a
            href="#catalog"
            onClick={() => setActiveCategory("all")}
            className="hidden items-center gap-1 text-xs font-bold tracking-wider text-[#1649D8] uppercase hover:underline sm:inline-flex"
          >
            <span>View Full Catalog</span>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
          </a>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_TILES.map((tile) => (
            <a
              key={tile.title}
              href="#catalog"
              onClick={() => {
                setActiveCategory(tile.id);
                setActiveShade("all");
              }}
              className="group flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#1649D8]/40 hover:shadow-lg"
            >
              <div className="mb-3 h-20 w-20 overflow-hidden rounded-full bg-[#F4F7FB] ring-2 ring-transparent transition group-hover:ring-[#1649D8]/30">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <span className="font-headline-sm text-sm font-bold text-[#0B132B] group-hover:text-[#1649D8]">
                {tile.title}
              </span>
              <span className="mt-0.5 text-[11px] text-slate-500">
                {tile.subtitle}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-8 overflow-x-auto rounded-2xl border border-slate-200/60 bg-white/70 px-6 py-4 no-scrollbar">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="whitespace-nowrap font-headline-md text-xs font-bold tracking-[0.28em] text-slate-400 transition hover:text-[#1649D8] sm:text-sm"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* 4. DUO EDITORIAL CAMPAIGN BANNERS #1 */}
      <section className="mx-auto max-w-[1380px] px-5 py-8 sm:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <a
            href="#catalog"
            onClick={() => setActiveCategory("colored-lenses")}
            className="group relative aspect-[2.3/1] overflow-hidden rounded-3xl bg-[#0B132B] shadow-lg"
          >
            <img
              src={BANNERS.shadeBanner1}
              alt="Find Your Signature Shade"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-r from-[#0B132B]/85 via-[#1649D8]/30 to-transparent p-7">
              <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase backdrop-blur-md">
                Lens Studio
              </span>
              <h3 className="mt-2 font-headline-md text-2xl font-bold text-white">
                Your Look. Your Shade.
              </h3>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD] group-hover:text-white">
                <span>Explore 120+ Shades</span>
                <span className="material-symbols-outlined text-[16px] transition group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
            </div>
          </a>

          <a
            href="#sunglasses"
            className="group relative aspect-[2.3/1] overflow-hidden rounded-3xl bg-[#0B132B] shadow-lg"
          >
            <img
              src={BANNERS.shadeBanner2}
              alt="Titanium & Acetate Eyewear"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-r from-[#0B132B]/85 via-[#1649D8]/30 to-transparent p-7">
              <span className="w-fit rounded-full bg-[#1649D8] px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase">
                New Season Drop
              </span>
              <h3 className="mt-2 font-headline-md text-2xl font-bold text-white">
                Architectural Sunglasses.
              </h3>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD] group-hover:text-white">
                <span>Shop Polarized Frames</span>
                <span className="material-symbols-outlined text-[16px] transition group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* 5. INTERACTIVE MAIN CATALOG & SHADE FILTER (UP TO 12 PRODUCTS) */}
      <section id="catalog" className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1649D8] uppercase">
              Curated Boutique
            </span>
            <h2 className="mt-1 font-headline-lg text-3xl font-bold text-[#0B132B]">
              Featured Collection
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    if (cat.id !== "colored-lenses" && cat.id !== "all") {
                      setActiveShade("all");
                    }
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#1649D8] text-white shadow-md shadow-[#1649D8]/25"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#1649D8] hover:text-[#1649D8]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {(activeCategory === "all" || activeCategory === "colored-lenses") && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <span className="mr-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
              Shop By Eye Shade:
            </span>
            {SHADES.map((shade) => {
              const selected = activeShade === shade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => setActiveShade(shade.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "border-[#1649D8] bg-[#1649D8]/10 text-[#1649D8]"
                      : "border-slate-200 bg-[#F4F7FB] text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-white shadow-sm"
                    style={{ background: shade.swatch }}
                  />
                  <span>{shade.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.slice(0, 12).map(renderProductCard)}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-headline-sm text-lg font-bold text-[#0B132B]">
              No matching optical items found
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setActiveShade("all");
                setSearchQuery("");
              }}
              className="mt-4 rounded-full bg-[#1649D8] px-6 py-2.5 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 6. DEDICATED DESIGNER SUNGLASSES BANNER + 4-COLUMN SHOWCASE */}
      <section
        id="sunglasses"
        className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8"
      >
        <div className="group relative mb-8 overflow-hidden rounded-3xl bg-[#0B132B] shadow-xl">
          <div className="relative aspect-[3.2/1] min-h-[200px] w-full overflow-hidden">
            <img
              src={BANNERS.eyewearLuxury}
              alt="Designer Sunglasses Collection"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center bg-gradient-to-r from-[#0B132B]/90 via-[#0B132B]/50 to-transparent p-8 md:p-12">
              <div className="max-w-lg text-white">
                <span className="rounded-full bg-[#1649D8] px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                  Velo Eyewear Studio
                </span>
                <h2 className="mt-3 font-headline-lg text-2xl font-bold sm:text-4xl">
                  Designer Polarized Sunglasses
                </h2>
                <p className="mt-2 text-sm text-slate-200">
                  Crafted with brushed titanium, sculpted Italian acetate, and
                  UV400 optical-grade sun protection.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sunglassesProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 7. PROMOTIONAL SPLIT CAMPAIGN BANNERS #2 */}
      <section className="mx-auto max-w-[1380px] px-5 py-8 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="group relative aspect-[2.1/1] overflow-hidden rounded-3xl bg-[#0B132B] shadow-xl">
            <img
              src={BANNERS.promoSale}
              alt="Seasonal Optical Offers Up to 50% Off"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0B132B]/90 via-[#0B132B]/35 to-transparent p-7">
              <span className="w-fit rounded-full bg-[#1649D8] px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase">
                Limited Seasonal Offer
              </span>
              <h3 className="mt-2 font-headline-md text-2xl font-bold text-white">
                Up to 50% Off Top Optical Brands
              </h3>
              <p className="mt-1 text-xs text-slate-200">
                Curated savings on Acuvue, Amara, Jota &amp; Velo Eyewear.
              </p>
              <a
                href="#catalog"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD] hover:text-white"
              >
                <span>Shop The Sale</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          <div className="group relative aspect-[2.1/1] overflow-hidden rounded-3xl bg-[#0B132B] shadow-xl">
            <img
              src={BANNERS.promoBeautyEdit}
              alt="Signature Beauty & Oud Edit"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0B132B]/90 via-[#0B132B]/35 to-transparent p-7">
              <span className="w-fit rounded-full bg-[#0284C7] px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase">
                Exclusive Curation
              </span>
              <h3 className="mt-2 font-headline-md text-2xl font-bold text-white">
                The Luxury Beauty &amp; Oud Edit
              </h3>
              <p className="mt-1 text-xs text-slate-200">
                Handpicked silk lashes, accessories, and rare Arabian scents.
              </p>
              <a
                href="#beauty-perfumes"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD] hover:text-white"
              >
                <span>Explore Selection</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DEDICATED CLEAR & MEDICAL LENSES SECTION */}
      <section
        id="clear-lenses"
        className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8"
      >
        <div className="group relative mb-8 overflow-hidden rounded-3xl bg-[#0B132B] shadow-xl">
          <div className="relative aspect-[3.2/1] min-h-[190px] w-full overflow-hidden">
            <img
              src={BANNERS.clearBanner}
              alt="Prescription Clear Contact Lenses"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center bg-gradient-to-r from-[#0B132B]/90 via-[#1649D8]/50 to-transparent p-8 md:p-12">
              <div className="max-w-lg text-white">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
                  Ophthalmologist Approved
                </span>
                <h2 className="mt-3 font-headline-lg text-2xl font-bold sm:text-4xl">
                  Clear &amp; Medical Daily Lenses
                </h2>
                <p className="mt-2 text-sm text-blue-100">
                  Breathable silicone hydrogel, astigmatism correction, and
                  blue-light filtering lenses delivered to your door.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {clearLensProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 9. DEDICATED LASHES, BEAUTY & ARABIAN PERFUMES SECTION */}
      <section
        id="beauty-perfumes"
        className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1649D8] uppercase">
              Complete The Look
            </span>
            <h2 className="mt-1 font-headline-lg text-3xl font-bold text-[#0B132B]">
              Lashes, Beauty &amp; Arabian Perfumes
            </h2>
          </div>
          <a
            href="#catalog"
            onClick={() => setActiveCategory("perfumes")}
            className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#1649D8] uppercase hover:underline"
          >
            <span>Explore All Beauty</span>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
          </a>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="group relative aspect-[2.3/1] overflow-hidden rounded-3xl bg-[#0B132B] shadow-md">
            <img
              src={BANNERS.lashesBanner1}
              alt="Handcrafted Silk Lashes & Oud"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#0B132B]/80 via-transparent to-transparent p-6">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-[#93C5FD] uppercase">
                  Handcrafted Silks
                </p>
                <p className="font-headline-md text-xl font-bold text-white">
                  Home Silk Lashes Studio
                </p>
              </div>
            </div>
          </div>

          <div className="group relative aspect-[2.3/1] overflow-hidden rounded-3xl bg-[#0B132B] shadow-md">
            <img
              src={BANNERS.lashesBanner2}
              alt="Luminous Eye & Beauty Studio"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#0B132B]/80 via-transparent to-transparent p-6">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-[#93C5FD] uppercase">
                  Artisanal Scents &amp; Beauty
                </p>
                <p className="font-headline-md text-xl font-bold text-white">
                  Dkhon, Oud &amp; Eye Enhancements
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {beautyAndPerfumeProducts.map(renderProductCard)}
        </div>
      </section>

      {/* 10. STANDARD CONTACT US SECTION */}
      <section
        id="contact"
        className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8"
      >
        <div className="relative overflow-hidden rounded-[32px] bg-[#0B132B] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#1649D8]/40 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#93C5FD] uppercase">
                <span className="material-symbols-outlined text-[15px]">
                  mail
                </span>
                Get In Touch
              </span>
              <h2 className="mt-4 font-headline-lg text-3xl leading-tight font-bold sm:text-4xl">
                Contact Home Optical
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Have a question about an order, prescription lenses, or frame
                availability? Send us a message and our customer care team will
                get back to you shortly.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8]">
                    <span className="material-symbols-outlined text-[20px]">
                      call
                    </span>
                  </span>
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase">Phone</p>
                    <p className="font-semibold text-white">+971 50 000 0000</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8]">
                    <span className="material-symbols-outlined text-[20px]">
                      mail
                    </span>
                  </span>
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase">Email</p>
                    <p className="font-semibold text-white">
                      hello@homeoptical.example
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8]">
                    <span className="material-symbols-outlined text-[20px]">
                      location_on
                    </span>
                  </span>
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase">
                      Showroom (Demo)
                    </p>
                    <p className="font-semibold text-white">
                      Demo Optical Tower, Sheikh Zayed Rd, Dubai, UAE
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 text-[#0B132B] shadow-xl sm:p-8 lg:col-span-7">
              {contactSubmitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1649D8]/10 text-[#1649D8]">
                    <span className="material-symbols-outlined text-[30px]">
                      check_circle
                    </span>
                  </div>
                  <h3 className="mt-4 font-headline-md text-xl font-bold">
                    Message Sent Successfully
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Thank you, {contactName || "Guest"}. We have received your
                    inquiry and will reply to{" "}
                    <strong>{contactEmail || "your email"}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactName("");
                      setContactEmail("");
                      setContactPhone("");
                      setContactMessage("");
                    }}
                    className="mt-6 rounded-full bg-[#1649D8] px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSubmitted(true);
                    showToast("Your message has been sent!");
                  }}
                  className="flex flex-col gap-4"
                >
                  <h3 className="font-headline-md text-lg font-bold">
                    Send Us a Message
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name"
                      className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3 text-sm focus:border-[#1649D8] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Email Address"
                      className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3 text-sm focus:border-[#1649D8] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="Phone Number (Optional)"
                    className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3 text-sm focus:border-[#1649D8] focus:bg-white focus:outline-none"
                  />
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3 text-sm focus:border-[#1649D8] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="mt-1 w-full rounded-xl bg-[#1649D8] py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-[#1649D8]/25 transition hover:bg-[#0F339C]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. SPLIT FAQ SECTION */}
      <section className="mx-auto max-w-[1380px] px-5 pt-6 pb-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold tracking-[0.2em] text-[#1649D8] uppercase">
              Support &amp; Care
            </span>
            <h2 className="mt-2 font-headline-lg text-3xl font-bold text-[#0B132B]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Need help reading your optical prescription or picking the right
              lens diameter? Reach out to our customer care team.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                Demo Optical Desk
              </p>
              <p className="mt-2 text-sm font-bold text-[#0B132B]">
                +971 50 000 0000
              </p>
              <p className="text-sm text-[#1649D8]">
                hello@homeoptical.example
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Daily 9:00 AM – 10:00 PM GST
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="font-headline-sm text-base font-bold text-[#0B132B]">
                      {item.q}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[#1649D8] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODERN ARCHITECTURAL FOOTER */}
      <footer className="bg-[#0B132B] text-slate-300">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="inline-block rounded-2xl bg-white px-5 py-3.5 shadow-lg">
                <img
                  src="/logo.png"
                  alt="Home Optical"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Modern optical boutique specializing in authentic designer
                eyewear, prescription lenses, and Arabian beauty across the UAE.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                Collections
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#sunglasses" className="transition hover:text-white">
                    Designer Sunglasses
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="transition hover:text-white">
                    Colored Contact Lenses
                  </a>
                </li>
                <li>
                  <a
                    href="#clear-lenses"
                    className="transition hover:text-white"
                  >
                    Daily Medical Lenses
                  </a>
                </li>
                <li>
                  <a
                    href="#beauty-perfumes"
                    className="transition hover:text-white"
                  >
                    Beauty &amp; Arabian Perfumes
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition hover:text-white">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                Demo Contact
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>Demo Optical Tower, Sheikh Zayed Rd, Dubai, UAE</li>
                <li>Phone: +971 50 000 0000</li>
                <li>Email: hello@homeoptical.example</li>
                <li>Hours: 9:00 AM – 10:00 PM Daily</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                Private Releases
              </h4>
              <p className="mt-4 text-sm text-slate-400">
                Join for early access to limited eyewear drops and seasonal
                offers.
              </p>
              {newsletterDone ? (
                <p className="mt-4 rounded-xl bg-[#1649D8]/20 px-4 py-3 text-xs font-semibold text-[#93C5FD]">
                  You&apos;re subscribed to Home Optical updates!
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setNewsletterDone(true);
                    setNewsletterEmail("");
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#1649D8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#1649D8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0F339C]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 Home Optical Store. All rights reserved. (Demo Store)</p>
            <div className="flex items-center gap-3">
              <span className="rounded bg-white/10 px-2.5 py-1 font-semibold text-slate-300">
                VISA
              </span>
              <span className="rounded bg-white/10 px-2.5 py-1 font-semibold text-slate-300">
                Mastercard
              </span>
              <span className="rounded bg-white/10 px-2.5 py-1 font-semibold text-slate-300">
                Apple Pay
              </span>
              <span className="rounded bg-white/10 px-2.5 py-1 font-semibold text-slate-300">
                Tabby
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* SLIDE-OVER SHOPPING BAG DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0B132B]/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <h3 className="font-headline-md text-lg font-bold text-[#0B132B]">
                Your Bag ({cartCount})
              </h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <div className="bg-[#F4F7FB] px-6 py-3 text-xs font-medium text-slate-600">
              {freeShippingRemaining === 0 ? (
                <span className="font-bold text-[#1649D8]">
                  ✓ You unlocked Free Express UAE Shipping!
                </span>
              ) : (
                <span>
                  Add <strong>{freeShippingRemaining} AED</strong> more for Free
                  Express Shipping
                </span>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#1649D8] transition-all"
                  style={{ width: `${Math.min(100, (cartTotal / 200) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-500">
                  Your shopping bag is currently empty.
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 rounded-2xl border border-slate-100 p-3"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-16 w-16 rounded-xl bg-[#F4F7FB] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#0B132B]">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {product.price} AED
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-xs font-bold hover:border-[#1649D8]"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-xs font-bold hover:border-[#1649D8]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-[#1649D8]">
                        {product.price * quantity} AED
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 p-6">
              <div className="mb-4 flex items-center justify-between text-base font-bold text-[#0B132B]">
                <span>Subtotal</span>
                <span>{cartTotal} AED</span>
              </div>
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => {
                  showToast("Demo Checkout Complete — Thank you!");
                  setCart([]);
                  setCartOpen(false);
                }}
                className="w-full rounded-full bg-[#1649D8] py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-[#1649D8]/25 transition hover:bg-[#0F339C] disabled:opacity-40"
              >
                Proceed to Demo Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
