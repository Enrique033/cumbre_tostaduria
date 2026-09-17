import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

interface CountdownTimerProps {
  /** Fecha objetivo ISO o timestamp. */
  target: string | number | Date;
  className?: string;
  /** Etiqueta visible arriba del contador. */
  label?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function diff(target: number): TimeLeft {
  const delta = target - Date.now();

  if (delta <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }

  const s = Math.floor(delta / 1000);

  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    finished: false,
  };
}

export function CountdownTimer({ target, className, label }: CountdownTimerProps) {
  const targetMs = new Date(target).getTime();

  const [left, setLeft] = useState<TimeLeft>(() => diff(targetMs));
  // Texto para lectores de pantalla, actualizado cada minuto.
  const [a11yText, setA11yText] = useState<string>('');

  useEffect(() => {
    const id = window.setInterval(() => {
      setLeft(diff(targetMs));
    }, 1000);

    return () => window.clearInterval(id);
  }, [targetMs]);

  // Actualiza el texto accesible sólo cuando cambia el minuto (o termina).
  useEffect(() => {
    if (left.finished) {
      setA11yText('La promoción ha terminado.');
      return;
    }
    if (left.days > 0) {
      setA11yText(
        `Termina en ${left.days} ${left.days === 1 ? 'día' : 'días'} y ${left.hours} ${left.hours === 1 ? 'hora' : 'horas'}.`,
      );
    } else {
      setA11yText(
        `Termina en ${left.hours} ${left.hours === 1 ? 'hora' : 'horas'} y ${left.minutes} minutos.`,
      );
    }
  }, [
    left.finished,
    left.days,
    left.hours,
    left.minutes,
  ]);

  if (left.finished) {
    return (
      <div className={cn('text-center', className)}>
        <p className="font-sans text-caption uppercase tracking-wide text-muted">
          Promoción finalizada
        </p>
      </div>
    );
  }

  return (
    <div className={cn('text-center', className)}>
      {label && (
        <p className="mb-2 font-sans text-caption uppercase tracking-[0.15em] text-muted">
          {label}
        </p>
      )}

      <div
        role="timer"
        aria-live="off"
        className="inline-flex items-baseline gap-2 font-sans font-semibold text-text tabular-nums"
      >
        {left.days > 0 && (
          <>
            <Unit value={left.days} label="d" />
            <Separator />
          </>
        )}
        <Unit value={left.hours} label="h" pad />
        <Separator />
        <Unit value={left.minutes} label="m" pad />
        <Separator />
        <Unit value={left.seconds} label="s" pad />
      </div>

      {/* Sólo para lectores de pantalla */}
      <span className="sr-only" aria-live="polite">
        {a11yText}
      </span>
    </div>
  );
}

/* ---------- Helpers locales ---------- */

function Unit({
  value,
  label,
  pad = false,
}: {
  value: number;
  label: string;
  pad?: boolean;
}) {
  return (
    <span className="inline-flex items-baseline gap-0.5">
      <span className="text-heading-md">{pad ? String(value).padStart(2, '0') : value}</span>
      <span className="text-caption text-muted">{label}</span>
    </span>
  );
}

function Separator() {
  return (
    <span aria-hidden="true" className="text-muted">
      :
    </span>
  );
}