import { useState } from 'react';
import { cn } from '@/lib/cn';
import { Image } from '@/components/ui/Image';
import type { ProductImage as ProductImageType } from '@/types/product';

interface ProductImageProps {
   
  images: ProductImageType[];
   
  fallbackAlt: string;
   
  enableHoverSwap?: boolean;
   
  priority?: boolean;
   
  className?: string;
   
  imgClassName?: string;
   
  sizes?: string;
}

export function ProductImage({
  images,
  fallbackAlt,
  enableHoverSwap = true,
  priority = false,
  className,
  imgClassName,
  sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw',
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false);

  const primary = images[0];
  const secondary = images[1];

  if (!primary) {
    return (
      <div
        aria-hidden="true"
        className={cn('h-full w-full bg-surface-2', className)}
      />
    );
  }

  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-surface-2"
        />
      )}

      <Image
        src={primary.src}
        alt={primary.alt || fallbackAlt}
        sizes={sizes}
        priority={priority}
        fallbackLabel={fallbackAlt}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover',
          'transition-opacity duration-[var(--ease-base)]',
          loaded ? 'opacity-100' : 'opacity-0',
          enableHoverSwap && secondary && 'group-hover:opacity-0',
          imgClassName,
        )}
      />

      {enableHoverSwap && secondary && (
        <Image
          src={secondary.src}
          alt={secondary.alt || fallbackAlt}
          sizes={sizes}
          aria-hidden="true"
          className={cn(
            'absolute inset-0 h-full w-full object-cover',
            'opacity-0 transition-opacity duration-[var(--ease-base)]',
            'group-hover:opacity-100',
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
