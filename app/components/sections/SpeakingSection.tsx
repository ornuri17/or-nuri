'use client';

import { motion } from 'framer-motion';
import { useContent } from '@/app/lib/i18n';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import Card from '@/app/components/ui/Card';
import Button from '@/app/components/ui/Button';
import SectionHeading from '@/app/components/ui/SectionHeading';
import Icon from '@/app/components/ui/Icon';
import PracticalDetails from '@/app/components/ui/PracticalDetails';

const TOPIC_ICONS: Record<string, string> = {
  'agents-in-production': 'accessibility',
  'ai-in-rnd': 'users',
  bootstrapping: 'rocket',
};

export default function SpeakingSection() {
  const { SPEAKING_CONTENT, UI } = useContent();
  return (
    <section
      id="speaking"
      className="py-20 sm:py-24 md:py-32 bg-[var(--color-bg-secondary)]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-5 lg:space-y-6"
        >
          <SectionHeading
            title={SPEAKING_CONTENT.title}
            description={SPEAKING_CONTENT.description}
            className="mb-7 md:mb-10"
          />

          <ul className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {SPEAKING_CONTENT.topics.map((topic) => (
              <motion.li key={topic.id} variants={fadeInUp} className="h-full">
                <Card className="h-full">
                  <div className="space-y-4">
                    <span
                      aria-hidden="true"
                      className="flex items-center justify-center w-11 h-11 rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-secondary)] ring-1 ring-inset ring-blue-100"
                    >
                      <Icon name={TOPIC_ICONS[topic.id] ?? 'sparkles'} className="w-5 h-5" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                      {topic.title}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-relaxed text-[var(--color-text-secondary)]">
                      {topic.description}
                    </p>
                  </div>
                </Card>
              </motion.li>
            ))}
          </ul>

          <motion.div
            variants={fadeInUp}
            className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button variant="primary" size="lg" href="#contact">
              {SPEAKING_CONTENT.cta}
              <Icon name="arrowRight" strokeWidth={2} className="w-4 h-4 rtl:-scale-x-100" />
            </Button>
            <Button variant="outline" size="lg" href={SPEAKING_CONTENT.featured.url}>
              <Icon name="video" className="w-4 h-4" />
              {UI.watchEpisode}
            </Button>
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="text-center text-sm text-[var(--color-text-secondary)]"
          >
            {SPEAKING_CONTENT.featured.label}
          </motion.p>

          <motion.div variants={fadeInUp} className="pt-2">
            <PracticalDetails />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
