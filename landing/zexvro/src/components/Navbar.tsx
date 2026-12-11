import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Services', href: '#services' },
  { label: 'Morph', href: '#morph' },
  { label: 'How it works', href: '#how' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ ready = true }: { ready?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const expandedRef = useRef(false);
  const navRef = useRef<HTMLElement>(null);
  const open = expanded || mobileOpen;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Separate thresholds keep the bar from oscillating when the reader reverses direction.
      const next = expandedRef.current ? y > 100 : y > Math.min(360, window.innerHeight * 0.42);
      if (next !== expandedRef.current) {
        expandedRef.current = next;
        setExpanded(next);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        navRef.current?.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMobileOpen(false);
    };
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      data-navbar
      data-expanded={open}
      className="site-navbar pointer-events-none fixed inset-x-0 top-4 z-[60] mx-auto"
      style={{ opacity: ready ? 1 : 0, transform: `translateY(${open ? 0 : 8}px)` }}
    >
      <div className="site-nav-shell pointer-events-auto relative h-14 overflow-hidden rounded-full border border-white/15 bg-black/45 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-2xl">
        <nav aria-label="Main navigation" className="relative h-full">
          <a href="#home" aria-label="ZEXVRO home" onClick={() => setMobileOpen(false)} className="absolute inset-y-0 left-4 flex w-[178px] items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {logoError ? <span className="font-pixel text-xl">Z</span> : (
              <img src="/logo-transparent.png" alt="" width={28} height={28} onError={() => setLogoError(true)} className="h-7 w-7 shrink-0 object-contain" />
            )}
            <img src="/wordmark-transparent.png" alt="" width={140} height={18} className="h-auto w-[138px] object-contain" />
          </a>

          <ul inert={!open} className="site-nav-links absolute inset-y-0 left-[218px] right-[145px] hidden items-center justify-center gap-0.5 lg:flex">
            {LINKS.map((link) => (
              <li key={link.href} className="shrink-0">
                <a href={link.href} className="rounded-full px-3 py-2 text-[11px] font-medium text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-white">{link.label}</a>
              </li>
            ))}
          </ul>

          <div inert={!open} className="site-nav-links absolute inset-y-0 right-2.5 hidden items-center lg:flex">
            <a href="#waitlist" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[11px] font-bold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Join waitlist <ArrowUpRight size={12} /></a>
          </div>

          <button type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((value) => !value)} className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/80 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white lg:hidden">
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </nav>
      </div>

      <div id="mobile-navigation" inert={!mobileOpen} aria-hidden={!mobileOpen} className={`site-mobile-menu pointer-events-auto mt-2 rounded-2xl border border-white/15 bg-[#101013]/95 p-2 shadow-2xl backdrop-blur-2xl lg:hidden ${mobileOpen ? 'is-open' : ''}`}>
        <ul>
          {LINKS.map((link) => (
            <li key={link.href}><a href={link.href} onClick={() => setMobileOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-white">{link.label}</a></li>
          ))}
          <li className="p-1"><a href="#waitlist" onClick={() => setMobileOpen(false)} className="mt-1 flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-black">Join the waitlist <ArrowUpRight size={14} /></a></li>
        </ul>
      </div>
    </header>
  );
}
