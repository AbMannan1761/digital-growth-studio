import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProcessSection } from '../components/sections/ProcessSection';
import { Button } from '../components/ui/Button';
import { CTABanner } from '../components/ui/CTABanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { COMMON_TEXT, PAGE_META, PROCESS_STEPS } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProcessPage: React.FC = () => {
  usePageMeta(PAGE_META.process);
  const { lang, t } = useLanguage();

  return (
    <>
      <section className="hero-pastel-bg pt-14 pb-12 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'আমাদের কাজের প্রক্রিয়া' : 'Our Process'}
            title={
              lang === 'bn'
                ? 'আলোচনা থেকে পরিমাপ ও উন্নতি—প্রতিটি ধাপে স্পষ্টতা'
                : 'From Discovery to Continuous Improvement—Clear at Every Step'
            }
            subtitle={
              lang === 'bn'
                ? 'একটি সুসংগঠিত প্রক্রিয়া সময় বাঁচায়, ভুল বোঝাবুঝি কমায় এবং প্রতিটি ডিজিটাল উদ্যোগকে সঠিক দিকে পরিচালিত করে।'
                : 'A disciplined workflow prevents guesswork, keeps communication clear, and aligns every creative and campaign decision.'
            }
          />
        </div>
      </section>

      {/* Detailed vertical timeline */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {PROCESS_STEPS.map((step, index) => (
            <article key={step.stepNumber} className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-base font-bold text-white shadow-md shadow-emerald-500/20">
                  {lang === 'bn' ? step.stepNumber : `0${index + 1}`}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      {t(step.title)}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t(step.deliverable)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {t(step.details)}
                  </p>
                </div>
              </div>
            </article>
          ))}

          <div className="pt-4 text-center">
            <Button to="/contact" size="lg">
              {t(COMMON_TEXT.freeConsultation)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <ProcessSection compact={false} />
      <CTABanner />
    </>
  );
};
