import React from 'react';
import { Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { TARGET_AUDIENCES } from '../../data/content';

export const AudienceStrip: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      aria-label={lang === 'bn' ? 'আমরা কাদের জন্য কাজ করি' : 'Who we work with'}
      className="border-y border-slate-800/80 bg-[#080d1b]/70 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              {lang === 'bn' ? 'লক্ষ্য গ্রাহক' : 'Who We Serve'}
            </p>
            <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              {lang === 'bn'
                ? 'যেসব ব্যবসা ও ব্র্যান্ডের জন্য আমাদের ডিজিটাল সেবা তৈরি'
                : 'Built for Growing Businesses & Modern Brands'}
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {TARGET_AUDIENCES.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-800/90 bg-[#0d1529]/80 p-4 transition-colors hover:border-blue-500/40"
            >
              <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-sky-400">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-bold text-white">{t(item.label)}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{t(item.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
