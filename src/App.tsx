import { useMemo, useRef, useState } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandDirectory } from './components/BrandDirectory';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CategoryDrawer } from './components/CategoryDrawer';
import { CategoryIcon } from './components/CategoryGraphic';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { StorefrontShowcase } from './components/StorefrontShowcase';
import {
  ALL_BRANDS,
  BRAND_MAP,
  CATEGORIES,
  CATEGORY_DETAILS,
  CONTACT_INFO,
  ESCOBAR_LOGO,
  PRODUCTS,
  TOOL_SUBCATEGORIES,
  formatBs,
  getProductSubcategory,
  type BrandId,
  type BrandInfo,
  type CategoryId,
  type Product,
  type ToolSubcategoryId,
} from './data/catalog';

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type PageView = 'catalog' | 'brands';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | CategoryId>('Todos');
  const [selectedSubcategory, setSelectedSubcategory] = useState<'Todas' | ToolSubcategoryId>('Todas');
  const [selectedBrand, setSelectedBrand] = useState<'all' | BrandId>('all');
  const [directoryCategory, setDirectoryCategory] = useState<'Todas' | CategoryId>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [categoryDrawerOpen, setCategoryDrawerOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const quickBrandsTrackRef = useRef<HTMLDivElement>(null);
  const categoriesTrackRef = useRef<HTMLDivElement>(null);

  const orderedQuickBrands = useMemo(() => {
    const stockedIds = new Set(PRODUCTS.map((p) => p.brandId));
    const stocked = ALL_BRANDS.filter((b) => stockedIds.has(b.id));
    const onDemand = ALL_BRANDS.filter((b) => !stockedIds.has(b.id));
    return [...stocked, ...onDemand];
  }, []);

  const matchingDirectoryBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_BRANDS.filter((b) => {
      if (selectedCategory !== 'Todos' && b.category !== selectedCategory) return false;
      if (q) {
        return (
          b.name.toLowerCase().includes(q) ||
          b.specialty.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'Todos' && p.category !== selectedCategory) return false;
      if (selectedSubcategory !== 'Todas' && getProductSubcategory(p) !== selectedSubcategory) {
        return false;
      }
      if (selectedBrand !== 'all' && p.brandId !== selectedBrand) return false;
      if (q) {
        const brandName = BRAND_MAP[p.brandId].name.toLowerCase();
        const subName = getProductSubcategory(p).toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          subName.includes(q) ||
          p.specs.some((s) => s.value.toLowerCase().includes(q)) ||
          brandName.includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceBs - b.priceBs);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceBs - a.priceBs);
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [selectedCategory, selectedSubcategory, selectedBrand, searchQuery, sortBy]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalBs = cart.reduce((sum, item) => sum + item.product.priceBs * item.quantity, 0);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 900);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => setCart([]);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  const scrollToElementById = (id: string) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const navigateToPage = (page: PageView, anchorId?: string) => {
    setActivePage(page);
    if (anchorId && anchorId !== 'top') {
      scrollToElementById(anchorId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToCatalog = () => {
    navigateToPage('catalog', 'catalogo');
  };

  const scrollToCatalogWithFilter = (opts: {
    brand?: 'all' | BrandId;
    category?: 'Todos' | CategoryId;
    subcategory?: 'Todas' | ToolSubcategoryId;
    sort?: SortOption;
  }) => {
    if (opts.brand !== undefined) setSelectedBrand(opts.brand);
    if (opts.category !== undefined) setSelectedCategory(opts.category);
    if (opts.subcategory !== undefined) setSelectedSubcategory(opts.subcategory);
    if (opts.sort !== undefined) setSortBy(opts.sort);
    navigateToPage('catalog', 'catalogo');
  };

  const scrollToDirectoryWithCategory = (category: 'Todas' | CategoryId) => {
    setDirectoryCategory(category);
    navigateToPage('brands');
  };

  const handleShowcaseBrandClick = (brand: BrandInfo) => {
    scrollToCatalogWithFilter({
      brand: brand.id,
      category: 'Todos',
      subcategory: 'Todas',
    });
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      setCopiedPhone(false);
    }
  };

  const hasActiveFilters =
    selectedCategory !== 'Todos' ||
    selectedSubcategory !== 'Todas' ||
    selectedBrand !== 'all' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedCategory('Todos');
    setSelectedSubcategory('Todas');
    setSelectedBrand('all');
    setSearchQuery('');
  };

  const selectedBrandInfo = selectedBrand !== 'all' ? BRAND_MAP[selectedBrand] : null;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-neutral-50 text-zinc-900">
      <Header
        activePage={activePage}
        totalItems={totalItems}
        totalBs={totalBs}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToCatalog}
        onOpenCategories={() => setCategoryDrawerOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onNavigatePage={navigateToPage}
      />

      {/* Mobile / Tablet View Switcher (keeps sticky header compact under 15% cap) */}
      <div className="lg:hidden bg-white border-b border-zinc-200 px-3 py-2">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => navigateToPage('catalog', 'top')}
            aria-current={activePage === 'catalog' ? 'page' : undefined}
            className={`h-9 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activePage === 'catalog'
                ? 'bg-zinc-950 text-white'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            Catálogo
          </button>
          <button
            type="button"
            onClick={() => navigateToPage('brands')}
            aria-current={activePage === 'brands' ? 'page' : undefined}
            className={`h-9 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activePage === 'brands'
                ? 'bg-[#DC0A17] text-white'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            Marcas ({ALL_BRANDS.length})
          </button>
        </div>
      </div>

      <main className="flex-1">
        {activePage === 'brands' ? (
          <BrandDirectory
            externalCategoryFilter={directoryCategory}
            onClearExternalCategory={() => setDirectoryCategory('Todas')}
            onSelectFeaturedBrand={(brandId) =>
              scrollToCatalogWithFilter({ brand: brandId, category: 'Todos', subcategory: 'Todas' })
            }
            onBackToCatalog={() => navigateToPage('catalog', 'top')}
          />
        ) : (
          <>
            {/* SECTION 1: Storefront Reference Layout (Hero Carousel, Benefits, Featured Strip, Brands & Metrics) */}
            <StorefrontShowcase
              searchQuery={searchQuery}
              justAddedId={justAddedId}
              onSearchChange={setSearchQuery}
              onSearchSubmit={scrollToCatalog}
              onOpenCategories={() => setCategoryDrawerOpen(true)}
              onOpenBrandsPage={() => navigateToPage('brands')}
              onExploreCatalog={(sort) =>
                scrollToCatalogWithFilter({
                  category: 'Todos',
                  subcategory: 'Todas',
                  brand: 'all',
                  sort: sort ?? 'featured',
                })
              }
              onSelectBrand={handleShowcaseBrandClick}
              onOpenProduct={setActiveProduct}
              onAddToCart={(product) => handleAddToCart(product, 1)}
            />

        {/* SECTION 2: Complete Searchable & Sortable Catalog Grid */}
        <section id="catalogo" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 scroll-mt-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Catálogo Completo
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Mostrando{' '}
                <span className="font-mono-num font-semibold text-zinc-900">
                  {filteredProducts.length}
                </span>{' '}
                de{' '}
                <span className="font-mono-num font-semibold text-zinc-900">
                  {PRODUCTS.length}
                </span>{' '}
                productos oficiales
                {selectedSubcategory !== 'Todas' && (
                  <>
                    {' '}
                    · <span className="font-semibold text-[#DC0A17]">{selectedSubcategory}</span>
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar por nombre, código o SKU..."
                  aria-label="Filtrar producto por nombre, código o SKU"
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] focus:border-transparent"
                />
              </div>

              <div
                role="group"
                aria-label="Ordenar productos por precio"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-xl w-fit shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setSortBy('featured')}
                  aria-pressed={sortBy === 'featured'}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] ${
                    sortBy === 'featured'
                      ? 'bg-zinc-950 text-white shadow-xs'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  Destacados
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('price-asc')}
                  aria-pressed={sortBy === 'price-asc'}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] ${
                    sortBy === 'price-asc'
                      ? 'bg-zinc-950 text-white shadow-xs'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  <ArrowUpNarrowWide className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Menor a mayor</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('price-desc')}
                  aria-pressed={sortBy === 'price-desc'}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] ${
                    sortBy === 'price-desc'
                      ? 'bg-zinc-950 text-white shadow-xs'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  <ArrowDownWideNarrow className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Mayor a menor</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs Carousel */}
          <div className="flex items-center gap-1.5 p-1.5 bg-zinc-200/70 rounded-xl max-w-full w-fit overflow-x-auto mb-4">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSelectedSubcategory('Todas');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'Todos'
                  ? 'bg-zinc-950 text-white shadow-xs'
                  : 'text-zinc-700 hover:text-zinc-950'
              }`}
            >
              Todos
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  if (category !== 'Herramientas') {
                    setSelectedSubcategory('Todas');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-zinc-950 text-white shadow-xs'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                <CategoryIcon category={category} className="w-3.5 h-3.5" />
                <span>{category}</span>
              </button>
            ))}
          </div>

          {/* Tool Subcategory Quick Bar */}
          {(selectedCategory === 'Todos' || selectedCategory === 'Herramientas') && (
            <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedSubcategory('Todas')}
                className={`h-8 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSubcategory === 'Todas'
                    ? 'border-[#DC0A17] bg-[#DC0A17] text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                }`}
              >
                Todas las líneas ({PRODUCTS.length})
              </button>
              {TOOL_SUBCATEGORIES.map((sub) => {
                const active = selectedSubcategory === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory('Herramientas');
                      setSelectedSubcategory(active ? 'Todas' : sub.id);
                    }}
                    className={`h-8 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#DC0A17] bg-[#DC0A17] text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="h-8 px-3 rounded-lg text-xs font-semibold text-[#DC0A17] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limpiar filtros</span>
                </button>
              )}
            </div>
          )}

          {/* All 91 Brands Quick Filter Carousel */}
          <div id="marcas-destacadas" className="mb-8">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Filtro rápido por marca ({ALL_BRANDS.length})
                </span>
                <button
                  type="button"
                  onClick={() => navigateToPage('brands')}
                  className="text-xs font-semibold text-[#DC0A17] hover:underline cursor-pointer"
                >
                  Ir al directorio completo ({ALL_BRANDS.length})
                </button>
                {selectedBrandInfo && (
                  <span className="text-xs text-zinc-600">
                    · Marca activa:{' '}
                    <strong className="text-zinc-950">{selectedBrandInfo.name}</strong>{' '}
                    <button
                      type="button"
                      onClick={() => setSelectedBrand('all')}
                      className="font-semibold text-[#DC0A17] hover:underline ml-1 cursor-pointer"
                    >
                      (Ver todas)
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollTrack(quickBrandsTrackRef, -1)}
                  aria-label="Desplazar marcas a la izquierda"
                  className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(quickBrandsTrackRef, 1)}
                  aria-label="Desplazar marcas a la derecha"
                  className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={quickBrandsTrackRef}
              className="flex items-center gap-2.5 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
            >
              <button
                type="button"
                onClick={() => setSelectedBrand('all')}
                className={`snap-start h-14 px-4 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedBrand === 'all'
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                }`}
              >
                Todas ({ALL_BRANDS.length})
              </button>
              {orderedQuickBrands.map((brand) => {
                const active = selectedBrand === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() =>
                      setSelectedBrand((curr) => (curr === brand.id ? 'all' : brand.id))
                    }
                    aria-pressed={active}
                    title={`${brand.name} — ${brand.category}`}
                    className={`snap-start h-14 w-28 sm:w-32 px-3 rounded-lg border bg-white flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                      active
                        ? 'border-[#DC0A17] ring-2 ring-[#DC0A17]/20'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-7 max-w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid, Selected On-Demand Brand Quote Card, or Directory-Bridged Empty State */}
          {filteredProducts.length === 0 ? (
            selectedBrandInfo ? (
              <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="w-36 h-24 rounded-xl border border-zinc-200 bg-white p-4 flex items-center justify-center shrink-0">
                      <img
                        src={selectedBrandInfo.logo}
                        alt={selectedBrandInfo.name}
                        referrerPolicy="no-referrer"
                        className="max-h-14 max-w-full object-contain"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#DC0A17]">
                        {selectedBrandInfo.category} · Disponible bajo pedido
                      </p>
                      <h3 className="text-xl font-bold text-zinc-950">{selectedBrandInfo.name}</h3>
                      <p className="text-sm text-zinc-600 max-w-xl leading-relaxed">
                        {selectedBrandInfo.specialty}. Cotiza disponibilidad, precios al por mayor
                        y menor o fichas técnicas directamente por WhatsApp al{' '}
                        <span className="font-mono-num font-semibold text-zinc-900">
                          {CONTACT_INFO.phoneDisplay}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
                        `Hola Grupo Escobar, quisiera cotizar equipos y disponibilidad de la marca ${selectedBrandInfo.name} (${selectedBrandInfo.category}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Cotizar {selectedBrandInfo.name} por WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollToDirectoryWithCategory(selectedBrandInfo.category)}
                      className="h-10 px-4 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Ver en Directorio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="h-10 px-4 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Ver todo el catálogo
                    </button>
                  </div>
                </div>
              </div>
            ) : matchingDirectoryBrands.length > 0 ? (
              <div className="bg-white border border-zinc-200 rounded-xl p-8 sm:p-10 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#DC0A17]">
                      {selectedCategory !== 'Todos' ? selectedCategory : 'Marcas bajo pedido'}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold text-zinc-950">
                      Contamos con{' '}
                      <span className="font-mono-num">{matchingDirectoryBrands.length}</span> marcas
                      aliadas disponibles bajo pedido
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600">
                      Cotiza cualquier modelo de estas marcas directamente con nuestro equipo al{' '}
                      <span className="font-mono-num font-semibold text-zinc-900">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                      .
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        scrollToDirectoryWithCategory(
                          selectedCategory === 'Todos' ? 'Todas' : selectedCategory
                        )
                      }
                      className="h-10 px-4 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Ver en Directorio ({matchingDirectoryBrands.length})</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="h-10 px-4 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Ver todo el catálogo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {matchingDirectoryBrands.slice(0, 12).map((brand) => (
                    <a
                      key={brand.id}
                      href={`https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
                        `Hola Grupo Escobar, quisiera cotizar equipos de la marca ${brand.name} (${brand.category}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Cotizar ${brand.name} por WhatsApp`}
                      className="group bg-zinc-50 hover:bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg p-3 flex flex-col items-center justify-center gap-2 min-h-[88px] transition-all"
                    >
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        referrerPolicy="no-referrer"
                        className="max-h-9 max-w-full object-contain"
                      />
                      <span className="text-[11px] font-medium text-zinc-600 group-hover:text-[#DC0A17] truncate max-w-full">
                        {brand.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-zinc-200 rounded-xl p-12 text-center space-y-3">
                <p className="text-base font-semibold text-zinc-900">
                  No encontramos productos con esos filtros
                </p>
                <p className="text-sm text-zinc-500">
                  Prueba limpiar la búsqueda o explorar nuestras {ALL_BRANDS.length} marcas en el
                  directorio A–Z.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-2 px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            )
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {filteredProducts.map((product) => {
                const brand = BRAND_MAP[product.brandId];
                const isJustAdded = justAddedId === product.id;

                return (
                  <article
                    key={product.id}
                    className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* Real Official Product Photo + Company Brand Logo Badge */}
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      aria-label={`Ver detalle de ${product.name}`}
                      className="relative aspect-[4/3] w-full bg-white border-b border-zinc-200 overflow-hidden p-2.5 sm:p-4 flex items-center justify-center cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DC0A17]"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div className="absolute top-2 left-2 bg-white/95 border border-zinc-200/90 rounded px-1.5 py-1 shadow-2xs">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          referrerPolicy="no-referrer"
                          className="h-3 sm:h-3.5 w-auto object-contain"
                        />
                      </div>
                    </button>

                    {/* Compact Card Body: Title, Price + Code, Add Button */}
                    <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between gap-2 sm:gap-2.5">
                      <h3 className="text-[13px] sm:text-sm font-semibold text-zinc-950 leading-[1.3] sm:leading-snug line-clamp-2 min-h-[2.15rem] sm:min-h-[2.45rem]">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left hover:text-[#DC0A17] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between gap-1.5 pt-2 border-t border-zinc-100">
                          <span className="font-mono-num text-sm sm:text-base font-bold text-zinc-950 whitespace-nowrap">
                            {formatBs(product.priceBs)}
                          </span>
                          <span className="font-mono-num text-[11px] sm:text-xs text-zinc-500 truncate">
                            {product.sku}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, 1)}
                          className={`w-full h-10 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                            isJustAdded
                              ? 'bg-zinc-900 text-white'
                              : 'bg-[#DC0A17] hover:bg-[#B80813] text-white'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Agregado</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Agregar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION 3: 8 Product Lines Horizontal Carousel */}
        <section id="categorias" className="bg-neutral-50 border-t border-b border-zinc-200 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                  Líneas de Productos y Especialidades
                </h2>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  Cada rubro reúne equipos en inventario y marcas aliadas disponibles bajo pedido para
                  hogar, comercio, redes, energía solar y uso industrial.
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollTrack(categoriesTrackRef, -1)}
                  aria-label="Desplazar líneas de producto a la izquierda"
                  className="w-9 h-9 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(categoriesTrackRef, 1)}
                  aria-label="Desplazar líneas de producto a la derecha"
                  className="w-9 h-9 rounded-full border border-zinc-200 bg-white hover:border-zinc-400 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={categoriesTrackRef}
              className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
            >
              {CATEGORIES.map((category) => {
                const productCount = PRODUCTS.filter((p) => p.category === category).length;
                const brandCount = ALL_BRANDS.filter((b) => b.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      productCount > 0
                        ? scrollToCatalogWithFilter({
                            category,
                            subcategory: 'Todas',
                            brand: 'all',
                          })
                        : scrollToDirectoryWithCategory(category)
                    }
                    className="group snap-start w-[245px] sm:w-[275px] shrink-0 text-left rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 p-5 flex flex-col justify-between gap-4 transition-all duration-150 cursor-pointer"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-800 group-hover:text-[#DC0A17] transition-colors">
                        <CategoryIcon category={category} className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-zinc-950">{category}</h3>
                        <p className="mt-1 text-xs text-zinc-600 leading-relaxed line-clamp-3">
                          {CATEGORY_DETAILS[category]}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-zinc-500 group-hover:text-zinc-950 inline-flex items-center gap-1.5">
                      {productCount > 0 ? (
                        <>
                          <span className="font-mono-num">{productCount}</span> productos ·{' '}
                          <span className="font-mono-num">{brandCount}</span> marcas
                        </>
                      ) : (
                        <>
                          <span className="font-mono-num">{brandCount}</span> marcas disponibles
                        </>
                      )}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      {/* SECTION 5: Multi-Column Structured Dark Footer */}
      <footer id="contacto" className="bg-zinc-950 text-zinc-300">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-block bg-white rounded-lg px-3.5 py-2">
                <img
                  src={ESCOBAR_LOGO}
                  alt="Grupo Escobar — Creatividad & Solidez"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                Venta e importación al por mayor y menor en herramientas industriales, seguridad,
                redes, motores, energía solar y equipamiento tecnológico.
              </p>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-xs font-semibold transition-colors"
              >
                <span>Contáctanos · {CONTACT_INFO.phoneDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Subcategorías
              </h3>
              <ul className="space-y-2 text-xs">
                {TOOL_SUBCATEGORIES.map((sub) => (
                  <li key={sub.id}>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToCatalogWithFilter({
                          category: 'Herramientas',
                          subcategory: sub.id,
                          brand: 'all',
                        })
                      }
                      className="text-zinc-400 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Líneas de producto
              </h3>
              <ul className="space-y-2 text-xs">
                {CATEGORIES.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToCatalogWithFilter({
                          category,
                          subcategory: 'Todas',
                          brand: 'all',
                        })
                      }
                      className="text-zinc-400 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {category}
                    </button>
                  </li>
                ))}
                <li className="pt-1 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => navigateToPage('brands')}
                    className="text-[#DC0A17] hover:text-white font-semibold transition-colors text-left cursor-pointer"
                  >
                    Directorio de Marcas ({ALL_BRANDS.length})
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Atención y canales oficiales
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center justify-between gap-3 py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400 inline-flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#DC0A17]" aria-hidden="true" />
                    WhatsApp / Pedidos
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-num font-semibold text-white hover:underline"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copiar número telefónico"
                      className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedPhone ? (
                        <Check className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </li>
                <li className="flex items-center justify-between gap-3 py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400">Modalidad</span>
                  <span className="text-white font-medium">Mayor y menor · Envío o retiro</span>
                </li>
                <li className="flex items-center justify-between gap-3 py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400">Facebook</span>
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:underline inline-flex items-center gap-1"
                  >
                    <span>{CONTACT_INFO.facebookHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center justify-between gap-3 py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400">TikTok</span>
                  <a
                    href={CONTACT_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:underline inline-flex items-center gap-1"
                  >
                    <span>{CONTACT_INFO.tiktokHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>© 2026 Grupo Escobar — Creatividad & Solidez.</p>
            <p>
              {PRODUCTS.length} productos en catálogo · {ALL_BRANDS.length} marcas aliadas
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Direct WhatsApp Action — Bottom Left Corner */}
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
          'Hola Grupo Escobar, quisiera consultar por productos y precios del catálogo.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar por WhatsApp (${CONTACT_INFO.phoneDisplay})`}
        title={`WhatsApp ${CONTACT_INFO.phoneDisplay}`}
        className="fixed bottom-5 left-5 z-40 h-12 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg flex items-center gap-2 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 shrink-0"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5.016-4.375-5.172-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.281.297-.125.578.156.281.703 1.156 1.5 1.875 1.031.922 1.906 1.203 2.188 1.344.281.141.438.125.609-.063.172-.188.703-.813.891-1.094.188-.281.375-.234.625-.141.25.094 1.609.766 1.891.906.281.141.469.203.531.313.063.109.063.641-.188 1.344z" />
        </svg>
        <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      <CategoryDrawer
        open={categoryDrawerOpen}
        onClose={() => setCategoryDrawerOpen(false)}
        onSelectCategoryAll={(category) =>
          scrollToCatalogWithFilter({ category, subcategory: 'Todas', brand: 'all' })
        }
        onSelectToolSubcategory={(subcategory) =>
          scrollToCatalogWithFilter({ category: 'Herramientas', subcategory, brand: 'all' })
        }
        onSelectDirectoryCategory={(category) => scrollToDirectoryWithCategory(category)}
        onSelectCatalogBrand={(brandId) =>
          scrollToCatalogWithFilter({ brand: brandId, category: 'Todos', subcategory: 'Todas' })
        }
      />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
