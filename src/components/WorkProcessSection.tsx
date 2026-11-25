import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Search,
  Calculator,
  ThumbsUp,
  Wrench,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const WorkProcessSection: React.FC = () => {
  const { t } = useTranslation();

  const stepIcons = [
    <MessageSquare className="w-5 h-5 text-[#C47745]" key="1" />,
    <Search className="w-5 h-5 text-[#C47745]" key="2" />,
    <Calculator className="w-5 h-5 text-[#C47745]" key="3" />,
    <ThumbsUp className="w-5 h-5 text-[#C47745]" key="4" />,
    <Wrench className="w-5 h-5 text-[#C47745]" key="5" />,
    <CheckCircle2 className="w-5 h-5 text-[#C47745]" key="6" />,
  ];

  const steps = [
    {
      step: '01',
      title: t('process.steps.0.title'),
      description: t('process.steps.0.description'),
    },
    {
      step: '02',
      title: t('process.steps.1.title'),
      description: t('process.steps.1.description'),
    },
    {
      step: '03',
      title: t('process.steps.2.title'),
      description: t('process.steps.2.description'),
    },
    {
      step: '04',
      title: t('process.steps.3.title'),
      description: t('process.steps.3.description'),
    },
    {
      step: '05',
      title: t('process.steps.4.title'),
      description: t('process.steps.4.description'),
    },
    {
      step: '06',
      title: t('process.steps.5.title'),
      description: t('process.steps.5.description'),
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-28 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
            <Clock className="w-3.5 h-3.5" />
            <span>{t('process.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight mb-5">
            {t('process.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('process.subtitle')}
          </p>
        </motion.div>

        {/* 6 Steps Grid with Directional Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 38, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
              className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm card-editorial flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-2xl bg-[#C47745]/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    {stepIcons[idx]}
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#2A2A2A] text-[#C47745] transition-colors group-hover:bg-[#C47745] group-hover:text-[#F4F0E8]">
                    {t('process.stepLabel', { step: item.step }) || `Langkah ${item.step}`}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#171717] dark:text-[#F4F0E8] mb-2.5 group-hover:text-[#C47745] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkProcessSection;
