'use client';

import Image from 'next/image';
import { useContent } from '@/app/lib/i18n';

/**
 * Client logos at the bottom of the hero: the organizations behind the work,
 * inside the first screen so the proof needs no scrolling.
 *
 * The three headline numbers that used to sit next to the logos (requests served,
 * brands, availability) were removed after Or's review on Dec 22 2026: without
 * context they read as numbers with nothing behind them. The logos stay.
 */
export default function ProofStrip() {
  const { PROOF_STRIP } = useContent();

  return (
    <div className="relative border-t border-[var(--color-border)]/70 bg-white/55 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-2.5 sm:py-4">
        <ul
          aria-label={PROOF_STRIP.logosLabel}
          className="flex items-center justify-center gap-3 sm:gap-6"
        >
          {PROOF_STRIP.logos.map((logo) => (
            <li key={logo.name} className="flex items-center gap-2">
              <span className="relative flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-[6px] overflow-hidden bg-white ring-1 ring-[var(--color-border)]">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="24px"
                  className="object-cover"
                />
              </span>
              <span className="hidden sm:inline text-[12.5px] font-medium leading-none text-[var(--color-text-secondary)] whitespace-nowrap">
                {logo.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
