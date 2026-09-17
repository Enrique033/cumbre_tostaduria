import { useId } from 'react';

export type SocialBrand = 'instagram' | 'facebook' | 'tiktok';

/** Iconos decorativos: el enlace contenedor proporciona el nombre accesible. */
export function SocialBrandIcon({ brand }: { brand: SocialBrand }) {
  const gradientId = useId();

  if (brand === 'instagram') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FCAF45" />
            <stop offset="0.35" stopColor="#E4405F" />
            <stop offset="0.7" stopColor="#C13584" />
            <stop offset="1" stopColor="#833AB4" />
          </linearGradient>
        </defs>
        <rect width="24" height="24" rx="7" fill={`url(#${gradientId})`} />
        <rect x="5" y="5" width="14" height="14" rx="4.5" stroke="white" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.4" stroke="white" strokeWidth="1.8" />
        <circle cx="16.6" cy="7.5" r="1.1" fill="white" />
      </svg>
    );
  }

  if (brand === 'facebook') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect width="24" height="24" rx="7" fill="#1877F2" />
        <path fill="white" d="M13.8 24v-9.3h3.1l.5-3.6h-3.6V8.8c0-1 .3-1.8 1.8-1.8h1.9V3.8c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.9v2.5H7v3.6h3V24z" />
      </svg>
    );
  }

  const note = 'M14 4h3c.2 2.3 1.5 3.6 3.6 3.9v3a8 8 0 0 1-3.6-1.1v6a5.7 5.7 0 1 1-5-5.6v3.1a2.6 2.6 0 1 0 2 2.5V4z';
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="7" fill="#080808" />
      <g transform="translate(1 0) scale(.92)">
        <path d={note} fill="#25F4EE" transform="translate(-.8 -.4)" />
        <path d={note} fill="#FE2C55" transform="translate(.8 .5)" />
        <path d={note} fill="white" />
      </g>
    </svg>
  );
}
