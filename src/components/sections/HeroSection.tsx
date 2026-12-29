import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, HERO_CONTENT } from '../../data/content';
import { Button } from '../ui/Button';

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="hero-pastel-bg relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle geometric accents matching sharp modern cartoon aesthetic */}
      <div
        className="dot-grid pointer-events-none absolute top-12 left-6 hidden h-24 w-24 opacity-60 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 right-12 hidden h-3.5 w-3.5 rounded-full border-2 border-amber-400 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-20 left-1/2 hidden h-3 w-3 rotate-45 bg-violet-400/70 lg:block"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <div className="lg:col-span-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-emerald-700 shadow-xs sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              <span>{t(HERO_CONTENT.eyebrow)}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] leading-[1.18]">
              {t(HERO_CONTENT.headlineStart)}
              <span className="text-gradient">{t(HERO_CONTENT.headlineHighlight)}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t(HERO_CONTENT.subtitle)}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                {t(COMMON_TEXT.freeConsultation)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/portfolio" variant="outline" size="lg" className="w-full sm:w-auto">
                {t(COMMON_TEXT.viewOurWork)}
              </Button>
            </div>

            {/* Trust Points */}
            <ul className="mt-7 space-y-2.5">
              {HERO_CONTENT.trustPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2
                    className="h-4.5 w-4.5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{t(point)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right 3D Cartoon Illustration */}
          <div className="lg:col-span-6 animate-fade-in-up animation-delay-200">
            <div className="relative mx-auto max-w-xl">
              <div className="animate-gentle-float relative overflow-hidden rounded-3xl bg-white/60 p-3 shadow-2xl shadow-slate-900/5 ring-1 ring-white/80 backdrop-blur-xs">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero-cartoon.jpg`}
                  alt={
                    lang === 'bn'
                      ? 'ABM Infotech-এর ৩ডি কার্টুন ডিজিটাল টিম ওয়েবসাইট, ভিডিও অ্যাড ও মার্কেটিং পরিকল্পনা করছে'
                      : '3D cartoon digital agency specialists collaborating on websites, video ads, and digital strategy'
                  }
                  className="h-auto w-full rounded-2xl object-cover mix-blend-multiply"
                />
              </div>

              {/* Crisp floating highlight badges */}
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                {HERO_CONTENT.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-sm sm:p-3.5"
                  >
                    <span className="block text-[11px] font-semibold text-emerald-600">
                      {t(item.label)}
                    </span>
                    <p className="mt-0.5 text-xs font-bold text-slate-900 sm:text-sm leading-snug">
                      {t(item.value)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp diagonal transition to white */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-10 bg-white"
        style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
        aria-hidden="true"
      />
    </section>
  );
};
