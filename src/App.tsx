import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Color } from 'three';
import { AccountPanel } from './components/AccountPanel';
import { BootScreen } from './components/BootScreen';
import { CartDrawer } from './components/CartDrawer';
import { Chrome } from './components/Chrome';
import { InfoSheet } from './components/InfoSheet';
import { MenuDrawer } from './components/MenuDrawer';
import { SearchDialog } from './components/SearchDialog';
import { WatchStage } from './components/WatchStage';
import { products, type InfoTopic } from './lib/data';
import { usePricing } from './lib/pricing';
import { useCart, useMediaQuery, useReducedMotion } from './lib/useCart';
import {
  colorKeys,
  resetWatchState,
  targetPose,
  watchState,
} from './lib/watchState';

gsap.registerPlugin(ScrollTrigger);

type Panel = 'cart' | 'menu' | 'search' | 'account' | null;

export default function App() {
  const track = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);
  const [audience, setAudience] = useState<'Men' | 'Women'>('Men');
  const [activeIndex, setActiveIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [bootGone, setBootGone] = useState(false);
  const cart = useCart();
  const { format } = usePricing();
  const compact = useMediaQuery('(max-width: 768px)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: reducedMotion ? 1 : 0.05,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.2,
      smoothWheel: !reducedMotion,
    });
    lenisRef.current = lenis;

    const update = (time: number) => lenis.raf(time * 1000);
    const onScroll = () => ScrollTrigger.update();
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', onScroll);

    return () => {
      gsap.ticker.remove(update);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!track.current) return;

    resetWatchState(0);
    watchState.progress = 0;

    const localCompact = window.matchMedia('(max-width: 768px)').matches;
    const pose = targetPose(0, localCompact);
    watchState.x = pose.x;
    watchState.y = pose.y;
    watchState.z = pose.z;
    watchState.scale = pose.scale;
    watchState.rotX = pose.rotX;
    watchState.rotY = pose.rotY;
    watchState.rotZ = pose.rotZ;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: track.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? true : 2.5,
        onUpdate: (self) => {
          const progress = self.progress;
          const index = Math.round(progress * (products.length - 1));
          watchState.progress = progress;
          watchState.index = index;
          setActiveIndex((current) => (current === index ? current : index));
        },
      },
    });

    products.slice(1).forEach((product, offset) => {
      const index = offset + 1;
      const next = targetPose(index, localCompact);
      const at = offset;
      timeline.to(
        watchState,
        {
          x: next.x,
          y: next.y,
          z: next.z,
          scale: next.scale,
          rotX: next.rotX,
          rotY: next.rotY,
          rotZ: next.rotZ,
          duration: 0.5,
          ease: 'power2.inOut',
        },
        at,
      );

      colorKeys.forEach((key) => {
        const target = new Color(product.colors[key]);
        timeline.to(
          watchState.colors[key],
          {
            r: target.r,
            g: target.g,
            b: target.b,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          at,
        );
      });
    });

    ScrollTrigger.refresh();

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const restored = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (restored > 0.01) {
      const index = Math.round(restored * (products.length - 1));
      resetWatchState(index);
      watchState.progress = restored;
      setActiveIndex(index);
    }

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, [compact, reducedMotion]);

  useEffect(() => {
    if (panel || infoTopic) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [panel, infoTopic, reducedMotion]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (infoTopic) setInfoTopic(null);
      else if (panel) setPanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panel, infoTopic]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setBootGone(true), 900);
    return () => window.clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    if (ready) return;
    const timer = window.setTimeout(() => setReady(true), 4000);
    return () => window.clearTimeout(timer);
  }, [ready]);

  const handleReady = useCallback(() => setReady(true), []);

  const scrollToProduct = useCallback((index: number) => {
    setPanel(null);
    setInfoTopic(null);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = (max * index) / (products.length - 1);
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(y, {
        duration: 1.6,
        easing: (progress: number) => 1 - Math.pow(1 - progress, 3),
      });
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const addProduct = (index: number) => {
    cart.add(products[index].id);
    setInfoTopic(null);
    setPanel('cart');
  };

  const openPanel = (next: Exclude<Panel, null>) => {
    setInfoTopic(null);
    setPanel(next);
  };

  const openInfo = (topic: InfoTopic) => {
    setPanel(null);
    setInfoTopic(topic);
  };

  return (
    <>
      <Chrome
        activeIndex={activeIndex}
        cartCount={cart.count}
        audience={audience}
        onNavigate={scrollToProduct}
        onAdd={addProduct}
        onOpenPanel={openPanel}
        format={format}
      />

      <WatchStage onReady={handleReady} />

      <main className="scroll-track" ref={track} aria-label="ADHAVAN watch collection">
        {products.map((product, index) => (
          <section
            key={product.id}
            className="scroll-section"
            aria-label={`${product.name}, piece ${index + 1} of ${products.length}`}
            aria-hidden="true"
          />
        ))}
      </main>

      <MenuDrawer
        open={panel === 'menu'}
        audience={audience}
        onAudience={setAudience}
        onClose={() => setPanel(null)}
        onInfo={openInfo}
      />
      <CartDrawer
        open={panel === 'cart'}
        lines={cart.lines}
        total={cart.total}
        format={format}
        onClose={() => setPanel(null)}
        onRemove={cart.remove}
        onClear={cart.clear}
        onExplore={() => scrollToProduct(0)}
      />
      <SearchDialog
        open={panel === 'search'}
        format={format}
        onClose={() => setPanel(null)}
        onSelect={scrollToProduct}
      />
      <AccountPanel open={panel === 'account'} onClose={() => setPanel(null)} />
      <InfoSheet
        topic={infoTopic}
        onClose={() => setInfoTopic(null)}
        onExplore={scrollToProduct}
      />

      <BootScreen hidden={bootGone} />
    </>
  );
}
