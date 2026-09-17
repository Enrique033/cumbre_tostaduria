import { useMemo } from 'react';

import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getAboutMetadata } from '@/lib/seo';
import { aboutContent } from '@/data/content';

export function AboutPage() {
  const meta = useMemo(() => getAboutMetadata(), []);
  useDocumentMeta(meta);

  return (
    <div className='mx-auto max-w-3xl px-5 py-12 lg:py-20'>
      <header id='origenes' className='scroll-mt-24'>
        <p className='font-sans text-caption uppercase tracking-[0.2em] text-muted'>
          {aboutContent.hero.eyebrow}
        </p>
        <h1 className='mt-3 font-display text-display-lg text-text'>
          {aboutContent.hero.title}
        </h1>
        <p className='mt-4 font-sans text-body text-muted prose-readable'>
          {aboutContent.hero.body}
        </p>
      </header>

      <section id='tueste' aria-labelledby='method-title' className='mt-14 scroll-mt-24'>
        <h2 id='method-title' className='font-display text-display-md text-text'>
          {aboutContent.method.title}
        </h2>

        <ol className='mt-6 space-y-6'>
          {aboutContent.method.steps.map((step, idx) => (
            <li key={step.title} className='flex gap-4'>
              <span
                aria-hidden='true'
                className='inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-sans text-body-sm font-semibold text-brand-fg tabular-nums'
              >
                {idx + 1}
              </span>
              <div>
                <p className='font-sans text-body font-semibold text-text'>{step.title}</p>
                <p className='mt-1 font-sans text-body-sm text-muted prose-readable'>
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby='farm-title' className='mt-14 rounded-lg border border-border bg-surface p-6 lg:p-8'>
        <p className='font-sans text-caption uppercase tracking-[0.2em] text-muted'>
          {aboutContent.farm.eyebrow}
        </p>
        <h2 id='farm-title' className='mt-2 font-display text-heading-md text-text'>
          {aboutContent.farm.title}
        </h2>
        <p className='mt-3 font-sans text-body-sm text-muted prose-readable'>
          {aboutContent.farm.body}
        </p>
      </section>

      <section aria-labelledby='roast-title' className='mt-14'>
        <p className='font-sans text-caption uppercase tracking-[0.2em] text-muted'>
          {aboutContent.roast.eyebrow}
        </p>
        <h2 id='roast-title' className='mt-2 font-display text-heading-md text-text'>
          {aboutContent.roast.title}
        </h2>
        <p className='mt-3 font-sans text-body-sm text-muted prose-readable'>
          {aboutContent.roast.body}
        </p>
      </section>
    </div>
  );
}
