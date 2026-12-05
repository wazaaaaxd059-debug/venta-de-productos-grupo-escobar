import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import {
  ALL_BRANDS,
  BRAND_MAP,
  CATEGORIES,
  CONTACT_INFO,
  ESCOBAR_LOGO,
  FEATURED_BRANDS,
  PRODUCTS,
  formatBs,
  type BrandId,
  type BrandInfo,
  type Product,
} from '../data/catalog';

interface StorefrontShowcaseProps {
  searchQuery: string;
  justAddedId: string | null;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onOpenCategories: () => void;
  onOpenBrandsPage: () => void;
  onExploreCatalog: (sort?: 'featured' | 'price-asc' | 'price-desc') => void;
  onSelectBrand: (brand: BrandInfo) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const SHOWCASE_BRAND_IDS: BrandId[] = [
  'tolsen',
  'intelbras',
  'zkteco',
  'hp',
  'targus',
  'sentinela',
  'igecast',
  'imou',
  'dahua',
  'tp-link',
  'ubiquiti',
  'mikrotik',
  'jbl',
  'growatt',
  'forza',
  'garen',
  'ugreen',
  'huawei',
  'dell',
  'canon',
];

export function StorefrontShowcase({
  searchQuery,
  justAddedId,
  onSearchChange,
  onSearchSubmit,
  onOpenCategories,
  onOpenBrandsPage,
  onExploreCatalog,
  onSelectBrand,
  onOpenProduct,
  onAddToCart,
}: StorefrontShowcaseProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const featuredTrackRef = useRef<HTMLDivElement>(null);
  const brandsTrackRef = useRef<HTMLDivElement>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 12);
  const showcaseBrands = SHOWCASE_BRAND_IDS.map((id) => BRAND_MAP[id]).filter(Boolean);
  const featuredHeroTools = [PRODUCTS[0], PRODUCTS[7], PRODUCTS[2]].filter(Boolean);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * 440, behavior: 'smooth' });
  };

  const handleMobileSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <>
      {/* Mobile Quick Search Bar (kept out of sticky header for mobile viewport hygiene) */}
      <div className="md:hidden bg-white border-b border-zinc-200 px-3 py-2.5">
        <form
          onSubmit={handleMobileSearch}
          className="flex items-stretch h-10 rounded-lg border border-zinc-300 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#DC0A17] focus-within:border-transparent"
          role="search"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar herramienta, código o marca..."
            aria-label="Buscar en catálogo móvil"
            className="flex-1 min-w-0 px-3 text-sm text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Buscar productos"
            className="px-3.5 bg-[#DC0A17] text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* SECTION 1: Hero Promotional Carousel Banner */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div
          className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 overflow-hidden min-h-[260px] sm:min-h-[280px] flex items-center">
            <div className="w-full px-5 sm:px-12 py-7 sm:py-9">
              {activeSlide === 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="h-1 w-8 bg-[#DC0A17] inline-block" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                        Grupo Escobar · Línea Industrial TOLSEN
                      </span>
                    </div>
                    <h1
                      className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]"
                      style={{ textWrap: 'balance' }}
                    >
                      {PRODUCTS.length} herramientas y accesorios TOLSEN listos para despacho
                    </h1>
                    <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                      Venta al por mayor y menor en sierras, taladros, medición, seguridad y
                      equipamiento de taller con código, SKU y precio oficial en bolivianos.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onExploreCatalog('featured')}
                        className="h-10 px-5 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Ver catálogo completo</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onExploreCatalog('price-asc')}
                        className="h-10 px-4 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Ver desde 2.50 Bs
                      </button>
                    </div>
                  </div>

                  <div className="hidden lg:grid lg:col-span-5 grid-cols-3 gap-3">
                    {featuredHeroTools.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => onOpenProduct(tool)}
                        className="group bg-white rounded-lg p-3 border border-zinc-200 text-left hover:-translate-y-0.5 transition-transform cursor-pointer"
                      >
                        <div className="aspect-[4/3] flex items-center justify-center mb-2">
                          <img
                            src={tool.image}
                            alt={tool.name}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain group-hover:scale-[1.04] transition-transform"
                          />
                        </div>
                        <p className="text-[11px] font-mono-num text-zinc-500">{tool.sku}</p>
                        <p className="text-xs font-bold font-mono-num text-[#DC0A17]">
                          {formatBs(tool.priceBs)}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeSlide === 1 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="h-1 w-8 bg-[#DC0A17] inline-block" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                        {ALL_BRANDS.length} Marcas Oficiales · {CATEGORIES.length} Líneas
                      </span>
                    </div>
                    <h2
                      className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]"
                      style={{ textWrap: 'balance' }}
                    >
                      Cámaras, redes, energía solar, motores y equipamiento para empresas
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                      Explora marcas líderes como Dahua, TP-Link, Ubiquiti, Growatt, Intelbras,
                      ZKTeco y JBL con cotización inmediata por WhatsApp.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={onOpenBrandsPage}
                        className="h-10 px-5 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Explorar {ALL_BRANDS.length} marcas</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={onOpenCategories}
                        className="h-10 px-4 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Abrir menú de categorías
                      </button>
                    </div>
                  </div>

                  <div className="hidden lg:grid lg:col-span-5 grid-cols-3 gap-2.5">
                    {FEATURED_BRANDS.slice(0, 6).map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => onSelectBrand(brand)}
                        className="bg-white rounded-lg p-3 h-20 flex items-center justify-center hover:-translate-y-0.5 transition-transform cursor-pointer"
                      >
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          referrerPolicy="no-referrer"
                          className="max-h-10 w-auto object-contain"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeSlide === 2 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="h-1 w-8 bg-[#DC0A17] inline-block" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                        Grupo Escobar · Creatividad & Solidez
                      </span>
                    </div>
                    <h2
                      className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]"
                      style={{ textWrap: 'balance' }}
                    >
                      Arma tu pedido directo y coordina envío o retiro en tienda
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                      Agrega herramientas a tu lista, revisa subtotales en bolivianos y envía tu
                      cotización o pedido en un toque al {CONTACT_INFO.phoneDisplay}.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 px-5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Cotizar por WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onExploreCatalog('featured')}
                        className="h-10 px-4 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Ir al catálogo
                      </button>
                    </div>
                  </div>

                  <div className="hidden lg:flex lg:col-span-4 justify-center">
                    <div className="bg-white rounded-xl p-6 w-full max-w-xs flex flex-col items-center gap-3 text-center">
                      <img
                        src={ESCOBAR_LOGO}
                        alt="Grupo Escobar"
                        referrerPolicy="no-referrer"
                        className="h-12 w-auto object-contain"
                      />
                      <p className="text-xs text-zinc-600">
                        Atención mayorista y minorista · {CONTACT_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Carousel Controls */}
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 2) % 3)}
              aria-label="Banner anterior"
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-zinc-900/80 hover:bg-[#DC0A17] border border-zinc-700 text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % 3)}
              aria-label="Siguiente banner"
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-zinc-900/80 hover:bg-[#DC0A17] border border-zinc-700 text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Ver banner ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'w-6 bg-[#DC0A17]' : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Strip (Adapted from Reference Video) */}
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-xs">
            <div className="flex items-center gap-2.5 py-1">
              <PackageCheck className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-zinc-900 uppercase tracking-wide">
                Venta mayor y menor
              </span>
            </div>
            <div className="flex items-center gap-2.5 py-1">
              <Truck className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-zinc-900 uppercase tracking-wide">
                Envío o retiro en tienda
              </span>
            </div>
            <div className="flex items-center gap-2.5 py-1">
              <ShieldCheck className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-zinc-900 uppercase tracking-wide">
                Garantía oficial en equipos
              </span>
            </div>
            <div className="flex items-center gap-2.5 py-1">
              <MessageCircle className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-zinc-900 uppercase tracking-wide">
                Pedidos <span className="font-mono-num">{CONTACT_INFO.phoneDisplay}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Showcase Carousel: DESTACADOS */}
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#DC0A17]">
                Destacados
              </h2>
              <button
                type="button"
                onClick={() => onExploreCatalog('featured')}
                className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 inline-flex items-center gap-0.5 cursor-pointer"
              >
                <span>Ver todos</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack(featuredTrackRef, -1)}
                aria-label="Desplazar destacados a la izquierda"
                className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(featuredTrackRef, 1)}
                aria-label="Desplazar destacados a la derecha"
                className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={featuredTrackRef}
            className="flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
          >
            {featuredProducts.map((product) => {
              const brand = BRAND_MAP[product.brandId];
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="snap-start w-[180px] sm:w-[215px] shrink-0 bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between transition-all hover:border-zinc-300 hover:shadow-sm"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="aspect-[4/3] w-full bg-white p-3 flex items-center justify-center border-b border-zinc-100 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </button>

                    <div className="px-3 pt-2.5 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          referrerPolicy="no-referrer"
                          className="h-3.5 w-auto object-contain"
                        />
                        <span className="font-mono-num text-[11px] font-semibold text-zinc-500">
                          {product.sku}
                        </span>
                      </div>

                      <h3 className="text-xs sm:text-[13px] font-semibold text-zinc-900 leading-snug line-clamp-2 min-h-[2.2rem]">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="text-left hover:text-[#DC0A17] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                    </div>
                  </div>

                  <div className="p-3 pt-2 flex items-center justify-between gap-2">
                    <span className="font-mono-num text-sm sm:text-base font-bold text-zinc-950 whitespace-nowrap">
                      {formatBs(product.priceBs)}
                    </span>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      aria-label={`Agregar ${product.name} al pedido`}
                      className={`h-8 px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${
                        isJustAdded
                          ? 'bg-zinc-950 text-white'
                          : 'bg-[#DC0A17] hover:bg-[#B80813] text-white'
                      }`}
                    >
                      {isJustAdded ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>+</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Carousel + 4 Real Grupo Escobar Metrics Strip */}
      <section className="bg-neutral-50 border-b border-zinc-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-zinc-900">
                  Marcas aliadas
                </h2>
                <button
                  type="button"
                  onClick={onOpenBrandsPage}
                  className="text-xs font-semibold text-[#DC0A17] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <span>Ver las {ALL_BRANDS.length} marcas</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollTrack(brandsTrackRef, -1)}
                  aria-label="Desplazar marcas a la izquierda"
                  className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(brandsTrackRef, 1)}
                  aria-label="Desplazar marcas a la derecha"
                  className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={brandsTrackRef}
              className="flex gap-3 overflow-x-auto pb-1 scroll-smooth"
            >
              {showcaseBrands.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onSelectBrand(brand)}
                  title={brand.name}
                  className="w-32 sm:w-36 h-16 shrink-0 rounded-lg border border-zinc-200 bg-white hover:border-[#DC0A17] p-3 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-9 max-w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 4 Circular Real Metrics Rings */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#DC0A17] bg-white flex flex-col items-center justify-center p-3 shadow-2xs">
                <span className="font-mono-num text-xl sm:text-2xl font-bold text-[#DC0A17]">
                  {ALL_BRANDS.length}
                </span>
                <span className="mt-1 text-[11px] font-medium text-zinc-700 leading-tight">
                  Marcas oficiales aliadas
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#DC0A17] bg-white flex flex-col items-center justify-center p-3 shadow-2xs">
                <span className="font-mono-num text-xl sm:text-2xl font-bold text-[#DC0A17]">
                  {PRODUCTS.length}
                </span>
                <span className="mt-1 text-[11px] font-medium text-zinc-700 leading-tight">
                  Productos en stock
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#DC0A17] bg-white flex flex-col items-center justify-center p-3 shadow-2xs">
                <span className="font-mono-num text-xl sm:text-2xl font-bold text-[#DC0A17]">
                  {CATEGORIES.length}
                </span>
                <span className="mt-1 text-[11px] font-medium text-zinc-700 leading-tight">
                  Líneas de producto activas
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#DC0A17] bg-white hover:bg-zinc-50 flex flex-col items-center justify-center p-3 shadow-2xs transition-colors"
              >
                <span className="font-mono-num text-base sm:text-lg font-bold text-[#DC0A17]">
                  {CONTACT_INFO.phoneDisplay}
                </span>
                <span className="mt-1 text-[11px] font-medium text-zinc-700 leading-tight">
                  Atención mayor y menor
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
