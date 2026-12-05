import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronRight, X } from 'lucide-react';
import {
  ALL_BRANDS,
  CATEGORIES,
  CONTACT_INFO,
  PRODUCTS,
  TOOL_SUBCATEGORIES,
  getProductSubcategory,
  type BrandId,
  type CategoryId,
  type ToolSubcategoryId,
} from '../data/catalog';
import { CategoryIcon } from './CategoryGraphic';

interface CategoryDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectCategoryAll: (category: CategoryId) => void;
  onSelectToolSubcategory: (subcategory: ToolSubcategoryId) => void;
  onSelectDirectoryCategory: (category: CategoryId) => void;
  onSelectCatalogBrand: (brandId: BrandId) => void;
}

export function CategoryDrawer({
  open,
  onClose,
  onSelectCategoryAll,
  onSelectToolSubcategory,
  onSelectDirectoryCategory,
  onSelectCatalogBrand,
}: CategoryDrawerProps) {
  const [drillCategory, setDrillCategory] = useState<CategoryId | null>(null);

  useEffect(() => {
    if (!open) {
      setDrillCategory(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const subcategoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of PRODUCTS) {
      const sub = getProductSubcategory(p);
      map[sub] = (map[sub] || 0) + 1;
    }
    return map;
  }, []);

  if (!open) return null;

  const categoryBrands = drillCategory
    ? ALL_BRANDS.filter((b) => b.category === drillCategory)
    : [];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-zinc-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de categorías y subcategorías"
      onClick={onClose}
    >
      <aside
        className="w-80 max-w-[88vw] bg-white h-full shadow-2xl border-r border-zinc-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {drillCategory && (
              <span className="w-7 h-7 rounded-md bg-[#DC0A17]/10 text-[#DC0A17] flex items-center justify-center shrink-0">
                <CategoryIcon category={drillCategory} className="w-4 h-4" />
              </span>
            )}
            <h2 className="text-base font-bold text-zinc-950 truncate">
              {drillCategory ?? 'Categorías'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú de categorías"
            className="p-2 -mr-2 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto py-2">
          {!drillCategory ? (
            <ul className="divide-y divide-zinc-100">
              {CATEGORIES.map((category) => {
                const productCount = PRODUCTS.filter((p) => p.category === category).length;
                const brandCount = ALL_BRANDS.filter((b) => b.category === category).length;
                return (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => setDrillCategory(category)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-zinc-100 group-hover:bg-[#DC0A17]/10 text-zinc-700 group-hover:text-[#DC0A17] flex items-center justify-center shrink-0 transition-colors">
                          <CategoryIcon category={category} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-zinc-900 group-hover:text-[#DC0A17] transition-colors truncate">
                            {category}
                          </p>
                          <p className="text-[11px] text-zinc-500 font-mono-num">
                            {productCount > 0
                              ? `${productCount} productos · ${brandCount} marcas`
                              : `${brandCount} marcas aliadas`}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-zinc-400 group-hover:text-[#DC0A17] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : drillCategory === 'Herramientas' ? (
            <ul className="divide-y divide-zinc-100">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategoryAll('Herramientas');
                    onClose();
                  }}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer group"
                >
                  <span className="text-sm font-bold text-[#DC0A17]">
                    Todos los productos ({PRODUCTS.length})
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
                </button>
              </li>

              {TOOL_SUBCATEGORIES.map((sub) => {
                const count = subcategoryCounts[sub.id] || 0;
                return (
                  <li key={sub.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectToolSubcategory(sub.id);
                        onClose();
                      }}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 transition-colors cursor-pointer group"
                    >
                      <span className="text-sm font-medium text-zinc-800 group-hover:text-[#DC0A17] transition-colors">
                        {sub.label}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono-num text-xs text-zinc-500">{count}</span>
                        <ChevronRight
                          className="w-4 h-4 text-zinc-400 group-hover:text-[#DC0A17] transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="divide-y divide-zinc-100">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectDirectoryCategory(drillCategory);
                    onClose();
                  }}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-bold text-[#DC0A17]">
                    Ver todas las marcas ({categoryBrands.length})
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#DC0A17] shrink-0" aria-hidden="true" />
                </button>
              </li>

              {categoryBrands.map((brand) => {
                const count = PRODUCTS.filter((p) => p.brandId === brand.id).length;
                if (count > 0) {
                  return (
                    <li key={brand.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCatalogBrand(brand.id);
                          onClose();
                        }}
                        className="w-full px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-zinc-900 group-hover:text-[#DC0A17] truncate">
                            {brand.name}
                          </p>
                          <p className="text-xs text-zinc-500 truncate">{brand.specialty}</p>
                        </div>
                        <ChevronRight
                          className="w-4 h-4 text-zinc-400 group-hover:text-[#DC0A17] shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                }

                const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
                  `Hola Grupo Escobar, quisiera consultar disponibilidad y precios de ${brand.name} (${brand.category}).`
                )}`;

                return (
                  <li key={brand.id}>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="w-full px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 transition-colors group"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-900 group-hover:text-[#DC0A17] truncate">
                          {brand.name}
                        </p>
                        <p className="text-xs text-zinc-500 truncate">{brand.specialty}</p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-zinc-400 group-hover:text-[#DC0A17] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Drawer Bottom Navigation */}
        <div className="px-5 py-3.5 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between text-xs">
          {drillCategory ? (
            <>
              <button
                type="button"
                onClick={() => setDrillCategory(null)}
                className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 hover:text-[#DC0A17] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Categorías</span>
              </button>
              <span className="text-zinc-500 font-medium">Subcategorías</span>
            </>
          ) : (
            <>
              <span className="font-semibold text-zinc-800">Categorías</span>
              <span className="text-zinc-500">Principal · {CATEGORIES.length} líneas</span>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
