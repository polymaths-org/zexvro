import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { activeServices, labsService } from '../data/services';
import type { ServiceItem } from '../types';
import { ServiceLogo } from './ServiceLogo';
import { Glass } from './Glass';
import { reveal } from '../lib/reveal';

type ServiceCardProps = {
  service: ServiceItem;
  index: number;
  featured?: boolean;
  className?: string;
};

/**
 * Standard service card — one anatomy for every service:
 * logo chip → name eyebrow → headline → shortDesc → tech chips.
 */
const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  featured = false,
  className = '',
}) => {
  const reduced = useReducedMotion();

  return (
    <motion.article
      {...reveal(reduced, 0.06 * (index % 3))}
      className={`group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05] ${className}`}
    >
      {featured && (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${service.hologramColor} opacity-40 transition-opacity duration-500 group-hover:opacity-70`}
        />
      )}

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between">
          <Glass active radius={14} className="p-2.5">
            <ServiceLogo id={service.id} name={service.name} size={44} priority={index < 2} />
          </Glass>
          <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] text-white/45">
            {service.id === 'zer0' ? 'In development' : service.id === 'morph' ? 'Web + CLI' : service.id === 'dedsec' ? 'Testnet' : service.id === 'nfto' ? 'Stellar / Soroban' : 'SDK / API'}
          </span>
        </div>

        <p className="mt-6 font-pixel text-[9px] tracking-[0.3em] uppercase text-white/50">
          {service.name}
        </p>
        <h3 className="mt-2 font-sans text-xl md:text-2xl font-black tracking-tight text-white leading-tight">
          {service.headline}
        </h3>
        <p className="mt-3 text-sm font-semibold text-white/70 leading-snug">
          {service.shortDesc}
        </p>
        {featured && (
          <p className="mt-3 text-sm font-medium text-white/45 leading-relaxed">
            {service.fullDesc}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {service.techDetails.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.05] text-[10px] font-medium text-white/55"
              >
                {tech}
              </span>
            ))}
          </div>
          {service.id === 'morph' && <a href="#morph" className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white/70 hover:text-white">Meet your transformation agent <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" /></a>}
        </div>
      </div>
    </motion.article>
  );
};

/** ZEXVRO Labs — learning track banner (not one of the 5 MVP services). */
const LabsBanner: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <motion.a
      {...reveal(reduced, 0.12)}
      href={labsService.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col md:flex-row items-center gap-6 md:gap-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05] md:col-span-6"
    >
      <Glass active radius={18} className="p-4 shrink-0">
        <div className="relative flex items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-violet-500/30 via-indigo-500/15 to-transparent shadow-[0_0_32px_rgba(124,58,237,0.25)] h-16 w-16">
          <GraduationCap size={32} className="text-white" strokeWidth={1.5} />
        </div>
      </Glass>

      <div className="flex-1 text-center md:text-left">
        <p className="font-pixel text-[9px] tracking-[0.3em] uppercase text-white/50">
          {labsService.name}
        </p>
        <h3 className="mt-2 font-sans text-xl md:text-2xl font-black tracking-tight text-white">
          {labsService.headline}
        </h3>
        <p className="mt-2 text-sm font-medium text-white/55 leading-relaxed max-w-xl">
          {labsService.fullDesc}
        </p>
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold hover:bg-white/90 transition-colors shrink-0">
        Open Web3 Labs
        <ArrowRight
          size={14}
          className="transform group-hover:translate-x-0.5 transition-transform"
        />
      </span>
    </motion.a>
  );
};

/**
 * Service catalog — the MVP services laid out in a standard bento grid:
 * two featured (Zer0, Morph), three standard, one Labs banner.
 */
export const Services: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <section
      id="services"
      className="relative w-full bg-black border-t border-white/5 py-24 md:py-32"
    >
      {/* Legacy #about anchor kept for existing deep links */}
      <span id="about" aria-hidden className="absolute top-0" />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          {...reveal(reduced, 0, 0.4)}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-pixel text-[10px] tracking-[0.32em] uppercase text-white/50 font-bold">
            Service catalog
          </p>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Find the right tool
            <span className="block">for your next step.</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-white/55 font-medium leading-relaxed">
            Migration, identity, collections, API access, and payment privacy.
            Five focused services, brought together in the ZEXVRO console.
          </p>
        </motion.div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5">
          {activeServices.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              featured={i < 2}
              className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}
            />
          ))}
          <LabsBanner />
        </div>
      </div>
    </section>
  );
};
