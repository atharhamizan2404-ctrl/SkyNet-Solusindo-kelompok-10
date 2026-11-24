import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: t('faq.items.0.question'),
      a: t('faq.items.0.answer'),
    },
    {
      q: t('faq.items.1.question'),
      a: t('faq.items.1.answer'),
    },
    {
      q: t('faq.items.2.question'),
      a: t('faq.items.2.answer'),
    },
    {
      q: t('faq.items.3.question'),
      a: t('faq.items.3.answer'),
    },
    {
      q: t('faq.items.4.question'),
      a: t('faq.items.4.answer'),
    },
    {
      q: t('faq.items.5.question'),
      a: t('faq.items.5.answer'),
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 sm:py-28 relative bg-[#EFE9DF]/50 dark:bg-[#141414] border-y border-[#E2DACD] dark:border-[#2A2A2A] transition-colors duration-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with Staggered Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C47745]/10 border border-[#C47745]/30 text-[#C47745] text-xs font-mono font-medium uppercase tracking-wider mb-4"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t('faq.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight mb-5">
            {t('faq.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('faq.subtitle')}
          </p>
        </motion.div>

        {/* Accordion List with Sequential Entrance */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47745]"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="text-base sm:text-lg font-bold text-[#171717] dark:text-[#F4F0E8] leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center bg-[#F4F0E8] dark:bg-[#222222] text-[#C47745] flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#C47745]/15' : ''
                      }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-label={faq.q}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed border-t border-[#E2DACD]/60 dark:border-[#2A2A2A]/60 mt-1">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
