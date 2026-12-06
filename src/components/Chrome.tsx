import { useEffect, useRef, type CSSProperties } from 'react';
import { Search, ShoppingCart, User } from 'lucide-react';
import { brand, products } from '../lib/data';
import { watchState } from '../lib/watchState';

type Panel = 'cart' | 'menu' | 'search' | 'account';

type ChromeProps = {
  activeIndex: number;
  cartCount: number;
  audience: 'Men' | 'Women';
  onNavigate: (index: number) => void;
  onAdd: (index: number) => void;
  onOpenPanel: (panel: Panel) => void;
  format: (usd: number) => string;
};

export function Chrome({
  activeIndex,
  cartCount,
  audience,
  onNavigate,
  onAdd,
  onOpenPanel,
  format,
}: ChromeProps) {
  const backdrop = useRef<HTMLDivElement>(null);
  const leftCircle = useRef<HTMLDivElement>(null);
  const rightCircle = useRef<HTMLDivElement>(null);
  const slides = useRef<Array<HTMLElement | null>>([]);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      if (backdrop.current) {
        backdrop.current.style.backgroundColor =
          watchState.colors.backdrop.getStyle();
      }
      if (leftCircle.current) {
        leftCircle.current.style.backgroundColor =
          watchState.colors.backdrop.getStyle();
      }
      if (rightCircle.current) {
        rightCircle.current.style.backgroundColor =
          watchState.colors.backdrop.getStyle();
      }

      const progress = watchState.progress * (products.length - 1);
      slides.current.forEach((slide, index) => {
        if (!slide) return;
        const distance = index - progress;
        const gap = Math.abs(distance);
        const eased = gap < 0.4 ? Math.sin((1 - gap / 0.4) * (Math.PI / 2)) : 0;
        slide.style.opacity = String(eased);
        slide.style.transform = `translate3d(0, ${distance * 60}px, 0)`;
        slide.style.pointerEvents = eased > 0.8 ? 'auto' : 'none';
        slide.style.visibility = eased > 0 ? 'visible' : 'hidden';
        slide.setAttribute('aria-hidden', String(eased < 0.05));
      });

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const move = (event: PointerEvent) => {
      if (!cursor.current) return;
      cursor.current.style.transform = `translate3d(${event.clientX - 180}px, ${
        event.clientY - 180
      }px, 0)`;
    };
    if (fine.matches) window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <>
      <div className="stage-backdrop" ref={backdrop} />
      <div className="stage-panel" />
      <div className="noise" />
      <div className="orb orb-left" ref={leftCircle} />
      <div className="orb orb-right" ref={rightCircle} />

      <div className="chrome">
        <header className="header">
          <div className="header-left">
            <button
              className="menu-button"
              aria-label="Open menu"
              onClick={() => onOpenPanel('menu')}
            >
              <span />
              <span />
              <span />
            </button>
            <button
              className="wordmark"
              onClick={() => onNavigate(0)}
              aria-label="ADHAVAN home"
            >
              {brand.name}
            </button>
          </div>

          <nav className="audience-nav" aria-label="Collections">
            {(['Men', 'Women'] as const).map((item) => (
              <button
                key={item}
                className={audience === item ? 'is-active' : ''}
                onClick={() => onOpenPanel('menu')}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              aria-label="Search the collection"
              onClick={() => onOpenPanel('search')}
            >
              <Search strokeWidth={1.4} />
            </button>
            <button
              aria-label="Open account"
              onClick={() => onOpenPanel('account')}
            >
              <User strokeWidth={1.4} />
            </button>
            <button
              className="cart-button"
              aria-label={`Cart, ${cartCount} items`}
              onClick={() => onOpenPanel('cart')}
            >
              <ShoppingCart strokeWidth={1.4} />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>
        </header>

        <div className="watermark" aria-hidden="true">
          WATCH
        </div>

        <nav className="stepper" aria-label="Watch collection">
          {products.map((product, index) => (
            <button
              key={product.id}
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => onNavigate(index)}
              aria-label={`Go to ${product.name}`}
              aria-current={index === activeIndex ? 'step' : undefined}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <i />
            </button>
          ))}
        </nav>

        <div className="slides">
          {products.map((product, index) => (
            <article
              className={`slide slide-${product.side === 'left' ? 'right' : 'left'}`}
              key={product.id}
              ref={(node) => {
                slides.current[index] = node;
              }}
              style={
                {
                  '--product-accent': product.colors.accent,
                } as CSSProperties
              }
            >
              <div className="slide-label">
                <span>Smart Watch</span>
              </div>
              <h1 className="slide-title">
                <span className="title-brand">{brand.name}</span>
                <span className="title-model">{product.name}</span>
              </h1>
              <p className="slide-copy">{product.description}</p>
              <button className="cta" onClick={() => onAdd(index)}>
                Add to cart <span aria-hidden="true">—</span> {' '}
                {format(product.price)}
              </button>
            </article>
          ))}
        </div>

        <div className="social-links">
          <a
            href={brand.github}
            target="_blank"
            rel="noreferrer"
            aria-label="ADHAVAN on GitHub"
          >
            gh
          </a>
          <a href={`mailto:${brand.email}`} aria-label="Email Adhavan">
            mail
          </a>
          <button onClick={() => onNavigate(0)} aria-label="Back to the top">
            top
          </button>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="cursor-glow" ref={cursor} aria-hidden="true" />
    </>
  );
}
