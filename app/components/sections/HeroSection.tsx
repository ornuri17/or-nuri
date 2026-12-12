"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useContent } from "@/app/lib/i18n";
import { fadeInUp } from "@/app/lib/animations";
import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const { HERO_CONTENT, UI } = useContent();
  const roles = HERO_CONTENT.subheadline.split("|").map((role) => role.trim());

  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Depth on scroll: the light, the portrait and the copy leave at different speeds.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 40]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -40]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduceMotion ? 1 : 0]);

  // The warm light follows the pointer, slowly (mouse and pen only; touch keeps it still).
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--light-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--light-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={handlePointerMove}
      className="hero-backdrop hero-fullscreen relative isolate overflow-hidden -mt-16 pt-16 flex flex-col"
    >
      {/* Pointer light: a soft champagne glow that drifts toward the cursor */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="hero-light pointer-events-none absolute inset-0 -z-10"
      />

      <div className="flex-1 flex items-center max-w-7xl mx-auto px-6 sm:px-10 py-[clamp(1rem,3svh,2.5rem)] sm:py-16 w-full">
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-[clamp(1.25rem,4svh,3rem)] sm:gap-10 lg:gap-12 items-center w-full">
          {/* Copy */}
          <motion.div style={{ y: copyY, opacity: fade }} className="text-center lg:text-start">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="space-y-6 sm:space-y-8"
            >
              <p className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                {roles.map((role, index) => (
                  <span key={role} className="inline-flex items-center gap-3">
                    {index > 0 && (
                      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[var(--color-accent)]/70" />
                    )}
                    {role}
                  </span>
                ))}
              </p>
              <h1 className="text-[clamp(3.5rem,11vw,5rem)] lg:text-[clamp(5.5rem,8.5vw,8.75rem)] font-medium tracking-[-0.055em] leading-[0.92] text-[var(--color-text-primary)]">
                {HERO_CONTENT.headline}
              </h1>
              <p className="text-lg sm:text-2xl lg:text-[1.65rem] font-normal tracking-[-0.02em] leading-[1.4] text-[var(--color-text-secondary)] max-w-xl mx-auto lg:mx-0">
                {HERO_CONTENT.tagline}
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.15 }}
              className="mt-[clamp(1.5rem,4svh,3rem)] sm:mt-12 grid grid-cols-2 sm:flex gap-3 justify-center lg:justify-start"
            >
              <Button variant="primary" size="lg" href="#contact">
                {HERO_CONTENT.cta.primary}
                <Icon name="arrowRight" strokeWidth={2} className="hidden sm:block w-4 h-4 rtl:-scale-x-100" />
              </Button>
              <Button variant="outline" size="lg" href="#experience">
                {HERO_CONTENT.cta.secondary}
              </Button>
            </motion.div>
          </motion.div>

          {/* Portrait: a framed studio print with a hairline edge */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
            style={{ y: portraitY }}
            className="relative order-first lg:order-last"
          >
            <div className="relative mx-auto w-[clamp(9.5rem,calc(42svh-9rem),15rem)] sm:w-64 lg:w-full lg:max-w-[26rem]">
              <div className="portrait-frame relative aspect-[2/3] overflow-hidden rounded-[1.75rem]">
                <Image
                  src="/images/or-nuri-professional.jpg"
                  alt={UI.portraitAlt}
                  fill
                  className="object-cover object-top saturate-[0.9] brightness-[0.94]"
                  priority
                  sizes="(max-width: 640px) 15rem, (max-width: 1024px) 16rem, 26rem"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
