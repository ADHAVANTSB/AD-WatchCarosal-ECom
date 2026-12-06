import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Package, User, X } from 'lucide-react';
import { brand } from '../lib/data';

type Mode = 'welcome' | 'signin' | 'create' | 'done' | 'orders';

export function AccountPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mode, setMode] = useState<Mode>('welcome');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    if (!open) {
      setMode('welcome');
      setEmail('');
      setName('');
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="overlay-scrim overlay-scrim-heavy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="account-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Account"
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="drawer-top">
              <span className="drawer-eyebrow">
                <User size={14} strokeWidth={1.4} /> Account
              </span>
              <button className="icon-button" onClick={onClose} aria-label="Close account">
                <X size={19} strokeWidth={1.4} />
              </button>
            </div>

            {mode === 'welcome' && (
              <div className="account-body">
                <div className="account-intro">
                  <h2>Welcome back.</h2>
                  <p>
                    Sign in to keep your saved pieces and project notes in one place.
                    This is a front-end preview — no account is actually created.
                  </p>
                </div>
                <button className="solid-button" onClick={() => setMode('signin')}>
                  Sign in
                </button>
                <button className="outline-button" onClick={() => setMode('create')}>
                  Create account
                </button>
                <button className="account-status" onClick={() => setMode('orders')}>
                  <Package size={15} strokeWidth={1.4} /> Order status
                  <ArrowRight size={14} />
                </button>
                <a
                  className="account-github"
                  href={brand.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View the maker on GitHub <ArrowUpRight size={14} />
                </a>
              </div>
            )}

            {(mode === 'signin' || mode === 'create') && (
              <form
                className="account-body"
                onSubmit={(event) => {
                  event.preventDefault();
                  setMode('done');
                }}
              >
                <div className="account-intro">
                  <h2>{mode === 'signin' ? 'Sign in.' : 'Create an account.'}</h2>
                  <p>
                    {mode === 'signin'
                      ? 'Use any email to preview the signed-in state.'
                      : 'A name and email are enough for this demonstration.'}
                  </p>
                </div>
                {mode === 'create' && (
                  <label className="field">
                    <span>Name</span>
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      placeholder="Adhavan"
                      required
                    />
                  </label>
                )}
                <label className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label className="field">
                  <span>Password</span>
                  <input
                    type="password"
                    autoComplete="current-password"
                    placeholder="Not stored"
                    minLength={1}
                    required
                  />
                </label>
                <button className="solid-button" type="submit">
                  Continue
                </button>
                <button className="text-button" type="button" onClick={() => setMode('welcome')}>
                  Back
                </button>
                <p className="fine-print">
                  Demonstration only. Nothing is sent or saved. Do not enter a real
                  password.
                </p>
              </form>
            )}

            {mode === 'done' && (
              <div className="account-body">
                <div className="checkout-mark">
                  <User size={24} strokeWidth={1.3} />
                </div>
                <div className="account-intro">
                  <h2>{name ? `Hello, ${name}.` : 'You are signed in.'}</h2>
                  <p>
                    This preview state lives in the page only. It resets when you reload
                    or close the panel.
                  </p>
                </div>
                <button className="solid-button" onClick={() => setMode('orders')}>
                  View order status
                </button>
                <button className="text-button" onClick={() => setMode('welcome')}>
                  Sign out
                </button>
              </div>
            )}

            {mode === 'orders' && (
              <div className="account-body account-orders">
                <div className="checkout-mark">
                  <Package size={24} strokeWidth={1.3} />
                </div>
                <h2>No orders yet.</h2>
                <p>
                  ADHAVAN is a design showcase. Real checkout, accounts and delivery
                  tracking need a backend and are outside the scope of a static GitHub
                  Pages site.
                </p>
                <button className="solid-button" onClick={() => setMode('welcome')}>
                  Back to account
                </button>
                <button className="text-button" onClick={onClose}>
                  Keep exploring
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
