'use client';

import { useContent } from '@/app/lib/i18n';
import { cn } from '@/app/lib/utils';

/**
 * The practical line: where I am and in which time zone, which languages I work in,
 * and what the advisory work usually looks like. Used in Speaking and Let's Talk,
 * so a visitor can tell from one glance whether the fit is realistic.
 */
export default function PracticalDetails({
  className,
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const { UI } = useContent();

  return (
    <ul
      className={cn(
        'flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] sm:gap-x-3 sm:text-sm font-medium',
        tone === 'dark' ? 'text-slate-300' : 'text-[var(--color-text-secondary)]',
        className,
      )}
    >
      {UI.practicalDetails.map((detail, index) => (
        <li key={detail} className="flex items-center gap-3">
          {index > 0 && (
            <span
              aria-hidden="true"
              className={cn(
                'hidden sm:block w-1 h-1 rounded-full',
                tone === 'dark' ? 'bg-slate-400/60' : 'bg-[var(--color-text-muted)]/60',
              )}
            />
          )}
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  );
}
