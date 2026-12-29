import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, PROCESS_STEPS } from '../../data/content';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ProcessSectionProps {
  compact?: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ compact = true }) => {
  const { lang, t } = useLanguage();

  return (
    <section className="section-pastel-soft border-y border-slate-200/70 py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="pop">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'কাজের প্রক্রিয়া' : 'How We Work'}
            title={
              lang === 'bn'
                ? 'স্বচ্ছ ও সুশৃঙ্খল ৫ ধাপে আমাদের কাজের পদ্ধতি'
                : 'A Clear, 5-Step Workflow From Idea to Optimization'
            }
            subtitle={
              lang === 'bn'
                ? 'আলোচনা → পরিকল্পনা → তৈরি → চালু → পরিমাপ ও উন্নতি—প্রতিটি ধাপে আপনি জানবেন কী হচ্ছে এবং পরবর্তী পদক্ষেপ কী।'
                : 'Discovery → Strategy → Creation → Launch → Measure & Improve. You always know where your project stands.'
            }
          />
        </Reveal>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.stepNumber}>
              <Reveal variant="pop" delay={index * 95} className="h-full">
                <div className="glass-card glass-card-hover relative flex h-full flex-col justify-between rounded-2xl p-5">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white shadow-md shadow-emerald-500/20">
                        {lang === 'bn' ? step.stepNumber : `0${index + 1}`}
                      </span>
                      {index < PROCESS_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-slate-300 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{t(step.title)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {t(compact ? step.shortDesc : step.details)}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-emerald-700">
                    {t(step.deliverable)}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {compact && (
          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Button to="/process" variant="outline" size="md">
              {lang === 'bn' ? 'প্রক্রিয়া বিস্তারিত দেখুন' : 'Explore Full Process'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/contact" size="md">
              {t(COMMON_TEXT.freeConsultation)}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
