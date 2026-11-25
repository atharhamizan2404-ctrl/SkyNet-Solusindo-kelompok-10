import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageCircle, FileText, CheckCircle, Lightbulb, MessageSquare } from 'lucide-react';

export const AdvantagesSection: React.FC = () => {
  const { t } = useTranslation();

  const items = [
    {
      num: '01',
      icon: <MessageCircle className="w-5 h-5 text-[#C47745]" />,
      title: t('whyUs.items.0.title'),
      description: t('whyUs.items.0.description'),
    },
    {
      num: '02',
      icon: <FileText className="w-5 h-5 text-[#C47745]" />,
      title: t('whyUs.items.1.title'),
      description: t('whyUs.items.1.description'),
    },
    {
      num: '03',
      icon: <CheckCircle className="w-5 h-5 text-[#C47745]" />,
      title: t('whyUs.items.2.title'),
      description: t('whyUs.items.2.description'),
    },
    {
      num: '04',
      icon: <Lightbulb className="w-5 h-5 text-[#C47745]" />,
      title: t('whyUs.items.3.title'),
      description: t('whyUs.items.3.description'),
    },
    {
      num: '05',
      icon: <MessageSquare className="w-5 h-5 text-[#C47745]" />,
      title: t('whyUs.items.4.title'),
      description: t('whyUs.items.4.description'),
    },
  ];

  return (
    <section
      id="why-us"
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
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C47745]/10 border border-[#C47745]/30 text-[#C47745] text-xs font-mono font-medium uppercase tracking-wider mb-4"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t('whyUs.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight leading-tight mb-5">
            {t('whyUs.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>

        {/* 5 Points Editorial Grid with Sequential Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {items.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
              className={`p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] card-editorial flex flex-col justify-between group ${idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-2.5 rounded-2xl bg-[#C47745]/10 transition-transform duration-300 group-hover:scale-110">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-mono font-bold text-[#D8CBB8] dark:text-[#77736D] transition-colors group-hover:text-[#C47745]">
                    {item.num}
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

export default AdvantagesSection;
