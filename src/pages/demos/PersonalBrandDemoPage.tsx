import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Mic,
  PlayCircle,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { DemoPreviewBar } from '../../components/ui/DemoPreviewBar';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const PERSONAL_META = {
  title: {
    bn: 'ডেমো: ব্যক্তিগত ব্র্যান্ড পোর্টফোলিও ওয়েবসাইট | ABM Infotech',
    en: 'Demo: Personal Brand Portfolio Website | ABM Infotech',
  },
  description: {
    bn: 'প্রশিক্ষক, কনসালটেন্ট, চিকিৎসক, উদ্যোক্তা ও ক্রিয়েটরদের জন্য ABM Infotech-এর নমুনা পার্সোনাল পোর্টফোলিও।',
    en: 'Sample personal brand portfolio for consultants, trainers, creators, and founders by ABM Infotech.',
  },
};

export const PersonalBrandDemoPage: React.FC = () => {
  usePageMeta(PERSONAL_META);
  const { lang } = useLanguage();
  const [bookedCall, setBookedCall] = useState(false);

  const featuredWorks = [
    {
      type: { bn: 'কর্পোরেট ওয়ার্কশপ (নমুনা)', en: 'Corporate Workshop (Sample)' },
      title: {
        bn: 'লিডারশিপ ও আধুনিক কমিউনিকেশন বুটক্যাম্প',
        en: 'Leadership & Modern Communication Bootcamp',
      },
      desc: {
        bn: 'তরুণ ম্যানেজার ও টিম লিডারদের জন্য প্র্যাকটিক্যাল ট্রেনিং সেশন ও ওয়ার্কবুক।',
        en: 'Practical training series and workbook for emerging managers and team leads.',
      },
    },
    {
      type: { bn: 'ভিডিও সিরিজ ও রিলস (নমুনা)', en: 'Video Series & Reels (Sample)' },
      title: {
        bn: 'ক্যারিয়ার ও দক্ষতা উন্নয়ন শর্ট ভিডিও সিরিজ',
        en: 'Career & Skills Short-Form Video Series',
      },
      desc: {
        bn: 'Facebook Reels ও YouTube Shorts-এ নিয়মিত ৬০ সেকেন্ডের শিক্ষামূলক কনটেন্ট।',
        en: 'Consistent 60-second educational Reels and YouTube Shorts with crisp captions.',
      },
    },
    {
      type: { bn: '১-অন-১ মেন্টরশিপ (নমুনা)', en: '1-on-1 Mentorship (Sample)' },
      title: {
        bn: 'ব্যক্তিগত ব্র্যান্ডিং ও ক্যারিয়ার রোডম্যাপ সেশন',
        en: 'Personal Branding & Career Roadmap Session',
      },
      desc: {
        bn: 'সরাসরি অনলাইন সেশনের মাধ্যমে নির্দিষ্ট লক্ষ্য ও কর্মপরিকল্পনা তৈরি।',
        en: 'Focused online consultations for actionable career and brand positioning.',
      },
    },
  ];

  return (
    <div className="bg-white">
      <DemoPreviewBar
        activeSlug="personal-brand"
        demoTitleBn="ব্যক্তিগত ব্র্যান্ড পোর্টফোলিও"
        demoTitleEn="Personal Brand Portfolio"
      />

      {/* Personal Portfolio Hero */}
      <section className="bg-gradient-to-br from-violet-50 via-white to-sky-50 py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="mx-auto flex h-56 w-56 flex-col items-center justify-center rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-100 via-white to-sky-100 p-6 text-center shadow-lg">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-600 text-2xl font-extrabold text-white shadow-md">
                  AR
                </span>
                <p className="mt-4 text-base font-bold text-slate-900">
                  {lang === 'bn' ? 'আরিফ রহমান (নমুনা)' : 'Arif Rahman (Sample)'}
                </p>
                <p className="text-xs font-semibold text-violet-700">
                  {lang === 'bn' ? 'বিজনেস কোচ ও স্পিকার' : 'Business Coach & Speaker'}
                </p>
              </div>
            </div>

            <div className="md:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-3.5 py-1 text-xs font-bold text-violet-700">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'bn' ? 'নমুনা পার্সোনাল ব্র্যান্ড পোর্টফোলিও' : 'Sample Personal Brand Portfolio'}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl leading-tight">
                {lang === 'bn'
                  ? 'আপনার পরিচয়, কাজ, ভিডিও এবং বুকিং—সব একটি প্রিমিয়াম পোর্টফোলিওতে'
                  : 'Your Bio, Featured Work, Videos & Bookings in One Sharp Portfolio'}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {lang === 'bn'
                  ? 'চিকিৎসক, প্রশিক্ষক, পরামর্শক, ফ্রিল্যান্সার, লেখক বা কনটেন্ট ক্রিয়েটর—যেকোনো পেশাজীবীর জন্য বিশ্বাসযোগ্য ওয়েব পরিচিতি ও কনটেন্ট হাব।'
                  : 'Ideal for trainers, doctors, consultants, creators, and founders looking to build authority and capture speaking or consultation bookings.'}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setBookedCall(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-violet-600/20 transition-colors hover:bg-violet-700 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {lang === 'bn' ? '১-অন-১ সেশন বুক করুন (ডেমো)' : 'Book 1-on-1 Session (Demo)'}
                </button>
                <Button to="/contact?service=branding" variant="outline" size="md">
                  {lang === 'bn' ? 'আমার পার্সোনাল পোর্টফোলিও বানান' : 'Build My Personal Portfolio'}
                </Button>
              </div>

              {bookedCall && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {lang === 'bn'
                    ? 'ডেমো বুকিং ক্লিক কাজ করেছে! আসল পোর্টফোলিওতে এটি Calendly, WhatsApp বা ফর্মে যুক্ত হবে।'
                    : 'Demo booking action works! On your live portfolio this links to Calendly, WhatsApp, or your form.'}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio & Content */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === 'bn' ? 'নমুনা প্রজেক্ট, সেশন ও কনটেন্ট' : 'Featured Work, Speaking & Content'}
            </h2>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Mic className="h-4 w-4 text-violet-600" aria-hidden="true" />
                {lang === 'bn' ? 'স্পিকিং' : 'Speaking'}
              </span>
              <span className="inline-flex items-center gap-1">
                <PlayCircle className="h-4 w-4 text-rose-500" aria-hidden="true" />
                {lang === 'bn' ? 'ভিডিও/রিলস' : 'Reels'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Award className="h-4 w-4 text-amber-500" aria-hidden="true" />
                {lang === 'bn' ? 'মেন্টরশিপ' : 'Mentorship'}
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredWorks.map((work, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
              >
                <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                  {work.type[lang]}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">{work.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{work.desc[lang]}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'নিজের নামে এমন একটি প্রফেশনাল পোর্টফোলিও ও রিলস ব্র্যান্ডিং চান?'
                  : 'Want Your Own Personal Brand Portfolio & Video Content?'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'bn'
                  ? 'ABM Infotech আপনার পোর্টফোলিও ওয়েবসাইট, ভিডিও এডিটিং এবং সোশ্যাল মিডিয়া ব্র্যান্ডিং একসাথে করে।'
                  : 'ABM Infotech builds personal websites, Reels editing workflows, and social branding.'}
              </p>
            </div>
            <Button to="/contact?service=branding" size="md" className="shrink-0">
              {lang === 'bn' ? 'কোটেশন নিন' : 'Get a Quote'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
