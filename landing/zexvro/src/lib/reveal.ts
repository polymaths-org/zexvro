import type { Transition } from 'motion/react';

export const ease = [0.16, 1, 0.3, 1] as const;

/** whileInView props unless the user prefers reduced motion. */
export const reveal = (
  reduced: boolean | null,
  delay = 0,
  amount = 0.25
): {
  initial?: { opacity: number; y: number; filter: string };
  whileInView?: { opacity: number; y: number; filter: string };
  viewport?: { once: boolean; amount: number };
  transition?: Transition;
} =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, amount },
        transition: { duration: 0.8, ease, delay },
      };
