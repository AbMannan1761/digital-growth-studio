import React from 'react';
import { Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { TARGET_AUDIENCES } from '../../data/content';

const BADGE_COLORS = [
  'bg-amber-100 text-amber-600',
  'bg-emerald-100 text-emerald-600',
  'bg-rose-100 text-rose-600',
  'bg-sky-100 text-sky-600',
  'bg-violet-100 text-violet-600',
  'bg-teal-100 text-teal-600',
];

export const AudienceStrip: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      aria-label={lang === 'bn' ? 'আমরা কাদের জন্য কাজ করি' : 'Who we work with'}
      className="bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center">
          <p className="text-xs font-bold tracking-wider text-emerald-600 uppercase">
            {lang === 'bn' ? 'লক্ষ্য গ্রাহক' : 'Who We Serve'}
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            {lang === 'bn'
              ? 'যেসব ব্যবসা ও ব্র্যান্ডের জন্য আমাদের ডিজিটাল সেবা তৈরি'
              : 'Built for Growing Businesses & Modern Brands'}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {TARGET_AUDIENCES.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
            >
              <div
                className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${
                  BADGE_COLORS[idx % BADGE_COLORS.length]
                }`}
              >
                <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">{t(item.label)}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{t(item.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
