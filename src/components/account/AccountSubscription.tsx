import { useMemo, useState } from 'react';
import { subscriptionPlans } from '@/data/subscription';
import {
  SUBSCRIPTION_FREQUENCIES,
  activateSubscription,
  cancelSubscription,
  setSubscriptionPaused,
  subscriptionCoffeeOptions,
} from '@/lib/accountService';
import { readSubscription } from '@/lib/auth';
import { formatLongDate, formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { Radio } from '@/components/ui/Radio';
import { Select } from '@/components/ui/Select';
import type { SubscriptionFrequency, SubscriptionRecord } from '@/types/auth';

interface AccountSubscriptionProps {
  userId: string;
}
export function AccountSubscription({ userId }: AccountSubscriptionProps) {
  const coffeeOptions = useMemo(() => subscriptionCoffeeOptions(), []);
  const [subscription, setSubscription] = useState<SubscriptionRecord | null>(() =>
    readSubscription(userId),
  );
  const [planId, setPlanId] = useState(
    subscription?.planId ?? subscriptionPlans[0]?.id ?? '',
  );
  const [frequency, setFrequency] = useState<SubscriptionFrequency>(
    subscription?.frequency ?? 'mensual',
  );
  const [coffeeSlug, setCoffeeSlug] = useState(subscription?.coffeeSlug ?? 'sorpresa');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const activePlan = subscriptionPlans.find(
    (plan) => plan.id === (subscription?.planId ?? planId),
  );
  const activeCoffee = coffeeOptions.find(
    (option) => option.value === subscription?.coffeeSlug,
  );

  const handleActivate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage('');
    try {
      const wasActive = subscription !== null && subscription.status !== 'cancelada';
      const next = activateSubscription(userId, { planId, frequency, coffeeSlug });
      setSubscription(next);
      setMessage(
        wasActive
          ? 'Suscripción de prueba actualizada. No se genera ningún cobro.'
          : 'Suscripción de prueba activada. No se genera ningún cobro.',
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo guardar.');
    } finally {
      setBusy(false);
    }
  };

  const handlePause = (paused: boolean) => {
    setBusy(true);
    setMessage('');
    try {
      setSubscription(setSubscriptionPaused(userId, paused));
      setMessage(paused ? 'Suscripción en pausa.' : 'Suscripción reanudada.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo actualizar.');
    } finally {
      setBusy(false);
    }
  };

  const handleCancel = () => {
    if (!window.confirm('¿Cancelar la suscripción de prueba? Podrás activar otra.')) return;
    setBusy(true);
    setMessage('');
    try {
      setSubscription(cancelSubscription(userId));
      setMessage('Suscripción cancelada. Todo queda guardado en este navegador.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo cancelar.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="account-subscription-title" className="space-y-6">
      <header>
        <p className="text-caption uppercase tracking-[0.2em] text-muted">Suscripción</p>
        <h2 id="account-subscription-title" className="mt-2 font-display text-heading-md text-text">
          Recibe tu café cada mes
        </h2>
        <p className="mt-2 text-body text-muted">
          Elige origen o déjanos elegir por ti. Pausa o cancela cuando quieras.
        </p>
      </header>
      {subscription && subscription.status !== 'cancelada' && (
        <div className="rounded-xl border border-brand/40 bg-brand/5 p-5">
          <p className="text-caption uppercase tracking-[0.2em] text-brand">
            Tu suscripción de prueba · {subscription.status}
          </p>
          <p className="mt-2 text-body font-semibold text-text">
            {activePlan?.name} ·{' '}
            {subscription.frequency === 'mensual' ? 'Mensual' : 'Quincenal'}
          </p>
          <p className="mt-1 text-body-sm text-muted">
            Café: {activeCoffee?.label ?? subscription.coffeeSlug} · Actualizada el{' '}
            {formatLongDate(subscription.updatedAt)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {subscription.status === 'activa' ? (
              <Button variant="secondary" size="sm" disabled={busy} onClick={() => handlePause(true)}>
                Pausar
              </Button>
            ) : (
              <Button variant="secondary" size="sm" disabled={busy} onClick={() => handlePause(false)}>
                Reanudar
              </Button>
            )}
            <Button variant="ghost" size="sm" disabled={busy} onClick={handleCancel}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      {subscription?.status === 'cancelada' && (
        <p className="rounded-md border border-border bg-surface-2/50 p-4 text-body-sm text-muted">
          Cancelaste tu suscripción de prueba el {formatLongDate(subscription.updatedAt)}. Puedes
          activar otra abajo cuando quieras.
        </p>
      )}

      <form onSubmit={handleActivate} className="space-y-5">
        <fieldset>
          <legend className="mb-2 font-sans text-body-sm font-medium text-text">
            {subscription && subscription.status !== 'cancelada'
              ? 'Cambiar plan de prueba'
              : 'Elige tu plan de prueba'}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {subscriptionPlans.map((plan) => (
              <label
                key={plan.id}
                className={`cursor-pointer rounded-xl border p-4 transition-colors sm:p-5 ${
                  planId === plan.id
                    ? 'border-brand bg-brand/5 ring-1 ring-brand'
                    : 'border-border bg-surface-2/40 hover:border-border-2'
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block text-body font-semibold text-text">{plan.name}</span>
                    <span className="mt-0.5 block text-caption text-muted">{plan.cadence}</span>
                  </span>
                  <input
                    type="radio"
                    name="subscription-plan"
                    value={plan.id}
                    checked={planId === plan.id}
                    onChange={() => setPlanId(plan.id)}
                    className="mt-1 h-4 w-4 accent-[var(--color-brand)]"
                    required
                  />
                </span>
                <span className="mt-2 block text-heading-md font-semibold text-brand tabular-nums">
                  {formatPrice(plan.price)}
                  <span className="text-caption font-normal text-muted"> / envío</span>
                </span>
                <ul className="mt-3 space-y-1.5 text-body-sm text-muted">
                  {plan.includes.map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <span aria-hidden="true">·</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="font-sans text-body-sm font-medium text-text">Frecuencia</legend>
          {SUBSCRIPTION_FREQUENCIES.map((value) => (
            <Radio
              key={value}
              name="subscription-frequency"
              value={value}
              label={value === 'mensual' ? 'Mensual · un envío al mes' : 'Quincenal · cada dos semanas'}
              checked={frequency === value}
              onChange={() => setFrequency(value)}
            />
          ))}
        </fieldset>

        <Select
          label="Café de tu suscripción"
          hint="«Sorpresa del tostador» rota entre los microlotes disponibles."
          name="subscription-coffee"
          value={coffeeSlug}
          onChange={(event) => setCoffeeSlug(event.target.value)}
          options={coffeeOptions}
          required
        />

        <Button type="submit" disabled={busy}>
          {subscription && subscription.status !== 'cancelada'
            ? 'Guardar cambios de prueba'
            : 'Activar suscripción de prueba'}
        </Button>
      </form>

      <p role="status" className="text-body-sm text-muted">
        {message}
      </p>
      <p className="rounded-md border border-border p-3 text-caption text-muted">
        Demostración local: no se generan cobros, envíos ni correos. Todo se guarda solo en este
        navegador.
      </p>
    </section>
  );
}
