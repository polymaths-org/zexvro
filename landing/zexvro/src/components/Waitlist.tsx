import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { reveal } from '../lib/reveal';
import { joinWaitlist } from '../lib/waitlist';

export const Waitlist: React.FC = () => {
  const reduced = useReducedMotion();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'joined' | 'already' | 'error'>('idle');
  const [error, setError] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return;

    setStatus('loading');
    setError('');

    const result = await joinWaitlist(trimmed, 'landing');
    if (result.kind === 'error') {
      setStatus('error');
      setError(result.message);
      return;
    }
    setStatus(result.kind);
  };

  const done = status === 'joined' || status === 'already';
  const buttonLabel =
    status === 'loading'
      ? 'Joining…'
      : status === 'joined'
        ? "You're on the list"
        : status === 'already'
          ? 'Already on the list'
          : 'Join waitlist';

  return (
    <section
      id="waitlist"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-black border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-radial from-blue-950/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.div
          {...reveal(reduced)}
          className="mb-10 flex flex-col items-center gap-4"
        >
          <img
            src="/logo-transparent.png"
            alt=""
            className="h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow-[0_0_30px_rgba(48,41,255,0.35)]"
          />
          <img
            src="/wordmark-transparent.png"
            alt="ZEXVRO"
            className="h-7 sm:h-9 md:h-11 object-contain opacity-95"
          />
        </motion.div>

        <motion.h2 {...reveal(reduced)} className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">Build your next step.</motion.h2>

        <motion.p
          {...reveal(reduced, 0.05)}
          className="text-sm sm:text-base text-white/65 font-medium max-w-md leading-relaxed mb-10"
        >
          Join the waitlist for access updates. Tell us about your project when
          you are ready to get started.
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          {...reveal(reduced, 0.1)}
          className="w-full max-w-md flex flex-col sm:flex-row gap-3"
        >
          <input
            aria-label="Email address"
            name="email"
            autoComplete="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            disabled={done || status === 'loading'}
            className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-white/35 transition-colors disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={done || status === 'loading'}
            className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white text-black px-6 py-3.5 text-sm font-bold transition-transform active:scale-95 hover:bg-white/90 disabled:opacity-80 disabled:active:scale-100"
          >
            {buttonLabel}
            {status === 'loading' ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              !done && (
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              )
            )}
          </button>
        </motion.form>

        {status === 'error' && error && (
          <p role="alert" className="mt-4 text-sm text-red-400/90">{error}</p>
        )}
        {status === 'already' && (
          <p className="mt-4 text-sm text-white/50">This email is already on the waitlist.</p>
        )}
      </div>
    </section>
  );
};
