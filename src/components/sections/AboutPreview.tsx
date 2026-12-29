import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ABOUT_CONTENT, COMMON_TEXT } from '../../data/content';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export const AboutPreview: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left 3D Cartoon Team — rolls in smoothly from a wheel-arc */}
          <div className="lg:col-span-5">
            <Reveal variant="wheel-in" delay={60}>
              <div className="relative mx-auto max-w-md">
                {/* Rotating subtle dashed wheel ring behind the image */}
                <div
                  className="animate-spin-slow pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed border-emerald-300/60"
                  aria-hidden="true"
                />
                <div className="relative rounded-3xl bg-gradient-to-br from-emerald-50/80 via-white to-violet-50/80 p-4 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200/80">
                  <img
                    src={`${import.meta.env.BASE_URL}images/about-team-cartoon.jpg`}
                    alt={
                      lang === 'bn'
                        ? 'ABM Infotech-এর ৩ডি কার্টুন ক্রিয়েটিভ ও ডেভেলপমেন্ট টিম'
                        : '3D cartoon illustration of the ABM Infotech digital agency team'
                    }
                    className="h-auto w-full rounded-2xl object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Copy — text items appear sequentially one after another */}
          <div className="lg:col-span-7">
            <Reveal variant="slide-right" delay={120}>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
              </span>
            </Reveal>

            <Reveal variant="slide-right" delay={220}>
              <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl leading-snug">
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
                    <div className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm font-medium text-slate-700">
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
