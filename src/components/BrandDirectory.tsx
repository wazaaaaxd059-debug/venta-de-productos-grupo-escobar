import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, MessageCircle, Search } from 'lucide-react';
import {
  ALL_BRANDS,
  CATEGORIES,
  CONTACT_INFO,
  PRODUCTS,
  type BrandId,
  type CategoryId,
} from '../data/catalog';
import { CategoryIcon } from './CategoryGraphic';

interface BrandDirectoryProps {
  externalCategoryFilter?: 'Todas' | CategoryId;
  onClearExternalCategory?: () => void;
  onSelectFeaturedBrand: (brandId: BrandId) => void;
  onBackToCatalog: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function BrandDirectory({
  externalCategoryFilter = 'Todas',
  onClearExternalCategory,
  onSelectFeaturedBrand,
  onBackToCatalog,
}: BrandDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | CategoryId>('Todas');
  const [selectedLetter, setSelectedLetter] = useState<'Todas' | string>('Todas');

  const activeCategory =
    externalCategoryFilter !== 'Todas' ? externalCategoryFilter : selectedCategory;

  const sortedBrands = useMemo(() => {
    return [...ALL_BRANDS].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  }, []);

  const availableLetters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const set = new Set<string>();
    for (const b of sortedBrands) {
      if (activeCategory !== 'Todas' && b.category !== activeCategory) continue;
      if (
        q &&
        !b.name.toLowerCase().includes(q) &&
        !b.specialty.toLowerCase().includes(q) &&
        !b.category.toLowerCase().includes(q)
      ) {
        continue;
      }
      set.add(b.letter);
    }
    return set;
  }, [sortedBrands, activeCategory, searchQuery]);

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedBrands.filter((brand) => {
      if (activeCategory !== 'Todas' && brand.category !== activeCategory) return false;
      if (selectedLetter !== 'Todas' && brand.letter !== selectedLetter) return false;
      if (q) {
        return (
          brand.name.toLowerCase().includes(q) ||
          brand.specialty.toLowerCase().includes(q) ||
          brand.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [sortedBrands, activeCategory, selectedLetter, searchQuery]);

  const handleCategoryChange = (cat: 'Todas' | CategoryId) => {
    onClearExternalCategory?.();
    setSelectedCategory(cat);
    setSelectedLetter('Todas');
  };

  return (
    <section
      id="marcas"
      className="bg-white border-t border-zinc-200 min-h-[70vh] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-5">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 text-xs sm:text-sm font-semibold text-zinc-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#DC0A17]" aria-hidden="true" />
            <span>Volver al catálogo de productos</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DC0A17]">
              Alianzas comerciales
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              Directorio Oficial de Marcas (A–Z)
            </h1>
            <p className="mt-1.5 text-sm text-zinc-600">
              Mostrando{' '}
              <span className="font-mono-num font-semibold text-zinc-900">
                {filteredBrands.length}
              </span>{' '}
              de{' '}
              <span className="font-mono-num font-semibold text-zinc-900">
                {ALL_BRANDS.length}
              </span>{' '}
              marcas disponibles. Filtra por rubro, letra o busca directamente una marca.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedLetter('Todas');
              }}
              placeholder="Buscar marca (ej. Dahua, JBL, Ubiquiti)..."
              aria-label="Buscar marca en el directorio"
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] focus:border-transparent"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-100 rounded-xl w-fit mb-4">
          <button
            type="button"
            onClick={() => handleCategoryChange('Todas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'Todas'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-700 hover:text-zinc-950'
            }`}
          >
            Todas ({ALL_BRANDS.length})
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === category
                  ? 'bg-zinc-950 text-white shadow-xs'
                  : 'text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <CategoryIcon category={category} className="w-3.5 h-3.5" />
              <span>{category}</span>
            </button>
          ))}
        </div>

        {/* Alphabet Index A-Z */}
        <div
          className="flex flex-wrap items-center gap-1 pb-6 mb-6 border-b border-zinc-200"
          role="navigation"
          aria-label="Índice alfabético de marcas"
        >
          <button
            type="button"
            onClick={() => setSelectedLetter('Todas')}
            className={`h-8 px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedLetter === 'Todas'
                ? 'bg-[#DC0A17] text-white'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            Todas A–Z
          </button>
          {ALPHABET.map((letter) => {
            const hasBrands = availableLetters.has(letter);
            const active = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                disabled={!hasBrands}
                onClick={() => setSelectedLetter(active ? 'Todas' : letter)}
                className={`h-8 min-w-[32px] px-2 rounded-md text-xs font-mono-num font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  !hasBrands
                    ? 'text-zinc-300 cursor-not-allowed'
                    : active
                      ? 'bg-[#DC0A17] text-white cursor-pointer'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 cursor-pointer'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Brand Cards Grid — Strictly 2 Columns */}
        {filteredBrands.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-zinc-900">
              No encontramos marcas con ese filtro
            </p>
            <p className="text-sm text-zinc-500">
              Limpia el buscador o cambia la letra y categoría seleccionada.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('Todas');
              }}
              className="mt-1 px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Mostrar todas las marcas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {filteredBrands.map((brand) => {
              const productCount = PRODUCTS.filter((p) => p.brandId === brand.id).length;
              const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
                `Hola Grupo Escobar, quisiera consultar disponibilidad y precios de la marca ${brand.name}.`
              )}`;

              return (
                <article
                  key={brand.id}
                  className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="h-16 sm:h-24 bg-white border-b border-zinc-100 px-3 sm:px-6 py-2.5 sm:py-4 flex items-center justify-center">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-10 sm:max-h-14 max-w-full object-contain"
                    />
                  </div>

                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3">
                    <div>
                      <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wide">
                        <span className="truncate">{brand.category}</span>
                        <span aria-hidden="true" className="hidden sm:inline">
                          ·
                        </span>
                        <span className="shrink-0 hidden sm:inline">
                          {productCount > 0 ? `${productCount} en catálogo` : 'Bajo pedido'}
                        </span>
                      </div>
                      <h2 className="mt-1 text-xs sm:text-base font-bold text-zinc-950 truncate">
                        {brand.name}
                      </h2>
                      <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                        {brand.specialty}
                      </p>
                    </div>

                    {productCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => onSelectFeaturedBrand(brand.id)}
                        className="h-9 sm:h-10 px-2.5 sm:px-4 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-[11px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Ver productos</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    ) : (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 sm:h-10 px-2.5 sm:px-4 rounded-lg border border-zinc-300 bg-white hover:border-[#DC0A17] hover:text-[#DC0A17] text-zinc-800 text-[11px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Cotizar marca</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
