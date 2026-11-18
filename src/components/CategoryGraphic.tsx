import {
  Camera,
  Cpu,
  Headphones,
  Home,
  ShoppingBag,
  SunMedium,
  Wifi,
  Wrench,
} from 'lucide-react';
import type { CategoryId } from '../data/catalog';

interface CategoryGraphicProps {
  category: CategoryId;
  className?: string;
}

export function CategoryIcon({ category, className = 'w-4 h-4' }: CategoryGraphicProps) {
  switch (category) {
    case 'Electrodomésticos':
      return <Home className={className} strokeWidth={1.75} />;
    case 'Herramientas':
      return <Wrench className={className} strokeWidth={1.75} />;
    case 'Para dama':
      return <ShoppingBag className={className} strokeWidth={1.75} />;
    case 'Motores':
      return <Cpu className={className} strokeWidth={1.75} />;
    case 'Cámaras':
      return <Camera className={className} strokeWidth={1.75} />;
    case 'Redes':
      return <Wifi className={className} strokeWidth={1.75} />;
    case 'Energía Solar':
      return <SunMedium className={className} strokeWidth={1.75} />;
    case 'Audio / IT':
      return <Headphones className={className} strokeWidth={1.75} />;
  }
}

export function CategoryWatermarkBlueprint({ category }: { category: CategoryId }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-3 bottom-2.5 text-zinc-300/70 transition-colors duration-200 group-hover:text-zinc-400/80"
    >
      <CategoryIcon category={category} className="w-6 h-6" />
    </div>
  );
}
