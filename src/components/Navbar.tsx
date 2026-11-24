import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { SettingsDropdown } from './SettingsDropdown';
import { scrollToTarget } from '../utils/smoothScroll';
import skynetLogo from '../assets/skynet-solusindo-logo.jpeg';

export const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: t('nav.home') || 'Home' },
    { href: '#about', label: t('nav.about') || 'About' },
    { href: '#services', label: t('nav.services') || 'Services' },
    { href: '#why-us', label: t('nav.whyUs') || 'Why Us' },
    { href: '#process', label: t('nav.process') || 'Process' },
    { href: '#portfolio', label: t('nav.portfolio') || 'Portfolio' },
    { href: '#calculator', label: t('nav.calculator') || 'Price Estimator' },
    { href: '#contact', label: t('nav.contact') || 'Contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToTarget(href, -70);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-[#F4F0E8]/95 dark:bg-[#101010]/95 backdrop-blur-md border-b border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm py-3'
        : 'bg-transparent py-4 sm:py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Editorial Title */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#C47745] rounded-xl p-1"
            aria-label="SkyNet Solusindo Home"
          >
            <div className="h-9 sm:h-10 px-2 py-0.5 bg-[#171717] rounded-xl border border-[#2A2A2A] shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-102">
              <img
                src={skynetLogo}
                alt="SkyNet Solusindo Official Logo"
                className="h-full w-auto max-w-[120px] sm:max-w-[135px] object-contain"
                loading="eager"
              />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative px-3 py-1.5 text-xs xl:text-sm font-medium text-[#77736D] dark:text-[#9A968F] hover:text-[#171717] dark:hover:text-[#F4F0E8] rounded-lg transition-colors group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-[#C47745] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Desktop Controls: Settings & Consultation CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <SettingsDropdown />

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] rounded-xl shadow-warm-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t('nav.consultation') || 'Konsultasi'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Right Controls: Settings + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <SettingsDropdown />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-xl text-[#171717] dark:text-[#F4F0E8] hover:bg-[#EFE9DF] dark:hover:bg-[#1F1F1F] border border-[#E2DACD] dark:border-[#2A2A2A] focus:outline-none focus:ring-2 focus:ring-[#C47745]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#E2DACD] dark:border-[#2A2A2A] bg-[#F4F0E8] dark:bg-[#101010] px-4 pt-3 pb-6 shadow-xl transition-all animate-in fade-in duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-1 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3.5 py-2.5 text-sm font-medium text-[#171717] dark:text-[#F4F0E8] hover:bg-[#EFE9DF] dark:hover:bg-[#171717] rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E2DACD] dark:border-[#2A2A2A]">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] rounded-xl shadow-warm-sm transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('hero.ctaPrimary') || 'Konsultasi Sekarang'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
