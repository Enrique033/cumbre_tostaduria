import { useMemo } from 'react';

import { Accordion } from '@/components/ui/Accordion';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getHelpMetadata } from '@/lib/seo';
import { faqs } from '@/data/faqs';
import { helpContent } from '@/data/content';

export function HelpPage() {
  const meta = useMemo(() => getHelpMetadata(), []);
  useDocumentMeta(meta);

  const groups = useMemo(
    () =>
      faqs.map((group) => ({
        id: group.id,
        title: group.title,
        items: group.items.map((item) => ({
          id: item.id,
          title: item.question,
          content: <p className='prose-readable whitespace-preserve'>{item.answer}</p>,
        })),
      })),
    [],
  );

  return (
    <div className='mx-auto max-w-3xl px-5 py-12 lg:py-20'>
      <header id='faq' className='scroll-mt-24'>
        <p className='font-sans text-caption uppercase tracking-[0.2em] text-muted'>
          {helpContent.hero.eyebrow}
        </p>
        <h1 className='mt-3 font-display text-display-lg text-text'>
          {helpContent.hero.title}
        </h1>
        <p className='mt-4 font-sans text-body text-muted prose-readable'>
          {helpContent.hero.body}
        </p>
      </header>

      <section
        id='contacto'
        aria-labelledby='contact-title'
        className='mt-10 rounded-lg border border-border bg-surface p-6 scroll-mt-24'
      >
        <h2 id='contact-title' className='font-sans text-body font-semibold text-text'>
          {helpContent.contact.title}
        </h2>
        <div className='mt-3 space-y-1 font-sans text-body-sm text-muted'>
          <p>
            <span className='text-text'>Correo:</span>{' '}
            <a href={`mailto:${helpContent.contact.email}`} className='text-brand hover:underline'>
              {helpContent.contact.email}
            </a>
          </p>
          <p>
            <span className='text-text'>Horario:</span> {helpContent.contact.hours}
          </p>
        </div>
      </section>

      <div className='mt-12 space-y-10'>
        {groups.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`group-${group.id}`} className='scroll-mt-24'>
            <h2 id={`group-${group.id}`} className='mb-4 font-display text-heading-md text-text'>
              {group.title}
            </h2>
            <Accordion items={group.items} />
          </section>
        ))}
      </div>
    </div>
  );
}
