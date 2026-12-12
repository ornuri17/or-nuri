'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/app/lib/animations';
import { cn } from '@/app/lib/utils';

interface SectionHeadingProps {
  title: string;
  description?: string;
  className?: string;
  /** "split" puts the title and the description side by side on wide screens. */
  align?: 'split' | 'start' | 'center';
}

/**
 * Shared section title: a champagne hairline, large light display type,
 * and a calm subtitle. Start-aligned by default, so the page reads like an
 * editorial spread rather than a column of centred blocks.
 */
export default function SectionHeading({
  title,
  description,
  className,
  align = 'split',
}: SectionHeadingProps) {
  const center = align === 'center';
  const split = align === 'split' && description;

  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        'grid gap-5 sm:gap-6',
        split && 'md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:gap-16',
        center && 'justify-items-center text-center',
        className,
      )}
    >
      <div className={cn('flex flex-col gap-5 sm:gap-6', center && 'items-center')}>
        <span aria-hidden="true" className="section-kicker" />
        <h2 className="text-[2.25rem] leading-[1.08] sm:text-5xl md:text-[3.5rem] md:leading-[1.04] font-medium tracking-[-0.035em] text-[var(--color-text-primary)] max-w-3xl">
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            'text-base sm:text-lg leading-relaxed text-[var(--color-text-secondary)] max-w-xl',
            split && 'md:pb-2',
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
