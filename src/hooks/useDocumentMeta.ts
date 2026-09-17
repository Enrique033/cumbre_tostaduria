import { useEffect } from 'react';

/**
 * Aplica metadata (title + description) al documento.
 * SPA simple: no requiere dependencias externas.
 */
export function useDocumentMeta(meta: { title: string; description?: string }): void {
  useEffect(() => {
    const suffix = ' | CUMBRE';
    document.title = meta.title.includes('CUMBRE')
      ? meta.title
      : `${meta.title}${suffix}`;

    if (meta.description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.name = 'description';
        document.head.appendChild(tag);
      }
      tag.content = meta.description;
    }
  }, [meta.title, meta.description]);
}
