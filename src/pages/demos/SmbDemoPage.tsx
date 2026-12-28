import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { DemoPreviewBar } from '../../components/ui/DemoPreviewBar';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const SMB_META = {
  title: {
    bn: 'ডেমো: ছোট ও মাঝারি ব্যবসা ল্যান্ডিং পেজ | ABM Infotech',
    en: 'Demo: SME Business Landing Page | ABM Infotech',
  },
  description: {
    bn: 'ছোট ও মাঝারি ব্যবসার জন্য ABM Infotech-এর নমুনা ওয়েবসাইট ল্যান্ডিং পেজ।',
    en: 'Sample small & medium business landing page crafted by ABM Infotech.',
  },
};

export const SmbDemoPage: React.FC = () => {
  usePageMeta(SMB_META);
  const { lang } = useLanguage();
  const [booked, setBooked] = useState(false);

  const services = [
    {
      title: { bn: 'হোম ও অফিস এসি সার্ভিসিং', en: 'Home & Office AC Servicing' },
      desc: {
        bn: 'দক্ষ টেকনিশিয়ান দিয়ে দ্রুত ক্লিনিং, গ্যাস রিফিল ও মেইনটেন্যান্স সেবা।',
        en: 'Fast cleaning, gas refill, and maintenance by trained technicians.',
      },
      tag: { bn: 'একই দিনে সার্ভিস', en: 'Same-Day Service' },
    },
    {
      title: { bn: 'ইলেকট্রিক্যাল ও সোলার সেটআপ', en: 'Electrical & Solar Setup' },
      desc: {
        bn: 'বাসা, দোকান ও অফিসের নিরাপদ ওয়্যারিং, আইপিএস ও সোলার ইনস্টলেশন।',
        en: 'Safe home, retail, and office wiring, IPS, and solar installation.',
      },
      tag: { bn: 'নিরাপত্তা যাচাইকৃত', en: 'Safety Checked' },
    },
    {
      title: { bn: 'বার্ষিক মেইনটেন্যান্স চুক্তি (AMC)', en: 'Annual Maintenance Plan (AMC)' },
      desc: {
        bn: 'কর্পোরেট অফিস ও দোকানের জন্য নিয়মিত মাসিক চেকআপ ও অগ্রাধিকার সাপোর্ট।',
        en: 'Scheduled monthly inspections and priority support for local offices.',
      },
      tag: { bn: 'ব্যবসার জন্য সেরা', en: 'Best for Offices' },
    },
  ];

  return (
    <div className="bg-white">
      <DemoPreviewBar
        activeSlug="smb"
        demoTitleBn="ছোট ও মাঝারি ব্যবসা ল্যান্ডিং পেজ"
        demoTitleEn="SME Business Landing Page"
      />

      {/* Demo Brand Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-sky-50 py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-100/80 px-3.5 py-1 text-xs font-bold text-amber-900">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'bn' ? 'নমুনা ব্র্যান্ড: ভরসা হোম ও অফিস কেয়ার' : 'Sample Brand: Bhorosha Home & Office Care'}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl leading-tight">
                {lang === 'bn'
                  ? 'আপনার শহরের নির্ভরযোগ্য হোম ও অফিস মেইনটেন্যান্স সার্ভিস'
                  : 'Your Local Trusted Home & Office Maintenance Partner'}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {lang === 'bn'
                  ? 'এসি সার্ভিসিং, ইলেকট্রিক্যাল কাজ কিংবা অফিস মেইনটেন্যান্স—এক কলেই দক্ষ টিম পৌঁছে যাবে আপনার ঠিকানায়। স্বচ্ছ রেট ও সময়মতো সেবা।'
                  : 'From AC servicing to electrical setup and office maintenance—book trained technicians with transparent quotes and on-time arrival.'}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-amber-500/25 transition-colors hover:bg-amber-600 cursor-pointer sm:text-base"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  {lang === 'bn' ? 'সার্ভিস বুক করুন (ডেমো)' : 'Book a Service (Demo)'}
                </button>
                <Button to="/contact?service=web-development" variant="outline" size="md">
                  {lang === 'bn' ? 'আমার ব্যবসার জন্য এমন সাইট চাই' : 'Want This Site for My Business'}
                </Button>
              </div>

              {booked && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {lang === 'bn'
                    ? 'ডেমো বুকিং বাটন কাজ করছে! আপনার আসল সাইটে এটি সরাসরি WhatsApp বা ফর্মে যুক্ত থাকবে।'
                    : 'Demo booking action triggered! On your live site this connects to WhatsApp or your booking form.'}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-xl shadow-amber-900/5">
                <h2 className="text-lg font-bold text-slate-900">
                  {lang === 'bn' ? 'কেন স্থানীয় গ্রাহকরা আমাদের বেছে নেন' : 'Why Local Customers Choose Us'}
                </h2>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {lang === 'bn' ? 'নির্ধারিত সময়ে উপস্থিতি' : 'On-Time Arrival'}
                      </p>
                      <p className="text-xs text-slate-500">
                        {lang === 'bn' ? 'বুকিংয়ের পর কনফার্মড টাইম স্লটে সেবা' : 'Confirmed service slots without waiting'}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {lang === 'bn' ? 'স্বচ্ছ সার্ভিস চার্জ' : 'Upfront Service Quotes'}
                      </p>
                      <p className="text-xs text-slate-500">
                        {lang === 'bn' ? 'কাজ শুরুর আগেই খরচের পরিষ্কার হিসাব' : 'Clear cost estimate before work begins'}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                      <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {lang === 'bn' ? 'Google Map ও লোকেশন SEO প্রস্তুত' : 'Local SEO & Google Maps Ready'}
                      </p>
                      <p className="text-xs text-slate-500">
                        {lang === 'bn' ? 'এলাকাভিত্তিক সার্চে সহজেই খুঁজে পাওয়া যায়' : 'Easy to discover in local search'}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {lang === 'bn' ? 'নমুনা সার্ভিস তালিকা' : 'Sample Service Offerings'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {lang === 'bn'
                ? 'ছোট ও মাঝারি ব্যবসার যেকোনো সার্ভিস সুন্দর কার্ড ও দ্রুত বুকিং বাটনসহ সাজানো যায়।'
                : 'Showcase any local business services with crisp cards and direct booking buttons.'}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((srv, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
              >
                <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                  {srv.tag[lang]}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{srv.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.desc[lang]}</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:p-8">
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {lang === 'bn'
                    ? 'আপনার ব্যবসার জন্যও এমন একটি প্রফেশনাল ল্যান্ডিং পেজ চান?'
                    : 'Want a Clean Local Business Landing Page Like This?'}
                </h3>
                <p className="text-sm text-slate-600">
                  {lang === 'bn'
                    ? 'ABM Infotech আপনার ব্যবসার রং, লোগো ও সেবা অনুযায়ী সম্পূর্ণ কাস্টম ওয়েবসাইট তৈরি করে দেয়।'
                    : 'ABM Infotech builds custom websites tailored to your brand colors, services, and local customers.'}
                </p>
              </div>
            </div>
            <Button to="/contact?service=web-development" size="md" className="shrink-0">
              {lang === 'bn' ? 'কোটেশন নিন' : 'Get a Quote'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
