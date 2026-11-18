import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import { BrandDirectory } from './components/BrandDirectory';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CategoryIcon } from './components/CategoryGraphic';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import {
  ALL_BRANDS,
  BRANDS,
  BRAND_MAP,
  CATEGORIES,
  CATEGORY_DETAILS,
  CONTACT_INFO,
  ESCOBAR_LOGO,
  FEATURED_BRANDS,
  PRODUCTS,
  formatBs,
  type BrandId,
  type CategoryId,
  type Product,
} from './data/catalog';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | CategoryId>('Todos');
  const [selectedBrand, setSelectedBrand] = useState<'all' | BrandId>('all');
  const [directoryCategory, setDirectoryCategory] = useState<'Todas' | CategoryId>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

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
      if (selectedBrand !== 'all' && p.brandId !== selectedBrand) return false;
      if (q) {
        const brandName = BRAND_MAP[p.brandId].name.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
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
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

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

  const scrollToCatalogWithFilter = (opts: {
    brand?: 'all' | BrandId;
    category?: 'Todos' | CategoryId;
  }) => {
    if (opts.brand !== undefined) setSelectedBrand(opts.brand);
    if (opts.category !== undefined) setSelectedCategory(opts.category);
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToDirectoryWithCategory = (category: 'Todas' | CategoryId) => {
    setDirectoryCategory(category);
    const el = document.getElementById('marcas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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

  return (
    <div id="top" className="min-h-screen flex flex-col bg-neutral-50 text-zinc-900">
      <Header
        totalItems={totalItems}
        totalBs={totalBs}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {/* SECTION 1: Storefront Hero + 4-Column Highlights Strip */}
        <section className="bg-white border-b border-zinc-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
                <div className="space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DC0A17]">
                    Grupo Escobar · Venta e importación al por mayor y menor
                  </p>
                  <h1
                    className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-zinc-950 leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Equipamiento, herramientas y tecnología con respaldo sólido
                  </h1>
                  <p className="text-base text-zinc-600 leading-relaxed max-w-xl">
                    Encuentra electrodomésticos, herramientas, artículos para dama,
                    motores, cámaras, redes, energía solar y audio/IT con respaldo de
                    nuestras <span className="font-mono-num font-semibold text-zinc-900">{ALL_BRANDS.length}</span> marcas aliadas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#catalogo"
                    className="h-11 px-6 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explorar catálogo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DC0A17]" aria-hidden="true" />
                    <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right 8-Brand Featured Showcase + Link to 91-Brand Directory */}
              <div className="lg:col-span-6 bg-zinc-50 border border-zinc-200 rounded-xl p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-4 border-b border-zinc-200 pb-4">
                  <img
                    src={ESCOBAR_LOGO}
                    alt="Grupo Escobar"
                    referrerPolicy="no-referrer"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="text-xs font-medium text-zinc-500">
                    Marcas destacadas · Clic para ver productos
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
                  {FEATURED_BRANDS.map((brand) => (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() =>
                        scrollToCatalogWithFilter({ brand: brand.id, category: 'Todos' })
                      }
                      title={`Ver productos ${brand.name}`}
                      className="group bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg p-3 flex items-center justify-center min-h-[76px] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17]"
                    >
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        referrerPolicy="no-referrer"
                        className="max-h-10 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.03]"
                      />
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-zinc-200 flex items-center justify-between gap-3 text-xs">
                  <span className="text-zinc-500">
                    ¿Buscas otra marca como Dahua, TP-Link, Ubiquiti o JBL?
                  </span>
                  <a
                    href="#marcas"
                    className="font-semibold text-[#DC0A17] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Ver las {ALL_BRANDS.length} marcas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Store Highlights Strip */}
            <div className="mt-8 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-zinc-500">Directorio completo</p>
                <p className="mt-1 text-base font-semibold text-zinc-950">
                  <span className="font-mono-num">{ALL_BRANDS.length}</span> marcas oficiales
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Líneas de producto</p>
                <p className="mt-1 text-base font-semibold text-zinc-950">
                  <span className="font-mono-num">{CATEGORIES.length}</span> categorías activas
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Modalidad de entrega</p>
                <p className="mt-1 text-base font-semibold text-zinc-950">
                  Envío o retiro en tienda
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Pedidos y cotizaciones</p>
                <p className="mt-1 font-mono-num text-lg font-bold text-zinc-950">
                  {CONTACT_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Catalog & Interactive Brand/Category Filter */}
        <section id="catalogo" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Catálogo de Productos
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Mostrando <span className="font-mono-num font-semibold text-zinc-900">{filteredProducts.length}</span> de{' '}
                <span className="font-mono-num font-semibold text-zinc-900">{PRODUCTS.length}</span> productos oficiales por categoría y marca.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar hidrolavadora, PC, TV, SKU o marca..."
                  aria-label="Buscar producto, SKU o marca"
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] focus:border-transparent"
                />
              </div>

              <div className="relative shrink-0">
                <SlidersHorizontal
                  className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Ordenar productos"
                  className="h-10 pl-9 pr-8 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] cursor-pointer"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-200/70 rounded-xl w-fit mb-6">
            <button
              type="button"
              onClick={() => setSelectedCategory('Todos')}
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
                onClick={() => setSelectedCategory(category)}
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

          {/* Featured 8-Brand Visual Logo Filter Row */}
          <div id="marcas-destacadas" className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Marcas con stock inmediato ·{' '}
                <a href="#marcas" className="text-[#DC0A17] hover:underline normal-case font-medium">
                  Ir al directorio completo ({ALL_BRANDS.length})
                </a>
              </span>
              {selectedBrand !== 'all' && (
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-zinc-600">
                    Marca activa:{' '}
                    <strong className="text-zinc-950">{BRAND_MAP[selectedBrand].name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedBrand('all')}
                    className="font-medium text-[#DC0A17] hover:underline cursor-pointer"
                  >
                    Ver todas las marcas
                  </button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedBrand('all')}
                className={`h-14 px-3 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  selectedBrand === 'all'
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                }`}
              >
                Todas
              </button>
              {BRANDS.map((brand) => {
                const active = selectedBrand === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() =>
                      setSelectedBrand((curr) => (curr === brand.id ? 'all' : brand.id))
                    }
                    aria-pressed={active}
                    title={brand.name}
                    className={`h-14 px-3 rounded-lg border bg-white flex items-center justify-center transition-all cursor-pointer ${
                      active
                        ? 'border-[#DC0A17] ring-2 ring-[#DC0A17]/20'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      referrerPolicy="no-referrer"
                      className="max-h-7 w-auto object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid or Directory-Bridged Empty State */}
          {filteredProducts.length === 0 ? (
            matchingDirectoryBrands.length > 0 && selectedBrand === 'all' ? (
              <div className="bg-white border border-zinc-200 rounded-xl p-8 sm:p-10 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#DC0A17]">
                      {selectedCategory !== 'Todos' ? selectedCategory : 'Marcas bajo pedido'}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold text-zinc-950">
                      Contamos con <span className="font-mono-num">{matchingDirectoryBrands.length}</span>{' '}
                      marcas aliadas disponibles bajo pedido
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
                      onClick={() => {
                        setSelectedCategory('Todos');
                        setSelectedBrand('all');
                        setSearchQuery('');
                      }}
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
                  Prueba limpiar la búsqueda o explorar nuestras {ALL_BRANDS.length} marcas en el directorio A–Z.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todos');
                    setSelectedBrand('all');
                    setSearchQuery('');
                  }}
                  className="mt-2 px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      className="relative aspect-[4/3] w-full bg-white border-b border-zinc-200 overflow-hidden p-6 flex items-center justify-center cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DC0A17]"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 border border-zinc-200/90 rounded-md px-2.5 py-1.5 shadow-2xs">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          referrerPolicy="no-referrer"
                          className="h-4 w-auto object-contain"
                        />
                      </div>
                    </button>

                    {/* Aligned Metadata, Key Specs & Purchase Actions */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-zinc-500 uppercase tracking-wide">
                          <span>{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{brand.name}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.stockStatus}</span>
                        </div>

                        <h3 className="mt-2 text-base font-semibold text-zinc-950 leading-snug line-clamp-2">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-left hover:text-[#DC0A17] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-1.5 text-sm text-zinc-600 line-clamp-2 leading-relaxed">
                          {product.summary}
                        </p>

                        <dl className="mt-3 pt-3 border-t border-zinc-100 space-y-1 text-xs">
                          {product.specs.slice(0, 2).map((spec) => (
                            <div key={spec.label} className="flex items-baseline justify-between gap-2">
                              <dt className="text-zinc-500 shrink-0">{spec.label}</dt>
                              <dd className="text-zinc-800 font-medium truncate text-right">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 space-y-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono-num text-lg font-bold text-zinc-950">
                            {formatBs(product.priceBs)}
                          </span>
                          <span className="font-mono-num text-xs text-zinc-500">
                            {product.sku}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="h-10 px-3 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-semibold text-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Ver detalle
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(product, 1)}
                            className={`h-10 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                              isJustAdded
                                ? 'bg-zinc-900 text-white'
                                : 'bg-[#DC0A17] hover:bg-[#B80813] text-white'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Agregado</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span>Agregar</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION 3: Searchable A-Z Brand Directory (91 Brands) */}
        <BrandDirectory
          externalCategoryFilter={directoryCategory}
          onClearExternalCategory={() => setDirectoryCategory('Todas')}
          onSelectFeaturedBrand={(brandId) =>
            scrollToCatalogWithFilter({ brand: brandId, category: 'Todos' })
          }
        />

        {/* SECTION 4: 8 Product Lines Directory */}
        <section id="categorias" className="bg-neutral-50 border-t border-b border-zinc-200 scroll-mt-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Líneas de Productos y Especialidades
              </h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                Cada rubro reúne equipos en inventario y marcas aliadas disponibles bajo
                pedido para hogar, comercio, redes, energía solar y uso industrial.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CATEGORIES.map((category) => {
                const productCount = PRODUCTS.filter((p) => p.category === category).length;
                const brandCount = ALL_BRANDS.filter((b) => b.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      productCount > 0
                        ? scrollToCatalogWithFilter({ category, brand: 'all' })
                        : scrollToDirectoryWithCategory(category)
                    }
                    className="group text-left rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 p-5 flex flex-col justify-between gap-4 transition-all duration-150 cursor-pointer"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-800 group-hover:text-[#DC0A17] transition-colors">
                        <CategoryIcon category={category} className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-zinc-950">{category}</h3>
                        <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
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
      </main>

      {/* SECTION 5: Contact & Footer */}
      <footer id="contacto" className="bg-zinc-950 text-zinc-300">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-block bg-white rounded-lg px-3.5 py-2">
                <img
                  src={ESCOBAR_LOGO}
                  alt="Grupo Escobar — Creatividad & Solidez"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                Venta e importación al por mayor y menor en electrodomésticos, herramientas,
                artículos para dama, motores, cámaras, redes, energía solar y audio/IT.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Categorías
              </h3>
              <ul className="space-y-2 text-sm">
                {CATEGORIES.map((category) => (
                  <li key={category}>
                    <a
                      href="#catalogo"
                      onClick={() => setSelectedCategory(category)}
                      className="text-zinc-300 hover:text-white transition-colors"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Contacto y redes oficiales
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center justify-between gap-3 py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400 inline-flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#DC0A17]" aria-hidden="true" />
                    Número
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
            <p>Atención directa · {CONTACT_INFO.phoneDisplay}</p>
          </div>
        </div>
      </footer>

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
