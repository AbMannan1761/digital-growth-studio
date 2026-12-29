import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, SERVICES } from '../../data/content';
import { Button } from '../ui/Button';
import { OrbitNoticeBadge } from '../ui/OrbitNoticeBadge';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { ServiceIcon } from '../ui/ServiceIcon';

const PASTEL_CARD_THEMES = [
  {
    card: 'bg-gradient-to-br from-amber-50 via-white to-yellow-50/80',
    icon: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-amber-400/35',
    g1: '#f59e0b',
    g2: '#fb923c',
    g3: '#fde047',
  },
  {
    card: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50/80',
    icon: 'bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-emerald-500/35',
    g1: '#10b981',
    g2: '#14b8a6',
    g3: '#38bdf8',
  },
  {
    card: 'bg-gradient-to-br from-violet-50 via-white to-purple-50/80',
    icon: 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-violet-500/35',
    g1: '#8b5cf6',
    g2: '#a855f7',
    g3: '#ec4899',
  },
  {
    card: 'bg-gradient-to-br from-pink-50 via-white to-rose-50/80',
    icon: 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-pink-500/35',
    g1: '#ec4899',
    g2: '#f43f5e',
    g3: '#fb923c',
  },
  {
    card: 'bg-gradient-to-br from-orange-50 via-white to-amber-50/80',
    icon: 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-orange-500/35',
    g1: '#f97316',
    g2: '#ef4444',
    g3: '#f59e0b',
  },
  {
    card: 'bg-gradient-to-br from-sky-50 via-white to-blue-50/80',
    icon: 'bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-sky-500/35',
    g1: '#0ea5e9',
    g2: '#3b82f6',
    g3: '#6366f1',
  },
  {
    card: 'bg-gradient-to-br from-indigo-50 via-white to-violet-50/80',
    icon: 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-500/35',
    g1: '#6366f1',
    g2: '#8b5cf6',
    g3: '#06b6d4',
  },
  {
    card: 'bg-gradient-to-br from-teal-50 via-white to-cyan-50/80',
    icon: 'bg-gradient-to-br from-teal-400 to-cyan-600 text-white shadow-teal-500/35',
    g1: '#14b8a6',
    g2: '#06b6d4',
    g3: '#10b981',
  },
  {
    card: 'bg-gradient-to-br from-rose-50 via-white to-fuchsia-50/80',
    icon: 'bg-gradient-to-br from-rose-500 to-fuchsia-600 text-white shadow-rose-500/35',
    g1: '#f43f5e',
    g2: '#d946ef',
    g3: '#8b5cf6',
  },
];

export const ServicesPreview: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="relative overflow-hidden bg-white py-18 sm:py-24">
      {/* Decorative ornaments */}
      <div
        className="dot-grid pointer-events-none absolute top-24 right-8 hidden h-24 w-24 opacity-45 xl:block"
        aria-hidden="true"
      />
      <div
        className="animate-ornament pointer-events-none absolute top-36 left-6 hidden h-7 w-7 rounded-full border-[3px] border-sky-400/70 xl:block"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 36 36"
        className="animate-ornament-slow pointer-events-none absolute bottom-24 left-10 hidden h-8 w-8 text-amber-400/80 xl:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18 0L22 14L36 18L22 22L18 36L14 22L0 18L14 14L18 0Z" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-center">
          {/* Orbiting round notice badge */}
          <div className="mb-6 lg:absolute lg:top-0 lg:right-2 lg:mb-0">
            <Reveal variant="pop" delay={80}>
              <OrbitNoticeBadge />
            </Reveal>
          </div>

          <Reveal variant="pop" className="w-full">
            <SectionHeader
              eyebrow={lang === 'bn' ? 'আমাদের সেবাসমূহ' : 'Our Services'}
              title={
                lang === 'bn'
                  ? 'ওয়েবসাইট, ভিডিও অ্যাড ও ৯টি পূর্ণাঙ্গ ডিজিটাল সেবা'
                  : '9 Integrated Digital & Ad Services Under One Roof'
              }
              subtitle={
                lang === 'bn'
                  ? 'আলাদা আলাদা এজেন্সি বা ফ্রিল্যান্সার সামলানোর ঝামেলা ছাড়াই ওয়েবসাইট, ভিডিও অ্যাড, বিজ্ঞাপন, ব্র্যান্ডিং ও কৌশল এক জায়গায় পান।'
                  : 'Skip juggling multiple vendors—get websites, video ads, paid media, branding, SEO, and strategy aligned in one place.'
              }
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const theme = PASTEL_CARD_THEMES[idx % PASTEL_CARD_THEMES.length];
            return (
              <Reveal key={service.id} variant="pop" delay={idx * 75} className="h-full">
                {/* Travelling lighting border around each of the 9 service cards */}
                <div
                  style={
                    {
                      '--card-glow-1': theme.g1,
                      '--card-glow-2': theme.g2,
                      '--card-glow-3': theme.g3,
                      animationDelay: `${idx * -0.55}s`,
                    } as React.CSSProperties
                  }
                  className="service-lighting-wrap h-full"
                >
                  <article
                    style={{ animationDelay: `${idx * 0.58}s` }}
                    className={`animate-service-flicker flex h-full flex-col justify-between rounded-[1rem] p-6 ${theme.card}`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md ${theme.icon}`}
                      >
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 sm:text-lg leading-snug">
                          {t(service.title)}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {t(service.shortDesc)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-900/5 pt-3.5 pl-16">
                      <Link
                        to={`/services#${service.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-800 transition-colors hover:text-violet-700"
                      >
                        {t(COMMON_TEXT.learnMore)}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal
          variant="fade-up"
          delay={150}
          className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <Button to="/services" variant="outline" size="md">
            {t(COMMON_TEXT.allServices)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" size="md">
            {t(COMMON_TEXT.freeConsultation)}
          </Button>
        </Reveal>
      </div>
    </section>
  );
};
