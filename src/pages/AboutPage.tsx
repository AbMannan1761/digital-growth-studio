import React from 'react';
import { CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { CTABanner } from '../components/ui/CTABanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { ABOUT_CONTENT, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  usePageMeta(PAGE_META.about);
  const { lang, t } = useLanguage();

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
            title={t(ABOUT_CONTENT.introTitle)}
            subtitle={t(ABOUT_CONTENT.introDesc)}
          />

          {/* Core Values */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ABOUT_CONTENT.values.map((val, idx) => (
              <article key={idx} className="glass-card rounded-2xl p-6 sm:p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-sky-400">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-white">{t(val.title)}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{t(val.desc)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team Structure & Working Style */}
      <section className="border-y border-slate-800/80 bg-[#080d1b]/65 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Team Roles */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-sky-400">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'bn' ? 'আমাদের টিম কাঠামো' : 'Our Team Structure'}</span>
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                {lang === 'bn'
                  ? 'প্রতিটি কাজের জন্য দক্ষ ও সমন্বিত টিম'
                  : 'Specialized Units Working Together'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {lang === 'bn'
                  ? 'একজন ব্যক্তির ওপর সব চাপ না দিয়ে আমরা স্ট্র্যাটেজি, ডিজাইন, ভিডিও এবং ওয়েব ডেভেলপমেন্টের কাজ সমন্বিত টিমের মাধ্যমে সম্পন্ন করি।'
                  : 'Rather than stretching one person across every discipline, we coordinate strategy, design, video, and web development under one roof.'}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {ABOUT_CONTENT.teamRoles.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-800/90 bg-[#0d1529]/85 p-5"
                  >
                    <h3 className="text-base font-bold text-white">{t(item.role)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{t(item.focus)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* How we work with clients */}
            <div className="lg:col-span-5">
              <div className="glass-card h-full rounded-3xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {lang === 'bn'
                    ? 'গ্রাহকের সঙ্গে আমাদের কাজের মানদণ্ড'
                    : 'How We Collaborate With Clients'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {lang === 'bn'
                    ? 'বিশ্বাস তৈরি হয় নিয়মিত যোগাযোগ ও দায়িত্বশীল কাজের মাধ্যমে।'
                    : 'Trust is earned through clear communication, ownership, and consistency.'}
                </p>

                <ul className="mt-6 space-y-4">
                  {ABOUT_CONTENT.howWeWork.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection />
      <CTABanner />
    </>
  );
};
