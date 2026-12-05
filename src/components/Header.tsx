import type { FormEvent } from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { ESCOBAR_LOGO, formatBs } from '../data/catalog';

interface HeaderProps {
  activePage: 'catalog' | 'brands';
  totalItems: number;
  totalBs: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onOpenCategories: () => void;
  onOpenCart: () => void;
  onNavigatePage: (page: 'catalog' | 'brands', anchorId?: string) => void;
}

export function Header({
  activePage,
  totalItems,
  totalBs,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenCategories,
  onOpenCart,
  onNavigatePage,
}: HeaderProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-[1200px] mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3 sm:gap-5">
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onNavigatePage('catalog', 'top')}
            className="shrink-0 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] rounded"
            aria-label="Grupo Escobar Inicio"
          >
            <img
              src={ESCOBAR_LOGO}
              alt="Grupo Escobar — Creatividad & Solidez"
              referrerPolicy="no-referrer"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>

          <button
            type="button"
            onClick={onOpenCategories}
            aria-label="Abrir menú de categorías"
            className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 text-zinc-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17]"
          >
            <Menu className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
            <span>Categorías</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="hidden md:flex flex-1 max-w-md items-stretch h-10 rounded-lg border border-zinc-300 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#DC0A17] focus-within:border-transparent"
          role="search"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar herramienta, código, SKU o marca..."
            aria-label="Buscar producto, código o marca"
            className="flex-1 min-w-0 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Buscar en catálogo"
            className="px-3.5 bg-[#DC0A17] hover:bg-[#B80813] text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium shrink-0"
        >
          <button
            type="button"
            onClick={() => onNavigatePage('catalog', 'catalogo')}
            aria-current={activePage === 'catalog' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer underline-offset-4 ${
              activePage === 'catalog'
                ? 'text-[#DC0A17] font-semibold underline'
                : 'text-zinc-600 hover:text-zinc-950 hover:underline'
            }`}
          >
            Catálogo
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('brands')}
            aria-current={activePage === 'brands' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer underline-offset-4 ${
              activePage === 'brands'
                ? 'text-[#DC0A17] font-semibold underline'
                : 'text-zinc-600 hover:text-zinc-950 hover:underline'
            }`}
          >
            Marcas
          </button>
          <a
            href="#contacto"
            className="whitespace-nowrap shrink-0 text-zinc-600 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
          >
            Contacto
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3 sm:px-4 h-10 rounded-lg bg-zinc-950 text-white text-xs sm:text-sm font-medium hover:bg-zinc-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pedido</span>
            {totalItems > 0 && (
              <span className="font-mono-num text-xs text-zinc-300 border-l border-zinc-700 pl-2">
                {totalItems} · {formatBs(totalBs)}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
