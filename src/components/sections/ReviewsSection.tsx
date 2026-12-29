import React from 'react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, REVIEWS } from '../../data/content';
import { DemoNotice } from '../ui/DemoNotice';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export const ReviewsSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="section-pastel-soft border-y border-slate-200/70 py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'রিভিউ সেকশন (ডেমো)' : 'Testimonials (Demo)'}
          title={
            lang === 'bn'
              ? 'ক্লায়েন্ট অভিজ্ঞতা উপস্থাপনের নমুনা অংশ'
              : 'Sample Client Feedback Layout'
          }
          subtitle={
            lang === 'bn'
              ? 'বাস্তব গ্রাহকদের মতামত সংগ্রহের পর এখানে যুক্ত করা হবে। বর্তমানে স্বচ্ছতার সাথে ডেমো রিভিউ হিসেবে দেখানো হয়েছে।'
              : 'Verified client reviews will be published here once collected. Current cards are clearly marked as demo placeholders.'
          }
        />

        <DemoNotice
          className="mx-auto mt-8 max-w-4xl"
          title={lang === 'bn' ? 'ডেমো রিভিউ বিজ্ঞপ্তি' : 'Demo Review Notice'}
          description={
            lang === 'bn'
              ? 'নিচের উদ্ধৃতিগুলো ওয়েবসাইটের লেআউট প্রদর্শনের জন্য ডেমো হিসেবে রাখা হয়েছে—এগুলো বাস্তব ক্লায়েন্টের প্রশংসাপত্র নয়।'
              : 'The quotes below are demo placeholders for layout preview only and are not real client testimonials.'
          }
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review, idx) => (
            <Reveal key={review.id} variant="pop" delay={idx * 110}>
              <article className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                    {t(COMMON_TEXT.demoReviewBadge)}
                  </span>
                  <Quote className="h-6 w-6 text-emerald-500" aria-hidden="true" />
                </div>

                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {t(review.quote)}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-slate-900">{t(review.author)}</p>
                <p className="mt-0.5 text-xs text-slate-500">{t(review.role)}</p>
                <span className="mt-2 inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  {t(review.serviceUsed)}
                </span>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
