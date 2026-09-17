import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /**
   * Carga inmediata (above the fold). Añade `loading="eager"` y
   * `fetchPriority="high"`.
   */
  priority?: boolean;
  /** Texto corto que se muestra si la imagen no carga. */
  fallbackLabel?: string;
  /** Clases del bloque de respaldo. */
  fallbackClassName?: string;
}

/**
 * `<img>` con estado de error integrado.
 *
 * Si el archivo no existe (o falla la red) se renderiza un bloque
 * neutro con el mismo tamaño en lugar del icono de imagen rota del
 * navegador. Así una demo sin conexión sigue viéndose correcta.
 */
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