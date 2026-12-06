import { useEffect, useMemo, useState } from 'react';

type Pricing = {
  currency: string;
  rate: number;
  locale: string;
};

const fallback: Pricing = { currency: 'USD', rate: 1, locale: 'en-US' };

let current: Pricing = fallback;
let started = false;
let listeners = new Set<() => void>();

function publish(next: Pricing) {
  current = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4500);

  (async () => {
    try {
      const locale = navigator.language || 'en-US';
      const ip = await fetch('https://ipapi.co/currency/', {
        signal: controller.signal,
      }).then((r) => (r.ok ? r.json() : null));
      const currency = typeof ip?.currency === 'string' ? ip.currency : 'USD';
      if (currency === 'USD') {
        publish({ currency, rate: 1, locale });
        return;
      }
      const rates = await fetch('https://open.er-api.com/v6/latest/USD', {
        signal: controller.signal,
      }).then((r) => (r.ok ? r.json() : null));
      const rate = Number(rates?.rates?.[currency]);
      publish({
        currency,
        rate: Number.isFinite(rate) && rate > 0 ? rate : 1,
        locale,
      });
    } catch {
      publish({ ...fallback, locale: navigator.language || 'en-US' });
    } finally {
      window.clearTimeout(timer);
    }
  })();
}

export function usePricing() {
  const [pricing, setPricing] = useState<Pricing>(current);

  useEffect(() => {
    load();
    const listener = () => setPricing(current);
    listeners.add(listener);
    listener();
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(pricing.locale, {
        style: 'currency',
        currency: pricing.currency,
        maximumFractionDigits: 0,
      }),
    [pricing.currency, pricing.locale],
  );

  return {
    currency: pricing.currency,
    format: (usd: number) => formatter.format(Math.round(usd * pricing.rate)),
  };
}
