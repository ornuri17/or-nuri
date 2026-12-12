'use client';

import { motion } from 'framer-motion';
import { useContent } from '@/app/lib/i18n';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import Icon from '@/app/components/ui/Icon';

const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

function ContactCard({
  href,
  external,
  icon,
  label,
  detail,
}: {
  href: string;
  external?: boolean;
  icon: React.ReactNode;
  label: string;
  detail: string;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group relative flex items-center md:flex-col md:items-start gap-4 md:gap-10 p-5 md:p-7 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-soft)] text-start transition-[background-color,border-color] duration-300 hover:bg-[var(--color-surface-raised)] hover:border-[var(--color-accent-line)]"
    >
      <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-lg font-medium tracking-[-0.01em] text-[var(--color-text-primary)]">{label}</span>
        <span className="block mt-0.5 text-sm text-[var(--color-text-secondary)] truncate">{detail}</span>
      </span>
      <Icon
        name="arrowUpRight"
        strokeWidth={2}
        className="md:absolute md:top-7 md:end-7 w-4 h-4 rtl:-scale-x-100 text-[var(--color-text-muted)] transition-[color,transform] duration-200 group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export default function ContactSection() {
  const { CONTACT_CONTENT, SITE_CONFIG, UI } = useContent();
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-28 sm:py-32 md:py-48 bg-[var(--color-bg-primary)] border-t border-[var(--color-divider)]"
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_26rem_at_50%_24%,rgba(201,164,108,0.14),transparent_70%)]"
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-14 md:space-y-20"
        >
          {/* Title & Description */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center text-center gap-4 sm:gap-5">
            <span aria-hidden="true" className="section-kicker" />
            <h2 className="text-[2.5rem] leading-[1.05] sm:text-6xl md:text-7xl md:leading-[1] font-medium tracking-[-0.045em] text-[var(--color-text-primary)] max-w-4xl">
              {CONTACT_CONTENT.title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[var(--color-text-secondary)] max-w-2xl">
              {CONTACT_CONTENT.description}
            </p>
            <ul aria-label={UI.contactReasonsLabel} className="flex flex-wrap justify-center gap-2 pt-1">
              {CONTACT_CONTENT.reasons.map((reason) => (
                <li
                  key={reason}
                  className="px-3 py-1 rounded-full border border-[var(--color-border-strong)] text-sm font-medium text-[var(--color-text-secondary)]"
                >
                  {reason}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Methods */}
          <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-3 md:gap-5">
            <ContactCard
              href={`mailto:${SITE_CONFIG.email}`}
              icon={<Icon name="mail" className="w-5 h-5" />}
              label={UI.contactEmail}
              detail={SITE_CONFIG.email}
            />
            <ContactCard
              href={SITE_CONFIG.linkedin}
              external
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={LINKEDIN_PATH} />
                </svg>
              }
              label={UI.contactLinkedIn}
              detail={UI.connectWithMe}
            />
            <ContactCard
              href={SITE_CONFIG.calendar}
              external
              icon={<Icon name="video" className="w-5 h-5" />}
              label={UI.letsMeet}
              detail={UI.bookIntroCall}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
