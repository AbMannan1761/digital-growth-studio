import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone, TrendingUp, User } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, NAV_ITEMS, SERVICES } from '../../data/content';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-gradient-to-b from-slate-50 to-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold text-slate-900">
                {BRAND_CONFIG.name[lang]}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              {BRAND_CONFIG.tagline[lang]}
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              {lang === 'bn'
                ? 'ছোট ও মাঝারি ব্যবসা, ই-কমার্স, রেস্টুরেন্ট, শিক্ষা প্রতিষ্ঠান, ব্যক্তিগত ব্র্যান্ড এবং স্টার্টআপের জন্য সমন্বিত ডিজিটাল সেবা।'
                : 'Integrated digital marketing, branding, web development, and content solutions for growing businesses.'}
            </p>
            <a
              href={getWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t(COMMON_TEXT.whatsappCta)}
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-slate-900">
              {lang === 'bn' ? 'প্রয়োজনীয় লিংক' : 'Quick Links'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-600 transition-colors hover:text-emerald-700"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-slate-900">
              {lang === 'bn' ? 'মূল সেবাসমূহ' : 'Core Services'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-600 transition-colors hover:text-emerald-700"
                  >
                    {t(service.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-slate-900">
              {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span className="font-bold text-slate-900">
                  {BRAND_CONFIG.contact.contactPerson[lang]}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <a
                  href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
                  className="font-bold text-slate-900 transition-colors hover:text-emerald-700"
                >
                  {BRAND_CONFIG.contact.phoneDisplay[lang]}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="break-all transition-colors hover:text-slate-900"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.location[lang]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.workingHours[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {currentYear} {BRAND_CONFIG.name[lang]}.{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>
          <p>
            {lang === 'bn'
              ? 'ওয়েবসাইট, ভিডিও অ্যাড এবং পূর্ণাঙ্গ ডিজিটাল ও অ্যাড সলিউশন।'
              : 'Websites, video ads, and complete digital & advertising solutions.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
