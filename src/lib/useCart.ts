import { useEffect, useMemo, useState } from 'react';
import { products } from './data';

export type CartLine = { productId: string; quantity: number };

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add = (productId: string) => {
    setLines((current) => {
      const found = current.find((line) => line.productId === productId);
      if (found) {
        return current.map((line) =>
          line.productId === productId
            ? { ...line, quantity: line.quantity + 1 }
            : line,
        );
      }
      return [...current, { productId, quantity: 1 }];
    });
  };

  const remove = (productId: string) => {
    setLines((current) => current.filter((line) => line.productId !== productId));
  };

  const clear = () => setLines([]);

  const detailed = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? [{ ...line, product }] : [];
      }),
    [lines],
  );

  const count = detailed.reduce((sum, line) => sum + line.quantity, 0);
  const total = detailed.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  );

  return { lines: detailed, add, remove, clear, count, total };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const handle = () => setReduced(query.matches);
    query.addEventListener('change', handle);
    return () => query.removeEventListener('change', handle);
  }, []);
  return reduced;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}
