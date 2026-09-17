import { Flame, Sparkles, TrendingUp, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { relativeDays } from '@/lib/format';
import type { Product, ProductVariant } from '@/types/product';

interface ProductBadgesProps {
  product: Product;
   
  variant?: ProductVariant;
   
  max?: number;
  className?: string;
}

export function ProductBadges({
  product,
  variant,
  max = 2,
  className,
}: ProductBadgesProps) {
  const activeVariant =
    variant ?? product.variants.find((v) => v.stock > 0) ?? product.variants[0];

  const isSoldOut = product.badges.includes('agotado') || activeVariant?.stock === 0;

  if (isSoldOut) {
    return (
      <div className={className}>
        <Badge variant="soldout">Agotado</Badge>
      </div>
    );
  }

  const out: React.ReactNode[] = [];

  const hasDiscount =
    activeVariant &&
    typeof activeVariant.compareAtPrice === 'number' &&
    activeVariant.compareAtPrice > activeVariant.price;

  if (hasDiscount && activeVariant) {
    const pct = Math.round(
      (1 - activeVariant.price / activeVariant.compareAtPrice!) * 100,
    );
    out.push(
      <Badge key="oferta" variant="accent" icon={<Tag size={10} />}>
        −{pct}%
      </Badge>,
    );
  }

  if (
    product.category === 'cafe' &&
    product.roastedAt &&
    out.length < max
  ) {
    const days = relativeDays(product.roastedAt);
    if (days <= 7) {
      out.push(
        <Badge
          key="fresco"
          variant="accent"
          icon={<Flame size={10} />}
        >
          {days === 0 ? 'Tostado hoy' : `Hace ${days} ${days === 1 ? 'día' : 'días'}`}
        </Badge>,
      );
    }
  }

  if (product.badges.includes('nuevo') && out.length < max) {
    out.push(
      <Badge key="nuevo" variant="brand" icon={<Sparkles size={10} />}>
        Nuevo
      </Badge>,
    );
  }

  if (product.badges.includes('mas-vendido') && out.length < max) {
    out.push(
      <Badge key="vendido" variant="brand" icon={<TrendingUp size={10} />}>
        Más vendido
      </Badge>,
    );
  }

  if (product.badges.includes('destacado') && out.length === 0) {
    out.push(
      <Badge key="destacado" variant="neutral">
        Destacado
      </Badge>,
    );
  }

  if (out.length === 0) return null;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-start gap-1.5">{out}</div>
    </div>
  );
}
