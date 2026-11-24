import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Settings, Check, Sun, Moon, Laptop, Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeMode, Language } from '../types';

export const SettingsDropdown: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = (i18n.language.startsWith('en') ? 'en' : 'id') as Language;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const changeLanguage = (lang: Language) => {
    i18n.changeLanguage(lang);
  };

  const themeOptions: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'light', label: t('nav.light') || 'Light Mode', icon: <Sun className="w-4 h-4 text-[#C47745]" /> },
    { mode: 'system', label: t('nav.system') || 'System Mode', icon: <Laptop className="w-4 h-4 text-[#77736D]" /> },
    { mode: 'dark', label: t('nav.dark') || 'Dark Mode', icon: <Moon className="w-4 h-4 text-[#D8CBB8]" /> },
  ];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Settings Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Platform Settings"
        className={`flex items-center justify-center p-2 sm:p-2.5 rounded-xl transition-all duration-200 border ${
          isOpen
            ? 'bg-[#C47745]/15 text-[#C47745] border-[#C47745]/50 shadow-sm'
            : 'bg-white/80 dark:bg-[#171717] text-[#171717] dark:text-[#F4F0E8] border-[#E2DACD] dark:border-[#2A2A2A] hover:border-[#C47745]/50'
        }`}
      >
        <Settings className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#C47745]' : ''}`} />
      </button>

      {/* Editorial Warm Dropdown */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-[#F4F0E8] dark:bg-[#171717] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-xl p-3 text-[#171717] dark:text-[#F4F0E8] z-50 animate-in fade-in duration-150"
        >
          {/* Section A: LANGUAGE */}
          <div className="pb-3 border-b border-[#E2DACD] dark:border-[#2A2A2A]">
            <div className="flex items-center gap-2 px-2.5 py-1 mb-1 text-[11px] font-mono uppercase tracking-wider text-[#C47745] font-semibold">
              <Globe className="w-3.5 h-3.5" />
              <span>{t('nav.language') || 'Language'}</span>
            </div>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => changeLanguage('id')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  currentLang === 'id'
                    ? 'bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/40 font-semibold'
                    : 'text-[#77736D] dark:text-[#9A968F] hover:bg-[#EFE9DF] dark:hover:bg-[#222222] hover:text-[#171717] dark:hover:text-[#F4F0E8]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-sm leading-none" role="img" aria-label="Indonesia">🇮🇩</span>
                  <span>Bahasa Indonesia</span>
                </div>
                {currentLang === 'id' && <Check className="w-4 h-4 text-[#C47745]" />}
              </button>

              <button
                type="button"
                onClick={() => changeLanguage('en')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  currentLang === 'en'
                    ? 'bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/40 font-semibold'
                    : 'text-[#77736D] dark:text-[#9A968F] hover:bg-[#EFE9DF] dark:hover:bg-[#222222] hover:text-[#171717] dark:hover:text-[#F4F0E8]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-sm leading-none" role="img" aria-label="English">🇬🇧</span>
                  <span>English (EN)</span>
                </div>
                {currentLang === 'en' && <Check className="w-4 h-4 text-[#C47745]" />}
              </button>
            </div>
          </div>

          {/* Section B: APPEARANCE */}
          <div className="pt-3">
            <div className="flex items-center gap-2 px-2.5 py-1 mb-1 text-[11px] font-mono uppercase tracking-wider text-[#C47745] font-semibold">
              <Sun className="w-3.5 h-3.5" />
              <span>{t('nav.theme') || 'Appearance'}</span>
            </div>

            <div className="space-y-1">
              {themeOptions.map((opt) => (
                <button
                  key={opt.mode}
                  type="button"
                  onClick={() => setTheme(opt.mode)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    theme === opt.mode
                      ? 'bg-[#C47745]/15 text-[#C47745] border border-[#C47745]/40 font-semibold'
                      : 'text-[#77736D] dark:text-[#9A968F] hover:bg-[#EFE9DF] dark:hover:bg-[#222222] hover:text-[#171717] dark:hover:text-[#F4F0E8]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </div>
                  {theme === opt.mode && <Check className="w-4 h-4 text-[#C47745]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
