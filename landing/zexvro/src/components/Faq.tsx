import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { reveal } from '../lib/reveal';

const QUESTIONS = [
  {
    q: 'What is ZEXVRO, exactly?',
    a: 'A developer platform that brings Web3 tools into one workspace. Its service catalog covers Morph for migration, REQWID for access checks, NFTo for NFT collections, DEDSEC for paid API access, and Zer0 for payment privacy. Availability and setup requirements vary by service.',
  },
  {
    q: 'Do I need a crypto background to use it?',
    a: 'You can start without one. The console guides service setup, and Labs offers hands-on learning. Some flows still require a compatible wallet, a transaction signature, and an understanding of which network you are using.',
  },
  {
    q: 'How does pricing work?',
    a: 'The console includes ZEXVRO credits (ZCR) for platform usage. Service availability, credit costs, and payment requirements are shown in the relevant flow. On-chain transfers and third-party provider costs can be separate; we do not publish a fixed plan price here yet.',
  },
  {
    q: 'Which chains does it run on?',
    a: 'ZEXVRO focuses on Stellar and Soroban smart contracts. Network support depends on the service: NFTo has mainnet flows, while other integrations may use testnet or local environments. Always check the network shown before signing a transaction.',
  },
  {
    q: 'When do I get access?',
    a: 'Join the waitlist to receive access updates. We are opening the platform gradually while service integrations are being completed. We have not announced a general availability date.',
  },
  {
    q: 'Does every service make transactions private?',
    a: 'No. Standard on-chain activity can be public. Zer0 is the privacy-focused service and remains under active protocol development. Privacy depends on the exact flow and environment; do not assume a standard wallet transfer is private.',
  },
  {
    q: 'Do I need to rebuild my existing app?',
    a: 'Start with the integration your product needs. You can keep your current application and explore a focused addition, such as collection checkout or paid API access. Morph is designed to help you understand and plan the migration work.',
  },
];

export const Faq: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative w-full bg-black border-t border-white/5 py-24 md:py-32"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <motion.div {...reveal(reduced, 0, 0.4)} className="text-center max-w-2xl mx-auto">
          <p className="font-pixel text-[10px] tracking-[0.32em] uppercase text-white/50 font-bold">
            FAQ
          </p>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            A few things to know.
          </h2>
        </motion.div>

        <div className="mt-12 md:mt-14 flex flex-col gap-3">
          {QUESTIONS.map((item, i) => (
            <motion.details
              key={item.q}
              {...reveal(reduced, 0.04 * i)}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] open:border-white/20 open:bg-white/[0.05] transition-colors duration-300"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5">
                <span className="font-sans text-base sm:text-lg font-bold tracking-tight text-white/90 group-open:text-white">
                  {item.q}
                </span>
                <span className="relative shrink-0 flex items-center justify-center h-8 w-8 rounded-full border border-white/12 bg-white/[0.04] transition-colors duration-300 group-open:border-white/25 group-open:bg-white/[0.08]">
                  <Plus
                    size={15}
                    className="text-white/70 transition-transform duration-300 group-open:rotate-45"
                  />
                </span>
              </summary>
              <p className="px-6 pb-6 text-sm font-medium text-white/55 leading-relaxed">
                {item.a}
              </p>
            </motion.details>
          ))}
        </div>

        <motion.p
          {...reveal(reduced, 0.1)}
          className="mt-10 text-center text-sm font-medium text-white/45"
        >
          Something else? Write to{' '}
          <a
            href="mailto:support@zexvro.in"
            className="text-white/80 hover:text-white underline decoration-white/25 underline-offset-4 transition-colors"
          >
            support@zexvro.in
          </a>
        </motion.p>
      </div>
    </section>
  );
};
