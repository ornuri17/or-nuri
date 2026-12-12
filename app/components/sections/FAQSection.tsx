'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useContent } from '@/app/lib/i18n';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import SectionHeading from '@/app/components/ui/SectionHeading';
import Icon from '@/app/components/ui/Icon';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { FAQ_CONTENT } = useContent();

  return (
    <section
      id="faq"
      className="py-24 sm:py-28 md:py-40 bg-[var(--color-bg-secondary)] border-t border-[var(--color-divider)]"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-12 md:space-y-14"
        >
          <SectionHeading title={FAQ_CONTENT.title} align="center" />

          <motion.div
            variants={fadeInUp}
            className="border-y border-[var(--color-border-strong)] divide-y divide-[var(--color-border)]"
          >
            {FAQ_CONTENT.items.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;
              return (
                <div key={index}>
                  <h3 className="[text-wrap:pretty]">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group w-full flex items-start justify-between gap-5 px-1 sm:px-2 py-6 sm:py-7 text-start transition-colors focus-visible:outline-offset-[-3px]"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                    >
                      <span className="text-base sm:text-lg font-medium tracking-[-0.01em] leading-snug text-[var(--color-text-primary)] group-hover:text-white transition-colors">
                        {item.question}
                      </span>
                      <span
                        className={`mt-px flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full border transition-[transform,background-color,border-color,color] duration-300 ${
                          isOpen
                            ? 'rotate-45 bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-accent-ink)]'
                            : 'border-[var(--color-border-strong)] text-[var(--color-text-secondary)] group-hover:border-[var(--color-text-secondary)]'
                        }`}
                      >
                        <Icon name="plus" strokeWidth={2.25} className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </h3>
                  {/* The answer is always in the HTML (crawlers and answer engines read it);
                      a closed answer is only collapsed with CSS and made inert. */}
                  <div
                    id={answerId}
                    inert={!isOpen}
                    className={`faq-answer grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-1 sm:px-2 pb-7 pe-12 sm:pe-16 text-[15px] sm:text-base leading-relaxed text-[var(--color-text-secondary)]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
