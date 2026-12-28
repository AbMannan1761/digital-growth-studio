import React from 'react';
import { Info } from 'lucide-react';
import { PackagesPreview } from '../components/sections/PackagesPreview';
import { CTABanner } from '../components/ui/CTABanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export const PackagesPage: React.FC = () => {
  usePageMeta(PAGE_META.packages);
  const { lang } = useLanguage();

  return (
    <>
      <section className="hero-pastel-bg pt-14 pb-10 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'প্যাকেজ ও কোটেশন' : 'Packages & Quotes'}
            title={
              lang === 'bn'
                ? 'আপনার ব্যবসার প্রয়োজন অনুযায়ী সঠিক প্যাকেজ বেছে নিন'
                : 'Choose a Package Structure That Matches Your Stage'
            }
            subtitle={
              lang === 'bn'
                ? 'নির্দিষ্ট মূল্য বানিয়ে না লিখে আমরা আপনার ব্যবসার পরিধি, কনটেন্টের সংখ্যা ও প্ল্যাটফর্ম অনুযায়ী স্বচ্ছ কোটেশন দিই।'
                : 'Instead of arbitrary flat pricing, we scope transparent quotes based on your channels, deliverables, and goals.'
            }
          />
        </div>
      </section>

      <PackagesPreview showViewAllButton={false} />

      <section className="section-pastel-soft border-y border-slate-200/70 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {lang === 'bn'
                    ? 'বিজ্ঞাপন বাজেট ও এজেন্সি ফি কীভাবে হিসাব করা হয়?'
                    : 'How Are Ad Spend and Agency Fees Structured?'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {lang === 'bn'
                    ? 'আমাদের সার্ভিস ফি এবং Facebook, Instagram, YouTube বা Google-এ ব্যয় হওয়া বিজ্ঞাপন বাজেট সম্পূর্ণ আলাদা রাখা হয়। এতে আপনি প্রতি মাসে সরাসরি প্ল্যাটফর্মে কত টাকা খরচ হচ্ছে তা স্বচ্ছভাবে দেখতে পারবেন।'
                    : 'Our service fee and your platform media budget (Meta, Google, YouTube) are billed separately. You always retain full visibility and control over your ad accounts and spend.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};
