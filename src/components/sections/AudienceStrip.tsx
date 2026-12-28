import React from 'react';
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  Rocket,
  ShoppingBag,
  UserCheck,
  UtensilsCrossed,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { TARGET_AUDIENCES } from '../../data/content';

const AUDIENCE_STYLES = [
  { icon: Building2, badge: 'bg-amber-100 text-amber-700', hover: 'hover:border-amber-300' },
  { icon: ShoppingBag, badge: 'bg-emerald-100 text-emerald-700', hover: 'hover:border-emerald-300' },
  { icon: UtensilsCrossed, badge: 'bg-rose-100 text-rose-700', hover: 'hover:border-rose-300' },
  { icon: GraduationCap, badge: 'bg-sky-100 text-sky-700', hover: 'hover:border-sky-300' },
  { icon: UserCheck, badge: 'bg-violet-100 text-violet-700', hover: 'hover:border-violet-300' },
  { icon: Rocket, badge: 'bg-teal-100 text-teal-700', hover: 'hover:border-teal-300' },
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
            {lang === 'bn' ? 'লক্ষ্য গ্রাহক ও লাইভ ডেমো' : 'Who We Serve & Live Demos'}
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            {lang === 'bn'
              ? 'যেসব ব্যবসা ও ব্র্যান্ডের জন্য আমাদের ডিজিটাল সেবা তৈরি'
              : 'Built for Growing Businesses & Modern Brands'}
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            {lang === 'bn'
              ? 'যেকোনো কার্ডে ক্লিক করে সরাসরি নমুনা ল্যান্ডিং পেজ ও ডেমো দেখুন'
              : 'Click any card below to preview a live sample landing page'}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {TARGET_AUDIENCES.map((item, idx) => {
            const style = AUDIENCE_STYLES[idx % AUDIENCE_STYLES.length];
            const IconComp = style.icon;
            return (
              <Link
                key={item.slug}
                to={item.demoPath}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-emerald-500 ${style.hover}`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${style.badge}`}
                    >
                      <IconComp className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                    {t(item.label)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{t(item.desc)}</p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                  {lang === 'bn' ? 'ডেমো দেখুন →' : 'View Demo →'}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
