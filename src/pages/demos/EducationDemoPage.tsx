import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileSpreadsheet,
  GraduationCap,
  Users,
} from 'lucide-react';
import { DemoPreviewBar } from '../../components/ui/DemoPreviewBar';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const EDU_META = {
  title: {
    bn: 'ডেমো: মাদ্রাসা, স্কুল ও কোচিং ম্যানেজমেন্ট প্ল্যাটফর্ম | ABM Infotech',
    en: 'Demo: Madrasa, School & Coaching Management EdTech Platform | ABM Infotech',
  },
  description: {
    bn: 'ABM Infotech-এর এডটেক সলিউশন—মাদ্রাসা ম্যানেজমেন্ট, স্কুল ম্যানেজমেন্ট ও কোচিং ম্যানেজমেন্ট সিস্টেমের নমুনা ডেমো।',
    en: 'Interactive demo of ABM Infotech EdTech platform for Madrasa, School, and Coaching management.',
  },
};

type InstituteMode = 'madrasa' | 'school' | 'coaching';

const MODE_CONFIG: Record<
  InstituteMode,
  {
    tabLabel: { bn: string; en: string };
    badge: { bn: string; en: string };
    headline: { bn: string; en: string };
    subtitle: { bn: string; en: string };
    dashboardTitle: { bn: string; en: string };
    sampleStats: Array<{ label: { bn: string; en: string }; value: { bn: string; en: string } }>;
    modules: Array<{ title: { bn: string; en: string }; desc: { bn: string; en: string } }>;
  }
> = {
  madrasa: {
    tabLabel: { bn: 'মাদ্রাসা ম্যানেজমেন্ট', en: 'Madrasa Management' },
    badge: {
      bn: 'ABM EdTech — মাদ্রাসা ম্যানেজমেন্ট সিস্টেম (ডেমো)',
      en: 'ABM EdTech — Madrasa Management System (Demo)',
    },
    headline: {
      bn: 'মাদ্রাসার ভর্তি, হিফজ ট্র্যাকিং, বেতন ও বোর্ডিং ব্যবস্থাপনা—সব এক ড্যাশবোর্ডে',
      en: 'Complete Madrasa Management: Admissions, Hifz Tracking, Fees & Accounts',
    },
    subtitle: {
      bn: 'নূরানী, নাজেরা, হিফজ ও কিতাব বিভাগের শিক্ষার্থী হাজিরা, দৈনিক সবক-সবকি-আমুক্তা রিপোর্ট, মাসিক বেতন-বোর্ডিং ফি, রশিদ ও অভিভাবক SMS—সহজ বাংলা ইন্টারফেসে পরিচালিত।',
      en: 'Manage Noorani, Nazera, Hifz, and Kitab departments with daily Sabak tracking, attendance, boarding/tuition fee receipts, exam results, and guardian SMS alerts.',
    },
    dashboardTitle: {
      bn: 'নমুনা মাদ্রাসা অ্যাডমিন ড্যাশবোর্ড (ডেমো ভিউ)',
      en: 'Sample Madrasa Admin Dashboard (Demo View)',
    },
    sampleStats: [
      { label: { bn: 'বিভাগসমূহ (নমুনা)', en: 'Departments (Sample)' }, value: { bn: 'নূরানী • হিফজ • কিতাব', en: 'Noorani • Hifz • Kitab' } },
      { label: { bn: 'হাজিরা ও SMS', en: 'Attendance & SMS' }, value: { bn: 'রিয়েল-টাইম অ্যালার্ট', en: 'Real-Time Alerts' } },
      { label: { bn: 'বেতন ও রশিদ', en: 'Fees & Receipts' }, value: { bn: 'অটো পিডিএফ রশিদ', en: 'Auto PDF Receipts' } },
    ],
    modules: [
      {
        title: { bn: 'হিফজ, নাজেরা ও সবক ট্র্যাকিং', en: 'Hifz, Nazera & Daily Sabak Tracking' },
        desc: {
          bn: 'প্রতিদিন শিক্ষার্থীর সবক, সবকি ও আমুক্তার অগ্রগতি সংরক্ষণ এবং অভিভাবকের সাথে শেয়ার।',
          en: 'Track daily Sabak, Sabqi, and Amukhta progress and keep guardians informed.',
        },
      },
      {
        title: { bn: 'মাসিক বেতন, বোর্ডিং ও দান/সদকা হিসাব', en: 'Tuition, Boarding & Donation Accounts' },
        desc: {
          bn: 'মাসিক ফি, বকেয়া তালিকা, লিল্লাহ বোর্ডিং ও দান রশিদসহ পূর্ণাঙ্গ আয়-ব্যয় রিপোর্ট।',
          en: 'Manage monthly tuition, dues, boarding accounts, and donation receipts transparently.',
        },
      },
      {
        title: { bn: 'অনলাইন ভর্তি ও শিক্ষার্থী প্রোফাইল', en: 'Online Admission & Student Profiles' },
        desc: {
          bn: 'অভিভাবকের তথ্য, ছবি, আইডি কার্ড ও ভর্তি ফর্ম ডিজিটালভাবে সংরক্ষণ।',
          en: 'Digital admission forms, guardian profiles, and auto-generated student ID cards.',
        },
      },
      {
        title: { bn: 'পরীক্ষা, ফলাফল ও মার্কশিট তৈরি', en: 'Exams, Results & Marksheets' },
        desc: {
          bn: 'সাময়িক ও বার্ষিক পরীক্ষার অ্যাডমিট কার্ড, মেধাতালিকা ও প্রিন্টযোগ্য মার্কশিট।',
          en: 'Generate admit cards, merit lists, and printable marksheets in clicks.',
        },
      },
      {
        title: { bn: 'ডিজিটাল হাজিরা ও অভিভাবক SMS', en: 'Digital Attendance & Guardian SMS' },
        desc: {
          bn: 'শিক্ষার্থী অনুপস্থিত থাকলে বা নোটিশ থাকলে তাৎক্ষণিক SMS পাঠানো।',
          en: 'Send instant attendance updates, fee reminders, and holiday notices via SMS.',
        },
      },
      {
        title: { bn: 'উস্তাদ ও স্টাফ বেতন ব্যবস্থাপনা', en: 'Teachers & Staff Payroll' },
        desc: {
          bn: 'শিক্ষকদের হাজিরা, ছুটি এবং মাসিক বেতন-ভাতার নির্ভুল হিসাব।',
          en: 'Organized teacher attendance, leave records, and monthly payroll reports.',
        },
      },
    ],
  },
  school: {
    tabLabel: { bn: 'স্কুল ম্যানেজমেন্ট', en: 'School Management' },
    badge: {
      bn: 'ABM EdTech — স্কুল ম্যানেজমেন্ট সিস্টেম (ডেমো)',
      en: 'ABM EdTech — School Management System (Demo)',
    },
    headline: {
      bn: 'আধুনিক স্কুলের ক্লাস রুটিন, হাজিরা, রেজাল্ট ও ফি ব্যবস্থাপনা এক প্ল্যাটফর্মে',
      en: 'Modern School ERP: Routines, Attendance, Results & Fee Management',
    },
    subtitle: {
      bn: 'প্রাথমিক ও মাধ্যমিক বিদ্যালয়ের জন্য শিক্ষার্থী ডাটাবেস, অনলাইন ভর্তি, গ্রেডশিট, টিউশন ফি কালেকশন ও অভিভাবক পোর্টাল।',
      en: 'Streamline student records, class routines, automated GPA result cards, tuition billing, and guardian portals.',
    },
    dashboardTitle: {
      bn: 'নমুনা স্কুল অ্যাডমিন ড্যাশবোর্ড (ডেমো ভিউ)',
      en: 'Sample School Admin Dashboard (Demo View)',
    },
    sampleStats: [
      { label: { bn: 'ক্লাস ও সেকশন', en: 'Classes & Sections' }, value: { bn: 'প্লে – ১০ম শ্রেণি', en: 'Play – Grade 10' } },
      { label: { bn: 'রেজাল্ট প্রসেসিং', en: 'Result Processing' }, value: { bn: 'অটো GPA মার্কশিট', en: 'Auto GPA Sheets' } },
      { label: { bn: 'ফি ও বকেয়া', en: 'Fees & Dues' }, value: { bn: 'অনলাইন ও ক্যাশ রশিদ', en: 'Online & Cash Receipts' } },
    ],
    modules: [
      {
        title: { bn: 'অনলাইন ভর্তি ও আইডি কার্ড', en: 'Online Admissions & ID Cards' },
        desc: { bn: 'ডিজিটাল ভর্তি ফর্ম, রোল নম্বর ও প্রিন্টযোগ্য স্টুডেন্ট আইডি কার্ড।', en: 'Digital admissions, roll assignment, and printable ID cards.' },
      },
      {
        title: { bn: 'ডিজিটাল হাজিরা ও ক্লাস রুটিন', en: 'Attendance & Class Routines' },
        desc: { bn: 'সেকশনভিত্তিক দৈনিক হাজিরা ও শিক্ষক রুটিন ব্যবস্থাপনা।', en: 'Section-wise daily attendance and teacher schedules.' },
      },
      {
        title: { bn: 'অটোমেটিক GPA রেজাল্ট ও মার্কশিট', en: 'Automated GPA Results' },
        desc: { bn: 'নম্বর ইনপুট দিলেই স্বয়ংক্রিয়ভাবে GPA, ট্যাবুলেশন শিট ও মার্কশিট তৈরি।', en: 'Automatic GPA calculation, tabulation sheets, and report cards.' },
      },
      {
        title: { bn: 'বেতন ও ফি কালেকশন', en: 'Tuition & Fee Collection' },
        desc: { bn: 'মাসিক বেতন, পরীক্ষার ফি ও বকেয়া রিমাইন্ডার SMS।', en: 'Monthly tuition tracking, exam fees, and due SMS alerts.' },
      },
      {
        title: { bn: 'অভিভাবক ও নোটিশ পোর্টাল', en: 'Guardian & Notice Portal' },
        desc: { bn: 'রেজাল্ট, হাজিরা ও স্কুলের সব নোটিশ মোবাইলেই দেখার সুবিধা।', en: 'Guardians view notices, attendance, and results from mobile.' },
      },
      {
        title: { bn: 'আয়-ব্যয় ও অ্যাকাউন্টস রিপোর্ট', en: 'Accounts & Expense Reports' },
        desc: { bn: 'দৈনিক, মাসিক ও বার্ষিক আর্থিক হিসাব এক ক্লিকে।', en: 'Daily, monthly, and annual financial summaries.' },
      },
    ],
  },
  coaching: {
    tabLabel: { bn: 'কোচিং ম্যানেজমেন্ট', en: 'Coaching Management' },
    badge: {
      bn: 'ABM EdTech — কোচিং সেন্টার ম্যানেজমেন্ট (ডেমো)',
      en: 'ABM EdTech — Coaching Center Management (Demo)',
    },
    headline: {
      bn: 'কোচিং সেন্টারের ব্যাচ, মডেল টেস্ট, রেজাল্ট SMS ও ফি কালেকশন সহজ করুন',
      en: 'Coaching Center Management: Batches, Model Tests, SMS Results & Fees',
    },
    subtitle: {
      bn: 'একাডেমিক, ভর্তি কোচিং ও স্কিল ট্রেনিং সেন্টারের ব্যাচ ব্যবস্থাপনা, সাপ্তাহিক মডেল টেস্ট রেজাল্ট SMS এবং ইনস্টলমেন্ট ফি ট্র্যাকিং।',
      en: 'Built for academic, admission, and skill coaching centers—manage batches, weekly test SMS scores, and installment fees.',
    },
    dashboardTitle: {
      bn: 'নমুনা কোচিং অ্যাডমিন ড্যাশবোর্ড (ডেমো ভিউ)',
      en: 'Sample Coaching Admin Dashboard (Demo View)',
    },
    sampleStats: [
      { label: { bn: 'ব্যাচ ও শিফট', en: 'Batches & Shifts' }, value: { bn: 'আনলিমিটেড ব্যাচ', en: 'Unlimited Batches' } },
      { label: { bn: 'মডেল টেস্ট SMS', en: 'Test Score SMS' }, value: { bn: 'অভিভাবকের ফোনে অটো', en: 'Auto Guardian SMS' } },
      { label: { bn: 'কোর্স ফি ও কিস্তি', en: 'Course Installments' }, value: { bn: 'বকেয়া অ্যালার্ট সিস্টেম', en: 'Due Alert System' } },
    ],
    modules: [
      {
        title: { bn: 'ব্যাচ ও শিডিউল ব্যবস্থাপনা', en: 'Batch & Schedule Management' },
        desc: { bn: 'একাধিক ব্রাঞ্চ ও ব্যাচের ক্লাস সময়সূচি ও আসন সংখ্যা নিয়ন্ত্রণ।', en: 'Manage multiple batches, rooms, and seat capacity.' },
      },
      {
        title: { bn: 'মডেল টেস্ট ও রেজাল্ট SMS', en: 'Model Tests & SMS Results' },
        desc: { bn: 'পরীক্ষার নম্বর ও মেধাক্রম সরাসরি শিক্ষার্থী ও অভিভাবকের ফোনে পাঠানো।', en: 'Publish exam scores and ranks straight to guardian phones.' },
      },
      {
        title: { bn: 'কিস্তি ও কোর্স ফি ট্র্যাকিং', en: 'Installment & Course Fees' },
        desc: { bn: 'ভর্তি ফি, কিস্তির তারিখ ও বকেয়া তালিকা সহজে তদারকি।', en: 'Track admission fees, installment dates, and pending dues.' },
      },
      {
        title: { bn: 'লিড ও ভর্তি ফলো-আপ', en: 'Admission Inquiry CRM' },
        desc: { bn: 'ওয়েবসাইট ও Facebook অ্যাড থেকে আসা ভর্তিচ্ছুদের তালিকা সংরক্ষণ।', en: 'Track inquiries from your website and Facebook ad campaigns.' },
      },
      {
        title: { bn: 'লেকচার শিট ও নোটিশ শেয়ার', en: 'Lecture Notes & Notices' },
        desc: { bn: 'ব্যাচভিত্তিক পিডিএফ লেকচার শিট ও ক্লাস আপডেট।', en: 'Share batch-specific PDF notes and class announcements.' },
      },
      {
        title: { bn: 'ইনস্ট্রাক্টর ক্লাস ও পেমেন্ট হিসাব', en: 'Instructor Class & Payouts' },
        desc: { bn: 'প্রতিটি ক্লাসের হিসাব ও মাসিক সম্মানী রিপোর্ট।', en: 'Track classes taken per instructor and monthly payouts.' },
      },
    ],
  },
};

const MODULE_ICONS = [BookOpen, CreditCard, Users, FileSpreadsheet, Bell, CalendarCheck];

export const EducationDemoPage: React.FC = () => {
  usePageMeta(EDU_META);
  const { lang } = useLanguage();
  const [mode, setMode] = useState<InstituteMode>('madrasa');
  const [demoRequested, setDemoRequested] = useState(false);

  const active = MODE_CONFIG[mode];

  return (
    <div className="bg-white">
      <DemoPreviewBar
        activeSlug="education"
        demoTitleBn="মাদ্রাসা, স্কুল ও কোচিং ম্যানেজমেন্ট (EdTech)"
        demoTitleEn="Madrasa, School & Coaching Management (EdTech)"
      />

      {/* Hero with Institute Mode Switcher */}
      <section className="bg-gradient-to-br from-emerald-50 via-teal-50/50 to-amber-50/40 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Switcher Tabs: Madrasa (Default), School, Coaching */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {(['madrasa', 'school', 'coaching'] as InstituteMode[]).map((key) => {
              const isSelected = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setMode(key);
                    setDemoRequested(false);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                      : 'border border-emerald-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
                  }`}
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  {MODE_CONFIG[key].tabLabel[lang]}
                </button>
              );
            })}
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs">
                <ClipboardList className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                {active.badge[lang]}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-[2.75rem] leading-tight">
                {active.headline[lang]}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {active.subtitle[lang]}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDemoRequested(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-colors hover:bg-emerald-700 cursor-pointer sm:text-base"
                >
                  {lang === 'bn' ? 'লাইভ সফটওয়্যার ডেমো দেখুন' : 'Request Live Software Demo'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Button to="/contact?service=web-development" variant="outline" size="md">
                  {lang === 'bn' ? 'আপনার প্রতিষ্ঠানের জন্য কোটেশন নিন' : 'Get Institute Quote'}
                </Button>
              </div>

              {demoRequested && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 shadow-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {lang === 'bn'
                    ? 'লাইভ অ্যাডমিন ডেমো দেখতে যোগাযোগ পেজ বা WhatsApp-এ আপনার প্রতিষ্ঠানের নাম জানান।'
                    : 'Contact us via the Contact page or WhatsApp with your institute name for a guided live admin demo.'}
                </div>
              )}
            </div>

            {/* Interactive Admin Dashboard Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-xl shadow-emerald-900/10">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {active.dashboardTitle[lang]}
                      </p>
                      <p className="text-xs text-slate-500">ABM Infotech EdTech</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    {lang === 'bn' ? 'ডেমো' : 'Demo'}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {active.sampleStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3"
                    >
                      <span className="text-xs font-semibold text-slate-500">
                        {stat.label[lang]}
                      </span>
                      <span className="text-sm font-bold text-emerald-700">
                        {stat.value[lang]}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-900">
                  {lang === 'bn'
                    ? 'বাংলা ও ইংরেজি ইন্টারফেস, মোবাইল ফ্রেন্ডলি প্যানেল এবং আপনার প্রতিষ্ঠানের নাম ও লোগোসহ সম্পূর্ণ কাস্টম ব্র্যান্ডিং।'
                    : 'Includes Bengali & English UI, mobile-friendly admin panel, and custom branding with your institute logo.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {lang === 'bn'
                ? `${active.tabLabel.bn}-এর মূল মডিউলসমূহ`
                : `Key Modules in ${active.tabLabel.en}`}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {lang === 'bn'
                ? 'মাদ্রাসা, স্কুল ও কোচিং—প্রতিটি প্রতিষ্ঠানের বাস্তব চাহিদা অনুযায়ী তৈরি।'
                : 'Purpose-built modules designed for real day-to-day institutional workflows.'}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {active.modules.map((mod, idx) => {
              const IconComp = MODULE_ICONS[idx % MODULE_ICONS.length];
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <span className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <IconComp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{mod.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.desc[lang]}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'আপনার মাদ্রাসা, স্কুল বা কোচিং সেন্টারের জন্য সফটওয়্যার ও ওয়েবসাইট নিতে চান?'
                  : 'Ready to Digitize Your Madrasa, School, or Coaching Center?'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'bn'
                  ? 'ABM Infotech-এর সাথে যোগাযোগ করুন—সম্পূর্ণ লাইভ ডেমো ও সহজ মাসিক/বার্ষিক প্ল্যান দেখানো হবে।'
                  : 'Reach out to ABM Infotech for a live walkthrough and tailored institute plan.'}
              </p>
            </div>
            <Button to="/contact?service=web-development" size="md" className="shrink-0">
              {lang === 'bn' ? 'ফ্রি ডেমো বুক করুন' : 'Book Free Demo'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
