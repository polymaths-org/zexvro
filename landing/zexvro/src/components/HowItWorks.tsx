import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ClipboardList, Users, ToggleRight } from 'lucide-react';
import { reveal } from '../lib/reveal';

const STEPS = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Join the waitlist',
    desc: 'Tell us where to reach you. We will share access updates as the platform opens to more builders.',
  },
  {
    icon: Users,
    step: '02',
    title: 'Set up your workspace',
    desc: 'When you have access, create a project and bring your team into the workspace. Keep each product’s services and settings together.',
  },
  {
    icon: ToggleRight,
    step: '03',
    title: 'Start with one service',
    desc: 'Choose a capability, review its setup and network, and test the flow. Add more services as your product needs them.',
  },
];

export const HowItWorks: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <section
      id="how"
      className="relative w-full bg-black border-t border-white/5 py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div {...reveal(reduced, 0, 0.4)} className="text-center max-w-2xl mx-auto">
          <p className="font-pixel text-[10px] tracking-[0.32em] uppercase text-white/50 font-bold">
            How it works
          </p>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            A clear place to start.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-white/55 font-medium leading-relaxed">
            Bring one goal. Build one integration. Grow from there.
          </p>
        </motion.div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {STEPS.map((item, i) => (
            <motion.article
              key={item.step}
              {...reveal(reduced, 0.08 * i)}
              className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between">
                <div className="relative flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] h-12 w-12 transition-colors duration-300 group-hover:border-white/25">
                  <item.icon size={22} className="text-white/85" strokeWidth={1.6} />
                </div>
                <span className="font-pixel text-3xl font-bold text-white/12 transition-colors duration-300 group-hover:text-white/25">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-6 font-sans text-xl font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm font-medium text-white/50 leading-relaxed">
                {item.desc}
              </p>
              {i < STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="hidden md:block absolute top-1/2 -right-2.5 w-5 h-px bg-white/15"
                />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
