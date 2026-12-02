"use client";

import { useMemo, useState } from "react";
import {
  BRANDS,
  CategoryId,
  FAQS,
  HERO_IMAGES,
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

  // Dummy Home Eye-Test booking state
  const [bookingCity, setBookingCity] = useState("Dubai");
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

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

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0B132B] selection:bg-[#1649D8] selection:text-white">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl bg-[#0B132B] px-5 py-3.5 text-sm font-medium text-white shadow-2xl ring-1 ring-white/10">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP UTILITY STRIP */}
      <div className="bg-[#0B132B] text-white">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-[11px] font-medium tracking-wider uppercase sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
            <span className="text-slate-200">
              Same-Day Express Delivery in Dubai • Free Shipping Over 200 AED
            </span>
          </div>
          <div className="hidden items-center gap-5 text-slate-300 md:flex">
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
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              AED • UAE
            </span>
          </div>
        </div>
      </div>

      {/* FLOATING GLASS HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* BRAND LOGO */}
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Home Optical"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>

          {/* CENTER NAVIGATION */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            <a
              href="#catalog"
              onClick={() => {
                setActiveCategory("sunglasses");
                setActiveShade("all");
              }}
              className="transition hover:text-[#1649D8]"
            >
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
              href="#catalog"
              onClick={() => {
                setActiveCategory("clear-lenses");
                setActiveShade("all");
              }}
              className="transition hover:text-[#1649D8]"
            >
              Medical Lenses
            </a>
            <a
              href="#catalog"
              onClick={() => {
                setActiveCategory("beauty");
                setActiveShade("all");
              }}
              className="transition hover:text-[#1649D8]"
            >
              Beauty
            </a>
            <a
              href="#eye-test"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1649D8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1649D8] transition hover:bg-[#1649D8] hover:text-white"
            >
              <span className="material-symbols-outlined text-[15px]">
                home_health
              </span>
              Home Eye-Test
            </a>
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[18px] text-slate-400">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search frames, lenses..."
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

      {/* ASYMMETRIC SPLIT EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#1649D8]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#38BDF8]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* LEFT EDITORIAL COPY */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1649D8]/20 bg-[#1649D8]/5 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#1649D8] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#1649D8]" />
              Home Optical Studio • Dubai
            </span>

            <h1 className="font-display-hero text-4xl leading-[1.08] font-bold tracking-tight text-[#0B132B] sm:text-5xl lg:text-[58px]">
              Precision Vision.{" "}
              <span className="bg-gradient-to-r from-[#1649D8] to-[#0284C7] bg-clip-text text-transparent">
                Iconic Eyewear.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-slate-600">
              Discover architectural designer frames, ophthalmologist-approved
              daily lenses, and natural colorways — delivered directly to your
              doorstep with complimentary at-home optical care.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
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
                href="#eye-test"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-bold tracking-widest text-[#0B132B] uppercase transition hover:border-[#1649D8] hover:text-[#1649D8]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  calendar_month
                </span>
                <span>Book Home Eye-Test</span>
              </a>
            </div>

            {/* TRUST METRICS */}
            <div className="mt-4 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-6">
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

          {/* RIGHT ASYMMETRIC BENTO SHOWCASE */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="group relative col-span-7 overflow-hidden rounded-3xl bg-[#0B132B] shadow-xl">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={HERO_IMAGES.eyewearMain}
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
                  src={HERO_IMAGES.coloredLens}
                  alt="Colored Contact Lenses"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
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
                      src={HERO_IMAGES.clearLens}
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
                    href="#catalog"
                    onClick={() => setActiveCategory("clear-lenses")}
                    className="inline-flex items-center gap-1 text-xs font-bold text-white hover:underline"
                  >
                    <span>Configure Prescription</span>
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

      {/* BRAND MARQUEE STRIP */}
      <section className="border-y border-slate-200 bg-white/70 py-5">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 overflow-x-auto px-5 no-scrollbar sm:px-8">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="whitespace-nowrap font-headline-md text-sm font-bold tracking-[0.28em] text-slate-400 transition hover:text-[#1649D8]"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* INTERACTIVE CATALOG & SHADE FILTER */}
      <section id="catalog" className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1649D8] uppercase">
              Curated Boutique
            </span>
            <h2 className="mt-1 font-headline-lg text-3xl font-bold text-[#0B132B]">
              Explore Home Optical
            </h2>
          </div>

          {/* CATEGORY TABS */}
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

        {/* LIVE SHADE FILTER BAR */}
        {(activeCategory === "all" || activeCategory === "colored-lenses") && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <span className="mr-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
              Filter by Eye Shade:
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

        {/* PRODUCT GRID */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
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
                    </span>
                  </div>

                  <h3 className="mt-1 font-headline-sm text-base font-bold text-[#0B132B] transition group-hover:text-[#1649D8]">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {product.subtitle}
                  </p>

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
                      <span className="material-symbols-outlined text-[15px]">
                        add
                      </span>
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-headline-sm text-lg font-bold text-[#0B132B]">
              No matching optical items found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search or switching the shade filter.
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

      {/* SIGNATURE DARK BENTO: HOME EYE-TEST CONCIERGE */}
      <section id="eye-test" className="mx-auto max-w-[1380px] px-5 pb-16 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#0B132B] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#1649D8]/40 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#93C5FD] uppercase">
                <span className="material-symbols-outlined text-[15px]">
                  home_health
                </span>
                Signature Home Optical Service
              </span>
              <h2 className="mt-4 font-headline-lg text-3xl font-bold leading-tight sm:text-4xl">
                Optometrist Visits at Your Doorstep.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300">
                Skip the clinic queue. Our certified optometrists arrive at your
                home or office with precision diagnostic tools and a curated
                tray of frames to try on in person.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <span className="material-symbols-outlined text-[#38BDF8]">
                    schedule
                  </span>
                  <p className="mt-2 text-xs font-bold">30-Min Exam</p>
                  <p className="text-[11px] text-slate-400">Digital Rx Report</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <span className="material-symbols-outlined text-[#38BDF8]">
                    eyeglasses
                  </span>
                  <p className="mt-2 text-xs font-bold">15+ Frames</p>
                  <p className="text-[11px] text-slate-400">Home Try-On Kit</p>
                </div>
                <div className="col-span-2 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 sm:col-span-1">
                  <span className="material-symbols-outlined text-[#38BDF8]">
                    verified_user
                  </span>
                  <p className="mt-2 text-xs font-bold">Free Booking</p>
                  <p className="text-[11px] text-slate-400">With Any Order</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 text-[#0B132B] shadow-xl sm:p-8 lg:col-span-6">
              {bookingSubmitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1649D8]/10 text-[#1649D8]">
                    <span className="material-symbols-outlined text-[30px]">
                      check_circle
                    </span>
                  </div>
                  <h3 className="mt-4 font-headline-md text-xl font-bold">
                    Appointment Request Received
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Thank you, {bookingName || "Guest"}. Our demo concierge in{" "}
                    <strong>{bookingCity}</strong> will confirm via{" "}
                    {bookingPhone || "+971 50 000 0000"}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingSubmitted(false);
                      setBookingName("");
                      setBookingPhone("");
                    }}
                    className="mt-6 rounded-full bg-[#1649D8] px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Book Another Slot
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBookingSubmitted(true);
                    showToast("Home Eye-Test slot requested!");
                  }}
                  className="flex flex-col gap-4"
                >
                  <h3 className="font-headline-md text-lg font-bold">
                    Request a Home Visit (Demo)
                  </h3>
                  <div className="flex gap-2">
                    {["Dubai", "Abu Dhabi", "Sharjah"].map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setBookingCity(city)}
                        className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
                          bookingCity === city
                            ? "bg-[#1649D8] text-white"
                            : "bg-[#F4F7FB] text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Full Name (e.g., Alex Morgan)"
                    className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3 text-sm focus:border-[#1649D8] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder="UAE Mobile (+971 50 000 0000)"
                    className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3 text-sm focus:border-[#1649D8] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="mt-1 w-full rounded-xl bg-[#1649D8] py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-[#1649D8]/25 transition hover:bg-[#0F339C]"
                  >
                    Confirm Home Eye-Test
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SPLIT FAQ SECTION */}
      <section className="mx-auto max-w-[1380px] px-5 pb-20 sm:px-8">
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
              lens diameter? Reach out to our demo concierge.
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
              <div className="inline-block rounded-2xl bg-white p-3">
                <img
                  src="/logo.png"
                  alt="Home Optical"
                  className="h-11 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Modern optical boutique specializing in authentic designer
                eyewear, prescription lenses, and at-home vision care across the
                UAE.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                Collections
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#catalog" className="transition hover:text-white">
                    Designer Sunglasses
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="transition hover:text-white">
                    Colored Contact Lenses
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="transition hover:text-white">
                    Daily Medical Lenses
                  </a>
                </li>
                <li>
                  <a href="#eye-test" className="transition hover:text-white">
                    Home Eye-Test Booking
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

            {/* FREE SHIPPING PROGRESS */}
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
