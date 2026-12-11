import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileSearch, ListChecks, Code2, Terminal } from 'lucide-react';
import { MorphIdle } from './MorphIdle';
import { ease, reveal } from '../lib/reveal';

// A filtered ancestor forces the playing video into an extra offscreen render surface.
const mascotReveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, ease },
};

const WORKFLOW = [
  { icon: FileSearch, title: 'Start with your code', text: 'Give Morph the project context it needs to understand your existing app.' },
  { icon: ListChecks, title: 'Make the work clear', text: 'Break a Web3 integration into specific steps and review the approach.' },
  { icon: Code2, title: 'Build with a plan', text: 'Work through the changes in the CLI or web workflow, keeping your team in the loop.' },
];

export function MorphSection() {
  const reduced = useReducedMotion();

  return (
    <section id="morph" aria-labelledby="morph-heading" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 bg-[#08080a] py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <motion.div {...(reduced ? {} : mascotReveal)} className="relative flex min-h-[360px] flex-col items-center justify-center rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(66,86,155,0.13),transparent_70%)] py-14 sm:min-h-[460px]">
          <div aria-hidden className="pointer-events-none absolute inset-7 rounded-full border border-white/[0.04] sm:inset-12" />
          <div aria-hidden className="pointer-events-none absolute inset-14 rounded-full border border-dashed border-white/[0.05] sm:inset-20" />
          <div className="absolute left-6 top-5 inline-flex items-center gap-2 font-mono text-[10px] text-white/40"><Terminal size={12} /> ZEXVRO / MORPH</div>
          <MorphIdle />
          <p className="absolute bottom-6 left-6 font-mono text-[10px] text-white/35">Your project. Shared context.</p>
        </motion.div>

        <motion.div {...reveal(reduced, 0.1)}>
          <p className="font-pixel text-[10px] uppercase tracking-[0.3em] text-[#9eb2ff]">Meet Morph</p>
          <h2 id="morph-heading" className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">Keep your code.<br /><span className="text-white/45">Find your next step.</span></h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">Moving to Web3 starts with understanding what you already have. Morph is ZEXVRO’s transformation agent, designed to turn that starting point into a practical migration plan.</p>
          <ol className="mt-8 space-y-6">
            {WORKFLOW.map((item) => (
              <li key={item.title} className="flex gap-4">
                <item.icon size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-white/65" />
                <div><h3 className="text-sm font-semibold text-white/90">{item.title}</h3><p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-white/45">{item.text}</p></div>
              </li>
            ))}
          </ol>
          <a href="#use-cases" className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white">See where it fits <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></a>
        </motion.div>
      </div>
    </section>
  );
}
