import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
   
  priority?: boolean;
   
  fallbackLabel?: string;
   
  fallbackClassName?: string;
}

export function Image({
  priority = false,
  fallbackLabel,
  fallbackClassName,
  className,
  loading,
  decoding = 'async',
  alt = '',
  ...rest
}: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-center justify-center bg-surface-2 text-muted',
          className,
          fallbackClassName,
        )}
      >
        {fallbackLabel ? (
          <span className="px-2 text-center font-sans text-caption">
            {fallbackLabel}
          </span>
        ) : (
          <ImageOff size={18} aria-hidden="true" />
        )}
      </span>
    );
  }

  return (
    <img
      alt={alt}
      loading={priority ? 'eager' : (loading ?? 'lazy')}
      decoding={decoding}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
