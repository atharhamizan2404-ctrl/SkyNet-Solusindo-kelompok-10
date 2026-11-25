import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Laptop,
  Monitor,
  HardDrive,
  Disc3,
  ShieldAlert,
  Wrench,
  Cpu,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 'laptopRepair',
      icon: <Laptop className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.laptopRepair.title'),
      description: t('services.items.laptopRepair.description'),
      whatsapp: t('services.items.laptopRepair.whatsapp'),
    },
    {
      id: 'pcRepair',
      icon: <Monitor className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.pcRepair.title'),
      description: t('services.items.pcRepair.description'),
      whatsapp: t('services.items.pcRepair.whatsapp'),
    },
    {
      id: 'upgrade',
      icon: <HardDrive className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.upgrade.title'),
      description: t('services.items.upgrade.description'),
      whatsapp: t('services.items.upgrade.whatsapp'),
    },
    {
      id: 'osInstall',
      icon: <Disc3 className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.osInstall.title'),
      description: t('services.items.osInstall.description'),
      whatsapp: t('services.items.osInstall.whatsapp'),
    },
    {
      id: 'virusRemoval',
      icon: <ShieldAlert className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.virusRemoval.title'),
      description: t('services.items.virusRemoval.description'),
      whatsapp: t('services.items.virusRemoval.whatsapp'),
    },
    {
      id: 'troubleshooting',
      icon: <Wrench className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.troubleshooting.title'),
      description: t('services.items.troubleshooting.description'),
      whatsapp: t('services.items.troubleshooting.whatsapp'),
    },
    {
      id: 'maintenance',
      icon: <Cpu className="w-6 h-6 text-[#C47745]" />,
      title: t('services.items.maintenance.title'),
      description: t('services.items.maintenance.description'),
      whatsapp: t('services.items.maintenance.whatsapp'),
    },
  ];

  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/6285868140539?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="services" className="py-24 sm:py-28 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with Smooth Reveal */}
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
            <span>{t('services.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight mb-5">
            {t('services.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Cards Grid with Staggered Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 38, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm card-editorial flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#C47745]/10 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-3 group-hover:text-[#C47745] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A]">
                <a
                  href={getWhatsAppLink(service.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#171717] dark:text-[#F4F0E8] hover:text-[#C47745] dark:hover:text-[#C47745] transition-colors py-1 group/btn"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C47745]" />
                    <span>{t('services.consultBtn')}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1.5 text-[#C47745]" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note with Fade */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-[#77736D] dark:text-[#9A968F] italic">
            {t('services.priceNote')}
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesSection;
