import { motion, useReducedMotion } from 'motion/react';
import { FolderKanban, Users, Blocks, ArrowDown } from 'lucide-react';
import { activeServices } from '../data/services';
import { ServiceLogo } from './ServiceLogo';
import { reveal } from '../lib/reveal';

const FEATURES = [
  { icon: FolderKanban, title: 'Start with a project', text: 'Keep the services and settings for each product together.' },
  { icon: Blocks, title: 'Choose the tools you need', text: 'Explore five focused services, each with a different job.' },
  { icon: Users, title: 'Bring your team along', text: 'Work from a shared workspace with team, credit, and project controls.' },
];

export function Features() {
  const reduced = useReducedMotion();
  return (
    <section id="why" aria-labelledby="platform-heading" className="border-t border-white/10 bg-black py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
        <motion.div {...reveal(reduced)}>
          <p className="font-pixel text-[10px] uppercase tracking-[0.3em] text-white/45">The platform, explained</p>
          <h2 id="platform-heading" className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">One workspace.<br /><span className="text-white/45">A clearer way to build.</span></h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">ZEXVRO is a developer platform for adding Web3 capabilities to your product. The console brings your projects, services, and team into one place.</p>
          <div className="mt-8 space-y-6">{FEATURES.map((feature) => <div key={feature.title} className="flex gap-4"><feature.icon size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-white/65" /><div><h3 className="text-sm font-semibold text-white/90">{feature.title}</h3><p className="mt-1.5 text-[13px] leading-relaxed text-white/45">{feature.text}</p></div></div>)}</div>
        </motion.div>
        <motion.div {...reveal(reduced, 0.1)} className="rounded-2xl border border-white/10 bg-[#09090b] p-6 sm:p-8">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">How it fits together</p>
          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-5"><img src="/logo-transparent.png" width={28} height={28} alt="" className="h-7 w-7 object-contain" /><div><p className="text-sm font-semibold">Your workspace</p><p className="mt-1 text-[11px] text-white/40">Projects · Team · Credits</p></div></div>
          <div aria-hidden className="flex justify-center py-4 text-white/20"><ArrowDown size={18} /></div>
          <div className="grid grid-cols-5 gap-1.5 sm:gap-3">{activeServices.map((service) => <div key={service.id} className="flex min-w-0 flex-col items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] py-4"><ServiceLogo id={service.id} name={service.name} size={32} /><span aria-hidden className="text-[8px] text-white/55 sm:text-[10px]">{service.name}</span></div>)}</div>
          <div aria-hidden className="flex justify-center py-4 text-white/20"><ArrowDown size={18} /></div>
          <div className="rounded-xl border border-[#748eff]/20 bg-[#4265d4]/[0.06] px-5 py-4 text-center"><p className="text-xs font-medium text-[#b0c0ff]">Stellar & Soroban</p><p className="mt-1.5 text-[10px] text-white/35">Settlement and smart contract infrastructure</p></div>
        </motion.div>
      </div>
    </section>
  );
}
