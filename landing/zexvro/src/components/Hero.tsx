import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { gsap } from 'gsap';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ProductShowcase } from './ProductShowcase';
import { BlueShader } from './BlueShader';

export function Hero({ ready = true }: { ready?: boolean }) {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-hero-word]');
      const supporting = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]');
      if (reduced) {
        gsap.set([...words, ...supporting], { clearProps: 'all' });
        return;
      }
      gsap.set(words, { yPercent: 110, rotateX: -12, opacity: 0, transformOrigin: '50% 100%' });
      gsap.set(supporting, { y: 18, autoAlpha: 0 });
      if (!ready) return;
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(words, { yPercent: 0, rotateX: 0, opacity: 1, duration: 1, stagger: 0.09 }, 0.12)
        .to('[data-hero-description]', { y: 0, autoAlpha: 1, duration: 0.75 }, 0.55)
        .to('[data-hero-actions]', { y: 0, autoAlpha: 1, duration: 0.65 }, 0.7)
        .to('[data-hero-note]', { y: 0, autoAlpha: 1, duration: 0.65 }, 0.85);
    }, heroRef);
    return () => context.revert();
  }, [ready, reduced]);

  return (
    <header ref={heroRef} id="home" className="relative isolate w-full overflow-hidden bg-black">
      {ready && <BlueShader paused={Boolean(reduced)} />}

      <ProductShowcase
        ready={ready}
        titleComponent={
          <div
            className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
          >
            <h1 aria-label="Your business. Ready for Web3." className="font-pixel text-[clamp(2rem,5vw,4.4rem)] leading-[1.18] text-white [perspective:600px]">
              <span aria-hidden className="block overflow-hidden pb-1">
                <span data-hero-word className="inline-block">Your</span>{' '}
                <span data-hero-word className="inline-block">business.</span>
              </span>
              <span aria-hidden className="block overflow-hidden pb-2 text-[#a6b9ff]">
                <span data-hero-word className="inline-block">Ready</span>{' '}
                <span data-hero-word className="inline-block">for</span>{' '}
                <span data-hero-word className="inline-block">Web3.</span>
              </span>
            </h1>
            <p data-hero-reveal data-hero-description className="mt-5 max-w-xl text-sm font-medium leading-relaxed text-white/65 sm:text-base">
              Launch a collection. Add paid API access. Find your next migration step.
              ZEXVRO brings the tools together, so you can focus on your product.
            </p>
            <div data-hero-reveal data-hero-actions className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href="#waitlist"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Join the waitlist
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/25 px-7 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore the services
                <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none" />
              </a>
            </div>
            <p data-hero-reveal data-hero-note className="mt-5 text-[11px] text-white/40">Built on Stellar & Soroban · Early access</p>
          </div>
        }
      />
    </header>
  );
}
