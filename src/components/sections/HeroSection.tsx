import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, HERO_CONTENT } from '../../data/content';
import { Button } from '../ui/Button';

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-18 sm:pb-24 lg:pt-22 lg:pb-28">
      {/* Subtle decorative glow */}
      <div
        className="pointer-events-none absolute top-10 left-1/2 -z-10 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-sky-500/15 to-violet-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-sky-300 sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{t(HERO_CONTENT.eyebrow)}</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] leading-[1.2]">
              {t(HERO_CONTENT.headlineStart)}
              <span className="text-gradient">{t(HERO_CONTENT.headlineHighlight)}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl">
              {t(HERO_CONTENT.subtitle)}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                {t(COMMON_TEXT.freeConsultation)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/portfolio" variant="outline" size="lg" className="w-full sm:w-auto">
                {t(COMMON_TEXT.viewOurWork)}
              </Button>
            </div>

            {/* Trust Points */}
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {HERO_CONTENT.trustPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2
                    className="h-4.5 w-4.5 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{t(point)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Overview Card */}
          <div className="lg:col-span-5 animate-fade-in-up animation-delay-200">
            <div className="glass-card relative rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-sky-400 border border-blue-500/25">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {lang === 'bn' ? 'এক ছাদের নিচে ডিজিটাল টিম' : 'Unified Digital Team'}
                    </p>
                    <p className="text-xs text-slate-400">
                      {lang === 'bn' ? 'পরিকল্পনা থেকে বাস্তবায়ন পর্যন্ত' : 'From planning to execution'}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  {lang === 'bn' ? 'সক্রিয়' : 'Available'}
                </span>
              </div>

              <div className="space-y-4">
                {HERO_CONTENT.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-800/90 bg-[#080e1d]/90 p-4 transition-colors hover:border-blue-500/35"
                  >
                    <span className="text-xs font-medium text-sky-400">{t(item.label)}</span>
                    <p className="mt-1 text-base font-bold text-white">{t(item.value)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {t(item.desc)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-violet-500/25 bg-violet-500/10 px-4 py-3 text-xs text-violet-200 sm:text-sm">
                <span>
                  {lang === 'bn'
                    ? 'প্রথম আলোচনা সম্পূর্ণ ফ্রি ও বাধ্যবাধকতামুক্ত'
                    : 'First consultation is free with no obligation'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
