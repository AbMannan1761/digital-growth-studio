import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, FAQS } from '../../data/content';
import { Accordion } from '../ui/Accordion';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export const FaqPreview: React.FC = () => {
  const { lang, t } = useLanguage();
  const previewItems = FAQS.slice(0, 4);

  return (
    <section className="bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="pop">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'সাধারণ প্রশ্নাবলি' : 'FAQ'}
            title={
              lang === 'bn'
                ? 'কাজ শুরুর আগে যেসব প্রশ্ন সবচেয়ে বেশি করা হয়'
                : 'Common Questions Before Getting Started'
            }
            subtitle={
              lang === 'bn'
                ? 'কাজ শুরু, সময়, বাজেট, বিজ্ঞাপন খরচ এবং রিপোর্টিং সম্পর্কে পরিষ্কার উত্তর জেনে নিন।'
                : 'Straightforward answers about onboarding, timelines, pricing, ad spend, and reporting.'
            }
          />
        </Reveal>

        <Reveal variant="fade-up" delay={120} className="mt-10">
          <Accordion items={previewItems} />
        </Reveal>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/faq" variant="outline" size="md">
            {t(COMMON_TEXT.allFaq)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" size="md">
            {lang === 'bn' ? 'আরও প্রশ্ন থাকলে যোগাযোগ করুন' : 'Still Have Questions? Contact Us'}
          </Button>
        </div>
      </div>
    </section>
  );
};
