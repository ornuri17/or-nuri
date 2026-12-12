'use client';

import { motion } from 'framer-motion';
import { useContent } from '@/app/lib/i18n';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import SectionHeading from '@/app/components/ui/SectionHeading';
import { IconTile } from '@/app/components/ui/Icon';

export default function LeadershipSection() {
  const { LEADERSHIP_PILLARS, UI } = useContent();
  return (
    <section
      id="leadership"
      className="py-24 sm:py-28 md:py-40 bg-[var(--color-bg-primary)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-12 md:space-y-16"
        >
          <SectionHeading
            title={UI.leadership.title}
            description={UI.leadership.description}
          />

          {/* Pillars: open columns under a hairline, no boxes */}
          <div className="grid md:grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-12">
            {LEADERSHIP_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.id}
                variants={fadeInUp}
                className="border-t border-[var(--color-border-strong)] pt-8"
              >
                <IconTile id={pillar.id} fallback={pillar.icon} />
                <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-[var(--color-text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[var(--color-text-secondary)]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
