import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FolderKanban, ExternalLink, X, MessageSquare } from 'lucide-react';
import { Skeleton } from './Skeleton';

interface CaseStudy {
  id: string;
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  before: string;
  after: string;
  tags: string[];
  image: string;
}

export const PortfolioSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [imagesLoaded, setImagesLoaded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCase) {
        setSelectedCase(null);
      }
    };
    if (selectedCase) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCase]);

  const cases: CaseStudy[] = [
    {
      id: 'case-1',
      category: 'laptop',
      categoryLabel: t('portfolio.items.0.categoryLabel') || 'Laptop Maintenance',
      title: t('portfolio.items.0.title'),
      description: t('portfolio.items.0.description'),
      before: t('portfolio.items.0.before'),
      after: t('portfolio.items.0.after'),
      tags: ['Overheating', 'Repaste Thermal', 'Deep Cleaning'],
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'case-2',
      category: 'upgrade',
      categoryLabel: t('portfolio.items.1.categoryLabel') || 'RAM & SSD Upgrade',
      title: t('portfolio.items.1.title'),
      description: t('portfolio.items.1.description'),
      before: t('portfolio.items.1.before'),
      after: t('portfolio.items.1.after'),
      tags: ['SSD NVMe', 'Upgrade RAM', 'Data Cloning'],
      image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'case-3',
      category: 'pc',
      categoryLabel: t('portfolio.items.2.categoryLabel') || 'Perbaikan PC',
      title: t('portfolio.items.2.title'),
      description: t('portfolio.items.2.description'),
      before: t('portfolio.items.2.before'),
      after: t('portfolio.items.2.after'),
      tags: ['No Display', 'PSU Diagnostic', 'PC Desktop'],
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'case-4',
      category: 'software',
      categoryLabel: t('portfolio.items.3.categoryLabel') || 'Windows & Malware',
      title: t('portfolio.items.3.title'),
      description: t('portfolio.items.3.description'),
      before: t('portfolio.items.3.before'),
      after: t('portfolio.items.3.after'),
      tags: ['Adware Removal', 'Clean Install', 'Driver Setup'],
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const handleImageLoad = (id: string) => {
    setImagesLoaded((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="portfolio"
      className="py-24 sm:py-28 relative bg-[#EFE9DF]/50 dark:bg-[#141414] border-y border-[#E2DACD] dark:border-[#2A2A2A] transition-colors duration-200"
    >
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
            <FolderKanban className="w-3.5 h-3.5" />
            <span>{t('portfolio.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight mb-5">
            {t('portfolio.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('portfolio.subtitle')}
          </p>
        </motion.div>

        {/* Portfolio Cards Grid with Cinematic Image Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {cases.map((c, index) => {
            const isLoaded = imagesLoaded[c.id];

            return (
              <motion.div
                key={c.id}
                role="button"
                tabIndex={0}
                aria-label={`${c.title} - ${t('portfolio.viewDetails')}`}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                onClick={() => setSelectedCase(c)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCase(c);
                  }
                }}
                className="group cursor-pointer rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm card-editorial overflow-hidden flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47745]"
              >
                {/* Image Container with Skeleton Shimmer Placeholder & Cinematic Zoom */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#D8CBB8]/30 dark:bg-[#2A2A2A]">
                  {!isLoaded && (
                    <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
                  )}
                  <motion.img
                    initial={{ scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    onLoad={() => handleImageLoad(c.id)}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#101010]/80 text-[#F4F0E8] backdrop-blur-sm border border-[#2A2A2A]">
                      {c.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-7">
                  <h3 className="text-xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-3 group-hover:text-[#C47745] transition-colors leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed line-clamp-2 mb-5">
                    {c.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {c.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[#EFE9DF] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F] font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A] flex items-center justify-between text-xs font-semibold text-[#C47745]">
                    <span>{t('portfolio.viewDetails')}</span>
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Lightbox Modal */}
        {selectedCase && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-case-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedCase(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-2xl p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-[#EFE9DF] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F] hover:text-[#171717] dark:hover:text-[#F4F0E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47745]"
                aria-label={t('portfolio.closeModal')}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-xs font-mono font-semibold text-[#C47745] uppercase tracking-wider mb-2">
                {selectedCase.categoryLabel}
              </div>

              <h2 id="modal-case-title" className="text-2xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-4">
                {selectedCase.title}
              </h2>

              <p className="text-sm text-[#77736D] dark:text-[#9A968F] leading-relaxed mb-6">
                {selectedCase.description}
              </p>

              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border border-[#E2DACD] dark:border-[#2A2A2A]">
                  <div className="text-xs font-mono font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1">
                    {t('portfolio.before')}
                  </div>
                  <div className="text-sm text-[#171717] dark:text-[#F4F0E8]">
                    {selectedCase.before}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border border-[#E2DACD] dark:border-[#2A2A2A]">
                  <div className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                    {t('portfolio.after')}
                  </div>
                  <div className="text-sm text-[#171717] dark:text-[#F4F0E8]">
                    {selectedCase.after}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedCase.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-lg bg-[#EFE9DF] dark:bg-[#222222] text-[#77736D] dark:text-[#9A968F] font-mono"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://wa.me/6285868140539?text=${encodeURIComponent(
                    isEn
                      ? `Hello SkyNet Solusindo, I would like to consult regarding computer/laptop repair for a case similar to: ${selectedCase.title}`
                      : `Halo SkyNet Solusindo, saya ingin konsultasi mengenai perbaikan komputer/laptop dengan kendala serupa kasus: ${selectedCase.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('portfolio.consultCase')}</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default PortfolioSection;
