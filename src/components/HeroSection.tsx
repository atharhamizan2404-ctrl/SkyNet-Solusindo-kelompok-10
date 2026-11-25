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
              className="text-3xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#171717] dark:text-[#F4F0E8] leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6 font-serif"
            >
              {t('hero.headline')}
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-lg lg:text-xl text-[#77736D] dark:text-[#9A968F] max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-7 sm:mb-8 font-normal"
            >
              {t('hero.subheadline')}
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10 w-full"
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

          {/* Right Column: Hardware Diagnostics / SkyNet Lab */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate={isIntroComplete ? "visible" : "hidden"}
            style={{ y: cardScrollY, opacity: cardScrollOpacity }}
            className="lg:col-span-5 relative w-full mt-6 lg:mt-0 flex items-center justify-center will-change-transform"
          >
            {/* ======================================================== */}
            {/* 1. DESKTOP EXPERIENCE (min-width: 768px - md and above)  */}
            {/* 100% PRESERVED ORIGINAL DESKTOP DESIGN & STRUCTURE        */}
            {/* ======================================================== */}
            <div className="hidden md:block relative w-full max-w-[420px] sm:max-w-[460px] p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-lg">
              {/* Header Info */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E2DACD] dark:border-[#2A2A2A] mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C47745]" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8]">
                    Hardware Diagnostics
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#C47745]/10 text-[#C47745] font-medium">
                  SkyNet Lab
                </span>
              </div>

              {/* Hardware Diagnostic Cards Grid */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#F4F0E8] dark:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] flex items-center justify-between">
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

                <div className="p-3.5 rounded-2xl bg-[#F4F0E8] dark:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] flex items-center justify-between">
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

                <div className="p-3.5 rounded-2xl bg-[#F4F0E8] dark:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] flex items-center justify-between">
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
              </div>

              {/* Bottom Quick Callout */}
              <div className="mt-5 pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A] flex items-center justify-between text-xs text-[#77736D] dark:text-[#9A968F]">
                <div className="flex items-center gap-1.5 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C47745]" />
                  <span>Surakarta Workshop</span>
                </div>
                <div className="font-mono text-[#C47745] font-semibold">
                  WA: 0858-6814-0539
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* 2. DEDICATED SMARTPHONE EXPERIENCE (max-width: 767px)    */}
            {/* Truly distinct, native mobile hardware diagnostic deck   */}
            {/* ======================================================== */}
            <div className="block md:hidden w-full space-y-3.5">
              {/* Mobile Console Header */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2DACD] dark:border-[#2A2A2A]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C47745] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C47745]" />
                    </span>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] truncate">
                      Hardware Diagnostics
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#C47745]/15 text-[#C47745] font-bold border border-[#C47745]/30">
                    SkyNet Lab
                  </span>
                </div>
                <p className="pt-2 text-[11px] text-[#77736D] dark:text-[#9A968F] leading-relaxed">
                  Monitoring diagnosa performa & kesehatan hardware komputer di workshop Solo.
                </p>
              </div>

              {/* Mobile Diagnostic Modules (Distinct Touch-Optimized Cards) */}
              <div className="space-y-3">
                {/* Module 1: Laptop Care */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-xl bg-[#C47745]/10 text-[#C47745] shrink-0">
                        <Laptop className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8] leading-tight">
                          Laptop & Notebook Care
                        </h4>
                        <span className="text-[10px] font-mono text-[#77736D] dark:text-[#9A968F]">
                          Mainboard & Power Line
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C47745]" />
                      READY
                    </span>
                  </div>
                  <p className="text-[11px] text-[#77736D] dark:text-[#9A968F] leading-snug mb-3">
                    Pemeriksaan sirkuit motherboard, perbaikan engsel patah, soket daya, dan baterai.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Circuit Check
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Hinge Rebuild
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      DC Jack
                    </span>
                  </div>
                </div>

                {/* Module 2: SSD Migration */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                        <HardDrive className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8] leading-tight">
                          High-Speed SSD Migration
                        </h4>
                        <span className="text-[10px] font-mono text-[#77736D] dark:text-[#9A968F]">
                          NVMe M.2 / SATA III Fast Read
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      OPTIMAL
                    </span>
                  </div>
                  <p className="text-[11px] text-[#77736D] dark:text-[#9A968F] leading-snug mb-3">
                    Upgrade storage berkecepatan tinggi hingga 3.500+ MB/s dengan garansi data tetap aman.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Boot 5-8 Detik
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Zero Data Loss
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Gen 3/4 NVMe
                    </span>
                  </div>
                </div>

                {/* Module 3: Thermal Paste Repasting */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-xl bg-[#C47745]/10 text-[#C47745] shrink-0">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#171717] dark:text-[#F4F0E8] leading-tight">
                          Thermal Paste Repasting
                        </h4>
                        <span className="text-[10px] font-mono text-[#77736D] dark:text-[#9A968F]">
                          High Conductivity Cooling
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C47745]" />
                      PROTECTED
                    </span>
                  </div>
                  <p className="text-[11px] text-[#77736D] dark:text-[#9A968F] leading-snug mb-3">
                    Aplikasi pasta termal konduktivitas tinggi & pembersihan debu heatsink untuk cegah overheat.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Suhu Turun 15-20°C
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Anti-Throttle
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4F0E8] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F]">
                      Fan Cleaning
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile Workshop & Hotline Action Bar */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm space-y-3">
                <div className="flex items-center justify-between text-xs text-[#77736D] dark:text-[#9A968F] font-mono">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C47745] shrink-0" />
                    <span className="font-semibold text-[#171717] dark:text-[#F4F0E8]">Surakarta Workshop</span>
                  </div>
                  <span className="text-[11px] text-[#C47745] font-semibold">Sen - Sab 09:00 - 18:00</span>
                </div>
                
                <a
                  href="https://wa.me/6285868140539?text=Halo%20SkyNet%20Solusindo%2C%20saya%20ingin%20konsultasi%20mengenai%20diagnosa%20hardware%20komputer%2Flaptop."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-mono text-xs font-bold text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] shadow-warm-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Konsultasi WA: 0858-6814-0539</span>
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
