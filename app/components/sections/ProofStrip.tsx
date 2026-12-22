'use client';

import Image from 'next/image';
import { useContent } from '@/app/lib/i18n';

/**
 * Credibility strip at the bottom of the hero: the organizations I worked with
 * and the three headline numbers. It sits inside the first screen, so the proof
 * is there without scrolling. Names are hidden on the narrowest phones; the
 * numbers stay, because they are the part that has to land.
 */
export default function ProofStrip() {
  const { PROOF_STRIP } = useContent();

  return (
    <div className="relative border-t border-[var(--color-border)]/70 bg-white/55 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-2.5 sm:py-4">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between sm:gap-8">
          <ul aria-label={PROOF_STRIP.logosLabel} className="flex items-center gap-3 sm:gap-5">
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

          <ul
            aria-label={PROOF_STRIP.statsLabel}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] sm:gap-x-2.5 sm:text-[13px] font-medium text-[var(--color-text-secondary)]"
          >
            {PROOF_STRIP.stats.map((stat, index) => (
              <li key={stat} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block w-1 h-1 rounded-full bg-[var(--color-text-muted)]/50"
                  />
                )}
                <span className="whitespace-nowrap">{stat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
