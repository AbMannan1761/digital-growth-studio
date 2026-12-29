import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, HERO_CONTENT } from '../../data/content';
import { Button } from '../ui/Button';
import { PromoPopupStrip } from '../ui/PromoPopupStrip';

const HIGHLIGHT_STYLES = [
  'border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 to-white',
  'border-sky-200/90 bg-gradient-to-br from-sky-50/90 to-white',
  'border-violet-200/90 bg-gradient-to-br from-violet-50/90 to-white',
];

const HIGHLIGHT_LABEL_COLORS = ['text-emerald-700', 'text-sky-700', 'text-violet-700'];

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="hero-pastel-bg relative overflow-hidden pt-10 pb-22 sm:pt-14 sm:pb-26 lg:pt-16 lg:pb-28">
      {/* Decorative colorful floating ornaments */}
      <div
        className="dot-grid pointer-events-none absolute top-10 left-5 hidden h-28 w-28 opacity-55 lg:block"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 40 40"
        className="animate-ornament pointer-events-none absolute top-16 left-[44%] hidden h-8 w-8 text-amber-400 lg:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20 0L24.5 15.5L40 20L24.5 24.5L20 40L15.5 24.5L0 20L15.5 15.5L20 0Z" />
      </svg>
      <div
        className="animate-ornament-slow pointer-events-none absolute top-24 right-10 hidden h-6 w-6 rounded-full border-[3px] border-pink-400/80 lg:block"
        aria-hidden="true"
      />
      <div
        className="animate-ornament pointer-events-none absolute bottom-24 left-[48%] hidden h-4 w-4 rotate-45 rounded-xs bg-gradient-to-br from-violet-500 to-fuchsia-500 opacity-80 lg:block"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 36 36"
        className="animate-ornament-slow pointer-events-none absolute bottom-28 left-12 hidden h-7 w-7 text-sky-400/80 lg:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <polygon points="18,4 33,30 3,30" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Pop-up / Hide Rotating Promo & Contact Strip */}
        <PromoPopupStrip />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <div className="lg:col-span-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-gradient-to-r from-emerald-50 via-white to-fuchsia-50 px-4 py-1.5 text-xs font-bold text-violet-700 shadow-xs sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-fuchsia-500" aria-hidden="true" />
              <span>{t(HERO_CONTENT.eyebrow)}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.3rem] leading-[1.18]">
              <span className="headline-gradient-vivid">{t(HERO_CONTENT.headlineStart)}</span>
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
                  className="flex items-center gap-2.5 text-sm font-semibold text-slate-700"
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

          {/* Right 3D Cartoon Illustration with 360° Travelling Lighting Border */}
          <div className="lg:col-span-6 animate-fade-in-up animation-delay-200">
            <div className="relative mx-auto max-w-xl">
              {/* Sparkle corner ornament */}
              <svg
                viewBox="0 0 32 32"
                className="animate-ornament pointer-events-none absolute -top-4 -right-4 z-20 h-9 w-9 text-fuchsia-500 drop-shadow-sm"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5L16 0Z" />
              </svg>

              <div className="animate-gentle-float lighting-border">
                <div className="lighting-border-inner overflow-hidden p-2.5">
                  <img
                    src={`${import.meta.env.BASE_URL}images/hero-cartoon.jpg`}
                    alt={
                      lang === 'bn'
                        ? 'ABM Infotech-এর ৩ডি কার্টুন ডিজিটাল টিম ওয়েবসাইট, ভিডিও অ্যাড ও মার্কেটিং পরিকল্পনা করছে'
                        : '3D cartoon digital agency specialists collaborating on websites, video ads, and digital strategy'
                    }
                    className="h-auto w-full rounded-2xl object-cover"
                  />
                </div>
              </div>

              {/* Colorful highlight cards */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                {HERO_CONTENT.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-3 shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:p-3.5 ${
                      HIGHLIGHT_STYLES[idx % HIGHLIGHT_STYLES.length]
                    }`}
                  >
                    <span
                      className={`block text-[11px] font-bold ${
                        HIGHLIGHT_LABEL_COLORS[idx % HIGHLIGHT_LABEL_COLORS.length]
                      }`}
                    >
                      {t(item.label)}
                    </span>
                    <p className="mt-0.5 text-xs font-extrabold text-slate-900 sm:text-sm leading-snug">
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
