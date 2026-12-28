import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Globe, Menu, TrendingUp, X } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, NAV_ITEMS } from '../../data/content';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t(COMMON_TEXT.skipToContent)}
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/30 transition-transform duration-200 group-hover:scale-105">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold text-white sm:text-lg">
              {BRAND_CONFIG.name[lang]}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-400 sm:block">
              {lang === 'bn' ? 'ওয়েবসাইট, ভিডিও অ্যাড ও সব ডিজিটাল সলিউশন' : 'All Digital Services & Ad Solutions'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Main navigation'} className="hidden lg:flex lg:items-center lg:gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-500/15 text-sky-300'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'bn' ? 'Switch language to English' : 'ভাষা বাংলায় পরিবর্তন করুন'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white cursor-pointer sm:px-3 sm:text-sm"
          >
            <Globe className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
          </button>

          <div className="hidden md:block">
            <Button to="/contact" size="sm">
              {t(COMMON_TEXT.freeConsultation)}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={
              mobileOpen
                ? lang === 'bn'
                  ? 'মেনু বন্ধ করুন'
                  : 'Close menu'
                : lang === 'bn'
                  ? 'মেনু খুলুন'
                  : 'Open menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-slate-600 hover:text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-slate-800 bg-[#080d1a] px-4 pt-3 pb-6 lg:hidden"
        >
          <nav
            aria-label={lang === 'bn' ? 'মোবাইল নেভিগেশন' : 'Mobile navigation'}
            className="flex flex-col space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500/15 text-sky-300'
                      : 'text-slate-200 hover:bg-slate-800/70 hover:text-white'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <Button to="/contact" size="md" className="w-full">
              {t(COMMON_TEXT.freeConsultation)}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
