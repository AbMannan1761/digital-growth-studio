import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ABOUT_CONTENT, COMMON_TEXT } from '../../data/content';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export const AboutPreview: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50/35 to-white py-16 sm:py-22">
      {/* Decorative sparkle ornaments */}
      <svg
        viewBox="0 0 36 36"
        className="animate-ornament pointer-events-none absolute top-14 right-12 hidden h-8 w-8 text-pink-400/80 lg:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18 0L22 14L36 18L22 22L18 36L14 22L0 18L14 14L18 0Z" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left 3D Cartoon Team — rolls in from a wheel-arc with 360° travelling light border */}
          <div className="lg:col-span-5">
            <Reveal variant="wheel-in" delay={60}>
              <div className="relative mx-auto max-w-md">
                {/* Rotating subtle dashed wheel ring behind the image */}
                <div
                  className="animate-spin-slow pointer-events-none absolute -inset-4 rounded-full border-2 border-dashed border-violet-300/70"
                  aria-hidden="true"
                />
                <div className="lighting-border relative">
                  <div className="lighting-border-inner overflow-hidden p-3">
                    <img
                      src={`${import.meta.env.BASE_URL}images/about-team-cartoon.jpg`}
                      alt={
                        lang === 'bn'
                          ? 'ABM Infotech-এর ৩ডি কার্টুন ক্রিয়েটিভ ও ডেভেলপমেন্ট টিম'
                          : '3D cartoon illustration of the ABM Infotech digital agency team'
                      }
                      className="h-auto w-full rounded-2xl object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Copy — text items appear sequentially one after another */}
          <div className="lg:col-span-7">
            <Reveal variant="slide-right" delay={120}>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-gradient-to-r from-emerald-50 via-sky-50 to-violet-50 px-4 py-1 text-xs font-bold text-violet-700 sm:text-sm">
                <span
                  className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-fuchsia-500"
                  aria-hidden="true"
                />
                {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
              </span>
            </Reveal>

            <Reveal variant="slide-right" delay={220}>
              <h2 className="headline-gradient-vivid mt-3 text-2xl font-extrabold sm:text-3xl lg:text-4xl leading-snug">
                {t(ABOUT_CONTENT.introTitle)}
              </h2>
            </Reveal>

            <Reveal variant="slide-right" delay={320}>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t(ABOUT_CONTENT.introDesc)}
              </p>
            </Reveal>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ABOUT_CONTENT.howWeWork.map((item, idx) => (
                <li key={idx}>
                  <Reveal variant="pop" delay={420 + idx * 95}>
                    <div className="flex items-start gap-2.5 rounded-xl border border-violet-100 bg-white p-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-emerald-300">
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-500"
                        aria-hidden="true"
                      />
                      <span>{t(item)}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal variant="pop" delay={800}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/about" variant="outline" size="md">
                  {lang === 'bn' ? 'আমাদের টিম ও কাজের মান জানুন' : 'More About Our Team'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" size="md">
                  {t(COMMON_TEXT.freeConsultation)}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
