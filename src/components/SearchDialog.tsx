import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { products } from '../lib/data';

export function SearchDialog({
  open,
  format,
  onClose,
  onSelect,
}: {
  open: boolean;
  format: (usd: number) => string;
  onClose: () => void;
  onSelect: (index: number) => void;
}) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => input.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [open]);

  const needle = query.trim().toLowerCase();
  const filtered = needle
    ? products.filter((product) =>
        [
          product.name,
          product.tagline,
          product.material,
          product.collection,
          product.description,
        ]
          .join(' ')
          .toLowerCase()
          .includes(needle),
      )
    : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Search the collection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="search-shell">
            <div className="drawer-top">
              <span className="drawer-eyebrow">Find a piece</span>
              <button className="icon-button" onClick={onClose} aria-label="Close search">
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <div className="search-field">
              <Search size={27} strokeWidth={1.2} />
              <input
                ref={input}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && filtered[0]) {
                    onSelect(products.findIndex((item) => item.id === filtered[0].id));
                  }
                }}
                placeholder="Search collections…"
                aria-label="Search collections"
              />
              {query && (
                <button onClick={() => setQuery('')} aria-label="Clear search">
                  Clear
                </button>
              )}
            </div>

            <div className="search-results" aria-live="polite">
              {!needle && (
                <p className="search-hint">
                  Start typing to search five pieces. Try “titanium”, “noir” or
                  “sport”.
                </p>
              )}
              {needle && filtered.length === 0 && (
                <p className="search-empty">No results found for “{query}”.</p>
              )}
              {filtered.map((product, index) => (
                <motion.button
                  key={product.id}
                  className="search-result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() =>
                    onSelect(products.findIndex((item) => item.id === product.id))
                  }
                >
                  <span
                    className="search-swatch"
                    style={{ backgroundColor: product.colors.circle }}
                  >
                    <i style={{ borderColor: product.colors.accent }} />
                  </span>
                  <span className="search-result-copy">
                    <strong>{product.name}</strong>
                    <em>
                      {product.collection} · {product.material}
                    </em>
                  </span>
                  <span className="search-price">{format(product.price)}</span>
                  <ArrowUpRight size={19} strokeWidth={1.2} />
                </motion.button>
              ))}
            </div>

            <div className="search-foot">
              <span>Press enter to open the first result</span>
              <span>Esc to close</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
