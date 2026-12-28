import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Rocket, Shield, Zap } from 'lucide-react';
import { DemoPreviewBar } from '../../components/ui/DemoPreviewBar';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const STARTUP_META = {
  title: {
    bn: 'ডেমো: স্টার্টআপ প্রোডাক্ট লঞ্চ ল্যান্ডিং পেজ | ABM Infotech',
    en: 'Demo: Startup Product Launch Landing Page | ABM Infotech',
  },
  description: {
    bn: 'স্টার্টআপ ও SaaS প্রোডাক্ট লঞ্চের জন্য ABM Infotech-এর নমুনা ওয়েবসাইট।',
    en: 'Sample startup & SaaS launch landing page crafted by ABM Infotech.',
  },
};

export const StartupDemoPage: React.FC = () => {
  usePageMeta(STARTUP_META);
  const { lang } = useLanguage();
  const [joined, setJoined] = useState(false);

  const pillars = [
    {
      icon: Zap,
      title: { bn: 'দ্রুত অনবোর্ডিং ওয়েব ফ্লো', en: 'Fast Onboarding Flow' },
      desc: {
        bn: 'ভিজিটর যেন ৫ সেকেন্ডেই আপনার প্রোডাক্টের মূল সুবিধা বুঝতে পারে।',
        en: 'Communicate your core value proposition within seconds.',
      },
    },
    {
      icon: Layers,
      title: { bn: 'প্রোডাক্ট ডেমো ও ওয়েটলিস্ট', en: 'Interactive Product Preview & Waitlist' },
      desc: {
        bn: 'আর্লি-অ্যাক্সেস লিড সংগ্রহ ও ইনভেস্টর-রেডি উপস্থাপনা।',
        en: 'Capture early-access leads with investor-ready visual polish.',
      },
    },
    {
      icon: Shield,
      title: { bn: 'গ্রোথ অ্যানালিটিক্স ও অ্যাড রেডি', en: 'Analytics & Launch Ad Ready' },
      desc: {
        bn: 'Google, YouTube ও Meta লঞ্চ ক্যাম্পেইনের জন্য অপ্টিমাইজড।',
        en: 'Optimized for Google, YouTube, and Meta launch campaigns.',
      },
    },
  ];

  return (
    <div className="bg-white">
      <DemoPreviewBar
        activeSlug="startup"
        demoTitleBn="স্টার্টআপ প্রোডাক্ট লঞ্চ পেজ"
        demoTitleEn="Startup Product Launch Page"
      />

      <section className="bg-gradient-to-br from-sky-50 via-white to-teal-50 py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1 text-xs font-bold text-sky-700 shadow-2xs">
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'bn' ? 'নমুনা স্টার্টআপ: ফ্লোবক্স অ্যাপ (ডেমো)' : 'Sample Startup: FlowBox App (Demo)'}
          </span>
          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-5xl leading-tight">
            {lang === 'bn'
              ? 'আপনার নতুন স্টার্টআপ ও প্রোডাক্টকে আত্মবিশ্বাসের সাথে বাজারে লঞ্চ করুন'
              : 'Launch Your Startup Product With Clarity, Speed & Polish'}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            {lang === 'bn'
              ? 'প্রোডাক্ট ল্যান্ডিং পেজ, এক্সপ্লেইনার ভিডিও অ্যাড, ব্র্যান্ডিং এবং লঞ্চ ক্যাম্পেইন—স্টার্টআপের দ্রুত যাত্রার জন্য এক জায়গায় সব সমাধান।'
              : 'Product landing pages, explainer video ads, brand identity, and launch campaigns aligned for fast-moving startup teams.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setJoined(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-sky-600/20 transition-colors hover:bg-sky-700 cursor-pointer sm:text-base"
            >
              {lang === 'bn' ? 'আর্লি অ্যাক্সেস নিন (ডেমো)' : 'Join Early Access (Demo)'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Button to="/contact?service=web-development" variant="outline" size="md">
              {lang === 'bn' ? 'আমার স্টার্টআপ লঞ্চ সাইট বানান' : 'Build My Startup Launch Site'}
            </Button>
          </div>

          {joined && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {lang === 'bn'
                ? 'ডেমো ওয়েটলিস্ট বাটন কাজ করছে! আপনার আসল সাইটে এটি ইমেইল/CRM-এ যুক্ত থাকবে।'
                : 'Demo waitlist action triggered! On your live site this connects to your email list or CRM.'}
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-sky-300 hover:shadow-md transition-all"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">{item.title[lang]}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc[lang]}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'আপনার স্টার্টআপের লোগো, ওয়েবসাইট ও প্রোমো ভিডিও অ্যাড প্রয়োজন?'
                  : 'Need Branding, Launch Website & Promo Video Ads for Your Startup?'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'bn'
                  ? 'ABM Infotech স্টার্টআপের জন্য দ্রুত ও সাশ্রয়ী গো-টু-মার্কেট প্যাকেজ তৈরি করে।'
                  : 'ABM Infotech builds lean, high-impact go-to-market kits for startups.'}
              </p>
            </div>
            <Button to="/contact?service=web-development" size="md" className="shrink-0">
              {lang === 'bn' ? 'ফ্রি কনসালটেশন নিন' : 'Get Free Consultation'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
