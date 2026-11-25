import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Laptop, ShieldCheck, HeartHandshake, Wrench } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="py-24 sm:py-28 relative bg-[#EFE9DF]/50 dark:bg-[#141414] border-y border-[#E2DACD] dark:border-[#2A2A2A] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Staggered Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-16 text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C47745]/10 border border-[#C47745]/30 text-[#C47745] text-xs font-mono font-medium uppercase tracking-wider mb-4"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t('about.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight leading-tight mb-6">
            {t('about.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('about.intro')}
          </p>
        </motion.div>

        {/* 3 Editorial Pillars Grid with Sequential Stagger */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Pillar 1: Main Focus */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, transition: { duration: 0.25 } }}
            className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] card-editorial group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#C47745]/10 text-[#C47745] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
              <Laptop className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-3">
              {t('about.focusTitle')}
            </h3>
            <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed">
              {t('about.focusDesc')}
            </p>
          </motion.div>

          {/* Pillar 2: Commitment */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, transition: { duration: 0.25 } }}
            className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] card-editorial group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#C47745]/10 text-[#C47745] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-3">
              {t('about.commitmentTitle')}
            </h3>
            <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed">
              {t('about.commitmentDesc')}
            </p>
          </motion.div>

          {/* Pillar 3: Approach */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, transition: { duration: 0.25 } }}
            className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] card-editorial group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#C47745]/10 text-[#C47745] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-3">
              {t('about.approachTitle')}
            </h3>
            <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed">
              {t('about.approachDesc')}
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
