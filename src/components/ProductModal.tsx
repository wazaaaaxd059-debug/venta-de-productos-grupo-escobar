import { useEffect, useState } from 'react';
import { Check, Minus, PackageCheck, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { BRAND_MAP, CONTACT_INFO, formatBs, type Product } from '../data/catalog';
import { CategoryIcon } from './CategoryGraphic';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const brand = BRAND_MAP[product.brandId];
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hola Grupo Escobar, quisiera consultar por ${quantity} unidad(es) de: ${product.name} (SKU: ${product.sku}) - ${formatBs(product.priceBs)} c/u.`
  )}`;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 450);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-xl border border-zinc-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <CategoryIcon category={product.category} className="w-3.5 h-3.5 text-zinc-700" />
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-zinc-800">{brand.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">Modelo {product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle de producto"
            className="p-2 -mr-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Stage: Real Product Photo + Brand Logo + Includes */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full rounded-lg bg-white border border-zinc-200 overflow-hidden p-5 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
              <div className="absolute top-3 left-3 bg-white/95 border border-zinc-200 rounded-md px-2.5 py-1 shadow-2xs">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className="h-5 w-auto object-contain"
                />
              </div>
            </div>

            {product.includes && (
              <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-4 space-y-1.5 text-xs">
                <p className="font-semibold text-zinc-900 inline-flex items-center gap-1.5">
                  <PackageCheck className="w-3.5 h-3.5 text-[#DC0A17]" aria-hidden="true" />
                  Contenido incluido
                </p>
                <p className="text-zinc-600 leading-relaxed">{product.includes}</p>
              </div>
            )}

            <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Disponibilidad</span>
                <span className="font-medium text-zinc-900">{product.stockStatus}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Garantía</span>
                <span className="font-medium text-zinc-900 inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#DC0A17]" aria-hidden="true" />
                  {product.warranty}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Fabricante</span>
                <span className="font-medium text-zinc-900">{brand.name}</span>
              </div>
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="md:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <h2
                id="modal-product-title"
                className="text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight leading-snug"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                {product.summary}
              </p>

              {/* Clean Single Price */}
              <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 p-4 flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Precio unitario
                </span>
                <span className="font-mono-num text-2xl font-bold text-[#DC0A17]">
                  {formatBs(product.priceBs)}
                </span>
              </div>

              {/* Full Technical Specs */}
              <div className="mt-5">
                <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
                  Ficha técnica completa
                </h3>
                <dl className="divide-y divide-zinc-200 border-t border-b border-zinc-200 text-xs sm:text-sm">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 flex items-start justify-between gap-4"
                    >
                      <dt className="text-zinc-500 shrink-0">{spec.label}</dt>
                      <dd className="text-zinc-900 font-medium text-right leading-snug">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Contiguous Quantity + Add + WhatsApp Actions */}
            <div className="flex flex-col gap-2.5 pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between border border-zinc-300 rounded-lg bg-white px-2 h-11 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Reducir cantidad"
                    className="p-2 text-zinc-600 hover:text-zinc-950 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono-num text-sm font-semibold text-zinc-950">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Aumentar cantidad"
                    className="p-2 text-zinc-600 hover:text-zinc-950 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-11 px-5 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Agregado al pedido</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Agregar ({formatBs(product.priceBs * quantity)})</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5.016-4.375-5.172-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.281.297-.125.578.156.281.703 1.156 1.5 1.875 1.031.922 1.906 1.203 2.188 1.344.281.141.438.125.609-.063.172-.188.703-.813.891-1.094.188-.281.375-.234.625-.141.25.094 1.609.766 1.891.906.281.141.469.203.531.313.063.109.063.641-.188 1.344z" />
                </svg>
                <span>Consultar por WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
