'use client';

import { cn } from '@/app/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

/**
 * Surface used across sections: a dark panel with a hairline border and a
 * faint top highlight; the border brightens on hover (CSS only).
 */
export default function Card({
  children,
  className,
  hover = true,
  padding = 'md',
}: CardProps) {
  const paddingStyles = {
    sm: 'p-5',
    md: 'p-6 sm:p-8',
    lg: 'p-8 sm:p-10',
  };

  return (
    <div
      className={cn(
        'relative bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-soft)] transition-[box-shadow,border-color,background-color] duration-300 ease-out',
        paddingStyles[padding],
        hover && 'hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-raised)] hover:shadow-[var(--shadow-lift)]',
        className
      )}
    >
      {children}
    </div>
  );
}
