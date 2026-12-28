import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { DemoPreviewBar } from '../../components/ui/DemoPreviewBar';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const ECOM_META = {
  title: {
    bn: 'ডেমো: ই-কমার্স ব্র্যান্ড ল্যান্ডিং পেজ | ABM Infotech',
    en: 'Demo: E-Commerce Brand Landing Page | ABM Infotech',
  },
  description: {
    bn: 'ই-কমার্স ও অনলাইন শপের জন্য ABM Infotech-এর নমুনা ল্যান্ডিং পেজ ও প্রোডাক্ট শোকেস।',
    en: 'Sample e-commerce storefront and product showcase crafted by ABM Infotech.',
  },
};

const SAMPLE_PRODUCTS = [
  {
    id: 'p1',
    category: 'organic',
    name: { bn: 'খাঁটি সুন্দরবনের মধু (৫০০ গ্রাম)', en: 'Pure Sundarban Honey (500g)' },
    tag: { bn: 'অর্গানিক ফুড (নমুনা)', en: 'Organic Food (Sample)' },
    price: { bn: '৳ ৬৫০ (ডেমো)', en: '৳ 650 (Demo)' },
    bg: 'from-amber-100 via-yellow-50 to-orange-100',
  },
  {
    id: 'p2',
    category: 'fashion',
    name: { bn: 'প্রিমিয়াম কটন পাঞ্জাবি কালেকশন', en: 'Premium Cotton Panjabi' },
    tag: { bn: 'ফ্যাশন (নমুনা)', en: 'Fashion (Sample)' },
    price: { bn: '৳ ১,৪৫০ (ডেমো)', en: '৳ 1,450 (Demo)' },
    bg: 'from-emerald-100 via-teal-50 to-sky-100',
  },
  {
    id: 'p3',
    category: 'organic',
    name: { bn: 'কাঠের ঘানির সরিষার তেল (১ লিটার)', en: 'Cold-Pressed Mustard Oil (1L)' },
    tag: { bn: 'অর্গানিক ফুড (নমুনা)', en: 'Organic Food (Sample)' },
    price: { bn: '৳ ৩৮০ (ডেমো)', en: '৳ 380 (Demo)' },
    bg: 'from-lime-100 via-emerald-50 to-amber-100',
  },
  {
    id: 'p4',
    category: 'accessories',
    name: { bn: 'হ্যান্ডক্রাফটেড লেদার ওয়ালেট', en: 'Handcrafted Leather Wallet' },
    tag: { bn: 'অ্যাক্সেসরিজ (নমুনা)', en: 'Accessories (Sample)' },
    price: { bn: '৳ ৯৯০ (ডেমো)', en: '৳ 990 (Demo)' },
    bg: 'from-violet-100 via-purple-50 to-pink-100',
  },
];

export const EcommerceDemoPage: React.FC = () => {
  usePageMeta(ECOM_META);
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'organic' | 'fashion' | 'accessories'>('all');
  const [cartCount, setCartCount] = useState(0);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const visibleProducts =
    filter === 'all' ? SAMPLE_PRODUCTS : SAMPLE_PRODUCTS.filter((p) => p.category === filter);

  const addToCart = (name: string) => {
    setCartCount((c) => c + 1);
    setLastAdded(name);
  };

  return (
    <div className="bg-white">
      <DemoPreviewBar
        activeSlug="ecommerce"
        demoTitleBn="ই-কমার্স ব্র্যান্ড ল্যান্ডিং পেজ"
        demoTitleEn="E-Commerce Brand Landing Page"
      />

      {/* Storefront Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-rose-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-emerald-700 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'bn' ? 'নমুনা ই-কমার্স শপ: পিওরহাট বিডি' : 'Sample Storefront: PureHaat BD'}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl leading-tight">
                {lang === 'bn'
                  ? 'দ্রুত অর্ডার ও মোবাইল-বান্ধব আধুনিক ই-কমার্স স্টোর'
                  : 'Fast-Loading, Mobile-First E-Commerce Storefront'}
              </h1>
              <p className="mt-4 text-base text-slate-600 sm:text-lg">
                {lang === 'bn'
                  ? 'Facebook/Instagram অ্যাড থেকে আসা ক্রেতারা যেন এক ক্লিকেই পণ্য দেখে ক্যাশ অন ডেলিভারিতে অর্ডার করতে পারে—এভাবেই সাজানো হয় আপনার শপ।'
                  : 'Built to convert Facebook & Instagram ad visitors smoothly with instant product browsing, cart preview, and Cash on Delivery checkout.'}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-5 py-4 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {lang === 'bn' ? 'ডেমো কার্ট' : 'Demo Cart'}
                </p>
                <p className="text-lg font-extrabold text-slate-900">
                  {cartCount} {lang === 'bn' ? 'টি পণ্য' : 'items'}
                </p>
              </div>
            </div>
          </div>

          {lastAdded && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {lang === 'bn'
                ? `“${lastAdded}” ডেমো কার্টে যুক্ত হয়েছে!`
                : `“${lastAdded}” added to demo cart!`}
            </div>
          )}

          {/* Store Trust Highlights */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <Truck className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-700">
                {lang === 'bn' ? 'সারা দেশে ক্যাশ অন ডেলিভারি' : 'Nationwide Cash on Delivery'}
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <ShieldCheck className="h-5 w-5 text-sky-600 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-700">
                {lang === 'bn' ? 'Meta Pixel ও কনভার্সন ট্র্যাকিং রেডি' : 'Meta Pixel & Conversion Tracking Ready'}
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <ShoppingBag className="h-5 w-5 text-violet-600 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-700">
                {lang === 'bn' ? 'ওয়ান-পেজ সহজ অর্ডার ফর্ম' : 'Simple One-Page Checkout Flow'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === 'bn' ? 'নমুনা প্রোডাক্ট কালেকশন' : 'Sample Product Collection'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', bn: 'সব পণ্য', en: 'All' },
                { key: 'organic', bn: 'অর্গানিক ফুড', en: 'Organic' },
                { key: 'fashion', bn: 'ফ্যাশন', en: 'Fashion' },
                { key: 'accessories', bn: 'অ্যাক্সেসরিজ', en: 'Accessories' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key as typeof filter)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    filter === tab.key
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-300'
                  }`}
                >
                  {lang === 'bn' ? tab.bn : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex h-40 flex-col items-center justify-center bg-gradient-to-br ${product.bg} p-4 text-center`}
                >
                  <ShoppingBag className="h-10 w-10 text-slate-700/70" aria-hidden="true" />
                  <span className="mt-2 rounded-full bg-white/90 px-3 py-0.5 text-[11px] font-bold text-slate-700">
                    {product.tag[lang]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{product.name[lang]}</h3>
                    <p className="mt-1 text-sm font-extrabold text-emerald-700">
                      {product.price[lang]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(product.name[lang])}
                    className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-600 cursor-pointer"
                  >
                    {lang === 'bn' ? 'অর্ডার / কার্টে যোগ করুন' : 'Add to Demo Cart'}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'আপনার ই-কমার্স ব্র্যান্ডের জন্য ওয়েবসাইট ও অ্যাড সলিউশন চান?'
                  : 'Need an E-Commerce Store & Ad Funnel for Your Brand?'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'bn'
                  ? 'ABM Infotech ই-কমার্স ওয়েবসাইট, প্রোডাক্ট ভিডিও অ্যাড এবং Meta/Google ক্যাম্পেইন একসাথে তৈরি করে।'
                  : 'ABM Infotech delivers e-commerce websites, product video ads, and Meta/Google ad setups together.'}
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
