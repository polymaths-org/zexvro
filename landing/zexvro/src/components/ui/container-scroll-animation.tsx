"use client";

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { animate, motion, useScroll, useTransform, useReducedMotion, useMotionValue, type MotionValue } from 'motion/react';

type ContainerScrollProps = {
  titleComponent: ReactNode;
  children: ReactNode;
  ready?: boolean;
};

/** A screen that sits beneath the hero copy and settles flat as the page scrolls. */
export function ContainerScroll({ titleComponent, children, ready = true }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const settleAt = useMotionValue(1);
  const introProgress = useMotionValue(0);
  const introDistance = useMotionValue(typeof window === 'undefined' ? 0 : window.innerHeight + 64);
  const reduced = useReducedMotion();

  // Subscribe before layout effects write measurements; otherwise the initial rise can stay at zero.
  const progress = useTransform(() => Math.max(0, Math.min(1, scrollYProgress.get() / settleAt.get())));
  // Intro rotation and scroll rotation share one transform, so early scrolling stays continuous.
  const rotate = useTransform(() => reduced ? 0 : 30 * (1 - progress.get()) + 42 * (1 - introProgress.get()));
  const rise = useTransform(() => reduced ? 0 : introDistance.get() * (1 - introProgress.get()));
  const scale = useTransform(progress, [0, 1], reduced ? [1, 1] : [0.9, 1]);
  const translate = useTransform(progress, [0, 1], reduced ? [0, 0] : [0, -24]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => {
      const height = container.offsetHeight;
      // Keep a useful scroll reveal even when the entire hero fits on a tall screen.
      const distance = Math.max(height - window.innerHeight, Math.min(320, window.innerHeight * 0.4));
      settleAt.set(distance / Math.max(height, 1));
      // Measure the resting wrapper so the tilted card starts completely below the viewport.
      const screen = screenRef.current;
      if (screen) introDistance.set(Math.max(96, window.innerHeight - screen.getBoundingClientRect().top + 64));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [settleAt, introDistance]);

  useLayoutEffect(() => {
    if (reduced) {
      introProgress.set(1);
      return;
    }
    if (!ready) {
      introProgress.set(0);
      return;
    }
    const controls = animate(introProgress, 1, {
      delay: 0.2,
      duration: 1.6,
      ease: [0.25, 0.1, 0.25, 1],
    });
    return () => controls.stop();
  }, [introProgress, ready, reduced]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-5 pb-16 pt-32 sm:gap-16 sm:px-8 md:pb-24 md:pt-40"
    >
      <Header translate={translate} titleComponent={titleComponent} />
      <div ref={screenRef} data-hero-screen className="relative w-full max-w-6xl">
        <Card rotate={rotate} scale={scale} rise={rise}>{children}</Card>
      </div>
      <motion.p style={{ y: rise }} className="-mt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35 sm:-mt-8 sm:text-[10px]">
        Workspace preview · Projects, services, team & credits
      </motion.p>
    </div>
  );
}

export function Header({ translate, titleComponent }: {
  translate: MotionValue<number>;
  titleComponent: ReactNode;
}) {
  return (
    <motion.div style={{ translateY: translate }} className="relative z-10 w-full">
      {titleComponent}
    </motion.div>
  );
}

export function Card({ rotate, scale, rise, children }: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  rise: MotionValue<number>;
  children: ReactNode;
}) {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        y: rise,
        // Keep perspective on the rotating element so intermediate wrappers cannot flatten it.
        transformPerspective: 1200,
        transformStyle: 'preserve-3d',
        transformOrigin: 'center top',
      }}
      className="relative aspect-[1919/1079] w-full max-w-6xl rounded-xl border border-white/25 bg-[#101012] p-1.5 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.8)] sm:rounded-2xl sm:p-2.5"
    >
      <div
        aria-hidden
        style={{ transform: 'translateZ(-12px)' }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/15 bg-zinc-800"
      />
      <div className="relative h-full w-full overflow-hidden rounded-lg border border-white/10 bg-black sm:rounded-lg">
        {children}
      </div>
    </motion.div>
  );
}
