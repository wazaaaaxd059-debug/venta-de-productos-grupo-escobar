import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_MAP, CONTACT_INFO, formatBs, type Product } from '../data/catalog';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderCode: string;
  customerName: string;
  deliveryMode: 'Entrega a domicilio' | 'Retiro en tienda';
  totalBs: number;
  whatsappUrl: string;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'Entrega a domicilio' | 'Retiro en tienda'>(
    'Entrega a domicilio'
  );
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const totalBs = items.reduce(
    (sum, item) => sum + item.product.priceBs * item.quantity,
    0
  );

  const buildWhatsAppLink = (name: string, phone: string, city: string, mode: string) => {
    const lines = [
      '*Pedido Grupo Escobar*',
      name ? `Cliente: ${name}` : '',
      phone ? `Teléfono: ${phone}` : '',
      city ? `Ciudad / Dirección: ${city}` : '',
      `Modalidad: ${mode}`,
      '',
      '*Detalle de productos:*',
      ...items.map(
        (item) =>
          `- ${item.quantity}x ${item.product.name} (${BRAND_MAP[item.product.brandId].name}) = ${formatBs(item.product.priceBs * item.quantity)}`
      ),
      '',
      `*Total: ${formatBs(totalBs)}*`,
    ].filter(Boolean);

    return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const code = `GE-${Math.floor(1000 + Math.random() * 9000)}`;
    const whatsappUrl = buildWhatsAppLink(
      customerName.trim(),
      customerPhone.trim(),
      customerCity.trim(),
      deliveryMode
    );

    setConfirmation({
      orderCode: code,
      customerName: customerName.trim() || 'Cliente',
      deliveryMode,
      totalBs,
      whatsappUrl,
    });
    onClearCart();
  };

  const handleClose = () => {
    setConfirmation(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Resumen de pedido"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl border-l border-zinc-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-950">Tu Pedido</h2>
            <p className="text-xs text-zinc-500">
              Revisa tus productos y coordina el despacho
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar carrito"
            className="p-2 -mr-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmation ? (
            <div className="py-6 space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                <CheckCircle2 className="w-6 h-6 text-[#DC0A17] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-zinc-950">
                    Pedido {confirmation.orderCode} registrado
                  </p>
                  <p className="text-xs text-zinc-600 mt-1">
                    Gracias, {confirmation.customerName}. Tu resumen está listo para
                    confirmar con un asesor de Grupo Escobar.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 p-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Modalidad</span>
                  <span className="font-medium text-zinc-900">
                    {confirmation.deliveryMode}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-zinc-200 flex justify-between font-bold text-zinc-950">
                  <span>Total del pedido</span>
                  <span className="font-mono-num text-base">
                    {formatBs(confirmation.totalBs)}
                  </span>
                </div>
              </div>

              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar por WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="w-full h-10 rounded-lg border border-zinc-300 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                Seguir viendo el catálogo
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-zinc-100 border border-zinc-200 mx-auto flex items-center justify-center text-zinc-500">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-zinc-900">
                Tu pedido está vacío
              </p>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
                Agrega productos de cualquiera de nuestras marcas disponibles para armar
                tu orden o consulta directa.
              </p>
            </div>
          ) : (
            <>
              {/* Itemized List */}
              <ul className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {items.map(({ product, quantity }) => {
                  const brand = BRAND_MAP[product.brandId];
                  return (
                    <li key={product.id} className="py-4 flex gap-3.5">
                      <div className="w-16 h-14 rounded-lg border border-zinc-200 bg-white overflow-hidden p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                              {brand.name} · {product.category}
                            </p>
                            <p className="text-sm font-semibold text-zinc-900 truncate">
                              {product.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Quitar ${product.name}`}
                            className="p-1 text-zinc-400 hover:text-[#DC0A17] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-zinc-300 rounded-md bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                              aria-label="Disminuir cantidad"
                              className="p-1.5 text-zinc-600 hover:text-zinc-950 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 font-mono-num text-xs font-semibold text-zinc-900">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                              aria-label="Aumentar cantidad"
                              className="p-1.5 text-zinc-600 hover:text-zinc-950 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono-num text-sm font-semibold text-zinc-950">
                            {formatBs(product.priceBs * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Customer Details Form */}
              <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Datos para confirmar pedido
                </h3>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nombre completo o empresa"
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Teléfono / WhatsApp"
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] focus:border-transparent"
                  />
                  <input
                    type="text"
                    required
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    placeholder="Ciudad / Zona"
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#DC0A17] focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-zinc-100">
                  {(['Entrega a domicilio', 'Retiro en tienda'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDeliveryMode(mode)}
                      className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        deliveryMode === mode
                          ? 'bg-white text-zinc-950 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals */}
        {!confirmation && items.length > 0 && (
          <div className="px-6 py-4 border-t border-zinc-200 bg-zinc-50 space-y-3">
            <div className="flex justify-between items-baseline font-bold text-zinc-950 text-base">
              <span>Total del pedido</span>
              <span className="font-mono-num text-lg">{formatBs(totalBs)}</span>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full h-11 rounded-lg bg-[#DC0A17] hover:bg-[#B80813] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Confirmar Pedido ({formatBs(totalBs)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
