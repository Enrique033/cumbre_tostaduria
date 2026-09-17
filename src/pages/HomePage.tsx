import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, Mountain, Star } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductQuickView } from '@/components/product/ProductQuickView';
import { Hero } from '@/components/discovery/Hero';
import { CategoryGrid } from '@/components/discovery/CategoryGrid';
import { TrustStrip } from '@/components/discovery/TrustStrip';
import { PromoBanner } from '@/components/discovery/PromoBanner';
import { FeaturedCarousel } from '@/components/discovery/FeaturedCarousel';
import { Image } from '@/components/ui/Image';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getHomeMetadata } from '@/lib/seo';
import { products } from '@/data/products';
import { testimonials } from '@/data/testimonials';
import { homeContent } from '@/data/content';
import { subscriptionPlans } from '@/data/subscription';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

const MARQUEE = ['Geisha · Cajamarca 88 pts', 'Tostamos martes y viernes', 'Compra directa al productor', 'Envío a todo el Perú', 'Honey · Natural · Lavado'];

function SectionHeader({ eyebrow, title, ctaTo, ctaLabel }: { eyebrow: string; title: string; ctaTo?: string; ctaLabel?: string }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className="inline-flex items-center gap-2 font-sans text-caption font-semibold uppercase tracking-[0.22em] text-accent">
          <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-display-md text-text">{title}</h2>
      </div>
      {ctaTo && ctaLabel && (
        <Link to={ctaTo}>
          <Button variant="secondary" trailingIcon={<ArrowRight size={16} />}>
            {ctaLabel}
          </Button>
        </Link>
      )}
    </header>
  );
}

export function HomePage() {
  const meta = useMemo(() => getHomeMetadata(), []);
  useDocumentMeta(meta);

  const [quickView, setQuickView] = useState<Product | null>(null);

  const coffees = useMemo(
    () => products.filter((p) => p.category === 'cafe'),
    [],
  );
  const bestsellers = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.reviewCount - a.reviewCount)
        .slice(0, 8),
    [],
  );

  const nextSunday = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
    d.setHours(23, 59, 59, 0);
    return d;
  }, []);

  const promoProduct =
    products.find((p) => p.badges.includes('destacado')) ?? products[0];

  return (
    <>
      <Hero />
      {/* cinta editorial */}
      <div aria-hidden="true" className="overflow-hidden border-b border-border bg-coffee-900 py-2.5 text-gold-soft">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-8 font-sans text-caption font-semibold uppercase tracking-[0.18em]">
              {m} <span className="text-gold">·</span>
            </span>
          ))}
        </div>
      </div>
      <TrustStrip />
      <CategoryGrid />
      <FeaturedCarousel products={products} interval={6000} />

      {/* Rail de cafe */}
      <section aria-labelledby='coffee-title' className='bg-bg'>
        <div className='mx-auto max-w-6xl px-5 py-12 lg:py-16'>
          <SectionHeader eyebrow={homeContent.coffee.eyebrow} title={homeContent.coffee.title} ctaTo='/tienda?categoria=cafe' ctaLabel={homeContent.coffee.cta} />

          <div className='grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4'>
            {coffees.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
            ))}
          </div>
        </div>
      </section>

      {/* Franja origen / tueste */}
      <section aria-label='Nuestro origen y tueste' className='border-y border-border bg-surface'>
        <div className='mx-auto grid max-w-6xl gap-4 px-5 py-12 lg:grid-cols-3 lg:py-14'>
          <article className='reveal relative overflow-hidden rounded-2xl border border-border bg-coffee-900 p-6 text-brand-fg shadow-card'>
            <Mountain size={28} aria-hidden='true' className='text-gold' />
            <h3 className='mt-4 font-display text-heading-md'>5 regiones, 1 estándar: 83+ SCA</h3>
            <p className='mt-2 font-sans text-body-sm text-white/75'>Compramos directo en Cajamarca, Cusco, Amazonas, San Martín y Junín. Sin mezclas opacas.</p>
          </article>
          <article className='reveal reveal-1 relative overflow-hidden rounded-2xl border border-border bg-surface p-0 shadow-card'>
            <Image src='/img/editorial/tueste.jpg' alt='Tostadora en pleno tueste' width={640} height={420} className='h-44 w-full object-cover' />
            <div className='p-6'>
              <h3 className='flex items-center gap-2 font-display text-heading-md text-text'><Flame size={18} className='text-accent' /> Tueste martes y viernes</h3>
              <p className='mt-2 font-sans text-body-sm text-muted'>Lotes de 12 kg. Cada bolsa lleva su fecha de tueste impresa.</p>
            </div>
          </article>
          <article className='reveal reveal-2 relative overflow-hidden rounded-2xl border border-gold/40 bg-gold-soft p-6 shadow-card'>
            <Award size={28} aria-hidden='true' className='text-accent' />
            <h3 className='mt-4 font-display text-heading-md text-text'>Cata con puntaje real</h3>
            <p className='mt-2 font-sans text-body-sm text-coffee-700'>Geisha 88, Bourbon 87, Typica 86. Si no lo catamos, no lo vendemos.</p>
            <Link to='/nosotros' className='mt-4 inline-flex items-center gap-1.5 font-sans text-body-sm font-semibold text-brand hover:underline'>Cómo lo tostamos <ArrowRight size={14} /></Link>
          </article>
        </div>
      </section>

      {/* Promo de la semana */}
      {promoProduct && <PromoBanner productId={promoProduct.id} endsAt={nextSunday} />}

      {/* Mas vendidos */}
      <section aria-labelledby='bestsellers-title' className='bg-bg'>
        <div className='mx-auto max-w-6xl px-5 py-12 lg:py-16'>
          <SectionHeader eyebrow={homeContent.bestsellers.eyebrow} title={homeContent.bestsellers.title} ctaTo='/tienda?orden=bestseller' ctaLabel={homeContent.bestsellers.cta} />

          <div className='grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4'>
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
            ))}
          </div>
        </div>
      </section>

      {/* Suscripcion */}
      <section aria-labelledby='subscription-title' className='relative overflow-hidden border-y border-border bg-coffee-900 text-brand-fg'>
        <div aria-hidden='true' className='pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-gold/15 blur-3xl' />
        <div aria-hidden='true' className='pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl' />
        <div className='relative mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-16'>
          <div>
            <p className='font-sans text-caption font-semibold uppercase tracking-[0.22em] text-gold-soft'>
              {homeContent.subscription.eyebrow}
            </p>
            <h2 id='subscription-title' className='mt-3 font-display text-display-md text-white'>
              {homeContent.subscription.title}
            </h2>
            <p className='mt-3 max-w-md font-sans text-body text-white/75'>
              {homeContent.subscription.body}
            </p>
            <p className='mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-sans text-caption text-white'>
              Pausa o cancela cuando quieras · Sin permanencia
            </p>
          </div>

          <ul className='grid gap-4 sm:grid-cols-2'>
            {subscriptionPlans.map((plan) => (
              <li key={plan.id} className='rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm transition-transform duration-[var(--ease-slow)] hover:-translate-y-1'>
                <p className='font-sans text-body font-semibold text-white'>{plan.name}</p>
                <p className='mt-1 font-sans text-price-lg font-semibold text-gold-soft tabular-nums'>
                  {formatPrice(plan.price)}
                  <span className='ml-1 font-sans text-caption font-normal text-white/70'>
                    / envío
                  </span>
                </p>
                <ul className='mt-3 space-y-1.5'>
                  {plan.includes.map((inc) => (
                    <li key={inc} className='font-sans text-caption text-white/75'>
                      · {inc}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonios */}
      <section aria-labelledby='reviews-title' className='bg-bg'>
        <div className='mx-auto max-w-6xl px-5 py-12 lg:py-16'>
          <SectionHeader eyebrow={homeContent.reviews.eyebrow} title={homeContent.reviews.title} />

          <ul className='mt-2 grid gap-4 sm:grid-cols-3'>
            {testimonials.map((t) => (
              <li key={t.id} className='card-lift rounded-2xl border border-border bg-surface p-6 shadow-card'>
                <div className='flex items-center gap-0.5' role='img' aria-label={`${t.rating} de 5 estrellas`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      aria-hidden='true'
                      className={i < t.rating ? 'fill-gold text-gold' : 'fill-surface-2 text-surface-2'}
                    />
                  ))}
                </div>
                <p className='mt-4 font-display text-body text-text'>&laquo;{t.body}&raquo;</p>
                <p className='mt-4 border-t border-border pt-3 font-sans text-caption text-muted'>
                  <span className='font-semibold text-text'>{t.author}</span> — {t.context}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductQuickView product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
