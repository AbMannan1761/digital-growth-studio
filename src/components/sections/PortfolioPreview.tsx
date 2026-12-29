import React from 'react';
import { ArrowRight, Check, FolderKanban } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, PORTFOLIO_ITEMS } from '../../data/content';
import { Button } from '../ui/Button';
import { DemoNotice } from '../ui/DemoNotice';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const SAMPLE_HEADER_GRADIENTS = [
  'from-sky-100 via-blue-50 to-indigo-100',
  'from-emerald-100 via-teal-50 to-cyan-100',
  'from-violet-100 via-purple-50 to-pink-100',
];

export const PortfolioPreview: React.FC = () => {
  const { lang, t } = useLanguage();
  const featured = PORTFOLIO_ITEMS.slice(0, 3);

  return (
    <section className="section-pastel-soft border-y border-slate-200/70 py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="pop">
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
        </Reveal>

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
          {featured.map((item, i) => (
            <Reveal key={item.id} variant="pop" delay={i * 110}>
              <article className="glass-card glass-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
              {/* Crisp Pastel Visual Header */}
              <div
                className={`relative border-b border-slate-200/70 bg-gradient-to-br ${
                  SAMPLE_HEADER_GRADIENTS[i % SAMPLE_HEADER_GRADIENTS.length]
                } p-6`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                    {t(COMMON_TEXT.sampleBadge)}
                  </span>
                  <span className="rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs">
                    {t(item.categoryLabel)}
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                  <span>{t(item.businessType)}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug">
                  {t(item.title)}
                </h3>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between bg-white p-6">
                <div>
                  <p className="text-sm leading-relaxed text-slate-600">{t(item.summary)}</p>

                  <ul className="mt-5 space-y-2">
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

                <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
                  {t(item.sampleOutcomeNote)}
                </p>
              </div>
            </article>
            </Reveal>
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
