import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronRight, X } from 'lucide-react';
import { brand, infoTopics, type InfoTopic } from '../lib/data';

export function MenuDrawer({
  open,
  audience,
  onAudience,
  onClose,
  onInfo,
}: {
  open: boolean;
  audience: 'Men' | 'Women';
  onAudience: (audience: 'Men' | 'Women') => void;
  onClose: () => void;
  onInfo: (topic: InfoTopic) => void;
}) {
  const topics = Object.keys(infoTopics) as InfoTopic[];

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
            className="drawer drawer-left"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 200 }}
          >
            <div className="drawer-top">
              <span className="drawer-eyebrow">Navigation</span>
              <button className="icon-button" onClick={onClose} aria-label="Close menu">
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <div className="drawer-brand">
              <button onClick={() => onInfo('Collections')}>{brand.name}</button>
              <p>Independent watch gallery · Est. 2026</p>
            </div>

            <div className="audience-switch" role="group" aria-label="Audience">
              {(['Men', 'Women'] as const).map((item) => (
                <button
                  key={item}
                  className={audience === item ? 'is-active' : ''}
                  onClick={() => onAudience(item)}
                >
                  {item}
                </button>
              ))}
              <span>All pieces are unisex</span>
            </div>

            <nav className="drawer-nav" aria-label="Sections">
              {topics.map((topic, index) => (
                <motion.button
                  key={topic}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.045 }}
                  onClick={() => onInfo(topic)}
                >
                  <span className="drawer-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="drawer-link">{topic}</span>
                  <ChevronRight size={18} strokeWidth={1.2} />
                </motion.button>
              ))}
            </nav>

            <div className="drawer-foot">
              <a href={brand.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={`mailto:${brand.email}`}>Contact</a>
              <p>
                © {new Date().getFullYear()} ADHAVAN Studio. Designed and built by{' '}
                {brand.owner}.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
