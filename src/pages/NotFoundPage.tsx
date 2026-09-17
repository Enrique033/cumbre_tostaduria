import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getNotFoundMetadata } from '@/lib/seo';
import { notFoundContent } from '@/data/content';

export function NotFoundPage() {
  const meta = useMemo(() => getNotFoundMetadata(), []);
  useDocumentMeta(meta);

  return (
    <div className='flex flex-1 flex-col items-center justify-center px-5 py-24 text-center'>
      <p className='font-sans text-caption uppercase tracking-[0.2em] text-muted'>
        {notFoundContent.eyebrow}
      </p>
      <h1 className='mt-3 font-display text-display-lg text-text'>
        {notFoundContent.title}
      </h1>
      <p className='mt-4 max-w-md font-sans text-body text-muted'>
        {notFoundContent.body}
      </p>
      <div className='mt-8'>
        <Link to='/'>
          <Button size='lg'>{notFoundContent.cta}</Button>
        </Link>
      </div>
    </div>
  );
}
