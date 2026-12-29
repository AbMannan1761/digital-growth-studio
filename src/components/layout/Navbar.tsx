import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Globe, Menu, TrendingUp, X } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, NAV_ITEMS } from '../../data/content';
import { Button } from '../ui/Button';

/** Distinct vibrant active & hover color per header menu item */
const NAV_ITEM_COLORS: Record<string, { active: string; hover: string }> = {
  '/': {
    active: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/30',
    hover: 'hover:bg-emerald-50 hover:text-emerald-700',
  },
  '/services': {
    active: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-500/30',
    hover: 'hover:bg-sky-50 hover:text-sky-700',
  },
  '/portfolio': {
    active: 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md shadow-violet-500/30',
    hover: 'hover:bg-violet-50 hover:text-violet-700',
  },
  '/process': {
    active: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/30',
    hover: 'hover:bg-amber-50 hover:text-amber-700',
  },
  '/packages': {
    active: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/30',
    hover: 'hover:bg-pink-50 hover:text-pink-700',
  },
  '/about': {
    active: 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md shadow-indigo-500/30',
    hover: 'hover:bg-indigo-50 hover:text-indigo-700',
  },
  '/faq': {
    active: 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/30',
    hover: 'hover:bg-teal-50 hover:text-teal-700',
  },
  '/contact': {
    active: 'bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white shadow-md shadow-fuchsia-500/30',
    hover: 'hover:bg-fuchsia-50 hover:text-fuchsia-700',
  },
};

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
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl">
      {/* Thin vibrant top accent ribbon */}
      <div
        className="h-1 w-full bg-gradient-to-r from-emerald-500 via-sky-500 via-50% to-fuchsia-500"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t(COMMON_TEXT.skipToContent)}
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-emerald-500"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-violet-600 text-white shadow-md shadow-teal-500/30 transition-transform duration-200 group-hover:scale-105">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="text-gradient block text-base font-extrabold tracking-tight sm:text-lg">
              {BRAND_CONFIG.name[lang]}
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-500 sm:block">
              {lang === 'bn'
                ? 'ওয়েবসাইট, ভিডিও অ্যাড ও সব ডিজিটাল সলিউশন'
                : 'All Digital Services & Ad Solutions'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav — each link changes to its own vivid color when active */}
        <nav
          aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Main navigation'}
          className="hidden lg:flex lg:items-center lg:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const palette = NAV_ITEM_COLORS[item.path] ?? NAV_ITEM_COLORS['/'];
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-bold transition-all duration-200 ${
                    isActive ? palette.active : `text-slate-700 ${palette.hover}`
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'bn' ? 'Switch language to English' : 'ভাষা বাংলায় পরিবর্তন করুন'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50 to-sky-50 px-2.5 py-2 text-xs font-bold text-violet-700 transition-colors hover:border-violet-300 hover:from-violet-100 hover:to-sky-100 cursor-pointer sm:px-3 sm:text-sm"
          >
            <Globe className="h-4 w-4 text-violet-600" aria-hidden="true" />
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700 lg:hidden cursor-pointer"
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
          className="border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-lg lg:hidden"
        >
          <nav
            aria-label={lang === 'bn' ? 'মোবাইল নেভিগেশন' : 'Mobile navigation'}
            className="flex flex-col space-y-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const palette = NAV_ITEM_COLORS[item.path] ?? NAV_ITEM_COLORS['/'];
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-bold transition-all ${
                      isActive ? palette.active : `text-slate-700 ${palette.hover}`
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-slate-200 pt-4">
            <Button to="/contact" size="md" className="w-full">
              {t(COMMON_TEXT.freeConsultation)}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
