import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageSquare, MapPin, ArrowUp } from 'lucide-react';
import { scrollToTarget } from '../utils/smoothScroll';
import skynetLogo from '../assets/skynet-solusindo-logo.jpeg';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href, -70);
  };

  const scrollToTop = () => {
    scrollToTarget('#hero', -70);
  };

  return (
    <footer className="bg-[#101010] text-[#F4F0E8] border-t border-[#2A2A2A] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid with Gentle Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2A2A2A]"
        >

          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 px-2.5 py-1 bg-[#171717] rounded-xl border border-[#2A2A2A] flex items-center justify-center">
                <img
                  src={skynetLogo}
                  alt="SkyNet Solusindo"
                  className="h-full w-auto max-w-[130px] object-contain"
                />
              </div>
            </div>

            <p className="text-xs text-[#9A968F] leading-relaxed max-w-sm">
              {t('footer.companyDesc')}
            </p>

            <div className="pt-2 text-xs text-[#77736D] space-y-1 font-mono">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C47745]" />
                <span>Banjarsari, Kota Surakarta, Jawa Tengah</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-[#C47745]" />
                <span>{t('footer.officialWa')}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C47745]">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs text-[#9A968F]">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleLinkClick(e, '#hero')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.home')}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, '#about')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.about')}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, '#services')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.services')}
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => handleLinkClick(e, '#why-us')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.whyUs')}
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleLinkClick(e, '#process')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.process')}
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => handleLinkClick(e, '#portfolio')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.portfolio')}
                </a>
              </li>
              <li>
                <a
                  href="#calculator"
                  onClick={(e) => handleLinkClick(e, '#calculator')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.calculator')}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleLinkClick(e, '#faq')}
                  className="hover:text-[#F4F0E8] transition-colors"
                >
                  {t('nav.faq')}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C47745]">
              {t('footer.servicesTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-[#9A968F]">
              <li>{t('services.items.laptopRepair.title')}</li>
              <li>{t('services.items.pcRepair.title')}</li>
              <li>{t('services.items.upgrade.title')}</li>
              <li>{t('services.items.osInstall.title')}</li>
              <li>{t('services.items.virusRemoval.title')}</li>
              <li>{t('services.items.troubleshooting.title')}</li>
              <li>{t('services.items.maintenance.title')}</li>
            </ul>
          </div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77736D]">
          <div>
            © {new Date().getFullYear()} SkyNet Solusindo. {t('footer.rights')}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs text-[#9A968F] hover:text-[#C47745] transition-colors"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
