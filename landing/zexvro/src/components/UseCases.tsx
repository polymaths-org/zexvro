import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Braces, Gamepad2, Workflow, Check } from 'lucide-react';
import { ServiceLogo } from './ServiceLogo';
import { reveal } from '../lib/reveal';

const CASES = [
  {
    id: 'api', label: 'APIs & AI', icon: Braces, title: 'Put a price on access.',
    description: 'Make paid access part of the request itself. Combine DEDSEC’s payment gateway with REQWID’s human and agent access controls.',
    steps: ['Choose the resource and its price.', 'Define who can request access.', 'Verify payment before releasing the response.'],
    services: [{ id: 'dedsec', name: 'DEDSEC' }, { id: 'reqwid', name: 'REQWID' }],
    note: 'DEDSEC v1: GET / HEAD requests · Stellar testnet',
    request: 'GET /api/resource', response: '402 Payment Required', result: 'Payment verified → resource delivered',
  },
  {
    id: 'studio', label: 'Games & studios', icon: Gamepad2, title: 'Bring a collection into your product.',
    description: 'Create and manage an NFT collection, then connect its mint or sale flow to your own experience with NFTo.',
    steps: ['Create a collection with your artwork and metadata.', 'Configure inventory, minting, and sale settings.', 'Add collection checkout to your product.'],
    services: [{ id: 'nfto', name: 'NFTo' }],
    note: 'Stellar / Soroban · Collection, mint, sale & embed flows',
    request: 'Your game or storefront', response: 'Collection checkout', result: 'Signed payment + NFT mint',
  },
  {
    id: 'migration', label: 'Product teams', icon: Workflow, title: 'Start with one useful integration.',
    description: 'You do not need to move an entire business at once. Use Morph to inspect your existing project and plan the Web3 feature that fits.',
    steps: ['Share your project context and the outcome you want.', 'Review the proposed integration and its boundaries.', 'Build and test the change before rolling it out.'],
    services: [{ id: 'morph', name: 'Morph' }],
    note: 'Transformation workflow · Availability varies by integration',
    request: 'Your existing application', response: 'A reviewable migration plan', result: 'A focused Web3 integration',
  },
];

export function UseCases() {
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const active = CASES[selected];

  return (
    <section id="use-cases" aria-labelledby="use-cases-heading" className="scroll-mt-24 border-t border-white/10 bg-black py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div {...reveal(reduced)} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="font-pixel text-[10px] uppercase tracking-[0.3em] text-white/45">Made for real work</p><h2 id="use-cases-heading" className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">What could you build?</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-white/50">A few ways the services fit into products people already use. Choose a starting point.</p>
        </motion.div>

        <div
          ref={tabsRef} role="tablist" aria-label="Use cases"
          onKeyDown={(event) => {
            let next = selected;
            if (event.key === 'ArrowRight') next = (selected + 1) % CASES.length;
            else if (event.key === 'ArrowLeft') next = (selected + CASES.length - 1) % CASES.length;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = CASES.length - 1;
            else return;
            event.preventDefault();
            setSelected(next);
            tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
          }}
          className="mt-12 grid grid-cols-3 border-b border-white/15"
        >
          {CASES.map((item, index) => (
            <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-selected={selected === index} aria-controls={`panel-${item.id}`} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} className={`relative flex flex-col items-center justify-center gap-2 px-1 pb-5 pt-3 text-[11px] transition-colors sm:flex-row sm:gap-3 sm:text-sm ${selected === index ? 'text-white' : 'text-white/40 hover:text-white/75'}`}>
              <item.icon size={18} strokeWidth={1.6} />{item.label}
              <span aria-hidden className={`absolute inset-x-0 bottom-[-1px] h-px transition-colors ${selected === index ? 'bg-[#8ea8ff]' : 'bg-transparent'}`} />
            </button>
          ))}
        </div>

        <div className="relative min-h-[610px] pt-10 sm:min-h-[540px] lg:min-h-[370px] lg:pt-14">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active.id} role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`} tabIndex={0} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -6 }} transition={{ duration: reduced ? 0 : 0.18 }} className="grid gap-10 outline-offset-8 lg:grid-cols-2 lg:gap-20">
              <div><h3 className="text-2xl font-semibold tracking-tight">{active.title}</h3><p className="mt-4 text-sm leading-relaxed text-white/55">{active.description}</p><ol className="mt-6 space-y-3">{active.steps.map((step) => <li key={step} className="flex gap-3 text-[13px] leading-relaxed text-white/65"><Check size={15} className="mt-0.5 shrink-0 text-[#8ea8ff]" />{step}</li>)}</ol><div className="mt-7 flex gap-4">{active.services.map((service) => <a key={service.id} href="#services" className="inline-flex items-center gap-2 text-[11px] text-white/55 hover:text-white"><ServiceLogo id={service.id} name={service.name} size={24} />{service.name}<ArrowRight size={11} /></a>)}</div></div>
              <div className="flex flex-col rounded-2xl border border-white/10 bg-[#0a0a0d] p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">Example workflow</p>
                <div className="mt-6 space-y-0 font-mono text-[11px] sm:text-xs">
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-white/65">{active.request}</div>
                  <div aria-hidden className="ml-5 h-5 border-l border-dashed border-white/20" />
                  <div className="rounded-lg border border-[#6d8cff]/30 bg-[#4265d4]/[0.07] px-4 py-3 text-[#a8bcff]">{active.response}</div>
                  <div aria-hidden className="ml-5 h-5 border-l border-dashed border-white/20" />
                  <div className="flex items-center gap-2 px-1 py-2 text-white/70"><Check size={14} className="shrink-0" />{active.result}</div>
                </div>
                <p className="mt-auto pt-6 font-mono text-[9px] leading-relaxed text-white/35">{active.note}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
