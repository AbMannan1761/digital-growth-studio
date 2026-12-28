import React from 'react';
import { ArrowRight, Check, FolderKanban } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, PORTFOLIO_ITEMS } from '../../data/content';
import { Button } from '../ui/Button';
import { DemoNotice } from '../ui/DemoNotice';
import { SectionHeader } from '../ui/SectionHeader';

export const PortfolioPreview: React.FC = () => {
  const { lang, t } = useLanguage();
  const featured = PORTFOLIO_ITEMS.slice(0, 3);

  return (
    <section className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'আমাদের কাজ (নমুনা)' : 'Sample Portfolio'}
          title={
            lang === 'bn'
              ? 'বিভিন্ন ব্যবসার জন্য আমাদের নমুনা কাজের কাঠামো'
              : 'Sample Project Frameworks Across Industries'
          }
          subtitle={
            lang === 'bn'
              ? 'কাজ শুরুর আগে আপনি যেন আমাদের পরিকল্পনার মান ও কাজের ধরন বুঝতে পারেন, তাই নিচে নমুনা প্রজেক্ট কাঠামো তুলে ধরা হয়েছে।'
              : 'Explore clearly labeled sample project structures to see how we approach campaigns, content, branding, and websites.'
          }
        />

        <DemoNotice
          className="mx-auto mt-8 max-w-4xl"
          title={lang === 'bn' ? 'স্বচ্ছতার নোট (নমুনা পোর্টফোলিও)' : 'Transparency Note (Sample Portfolio)'}
          description={
            lang === 'bn'
              ? 'নিচের প্রজেক্টগুলো আমাদের কাজের ধরন বোঝানোর জন্য নমুনা হিসেবে তৈরি। বাস্তব ক্লায়েন্ট ও যাচাইকৃত ফলাফল অনুমতিক্রমে যুক্ত করা হবে—কোনো কাল্পনিক ফলাফল এখানে দেখানো হয়নি।'
              : 'The projects below are clearly marked samples illustrating our workflow and deliverables. Real client work and verified outcomes will be added with client permission.'
          }
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featured.map((item) => (
            <article
              key={item.id}
              className="glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Visual Header */}
              <div
                className={`relative border-b border-slate-800/80 bg-gradient-to-br ${item.accentFrom} ${item.accentTo} p-6`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200">
                    {t(COMMON_TEXT.sampleBadge)}
                  </span>
                  <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-200">
                    {t(item.categoryLabel)}
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-sky-300">
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                  <span>{t(item.businessType)}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-white leading-snug">{t(item.title)}</h3>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm leading-relaxed text-slate-300">{t(item.summary)}</p>

                  <ul className="mt-5 space-y-2">
                    {item.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{t(del)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs leading-relaxed text-slate-400">
                  {t(item.sampleOutcomeNote)}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Button to="/portfolio" variant="outline" size="md">
            {t(COMMON_TEXT.viewOurWork)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" size="md">
            {lang === 'bn' ? 'আপনার প্রজেক্ট নিয়ে আলোচনা করুন' : 'Discuss Your Project'}
          </Button>
        </div>
      </div>
    </section>
  );
};
