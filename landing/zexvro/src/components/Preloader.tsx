import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GlassIconReveal } from './ui/liquid-glass-logo-reveal';
import { ease } from '../lib/reveal';

const ASSETS = ['/Dashboard.png', '/logo-transparent.png'];

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [assetsReady, setAssetsReady] = useState(false);
  const [revealDone, setRevealDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const finishReveal = useCallback(() => setRevealDone(true), []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let cancelled = false;
    const images = ASSETS.map((src) => new Promise<void>((resolve) => {
      const image = new Image();
      image.onload = image.onerror = () => resolve();
      image.src = src;
    }));
    void Promise.allSettled([...images, document.fonts.ready]).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    // A slow asset, unavailable WebGL, or a backgrounded tab must never trap the visitor.
    const timeout = window.setTimeout(() => setLeaving(true), reduced ? 1200 : 4500);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      document.body.style.overflow = previousOverflow;
    };
  }, [reduced]);

  useEffect(() => {
    if (assetsReady && (reduced || revealDone)) setLeaving(true);
  }, [assetsReady, reduced, revealDone]);

  return (
    <motion.div
      role="status"
      aria-label="Opening ZEXVRO"
      data-lenis-prevent
      initial={false}
      animate={{ opacity: leaving ? 0 : 1, scale: leaving && !reduced ? 1.025 : 1 }}
      transition={{ duration: reduced ? 0 : 0.4, ease }}
      onAnimationComplete={() => { if (leaving) onDone(); }}
      className="fixed inset-0 z-[10000] flex touch-none flex-col items-center justify-center overflow-hidden bg-black"
    >
      {reduced ? (
        <img src="/logo-transparent.png" alt="" width={112} height={112} className="h-28 w-28 object-contain" />
      ) : (
        <GlassIconReveal
          logo="/logo-transparent.png"
          label="ZEXVRO"
          look="dark"
          background="#000000"
          logoColor="#ffffff"
          tileSize={220}
          loop={false}
          speed={1.5}
          tuning={{ present: 1.9, glide: 1.5 }}
          onRevealComplete={finishReveal}
          className="h-[min(80vw,380px)] w-[min(80vw,380px)] cursor-default"
        />
      )}
    </motion.div>
  );
}
