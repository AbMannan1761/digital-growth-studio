import React from 'react';
import { Accordion } from '../components/ui/Accordion';
import { CTABanner } from '../components/ui/CTABanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { FAQS, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export const FaqPage: React.FC = () => {
  usePageMeta(PAGE_META.faq);
  const { lang } = useLanguage();

  return (
    <>
      <section className="hero-pastel-bg pt-14 pb-12 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'সাধারণ প্রশ্নাবলি (FAQ)' : 'Frequently Asked Questions'}
            title={
              lang === 'bn'
                ? 'কাজ শুরু, সময়, বাজেট, বিজ্ঞাপন খরচ ও রিপোর্ট সম্পর্কে প্রশ্নোত্তর'
                : 'Answers on Getting Started, Timelines, Budgets, Ad Spend & Reporting'
            }
            subtitle={
              lang === 'bn'
                ? 'আপনার মনে থাকা সাধারণ প্রশ্নগুলোর স্পষ্ট উত্তর নিচে দেওয়া হলো। এর বাইরেও কিছু জানতে চাইলে সরাসরি যোগাযোগ করুন।'
                : 'Clear answers to the questions business owners ask most often before starting a project.'
            }
          />
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Accordion items={FAQS} />
        </div>
      </section>

      <CTABanner />
    </>
  );
};
