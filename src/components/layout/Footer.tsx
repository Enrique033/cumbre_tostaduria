import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowUp, ArrowUpRight, Coffee } from 'lucide-react';
import { SocialBrandIcon, type SocialBrand } from './SocialBrandIcon';
import { cn } from '@/lib/cn';
import { categories } from '@/data/categories';
import { routes } from '@/lib/routes';
import { PaymentBrandBadges } from '@/components/legal/PaymentBrandBadges';
import { CONFIG } from '@/lib/config';

const HELP_LINKS = [
  { label: 'Envíos y entregas', to: '/ayuda#envios' },
  { label: 'Devoluciones', to: '/ayuda#devoluciones' },
  { label: 'Métodos de pago', to: '/ayuda#pagos' },
  { label: 'Preguntas frecuentes', to: '/ayuda' },
  { label: 'Contacto', to: '/ayuda#contacto' },
];

const BRAND_LINKS = [
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Cómo lo tostamos', to: '/nosotros#tueste' },
  { label: 'Nuestros orígenes', to: '/nosotros#origenes' },
  { label: 'Sobre la suscripción', to: '/ayuda#suscripcion' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const submitNewsletter = () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterMessage('Ingresa un correo válido.');
      return;
    }
    if (!CONFIG.newsletterEndpoint) {
      setNewsletterMessage('El formulario necesita conectar un proveedor de newsletters. No se ha enviado ni guardado tu correo.');
      return;
    }
    fetch(CONFIG.newsletterEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim() }),
    })
      .then((response) => {
        if (!response.ok) throw new Error('newsletter_request_failed');
        setEmail('');
        setNewsletterMessage('Listo. Tu correo quedó registrado.');
      })
      .catch(() => {
        setNewsletterMessage('No pudimos completar el registro. Inténtalo nuevamente.');
      });
  };

  return (
    <footer
      role="contentinfo"
      className="border-t border-border bg-[#f3efe5]">
      <div className="relative overflow-hidden bg-coffee-900 text-brand-fg">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold text-coffee-900 shadow-lg">
              <Coffee size={24} aria-hidden="true" />
            </span>
            <div>
              <p className="font-sans text-caption font-semibold uppercase tracking-[0.18em] text-gold-soft">Origen peruano · Tueste en Lima · 32 productos</p>
              <h2 className="mt-2 font-display text-2xl text-white sm:text-3xl">Una buena taza empieza aquí.</h2>
            </div>
          </div>
          <Link to={routes.catalog()} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-3 self-start rounded-full border border-gold/50 bg-gold-soft px-6 py-3 font-sans text-body-sm font-semibold text-coffee-900 transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-auto">
            Encuentra tu café <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      
      <div className="mx-auto max-w-6xl px-5 py-10 lg:py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link
              to="/"
              className="font-display text-heading-md text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
            >
              CUMBRE
            </Link>

            <p className="mt-4 font-sans text-body-sm text-muted">
              Tostaduría de café de especialidad. Microlotes peruanos tostados
              en Lima dos veces por semana.
            </p>

            <ul className="mt-6 space-y-2">
              <li>
                <a
                  href="mailto:hola@cumbre.demo"
                  className="inline-flex items-center gap-2 font-sans text-body-sm text-text hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  <Mail size={14} aria-hidden="true" className="text-muted" />
                  hola@cumbre.demo
                </a>
              </li>
              <li className="inline-flex items-center gap-2 font-sans text-body-sm text-muted">
                <MapPin size={14} aria-hidden="true" />
                Lima, Perú
              </li>
            </ul>

            <nav aria-label="Redes sociales" className="mt-6">
              <ul className="flex items-center gap-3">
                {([
                  { brand: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/' },
                  { brand: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/' },
                  { brand: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/' },
                ] satisfies { brand: SocialBrand; name: string; href: string }[]).map((social) => (
                  <li key={social.brand}>
                    <SocialLink href={social.href} label={`${social.name} (abre en otra pestaña)`}>
                      <SocialBrandIcon brand={social.brand} />
                    </SocialLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <FooterColumn title="Tienda">
            {categories.map((cat) => (
              <FooterLink key={cat.id} to={`/tienda?categoria=${cat.id}`}>
                {cat.name}
              </FooterLink>
            ))}
            <FooterLink to="/tienda">Ver todo</FooterLink>
          </FooterColumn>

          <FooterColumn title="Ayuda">
            {HELP_LINKS.map((link) => (
              <FooterLink key={link.label} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Marca">
            {BRAND_LINKS.map((link) => (
              <FooterLink key={link.label} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>

        <section aria-labelledby="newsletter-title" className="mt-10 border-t border-border pt-8">
          <div className="grid gap-5 sm:grid-cols-[1fr_420px] sm:items-end">
            <div>
              <p className="font-sans text-caption font-semibold uppercase tracking-[0.18em] text-accent">Desde la tostaduría</p>
              <h2 id="newsletter-title" className="mt-2 font-display text-3xl text-text">
                Un poco de café en tu bandeja de entrada.
              </h2>
            </div>
            <div>
              <div className="flex border-b border-border-2 focus-within:border-brand">
                <label htmlFor="newsletter-email" className="sr-only">Correo de novedades</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      submitNewsletter();
                    }
                  }}
                  placeholder="tu@correo.com"
                  className="min-h-11 min-w-0 flex-1 bg-transparent px-0 py-2 font-sans text-body-sm outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  onClick={submitNewsletter}
                  className="min-h-11 shrink-0 px-3 font-sans text-body-sm font-semibold text-brand hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Avisarme
                </button>
              </div>
              {newsletterMessage && (
                <p role="status" className="mt-2 font-sans text-caption text-muted">
                  {newsletterMessage}
                </p>
              )}
            </div>
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 font-sans text-caption font-medium uppercase tracking-[0.15em] text-muted">
              Métodos de pago
            </p>
            <PaymentBrandBadges />
          </div>
          <a href="#root" className="inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-border bg-surface px-4 text-body-sm text-brand transition-colors hover:border-brand sm:self-auto">
            Volver arriba <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-caption text-muted">
            © {year} CUMBRE Tostaduría.
          </p>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <FooterLink to={routes.privacy()} small>
                Privacidad
              </FooterLink>
            </li>
            <li>
              <FooterLink to={routes.terms()} small>
                Términos
              </FooterLink>
            </li>
            <li>
              <FooterLink to={routes.cookies()} small>
                Cookies
              </FooterLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  children: React.ReactNode;
}

function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <nav aria-label={`${title} en el pie de página`}>
      <h2 className="mb-3 font-sans text-caption font-semibold uppercase tracking-[0.15em] text-brand">
        {title}
      </h2>
      <ul className="space-y-1">{children}</ul>
    </nav>
  );
}

interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
  small?: boolean;
}

function FooterLink({ to, children, small = false }: FooterLinkProps) {
  const link = (
    <Link
      to={to}
      className={cn(
        'font-sans text-text hover:text-brand',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm',
        small ? 'text-caption text-muted' : 'text-body-sm',
      )}
    >
      {children}
    </Link>
  );

  if (small) {
    return link;
  }

  return (
    <li>{link}</li>
  );
}

interface SocialLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-md',
        'border border-border bg-bg text-text',
        'transition-colors duration-[var(--ease-fast)]',
        'hover:border-border-2 hover:bg-surface-2',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
      )}
    >
      {children}
    </a>
  );
}
