import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { brand, infoTopics, type InfoTopic } from '../lib/data';

export function InfoSheet({
  topic,
  onClose,
  onExplore,
}: {
  topic: InfoTopic | null;
  onClose: () => void;
  onExplore: (index: number) => void;
}) {
  const content = topic ? infoTopics[topic] : null;

  return (
    <AnimatePresence>
      {content && (
        <>
          <motion.div
            className="overlay-scrim overlay-scrim-heavy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="info-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={topic ?? 'Information'}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ type: 'spring', damping: 26, stiffness: 230 }}
          >
            <div className="drawer-top">
              <span className="drawer-eyebrow">{content.label}</span>
              <button className="icon-button" onClick={onClose} aria-label="Close information">
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <h2>{content.title}</h2>
            <div className="info-copy">
              {content.copy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="info-actions">
              {typeof content.target === 'number' ? (
                <button
                  className="solid-button"
                  onClick={() => onExplore(content.target as number)}
                >
                  View the collection <ArrowRight size={15} />
                </button>
              ) : (
                <a className="solid-button" href={`mailto:${brand.email}`}>
                  Write to Adhavan <ArrowUpRight size={15} />
                </a>
              )}
              <a
                className="text-button"
                href={brand.repo}
                target="_blank"
                rel="noreferrer"
              >
                Source on GitHub <ArrowUpRight size={14} />
              </a>
            </div>
            <p className="info-sign">ADHAVAN — an independent study by {brand.owner}.</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
