import { ShoppingBag } from 'lucide-react';
import { ESCOBAR_LOGO, formatBs } from '../data/catalog';

interface HeaderProps {
  totalItems: number;
  totalBs: number;
  onOpenCart: () => void;
}

export function Header({ totalItems, totalBs, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] rounded"
          aria-label="Grupo Escobar Inicio"
        >
          <img
            src={ESCOBAR_LOGO}
            alt="Grupo Escobar — Creatividad & Solidez"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#catalogo"
            className="whitespace-nowrap shrink-0 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
          >
            Catálogo
          </a>
          <a
            href="#marcas"
            className="whitespace-nowrap shrink-0 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
          >
            Marcas
          </a>
          <a
            href="#categorias"
            className="whitespace-nowrap shrink-0 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
          >
            Categorías
          </a>
          <a
            href="#contacto"
            className="whitespace-nowrap shrink-0 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
          >
            Contacto
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2 min-h-[40px] rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC0A17] focus-visible:ring-offset-2"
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
