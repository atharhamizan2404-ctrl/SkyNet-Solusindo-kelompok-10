import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { SettingsDropdown } from './SettingsDropdown';
import { scrollToTarget } from '../utils/smoothScroll';
import skynetLogo from '../assets/skynet-solusindo-logo.jpeg';

export const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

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

  // Track scroll depth and currently active section cleanly
  const updateNavigationState = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 20);

    const sectionIds = ['#hero', '#about', '#services', '#why-us', '#process', '#portfolio', '#calculator', '#contact'];
    const viewportOffset = 140;

    let current = '#hero';
    for (const id of sectionIds) {
      const el = document.querySelector(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportOffset) {
          current = id;
        }
      }
    }

    // Highlight Contact when user reaches bottom of page
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 60) {
      current = '#contact';
    }

    setActiveSection(current);
  }, []);

  useEffect(() => {
    updateNavigationState();
    window.addEventListener('scroll', updateNavigationState, { passive: true });
    return () => window.removeEventListener('scroll', updateNavigationState);
  }, [updateNavigationState]);

  // Close mobile drawer on Escape key or desktop resize
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href);
    setMobileMenuOpen(false);
    scrollToTarget(href, -76);
  };

  return (
    <>
      {/* Subtle Backdrop when Smartphone Dropdown is Open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/25 dark:bg-black/50 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-300 ease-out ${
          isScrolled
            ? 'bg-[#F4F0E8]/90 dark:bg-[#101010]/90 backdrop-blur-md border-b border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm py-2.5'
            : 'bg-transparent border-b border-transparent py-3.5 sm:py-4'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47745] rounded-xl p-0.5"
            aria-label="SkyNet Solusindo Home"
          >
            <div className="h-9 sm:h-10 px-2.5 py-1 bg-[#171717] rounded-xl border border-[#2A2A2A] shadow-warm-sm flex items-center justify-center transition-colors duration-200 group-hover:border-[#C47745]/50">
              <img
                src={skynetLogo}
                alt="SkyNet Solusindo Official Logo"
                className="h-full w-auto max-w-[118px] sm:max-w-[132px] object-contain"
                loading="eager"
              />
            </div>
          </a>

          {/* Desktop Navigation Pill Track */}
          <nav
            className={`hidden lg:flex items-center gap-0.5 xl:gap-1 px-1.5 py-1 rounded-full transition-colors duration-300 ${
              isScrolled
                ? 'bg-[#EFE9DF]/70 dark:bg-[#171717]/90 border border-[#E2DACD]/80 dark:border-[#2A2A2A]'
                : 'bg-[#EFE9DF]/50 dark:bg-[#171717]/65 border border-[#E2DACD]/60 dark:border-[#2A2A2A]/70 backdrop-blur-sm'
            }`}
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 xl:px-3.5 py-1.5 text-xs xl:text-[13px] font-medium whitespace-nowrap rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-[#171717] dark:text-[#F4F0E8]'
                      : 'text-[#77736D] dark:text-[#9A968F] hover:text-[#171717] dark:hover:text-[#F4F0E8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                      className="absolute inset-0 rounded-full bg-white dark:bg-[#242424] border border-[#E2DACD] dark:border-[#333333] shadow-warm-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C47745]" aria-hidden="true" />
                    )}
                    <span>{link.label}</span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Controls: Settings & Consultation CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <SettingsDropdown />

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] rounded-xl shadow-warm-sm transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t('nav.consultation') || 'Konsultasi'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile & Tablet Right Controls: Settings + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <SettingsDropdown />
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
              className={`w-10 h-10 inline-flex items-center justify-center rounded-xl border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47745] active:scale-95 ${
                mobileMenuOpen
                  ? 'bg-[#C47745]/15 text-[#C47745] border-[#C47745]/50'
                  : 'text-[#171717] dark:text-[#F4F0E8] bg-white/80 dark:bg-[#171717] hover:bg-[#EFE9DF] dark:hover:bg-[#1F1F1F] border-[#E2DACD] dark:border-[#2A2A2A]'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-dropdown"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close-icon"
                    initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <X className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu-icon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <Menu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Smartphone & Tablet Hamburger Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-dropdown"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden px-4 sm:px-6 pt-2.5"
          >
            <div className="max-w-7xl mx-auto rounded-2xl bg-[#F4F0E8] dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-lg p-3.5 max-h-[calc(100vh-5.5rem)] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-3.5">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 text-sm font-medium rounded-xl transition-colors duration-150 active:scale-[0.99] ${
                        isActive
                          ? 'bg-[#C47745]/12 text-[#C47745] border border-[#C47745]/35 font-semibold'
                          : 'text-[#171717] dark:text-[#F4F0E8] hover:bg-[#EFE9DF] dark:hover:bg-[#222222] border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            isActive ? 'text-[#C47745]' : 'text-[#77736D] dark:text-[#9A968F]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{link.label}</span>
                      </span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C47745]" aria-hidden="true" />}
                    </a>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#E2DACD] dark:border-[#2A2A2A]">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] rounded-xl shadow-warm-sm transition-colors duration-150 active:scale-[0.99]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('hero.ctaPrimary') || 'Konsultasi Sekarang'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  );
};
