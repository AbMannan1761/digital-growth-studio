import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react';
import { DemoPreviewBar } from '../../components/ui/DemoPreviewBar';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const RESTAURANT_META = {
  title: {
    bn: 'ডেমো: রেস্টুরেন্ট ও ক্যাফে ল্যান্ডিং পেজ | ABM Infotech',
    en: 'Demo: Restaurant & Cafe Landing Page | ABM Infotech',
  },
  description: {
    bn: 'রেস্টুরেন্ট ও ক্যাফের জন্য ABM Infotech-এর নমুনা মেনু ও টেবিল বুকিং ল্যান্ডিং পেজ।',
    en: 'Sample restaurant & cafe website with interactive menu and table booking crafted by ABM Infotech.',
  },
};

const MENU_ITEMS = [
  {
    category: 'platter',
    name: { bn: 'সিগনেচার গ্রিলড চিকেন প্ল্যাটার', en: 'Signature Grilled Chicken Platter' },
    desc: { bn: 'ফ্রাইড রাইস, গ্রিলড চিকেন, সটেড ভেজিটেবল ও স্পেশাল সস', en: 'Herb rice, flame-grilled chicken, sautéed veggies & house sauce' },
    price: { bn: '৳ ৪২০ (ডেমো)', en: '৳ 420 (Demo)' },
  },
  {
    category: 'platter',
    name: { bn: 'বিফ তেহারি ও বোরহানি কম্বো', en: 'Beef Tehari & Borhani Combo' },
    desc: { bn: 'ঐতিহ্যবাহী স্বাদের খাঁটি তেহারি ও ঠান্ডা বোরহানি', en: 'Traditional spiced beef tehari served with chilled borhani' },
    price: { bn: '৳ ৩৫০ (ডেমো)', en: '৳ 350 (Demo)' },
  },
  {
    category: 'coffee',
    name: { bn: 'আইসড ক্যারামেল লাতে', en: 'Iced Caramel Latte' },
    desc: { bn: 'ফ্রেশ এসপ্রেসো, ক্রিম মিল্ক ও ক্যারামেল ড্রিজল', en: 'Fresh espresso shot, creamy milk & house caramel drizzle' },
    price: { bn: '৳ ২৪০ (ডেমো)', en: '৳ 240 (Demo)' },
  },
  {
    category: 'coffee',
    name: { bn: 'চকলেট ব্রাউনি উইথ আইসক্রিম', en: 'Warm Brownie with Ice Cream' },
    desc: { bn: 'গরম ডার্ক চকলেট ব্রাউনি ও ভ্যানিলা স্কুপ', en: 'Warm dark chocolate brownie topped with vanilla scoop' },
    price: { bn: '৳ ২৯০ (ডেমো)', en: '৳ 290 (Demo)' },
  },
];

export const RestaurantDemoPage: React.FC = () => {
  usePageMeta(RESTAURANT_META);
  const { lang } = useLanguage();
  const [menuTab, setMenuTab] = useState<'all' | 'platter' | 'coffee'>('all');
  const [reserved, setReserved] = useState(false);

  const items = menuTab === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.category === menuTab);

  return (
    <div className="bg-white">
      <DemoPreviewBar
        activeSlug="restaurant"
        demoTitleBn="রেস্টুরেন্ট ও ক্যাফে ল্যান্ডিং পেজ"
        demoTitleEn="Restaurant & Cafe Landing Page"
      />

      {/* Cafe Hero */}
      <section className="bg-gradient-to-br from-rose-50 via-amber-50/60 to-white py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-100/80 px-3.5 py-1 text-xs font-bold text-rose-800">
                <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'bn' ? 'নমুনা ব্র্যান্ড: অ্যারোমা বাইটস ক্যাফে' : 'Sample Brand: Aroma Bites Cafe'}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl leading-tight">
                {lang === 'bn'
                  ? 'স্বাদ, আড্ডা ও প্রিমিয়াম ডাইনিং অভিজ্ঞতা—সব এক ঠিকানায়'
                  : 'Fresh Flavors, Cozy Vibes & Effortless Table Booking'}
              </h1>
              <p className="mt-4 text-base text-slate-600 sm:text-lg">
                {lang === 'bn'
                  ? 'ডিজিটাল মেনু, ফুড রিলস, লোকেশন ম্যাপ এবং টেবিল বুকিং—রেস্টুরেন্ট ও ক্যাফের গ্রাহক বাড়াতে প্রয়োজনীয় সবকিছু সুন্দরভাবে সাজানো।'
                  : 'Showcase your menu, food Reels, location map, and instant table reservations in one sharp mobile-friendly website.'}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setReserved(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-rose-600/20 transition-colors hover:bg-rose-700 cursor-pointer sm:text-base"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {lang === 'bn' ? 'টেবিল বুক করুন (ডেমো)' : 'Reserve a Table (Demo)'}
                </button>
                <Button to="/contact?service=video-reels" variant="outline" size="md">
                  {lang === 'bn' ? 'ফুড রিলস ও সাইট অর্ডার করুন' : 'Order Food Reels & Website'}
                </Button>
              </div>

              {reserved && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {lang === 'bn'
                    ? 'ডেমো টেবিল রিজার্ভেশন সফল! আসল সাইটে এটি সরাসরি WhatsApp বা রিজার্ভেশন সিস্টেমে যাবে।'
                    : 'Demo reservation confirmed! On your live site this connects to WhatsApp or your booking system.'}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-rose-200/80 bg-white p-6 shadow-xl shadow-rose-900/5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                    <Coffee className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base font-bold text-slate-900">
                      {lang === 'bn' ? 'ক্যাফে সময়সূচি ও অবস্থান (ডেমো)' : 'Hours & Location (Demo)'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {lang === 'bn' ? 'ডাইন-ইন ও টেকঅ্যাওয়ে চালু' : 'Dine-in & Takeaway Open'}
                    </p>
                  </div>
                </div>
                <div className="space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-rose-500" aria-hidden="true" />
                    {lang === 'bn' ? 'প্রতিদিন দুপুর ১২টা – রাত ১১টা' : 'Daily 12:00 PM – 11:00 PM'}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-rose-500" aria-hidden="true" />
                    {lang === 'bn' ? 'ধানমন্ডি / বনানী, ঢাকা (নমুনা ঠিকানা)' : 'Dhanmondi / Banani, Dhaka (Sample)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === 'bn' ? 'নমুনা ডিজিটাল মেনু' : 'Sample Digital Menu'}
            </h2>
            <div className="flex gap-2">
              {[
                { key: 'all', bn: 'সব আইটেম', en: 'All Items' },
                { key: 'platter', bn: 'প্ল্যাটার ও মেইন', en: 'Platters' },
                { key: 'coffee', bn: 'কফি ও ডেজার্ট', en: 'Coffee & Dessert' },
              ].map((tItem) => (
                <button
                  key={tItem.key}
                  type="button"
                  onClick={() => setMenuTab(tItem.key as typeof menuTab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    menuTab === tItem.key
                      ? 'bg-rose-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-rose-300'
                  }`}
                >
                  {lang === 'bn' ? tItem.bn : tItem.en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-rose-200"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900">{item.name[lang]}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.desc[lang]}</p>
                </div>
                <span className="shrink-0 rounded-lg bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-700">
                  {item.price[lang]}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'আপনার রেস্টুরেন্ট বা ক্যাফের জন্য ওয়েবসাইট, রিলস ও লোকেশন অ্যাড চান?'
                  : 'Want a Website, Food Reels & Local Ads for Your Restaurant?'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'bn'
                  ? 'ABM Infotech ফুড ভিডিও অ্যাড, QR মেনু, ওয়েবসাইট ও লোকেশনভিত্তিক প্রচারণা একসাথে করে।'
                  : 'ABM Infotech combines food video ads, QR menus, websites, and local reach campaigns.'}
              </p>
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
