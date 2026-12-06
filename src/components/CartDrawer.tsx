import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Trash2, X } from 'lucide-react';
import { products } from '../lib/data';
import type { CartLine } from '../lib/useCart';

type DetailedLine = CartLine & { product: (typeof products)[number] };

export function CartDrawer({
  open,
  lines,
  total,
  format,
  onClose,
  onRemove,
  onClear,
  onExplore,
}: {
  open: boolean;
  lines: DetailedLine[];
  total: number;
  format: (usd: number) => string;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onExplore: () => void;
}) {
  const [stage, setStage] = useState<'cart' | 'checkout'>('cart');

  useEffect(() => {
    if (!open) setStage('cart');
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="overlay-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="drawer drawer-right"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 200 }}
          >
            <div className="drawer-top">
              <span className="drawer-eyebrow">
                {stage === 'cart' ? 'Your cart' : 'Checkout preview'}
              </span>
              <button className="icon-button" onClick={onClose} aria-label="Close cart">
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            {stage === 'cart' ? (
              <>
                <div className="cart-heading">
                  <h2>
                    {lines.length === 0
                      ? 'Nothing selected.'
                      : `${lines.reduce((sum, line) => sum + line.quantity, 0)} ${
                          lines.reduce((sum, line) => sum + line.quantity, 0) === 1
                            ? 'piece'
                            : 'pieces'
                        }.`}
                  </h2>
                  <p>Complimentary presentation box with every gallery piece.</p>
                </div>

                <div className="cart-list">
                  {lines.length === 0 ? (
                    <div className="cart-empty">
                      <span>00</span>
                      <p>Your cart is empty</p>
                      <button onClick={onExplore}>
                        Explore the collection <ArrowRight size={14} />
                      </button>
                    </div>
                  ) : (
                    lines.map((line) => (
                      <div className="cart-line" key={line.productId}>
                        <span
                          className="cart-swatch"
                          style={{ backgroundColor: line.product.colors.circle }}
                        >
                          <i style={{ borderColor: line.product.colors.accent }} />
                        </span>
                        <div>
                          <h3>{line.product.name}</h3>
                          <p>{line.product.material}</p>
                          <span>{format(line.product.price)}</span>
                          <em>Qty {line.quantity}</em>
                        </div>
                        <button
                          onClick={() => onRemove(line.productId)}
                          aria-label={`Remove ${line.product.name}`}
                        >
                          <Trash2 size={17} strokeWidth={1.4} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {lines.length > 0 && (
                  <div className="cart-foot">
                    <div className="cart-total">
                      <span>Total estimate</span>
                      <strong>{format(total)}</strong>
                    </div>
                    <button className="solid-button" onClick={() => setStage('checkout')}>
                      Proceed to checkout
                    </button>
                    <p className="fine-print">
                      Taxes and shipping are estimated. This gallery is a design
                      showcase and does not process real payments.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="checkout-preview">
                <div className="checkout-mark">
                  <Check size={26} strokeWidth={1.3} />
                </div>
                <h2>You are almost there.</h2>
                <p>
                  This is the end of the front-end experience. Payment processing,
                  inventory and order fulfilment are intentionally not connected to
                  this public GitHub Pages build.
                </p>
                <div className="cart-total">
                  <span>Order estimate</span>
                  <strong>{format(total)}</strong>
                </div>
                <button
                  className="solid-button"
                  onClick={() => {
                    onClear();
                    setStage('cart');
                  }}
                >
                  Clear demo cart
                </button>
                <button className="text-button" onClick={() => setStage('cart')}>
                  Back to cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
