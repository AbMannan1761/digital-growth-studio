import React, { useState } from 'react';
import { ArrowRight, Check, FolderKanban } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CTABanner } from '../components/ui/CTABanner';
import { DemoNotice } from '../components/ui/DemoNotice';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { COMMON_TEXT, PAGE_META, PORTFOLIO_ITEMS } from '../data/content';
import type { PortfolioItem } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';

type CategoryFilter = 'all' | PortfolioItem['category'];

const FILTER_OPTIONS: Array<{ value: CategoryFilter; label: { bn: string; en: string } }> = [
  { value: 'all', label: { bn: 'সব নমুনা', en: 'All Samples' } },
  { value: 'ads', label: { bn: 'বিজ্ঞাপন', en: 'Paid Ads' } },
  { value: 'social', label: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' } },
  { value: 'web', label: { bn: 'ওয়েবসাইট ও SEO', en: 'Web & SEO' } },
  { value: 'branding', label: { bn: 'ব্র্যান্ডিং', en: 'Branding' } },
  { value: 'video', label: { bn: 'ভিডিও ও রিলস', en: 'Video & Reels' } },
];

const HEADER_GRADIENTS = [
  'from-sky-100 via-blue-50 to-indigo-100',
  'from-emerald-100 via-teal-50 to-cyan-100',
  'from-violet-100 via-purple-50 to-pink-100',
  'from-amber-100 via-orange-50 to-rose-100',
  'from-cyan-100 via-sky-50 to-emerald-100',
];

export const PortfolioPage: React.FC = () => {
  usePageMeta(PAGE_META.portfolio);
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const filteredItems =
    activeCategory === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className="hero-pastel-bg pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'আমাদের কাজ / পোর্টফোলিও' : 'Our Work / Portfolio'}
            title={
              lang === 'bn'
                ? 'নমুনা প্রজেক্ট ও কাজের কাঠামো'
                : 'Sample Projects & Deliverable Showcase'
            }
            subtitle={
              lang === 'bn'
                ? 'কাজের ধরন, ডেলিভারেবলস এবং প্রতিটি ইন্ডাস্ট্রির জন্য আমাদের পরিকল্পনার কাঠামো দেখুন।'
                : 'Filter by category to see how we structure deliverables across ads, branding, websites, social media, and video.'
            }
          />

          <DemoNotice
            className="mx-auto mt-8 max-w-4xl"
            title={lang === 'bn' ? 'গুরুত্বপূর্ণ ঘোষণা (নমুনা কাজ)' : 'Transparency Notice (Sample Work)'}
            description={
              lang === 'bn'
                ? 'এই পাতায় প্রদর্শিত প্রতিটি প্রজেক্ট স্পষ্টভাবে নমুনা হিসেবে চিহ্নিত। আমরা কখনো কাল্পনিক ক্লায়েন্ট বা বানানো পরিসংখ্যানকে বাস্তব বলে উপস্থাপন করি না। বাস্তব ক্লায়েন্টের অনুমোদিত কেস স্টাডি যুক্ত হলে আলাদাভাবে যাচাইকৃত হিসেবে দেখানো হবে।'
                : 'Every item on this page is explicitly labeled as a sample project. We never present fictional clients or invented metrics as real outcomes. Verified client case studies will be published here with permission.'
            }
          />

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'bn' ? 'প্রজেক্ট ক্যাটাগরি ফিল্টার' : 'Filter sample projects by category'}
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeCategory === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(opt.value)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-600/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
                  }`}
                >
                  {t(opt.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, i) => (
              <article
                key={item.id}
                className="glass-card glass-card-hover flex flex-col overflow-hidden rounded-3xl"
              >
                <div
                  className={`border-b border-slate-200/70 bg-gradient-to-br ${
                    HEADER_GRADIENTS[i % HEADER_GRADIENTS.length]
                  } p-6`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                      {t(COMMON_TEXT.sampleBadge)}
                    </span>
                    <span className="rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                      {t(item.categoryLabel)}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <FolderKanban className="h-4 w-4" aria-hidden="true" />
                    <span>{t(item.businessType)}</span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-slate-900 leading-snug">
                    {t(item.title)}
                  </h2>
                </div>

                <div className="flex flex-1 flex-col justify-between bg-white p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">{t(item.summary)}</p>

                    <h3 className="mt-5 text-xs font-bold tracking-wider text-slate-500 uppercase">
                      {lang === 'bn' ? 'অন্তর্ভুক্ত কাজের ধরন' : 'Sample Deliverables'}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {item.deliverables.map((del, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                            aria-hidden="true"
                          />
                          <span>{t(del)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-500">
                      <span className="font-bold text-slate-700">
                        {lang === 'bn' ? 'ফলাফল নোট: ' : 'Outcome Note: '}
                      </span>
                      {t(item.sampleOutcomeNote)}
                    </div>

                    <Button to="/contact" variant="outline" size="sm" className="w-full">
                      {lang === 'bn' ? 'এ ধরনের প্রজেক্ট নিয়ে আলোচনা করুন' : 'Discuss a Similar Project'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};
