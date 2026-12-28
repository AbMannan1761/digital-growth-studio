import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ABOUT_CONTENT, COMMON_TEXT } from '../../data/content';
import { Button } from '../ui/Button';

export const AboutPreview: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left 3D Cartoon Team */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl bg-gradient-to-br from-emerald-50/70 via-white to-violet-50/70 p-4 ring-1 ring-slate-200/70">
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

          {/* Right Copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl leading-snug">
              {t(ABOUT_CONTENT.introTitle)}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t(ABOUT_CONTENT.introDesc)}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ABOUT_CONTENT.howWeWork.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/about" variant="outline" size="md">
                {lang === 'bn' ? 'আমাদের টিম ও কাজের মান জানুন' : 'More About Our Team'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" size="md">
                {t(COMMON_TEXT.freeConsultation)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
