import React from 'react';
import { ArrowLeft, ArrowRight, Eye, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export type DemoSlug =
  | 'smb'
  | 'ecommerce'
  | 'restaurant'
  | 'education'
  | 'personal-brand'
  | 'startup';

const DEMO_TABS: Array<{ slug: DemoSlug; bn: string; en: string }> = [
  { slug: 'smb', bn: 'ছোট ও মাঝারি ব্যবসা', en: 'SME Business' },
  { slug: 'ecommerce', bn: 'ই-কমার্স', en: 'E-Commerce' },
  { slug: 'restaurant', bn: 'রেস্টুরেন্ট ও ক্যাফে', en: 'Restaurant' },
  { slug: 'education', bn: 'মাদ্রাসা ও শিক্ষা', en: 'Madrasa / EdTech' },
  { slug: 'personal-brand', bn: 'ব্যক্তিগত ব্র্যান্ড', en: 'Personal Brand' },
  { slug: 'startup', bn: 'স্টার্টআপ', en: 'Startup' },
];

interface DemoPreviewBarProps {
  activeSlug: DemoSlug;
  demoTitleBn: string;
  demoTitleEn: string;
}

export const DemoPreviewBar: React.FC<DemoPreviewBarProps> = ({
  activeSlug,
  demoTitleBn,
  demoTitleEn,
}) => {
  const { lang } = useLanguage();

  return (
    <div className="border-b border-amber-200/80 bg-gradient-to-r from-amber-50 via-white to-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'bn' ? 'হোমপেজে ফিরুন' : 'Back to Home'}
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'bn' ? 'নমুনা ডেমো:' : 'Live Sample:'}{' '}
              {lang === 'bn' ? demoTitleBn : demoTitleEn}
            </span>
          </div>

          <Link
            to={`/contact?service=web-development`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-700"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'bn' ? 'এমন ওয়েবসাইট বানান' : 'Build Similar Site'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Quick Demo Switcher */}
        <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="shrink-0 text-[11px] font-semibold text-slate-500 mr-1">
            {lang === 'bn' ? 'অন্যান্য ডেমো:' : 'Switch Demo:'}
          </span>
          {DEMO_TABS.map((tab) => {
            const isActive = tab.slug === activeSlug;
            return (
              <Link
                key={tab.slug}
                to={`/demo/${tab.slug}`}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700'
                }`}
              >
                {lang === 'bn' ? tab.bn : tab.en}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
