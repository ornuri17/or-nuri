'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useContent } from '@/app/lib/i18n';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import SectionHeading from '@/app/components/ui/SectionHeading';
import Icon from '@/app/components/ui/Icon';

const ORGANIZATIONS = [
  { src: '/logos/monday.jpeg', alt: 'monday.com' },
  { src: '/logos/teikametrics.jpeg', alt: 'Teikametrics' },
  { src: '/logos/adjusti.jpeg', alt: 'adjusti.co' },
  { src: '/logos/record.jpeg', alt: 'Record' },
  { src: '/logos/reichman.jpeg', alt: 'Reichman University' },
  { src: '/logos/icast.svg', alt: 'iCast', contain: true },
];

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  const { ABOUT_CONTENT, EDUCATION, UI } = useContent();

  return (
    <section
      id="about"
      className="py-24 sm:py-28 md:py-40 bg-[var(--color-bg-primary)]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-12 md:space-y-16"
        >
          <SectionHeading title={ABOUT_CONTENT.title} align="start" />

          {/* Paragraphs: left-aligned in a comfortable reading measure */}
          <motion.div variants={fadeInUp} className="max-w-3xl md:ms-[8%]">
            {/* Both versions are always in the HTML so crawlers and answer engines
                read the full story; the button only switches which one is shown. */}
            <p
              hidden={expanded}
              className="text-xl sm:text-2xl md:text-[1.75rem] leading-[1.55] tracking-[-0.015em] text-[var(--color-text-primary)]/90"
            >
              {ABOUT_CONTENT.summary}
            </p>
            <div
              id="about-full"
              className={`about-full grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
              inert={!expanded}
            >
              <div className="overflow-hidden space-y-6">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[17px] sm:text-lg md:text-xl leading-[1.75] md:leading-[1.7] text-[var(--color-text-secondary)] first:text-xl first:sm:text-2xl first:md:text-[1.75rem] first:leading-[1.55] first:text-[var(--color-text-primary)]/90"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              aria-controls="about-full"
              className="group mt-8 inline-flex items-center gap-2 h-10 ps-4 pe-3 rounded-full border border-[var(--color-border-strong)] text-sm font-medium text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)] hover:bg-white/[0.04] transition-colors"
            >
              {expanded ? UI.summarize : UI.elaborate}
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/[0.06] text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                <Icon
                  name="chevronDown"
                  strokeWidth={2.25}
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                />
              </span>
            </button>

            {/* Education (Zell moved here from the experience timeline) */}
            <div className="mt-14 pt-10 border-t border-[var(--color-border)]">
              <h3 className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-[0.18em]">
                {UI.education}
              </h3>
              <ul className="mt-4 space-y-2">
                {EDUCATION.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 text-[15px] sm:text-base leading-relaxed text-[var(--color-text-secondary)]"
                  >
                    <span className="mt-[3px] flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)] ring-1 ring-inset ring-[var(--color-accent-line)]">
                      <Icon name="check" strokeWidth={2.5} className="w-3 h-3" />
                    </span>
                    <span>
                      <span className="font-medium text-[var(--color-text-primary)]">{item.title}</span>
                      {' · '}
                      {item.institution}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Company Logos */}
          <motion.div variants={fadeInUp} className="pt-4">
            <div className="flex items-center gap-4 mb-8">
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r rtl:bg-gradient-to-l rtl:bg-gradient-to-r from-transparent to-[var(--color-border)]" />
              <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-[0.18em] text-center">
                {UI.organizations}
              </p>
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l rtl:bg-gradient-to-r from-transparent to-[var(--color-border)]" />
            </div>
            <ul className="grid grid-cols-3 sm:grid-cols-6 gap-x-4 gap-y-7 sm:gap-6 max-w-3xl mx-auto">
              {ORGANIZATIONS.map((logo) => (
                <li key={logo.alt} className="group flex flex-col items-center gap-3 text-center">
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden bg-white ring-1 ring-white/10 grayscale opacity-70 transition-[filter,opacity] duration-500 group-hover:grayscale-0 group-hover:opacity-100">
                    <Image
                      src={logo.src}
                      alt=""
                      fill
                      sizes="64px"
                      className={logo.contain ? 'object-contain p-2' : 'object-cover'}
                    />
                  </div>
                  <span className="text-xs sm:text-[13px] font-medium leading-snug text-[var(--color-text-secondary)]">
                    {logo.alt}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
