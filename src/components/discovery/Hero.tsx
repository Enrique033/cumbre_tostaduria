import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { homeContent } from '@/data/content';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/format';

const HIGHLIGHTS = [
  { value: '5', label: 'regiones' },
  { value: '83+', label: 'puntos SCA' },
  { value: '2×', label: 'tuestes por semana' },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const featured =
    products.find((p) => p.badges.includes('destacado')) ?? products[0];

  const featuredVariant =
    featured?.variants.find((v) => v.stock > 0) ?? featured?.variants[0];

  return (
    <motion.section
      aria-labelledby="hero-title"
      className="hero-grain relative overflow-hidden border-b border-border bg-[#f3efe4]"
      initial={reduceMotion ? false : 'hidden'}
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
    >
      <div aria-hidden="true" className="hero-ring pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[43%] top-0 hidden h-full w-px bg-border/60 lg:block" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:py-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12 lg:py-14">
        
        <motion.div
          className="max-w-xl"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1.5 font-sans text-caption font-semibold uppercase tracking-[0.16em] text-brand shadow-xs backdrop-blur">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {homeContent.hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-5 max-w-[12ch] font-display text-[clamp(3.1rem,7vw,5.25rem)] leading-[0.92] tracking-[-0.035em] text-text"
          >
            {homeContent.hero.title}
            <br />
            <span className="italic text-accent">{homeContent.hero.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-lg font-sans text-body text-muted">
            {homeContent.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/tienda?categoria=cafe">
              <Button size="lg" trailingIcon={<ArrowRight size={16} />}>
                {homeContent.hero.primaryCta}
              </Button>
            </Link>
            <Link to="/nosotros">
              <Button size="lg" variant="ghost">
                {homeContent.hero.secondaryCta}
              </Button>
            </Link>
          </div>

          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-display text-heading-md text-brand tabular-nums">
                    {item.value}
                  </span>
                  <span className="mt-0.5 block font-sans text-caption text-muted">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative"
          variants={{
            hidden: { opacity: 0, scale: 0.985 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <div aria-hidden="true" className="absolute -left-6 -top-6 hidden h-28 w-28 rounded-2xl border border-gold/40 bg-gold-soft/70 backdrop-blur lg:block" />
          <picture>
            <source
              media="(min-width: 640px)"
              srcSet="/img/editorial/hero-desktop.jpg"
            />
            <Image
              src="/img/editorial/hero-mobile.jpg"
              alt="Café CUMBRE preparado con filtro de papel"
              width={960}
              height={1200}
              priority
              fallbackLabel="Café de especialidad CUMBRE"
              className="relative aspect-[4/5] w-full rounded-2xl border border-border object-cover shadow-lift lg:aspect-[5/6]"
            />
          </picture>

          <p className="absolute -right-2 top-5 hidden rotate-6 items-center gap-1.5 rounded-full bg-coffee-900 px-3 py-1.5 font-sans text-caption font-semibold uppercase tracking-[0.14em] text-gold-soft shadow-lg sm:inline-flex">
            Tostado esta semana
          </p>

          {featured && featuredVariant && (
            <Link
              to={`/producto/${featured.slug}`}
              className="group absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl border border-white/40 bg-coffee-900/92 p-3 text-brand-fg shadow-lift backdrop-blur-md transition-transform duration-[var(--ease-slow)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:left-6 sm:right-auto sm:max-w-xs"
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white/10 ring-1 ring-white/25">
                <Image
                  src={featured.images[0]?.src}
                  alt={featured.images[0]?.alt ?? featured.name}
                  width={48}
                  height={48}
                  fallbackLabel={featured.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-sans text-caption uppercase tracking-[0.15em] text-gold-soft/90">
                  Lote de la semana
                </p>
                <p className="truncate font-sans text-body-sm font-medium text-white">
                  {featured.name}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-sans text-caption text-white/75">
                  <Star
                    size={11}
                    aria-hidden="true"
                    className="fill-gold text-gold"
                  />
                  <span className="tabular-nums">
                    {featured.rating.toFixed(1)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums font-semibold text-white">
                    {formatPrice(featuredVariant.price)}
                  </span>
                </p>
              </div>

              <ArrowRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-gold-soft transition-transform duration-[var(--ease-base)] group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
