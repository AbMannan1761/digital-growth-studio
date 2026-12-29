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
  { card: 'bg-amber-50/75 border-amber-200/80 hover:border-amber-300', icon: 'bg-amber-400 text-white shadow-amber-400/30' },
  { card: 'bg-emerald-50/75 border-emerald-200/80 hover:border-emerald-300', icon: 'bg-emerald-500 text-white shadow-emerald-500/30' },
  { card: 'bg-violet-50/75 border-violet-200/80 hover:border-violet-300', icon: 'bg-violet-500 text-white shadow-violet-500/30' },
  { card: 'bg-pink-50/75 border-pink-200/80 hover:border-pink-300', icon: 'bg-pink-500 text-white shadow-pink-500/30' },
  { card: 'bg-orange-50/75 border-orange-200/80 hover:border-orange-300', icon: 'bg-orange-500 text-white shadow-orange-500/30' },
  { card: 'bg-sky-50/75 border-sky-200/80 hover:border-sky-300', icon: 'bg-sky-500 text-white shadow-sky-500/30' },
  { card: 'bg-indigo-50/75 border-indigo-200/80 hover:border-indigo-300', icon: 'bg-indigo-500 text-white shadow-indigo-500/30' },
  { card: 'bg-teal-50/75 border-teal-200/80 hover:border-teal-300', icon: 'bg-teal-500 text-white shadow-teal-500/30' },
  { card: 'bg-rose-50/75 border-rose-200/80 hover:border-rose-300', icon: 'bg-rose-500 text-white shadow-rose-500/30' },
];

export const ServicesPreview: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="relative overflow-hidden bg-white py-18 sm:py-24">
      <div
        className="dot-grid pointer-events-none absolute top-24 right-8 hidden h-24 w-24 opacity-45 xl:block"
        aria-hidden="true"
      />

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

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const theme = PASTEL_CARD_THEMES[idx % PASTEL_CARD_THEMES.length];
            return (
              <Reveal key={service.id} variant="pop" delay={idx * 75}>
                <article
                  style={{ animationDelay: `${idx * 0.58}s` }}
                  className={`animate-service-flicker flex h-full flex-col justify-between rounded-2xl border p-6 shadow-xs transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl ${theme.card}`}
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
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-800 transition-colors hover:text-emerald-700"
                    >
                      {t(COMMON_TEXT.learnMore)}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="fade-up" delay={150} className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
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
