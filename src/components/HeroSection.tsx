import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import {
  MessageSquare,
  ArrowRight,
  Cpu,
  CheckCircle2,
  HardDrive,
  Laptop,
  ShieldCheck
} from 'lucide-react';
import { scrollToTarget } from '../utils/smoothScroll';

interface HeroSectionProps {
  isIntroComplete?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isIntroComplete = true }) => {
  const { t } = useTranslation();

  // Gentle, high-performance scroll parallax for hero visual elements
  const { scrollY } = useScroll();
  const auraY = useTransform(scrollY, [0, 600], [0, 70]);
  const cardScrollY = useTransform(scrollY, [0, 600], [0, 36]);
  const cardScrollOpacity = useTransform(scrollY, [0, 500], [1, 0.8]);

  const handleScrollTo = (targetId: string) => {
    scrollToTarget(targetId, -70);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: isIntroComplete ? 0.08 : 0.4,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.94, y: 16 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen pt-28 sm:pt-32 pb-16 flex flex-col justify-center overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Warm Copper ambient aura with smooth scroll parallax */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isIntroComplete ? 1 : 0 }}
        style={{ y: auraY }}
        transition={{ duration: 0.9 }}
        className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[480px] h-[480px] ambient-copper pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Editorial Headline & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isIntroComplete ? "visible" : "hidden"}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Status Pill Badge */}
            <motion.div variants={itemVariants} className="inline-block mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C47745]/10 border border-[#C47745]/30 text-[#C47745] text-xs font-mono font-medium tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#C47745] animate-pulse" />
                <span>{t('hero.badge')}</span>
              </div>
            </motion.div>

            {/* Main Headline (Expressive Editorial Typography with text reveal) */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#171717] dark:text-[#F4F0E8] leading-[1.08] mb-6 font-serif"
            >
              {t('hero.headline')}
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg lg:text-xl text-[#77736D] dark:text-[#9A968F] max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8 font-normal"
            >
              {t('hero.subheadline')}
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('#contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-medium text-sm text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] shadow-warm-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('#services')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-[#171717] dark:text-[#F4F0E8] bg-transparent hover:bg-[#EFE9DF] dark:hover:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] hover:border-[#C47745]/60 transition-all duration-200"
              >
                <span>{t('hero.ctaSecondary')}</span>
              </button>
            </motion.div>

            {/* Trust Points */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#E2DACD] dark:border-[#2A2A2A]"
            >
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-[#77736D] dark:text-[#9A968F]">
                <CheckCircle2 className="w-4 h-4 text-[#C47745] flex-shrink-0" />
                <span>{t('hero.trustPoint1')}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-[#77736D] dark:text-[#9A968F]">
                <CheckCircle2 className="w-4 h-4 text-[#C47745] flex-shrink-0" />
                <span>{t('hero.trustPoint2')}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-[#77736D] dark:text-[#9A968F]">
                <CheckCircle2 className="w-4 h-4 text-[#C47745] flex-shrink-0" />
                <span>{t('hero.trustPoint3')}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Hardware Composition with subtle scroll depth */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate={isIntroComplete ? "visible" : "hidden"}
            style={{ y: cardScrollY, opacity: cardScrollOpacity }}
            className="lg:col-span-5 relative flex items-center justify-center will-change-transform w-full mt-4 lg:mt-0"
          >
            <div className="relative w-full max-w-full sm:max-w-[440px] md:max-w-[480px] lg:max-w-[460px] p-4 xs:p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-lg">
              
              {/* Header Info */}
              <div className="flex items-center justify-between gap-2 pb-3 md:pb-4 border-b border-[#E2DACD] dark:border-[#2A2A2A] mb-3.5 md:mb-5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#C47745] shrink-0 animate-pulse" />
                  <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] truncate">
                    Hardware Diagnostics
                  </span>
                </div>
                <span className="shrink-0 text-[10px] md:text-[11px] font-mono px-2 py-0.5 rounded bg-[#C47745]/10 text-[#C47745] font-medium border border-[#C47745]/20">
                  SkyNet Lab
                </span>
              </div>

              {/* Hardware Diagnostic Cards Grid */}
              <div className="space-y-2.5 xs:space-y-3 md:space-y-3">
                {/* Item 1: Laptop Care */}
                <div className="p-3 xs:p-3.5 md:p-3.5 rounded-xl xs:rounded-2xl bg-[#F4F0E8] dark:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] transition-all duration-200">
                  {/* Desktop Layout (md+) */}
                  <div className="hidden md:flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-white dark:bg-[#171717] text-[#C47745]">
                        <Laptop className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8]">
                          Laptop & Notebook Care
                        </div>
                        <div className="text-[11px] text-[#77736D] dark:text-[#9A968F]">
                          Motherboard & Physical Maintenance
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-[#C47745]">Ready</span>
                  </div>

                  {/* Mobile Layout (< md) */}
                  <div className="md:hidden flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-1.5 rounded-lg bg-white dark:bg-[#171717] text-[#C47745] shrink-0 shadow-sm">
                          <Laptop className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8] truncate">
                          Laptop & Notebook Care
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C47745]" />
                        Ready
                      </span>
                    </div>
                    <p className="pl-8 text-[11px] text-[#77736D] dark:text-[#9A968F] leading-tight">
                      Motherboard & Physical Maintenance
                    </p>
                  </div>
                </div>

                {/* Item 2: High-Speed SSD Migration */}
                <div className="p-3 xs:p-3.5 md:p-3.5 rounded-xl xs:rounded-2xl bg-[#F4F0E8] dark:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] transition-all duration-200">
                  {/* Desktop Layout (md+) */}
                  <div className="hidden md:flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-white dark:bg-[#171717] text-[#C47745]">
                        <HardDrive className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8]">
                          High-Speed SSD Migration
                        </div>
                        <div className="text-[11px] text-[#77736D] dark:text-[#9A968F]">
                          NVMe M.2 / SATA III Fast Read
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400">Optimal</span>
                  </div>

                  {/* Mobile Layout (< md) */}
                  <div className="md:hidden flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-1.5 rounded-lg bg-white dark:bg-[#171717] text-[#C47745] shrink-0 shadow-sm">
                          <HardDrive className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8] truncate">
                          High-Speed SSD Migration
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Optimal
                      </span>
                    </div>
                    <p className="pl-8 text-[11px] text-[#77736D] dark:text-[#9A968F] leading-tight">
                      NVMe M.2 / SATA III Fast Read
                    </p>
                  </div>
                </div>

                {/* Item 3: Thermal Paste Repasting */}
                <div className="p-3 xs:p-3.5 md:p-3.5 rounded-xl xs:rounded-2xl bg-[#F4F0E8] dark:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] transition-all duration-200">
                  {/* Desktop Layout (md+) */}
                  <div className="hidden md:flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-white dark:bg-[#171717] text-[#C47745]">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8]">
                          Thermal Paste Repasting
                        </div>
                        <div className="text-[11px] text-[#77736D] dark:text-[#9A968F]">
                          High Conductivity CPU/GPU Cooling
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-[#C47745]">Protected</span>
                  </div>

                  {/* Mobile Layout (< md) */}
                  <div className="md:hidden flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-1.5 rounded-lg bg-white dark:bg-[#171717] text-[#C47745] shrink-0 shadow-sm">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8] truncate">
                          Thermal Paste Repasting
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C47745]" />
                        Protected
                      </span>
                    </div>
                    <p className="pl-8 text-[11px] text-[#77736D] dark:text-[#9A968F] leading-tight">
                      High Conductivity CPU/GPU Cooling
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Callout */}
              <div className="mt-3.5 md:mt-5 pt-3 md:pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A]">
                {/* Mobile View (< md) */}
                <div className="md:hidden flex flex-col xs:flex-row xs:items-center justify-between gap-2 text-[11px] font-mono text-[#77736D] dark:text-[#9A968F]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C47745] shrink-0" />
                    <span className="truncate">Surakarta Workshop</span>
                  </div>
                  <a
                    href="https://wa.me/6285868140539"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[#C47745] font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>WA: 0858-6814-0539</span>
                  </a>
                </div>

                {/* Desktop View (md+) - Exact original preserved */}
                <div className="hidden md:flex items-center justify-between text-xs text-[#77736D] dark:text-[#9A968F]">
                  <div className="flex items-center gap-1.5 font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C47745]" />
                    <span>Surakarta Workshop</span>
                  </div>
                  <div className="font-mono text-[#C47745] font-semibold">
                    WA: 0858-6814-0539
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
