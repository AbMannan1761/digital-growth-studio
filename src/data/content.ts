import type {
  FaqItem,
  LocalizedText,
  PackageItem,
  PageMeta,
  PortfolioItem,
  ProcessStep,
  ReviewItem,
  ServiceItem,
} from './types';

export const NAV_ITEMS: Array<{ path: string; label: LocalizedText }> = [
  { path: '/', label: { bn: 'হোম', en: 'Home' } },
  { path: '/services', label: { bn: 'সেবা', en: 'Services' } },
  { path: '/portfolio', label: { bn: 'আমাদের কাজ', en: 'Portfolio' } },
  { path: '/process', label: { bn: 'কাজের প্রক্রিয়া', en: 'Process' } },
  { path: '/packages', label: { bn: 'প্যাকেজ', en: 'Packages' } },
  { path: '/about', label: { bn: 'আমাদের সম্পর্কে', en: 'About' } },
  { path: '/faq', label: { bn: 'FAQ', en: 'FAQ' } },
  { path: '/contact', label: { bn: 'যোগাযোগ', en: 'Contact' } },
];

export const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: {
      bn: 'ABM Infotech | ওয়েবসাইট, ভিডিও অ্যাড ও পূর্ণাঙ্গ ডিজিটাল সলিউশন',
      en: 'ABM Infotech | Websites, Video Ads & All Digital Solutions',
    },
    description: {
      bn: 'ABM Infotech-এ ওয়েবসাইট তৈরি, ভিডিও অ্যাড, Facebook/Instagram/YouTube/Google বিজ্ঞাপন, ব্র্যান্ডিং এবং সব ধরনের ডিজিটাল ও অ্যাড সলিউশন এক জায়গায় পান।',
      en: 'ABM Infotech provides complete digital services including website development, video ads, paid ad solutions, branding, SEO, and content marketing.',
    },
  },
  services: {
    title: {
      bn: 'আমাদের সেবাসমূহ | ABM Infotech',
      en: 'Our Services | ABM Infotech',
    },
    description: {
      bn: 'বিজ্ঞাপন পরিচালনা, ভিডিও অ্যাড, ক্রিয়েটিভ ডিজাইন, সোশ্যাল মিডিয়া, ব্র্যান্ডিং, ওয়েবসাইট, SEO এবং মার্কেটিং পরামর্শ—এক জায়গায় সব ডিজিটাল সেবা।',
      en: 'Explore our 9 core digital services including paid ads, video ads, creative design, social media management, branding, websites, SEO, and strategy.',
    },
  },
  portfolio: {
    title: {
      bn: 'আমাদের কাজ (নমুনা পোর্টফোলিও) | ABM Infotech',
      en: 'Sample Portfolio | ABM Infotech',
    },
    description: {
      bn: 'বিভিন্ন ব্যবসার জন্য আমাদের কাজের ধরন ও নমুনা প্রজেক্ট কাঠামো দেখুন। প্রতিটি প্রজেক্ট স্বচ্ছভাবে নমুনা হিসেবে চিহ্নিত।',
      en: 'Browse clearly labeled sample projects showcasing our approach across paid ads, branding, websites, social media, and video production.',
    },
  },
  process: {
    title: {
      bn: 'আমাদের কাজের প্রক্রিয়া | ABM Infotech',
      en: 'Our Process | ABM Infotech',
    },
    description: {
      bn: 'আলোচনা থেকে পরিকল্পনা, তৈরি, চালু এবং পরিমাপ ও উন্নতি—আমাদের স্বচ্ছ ৫ ধাপের কাজের প্রক্রিয়া জানুন।',
      en: 'Learn how we work in 5 transparent steps: Discovery, Strategy, Creation, Launch, and Measure & Improve.',
    },
  },
  packages: {
    title: {
      bn: 'প্যাকেজ ও কোটেশন | ABM Infotech',
      en: 'Packages & Quotes | ABM Infotech',
    },
    description: {
      bn: 'Starter, Growth এবং Custom প্যাকেজ—আপনার ব্যবসার প্রয়োজন অনুযায়ী সঠিক ডিজিটাল পরিকল্পনা ও কোটেশন নিন।',
      en: 'Compare Starter, Growth, and Custom packages tailored to your business needs and request a transparent quote.',
    },
  },
  about: {
    title: {
      bn: 'আমাদের সম্পর্কে | ABM Infotech',
      en: 'About Us | ABM Infotech',
    },
    description: {
      bn: 'ABM Infotech-এর টিম, কাজের মানদণ্ড এবং গ্রাহকের সঙ্গে দীর্ঘমেয়াদী অংশীদারিত্বের পদ্ধতি জানুন।',
      en: 'Meet the philosophy, quality standards, and collaborative working style behind ABM Infotech.',
    },
  },
  faq: {
    title: {
      bn: 'সাধারণ প্রশ্নাবলি (FAQ) | ABM Infotech',
      en: 'Frequently Asked Questions | ABM Infotech',
    },
    description: {
      bn: 'কাজ শুরু করার প্রক্রিয়া, সময়, বাজেট, বিজ্ঞাপন খরচ এবং মাসিক রিপোর্টিং সম্পর্কে সাধারণ প্রশ্নের উত্তর।',
      en: 'Answers to common questions about onboarding, timelines, budgets, ad spend, and monthly reporting.',
    },
  },
  contact: {
    title: {
      bn: 'যোগাযোগ ও ফ্রি কনসালটেশন | ABM Infotech',
      en: 'Contact & Free Consultation | ABM Infotech',
    },
    description: {
      bn: 'আপনার ব্যবসার ডিজিটাল পরিকল্পনা নিয়ে আলোচনা করতে ফর্ম পূরণ করুন অথবা সরাসরি WhatsApp-এ যোগাযোগ করুন।',
      en: 'Fill out the inquiry form or reach out on WhatsApp to discuss your business goals and request a free consultation.',
    },
  },
};

export const COMMON_TEXT = {
  freeConsultation: { bn: 'ফ্রি কনসালটেশন নিন', en: 'Get Free Consultation' },
  viewOurWork: { bn: 'আমাদের কাজ দেখুন', en: 'View Our Work' },
  getQuote: { bn: 'কোটেশন নিন', en: 'Get a Quote' },
  whatsappCta: { bn: 'WhatsApp-এ কথা বলুন', en: 'Chat on WhatsApp' },
  learnMore: { bn: 'বিস্তারিত দেখুন', en: 'Learn More' },
  allServices: { bn: 'সব সেবা দেখুন', en: 'View All Services' },
  allFaq: { bn: 'সব প্রশ্ন দেখুন', en: 'View All FAQs' },
  skipToContent: { bn: 'মূল কনটেন্টে যান', en: 'Skip to main content' },
  sampleBadge: { bn: 'নমুনা প্রজেক্ট', en: 'Sample Project' },
  demoReviewBadge: { bn: 'ডেমো রিভিউ', en: 'Demo Review' },
};

export const HERO_CONTENT = {
  eyebrow: {
    bn: 'এক জায়গায় পূর্ণাঙ্গ ডিজিটাল সমাধান',
    en: 'All-in-One Digital Agency',
  },
  headlineStart: {
    bn: 'আপনার ব্যবসার ডিজিটাল অগ্রগতি গড়ে তুলুন ',
    en: 'Build Your Business Digital Growth With ',
  },
  headlineHighlight: {
    bn: 'সঠিক পরিকল্পনা ও মানসম্মত কাজে',
    en: 'Clear Strategy & Craft',
  },
  subtitle: {
    bn: 'ওয়েবসাইট তৈরি, ভিডিও অ্যাড, Facebook/Instagram/YouTube/Google বিজ্ঞাপন, ব্র্যান্ডিং ও কনটেন্ট—ABM Infotech-এ এক জায়গায় পান সব ধরনের ডিজিটাল ও অ্যাড সলিউশন।',
    en: 'Websites, video ads, complete paid ad solutions, branding, SEO, and content—manage all your digital needs with ABM Infotech under one roof.',
  },
  trustPoints: [
    {
      bn: 'স্বচ্ছ পরিকল্পনা ও নিয়মিত মাসিক রিপোর্ট',
      en: 'Transparent plans & monthly reporting',
    },
    {
      bn: 'অতিরঞ্জিত প্রতিশ্রুতি নয়, তথ্যভিত্তিক সিদ্ধান্ত',
      en: 'Data-guided decisions, no hype promises',
    },
    {
      bn: 'প্রতিটি ব্যবসার জন্য উপযোগী কাস্টম কৌশল',
      en: 'Tailored strategy for each business',
    },
  ],
  highlights: [
    {
      label: { bn: 'সমন্বিত সেবা', en: 'Core Services' },
      value: { bn: '৯টি মূল ডিজিটাল সেবা', en: '9 Integrated Services' },
      desc: {
        bn: 'ব্র্যান্ডিং থেকে বিজ্ঞাপন ও ওয়েবসাইট পর্যন্ত এক জায়গায়',
        en: 'From branding to paid media and web development',
      },
    },
    {
      label: { bn: 'কাজের ধরণ', en: 'Work Style' },
      value: { bn: '৫ ধাপের স্বচ্ছ প্রক্রিয়া', en: '5-Step Clear Process' },
      desc: {
        bn: 'আলোচনা, পরিকল্পনা, তৈরি, চালু ও নিয়মিত উন্নতি',
        en: 'Discovery, strategy, creation, launch, and optimization',
      },
    },
    {
      label: { bn: 'মূল্য নির্ধারণ', en: 'Pricing Model' },
      value: { bn: 'প্রয়োজন অনুযায়ী কোটেশন', en: 'Custom-Fit Quotes' },
      desc: {
        bn: 'অপ্রয়োজনীয় খরচ ছাড়াই আপনার বাজেট ও লক্ষ্য অনুযায়ী প্রস্তাবনা',
        en: 'Scoped to your real goals without unnecessary overhead',
      },
    },
  ],
};

export const TARGET_AUDIENCES: Array<{
  slug: string;
  demoPath: string;
  label: LocalizedText;
  desc: LocalizedText;
}> = [
  {
    slug: 'smb',
    demoPath: '/demo/smb',
    label: { bn: 'ছোট ও মাঝারি ব্যবসা', en: 'Small & Medium Businesses' },
    desc: { bn: 'নিয়মিত ক্রেতা ও স্থানীয় পরিচিতি বাড়াতে', en: 'Build steady local & online reach' },
  },
  {
    slug: 'ecommerce',
    demoPath: '/demo/ecommerce',
    label: { bn: 'ই-কমার্স ব্র্যান্ড', en: 'E-Commerce Brands' },
    desc: { bn: 'পণ্য উপস্থাপন, বিজ্ঞাপন ও ল্যান্ডিং পেজে', en: 'Product creatives, ads & conversion pages' },
  },
  {
    slug: 'restaurant',
    demoPath: '/demo/restaurant',
    label: { bn: 'রেস্টুরেন্ট ও ক্যাফে', en: 'Restaurants & Cafes' },
    desc: { bn: 'রিলস, ফুড কনটেন্ট ও লোকেশনভিত্তিক প্রচারণায়', en: 'Reels, food visuals & local reach' },
  },
  {
    slug: 'education',
    demoPath: '/demo/education',
    label: { bn: 'শিক্ষা প্রতিষ্ঠান', en: 'Educational Institutes' },
    desc: {
      bn: 'মাদ্রাসা, স্কুল ও কোচিং ম্যানেজমেন্ট এবং ভর্তি প্রচারণায়',
      en: 'Madrasa, school & coaching management + admissions',
    },
  },
  {
    slug: 'personal-brand',
    demoPath: '/demo/personal-brand',
    label: { bn: 'ব্যক্তিগত ব্র্যান্ড', en: 'Personal Brands' },
    desc: { bn: 'পোর্টফোলিও ওয়েবসাইট, ভিডিও ও পরিচিতি গড়ে তুলতে', en: 'Portfolio websites, video & authority' },
  },
  {
    slug: 'startup',
    demoPath: '/demo/startup',
    label: { bn: 'স্টার্টআপ', en: 'Startups' },
    desc: { bn: 'দ্রুত ব্র্যান্ড পরিচিতি ও প্রোডাক্ট লঞ্চ করতে', en: 'Fast brand identity & go-to-market launch' },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'paid-ads',
    icon: 'megaphone',
    title: {
      bn: 'Facebook, Instagram, YouTube ও Google বিজ্ঞাপন পরিকল্পনা ও পরিচালনা',
      en: 'Facebook, Instagram, YouTube & Google Ads Management',
    },
    shortDesc: {
      bn: 'সঠিক দর্শক নির্ধারণ, ক্যাম্পেইন সেটআপ, নিয়মিত পর্যবেক্ষণ এবং বাজেটের কার্যকর ব্যবহার।',
      en: 'Audience targeting, structured campaign setup, ongoing optimization, and disciplined ad budget management.',
    },
    fullDesc: {
      bn: 'আপনার ব্যবসার লক্ষ্য ও গ্রাহকের আচরণ বিশ্লেষণ করে Meta (Facebook ও Instagram), YouTube এবং Google-এ কাঠামোবদ্ধ বিজ্ঞাপন ক্যাম্পেইন পরিচালনা করা হয়। আমরা নিয়মিত ডেটা দেখে ক্যাম্পেইন সমন্বয় করি যাতে আপনার বিজ্ঞাপন বাজেট সঠিকভাবে কাজে লাগে।',
      en: 'We plan, launch, and manage structured ad campaigns across Meta (Facebook & Instagram), YouTube, and Google. Campaigns are continuously monitored and refined based on performance data.',
    },
    idealFor: [
      { bn: 'ই-কমার্স ও অনলাইন শপ', en: 'E-commerce & online stores' },
      { bn: 'সার্ভিসভিত্তিক ব্যবসা ও স্টার্টআপ', en: 'Service businesses & startups' },
      { bn: 'ভর্তি বা ইভেন্ট প্রচারণাকারী প্রতিষ্ঠান', en: 'Institutes running admissions or events' },
    ],
    expectedOutcomes: [
      { bn: 'লক্ষ্যভিত্তিক দর্শকের কাছে সুসংগঠিত পৌঁছানো', en: 'Focused reach to relevant audiences' },
      { bn: 'বিজ্ঞাপন খরচের স্বচ্ছ হিসাব ও মাসিক বিশ্লেষণ', en: 'Transparent ad spend tracking & analysis' },
      { bn: 'ক্যাম্পেইনের ফলাফল অনুযায়ী ধারাবাহিক উন্নতি', en: 'Iterative optimization based on real data' },
    ],
  },
  {
    id: 'ad-creatives',
    icon: 'sparkles',
    title: {
      bn: 'বিজ্ঞাপনের ক্রিয়েটিভ, ব্যানার ও ভিডিও তৈরি',
      en: 'Ad Creatives, Banners & Promo Videos',
    },
    shortDesc: {
      bn: 'নজরকাড়া ভিজ্যুয়াল, স্পষ্ট বার্তা এবং প্ল্যাটফর্ম উপযোগী বিজ্ঞাপন ডিজাইন ও শর্ট ভিডিও।',
      en: 'Scroll-stopping visuals, clear messaging, and platform-ready ad banners and promotional videos.',
    },
    fullDesc: {
      bn: 'ভালো বিজ্ঞাপনের মূল ভিত্তি হলো পরিষ্কার বার্তা ও আকর্ষণীয় ভিজ্যুয়াল। আমরা প্রতিটি ক্যাম্পেইনের উদ্দেশ্য অনুযায়ী স্ট্যাটিক ব্যানার, ক্যারোসেল ও শর্ট প্রোমো ভিডিও তৈরি করি যা ব্র্যান্ডের মান ধরে রাখে।',
      en: 'Effective campaigns rely on clear communication and strong visuals. We produce static banners, carousels, and short promo videos tailored to each platform format and brand voice.',
    },
    idealFor: [
      { bn: 'নিয়মিত ক্যাম্পেইন পরিচালনাকারী ব্র্যান্ড', en: 'Brands running active ad campaigns' },
      { bn: 'নতুন পণ্য বা অফার লঞ্চকারী ব্যবসা', en: 'Businesses launching products or offers' },
      { bn: 'রেস্টুরেন্ট ও রিটেইল শপ', en: 'Restaurants & retail businesses' },
    ],
    expectedOutcomes: [
      { bn: 'দর্শকের মনোযোগ ধরে রাখার উপযোগী ক্রিয়েটিভ', en: 'Creatives designed to capture attention' },
      { bn: 'ব্র্যান্ডের রং ও স্টাইলের সঙ্গে সামঞ্জস্যপূর্ণ ডিজাইন', en: 'Consistent brand look across campaigns' },
      { bn: 'একাধিক ভ্যারিয়েশন দিয়ে পরীক্ষার সুযোগ (A/B টেস্টিং)', en: 'Multiple variations ready for creative testing' },
    ],
  },
  {
    id: 'social-design',
    icon: 'layout',
    title: {
      bn: 'সোশ্যাল মিডিয়া পোস্ট ডিজাইন ও কনটেন্ট তৈরি',
      en: 'Social Media Post Design & Content Creation',
    },
    shortDesc: {
      bn: 'নিয়মিত পোস্টের জন্য কনটেন্ট ক্যালেন্ডার, বাংলা-ইংরেজি ক্যাপশন এবং নান্দনিক ডিজাইন।',
      en: 'Monthly content calendars, engaging copy in Bengali or English, and cohesive social graphics.',
    },
    fullDesc: {
      bn: 'সোশ্যাল মিডিয়ায় নিয়মিত ও মানসম্মত উপস্থিতি গ্রাহকের আস্থা তৈরি করে। আমরা মাসিক কনটেন্ট পরিকল্পনা, তথ্যবহুল ক্যাপশন এবং ব্র্যান্ড-সামঞ্জস্যপূর্ণ পোস্ট ডিজাইন তৈরি করে দিই।',
      en: 'Consistent, thoughtful social media content builds audience trust. We plan monthly content calendars, write clear copy, and design cohesive visuals that reflect your brand.',
    },
    idealFor: [
      { bn: 'ছোট ও মাঝারি ব্যবসা', en: 'Small & medium businesses' },
      { bn: 'ব্যক্তিগত ব্র্যান্ড ও কনটেন্ট ক্রিয়েটর', en: 'Personal brands & creators' },
      { bn: 'শিক্ষা প্রতিষ্ঠান ও কর্পোরেট পেজ', en: 'Institutes & corporate pages' },
    ],
    expectedOutcomes: [
      { bn: 'পেজের পরিচ্ছন্ন ও পেশাদার ভিজ্যুয়াল উপস্থিতি', en: 'Clean, professional visual feed' },
      { bn: 'নিয়মিত প্রকাশনার ধারাবাহিকতা', en: 'Reliable posting consistency' },
      { bn: 'দর্শকের সাথে অর্থবহ যোগাযোগ বৃদ্ধির সুযোগ', en: 'Stronger audience engagement potential' },
    ],
  },
  {
    id: 'page-management',
    icon: 'share',
    title: {
      bn: 'Facebook ও Instagram পেজ পরিচালনা',
      en: 'Facebook & Instagram Page Management',
    },
    shortDesc: {
      bn: 'পেজ অপ্টিমাইজেশন, নিয়মিত পোস্ট শিডিউলিং, ইনবক্স নির্দেশিকা এবং পেজের সার্বিক তদারকি।',
      en: 'Profile optimization, scheduled publishing, community guidelines, and ongoing page oversight.',
    },
    fullDesc: {
      bn: 'সময়ের অভাবে অনেক ব্যবসার পেজ অগোছালো থেকে যায়। আমরা আপনার Facebook ও Instagram পেজের প্রোফাইল সেটআপ, নিয়মিত প্রকাশনা, হাইলাইটস ও মৌলিক কমিউনিটি ব্যবস্থাপনা সুশৃঙ্খলভাবে পরিচালনা করি।',
      en: 'We keep your Facebook and Instagram pages active, organized, and aligned with your brand—covering profile optimization, publishing schedules, and response workflows.',
    },
    idealFor: [
      { bn: 'ব্যস্ত উদ্যোক্তা ও ব্যবসা মালিক', en: 'Busy founders & business owners' },
      { bn: 'রেস্টুরেন্ট, বুটিক ও সার্ভিস ব্র্যান্ড', en: 'Restaurants, boutiques & local services' },
      { bn: 'যাদের নিজস্ব সোশ্যাল মিডিয়া টিম নেই', en: 'Teams without an in-house social manager' },
    ],
    expectedOutcomes: [
      { bn: 'সময় সাশ্রয় ও পেশাদার পেজ ব্যবস্থাপনা', en: 'Time saved with structured page operations' },
      { bn: 'ভিজিটরের কাছে বিশ্বাসযোগ্য প্রথম ইমপ্রেশন', en: 'Credible first impression for visitors' },
      { bn: 'পেজের পারফরম্যান্স নিয়ে মাসিক সারসংক্ষেপ', en: 'Monthly summary of page activity & reach' },
    ],
  },
  {
    id: 'branding',
    icon: 'palette',
    title: {
      bn: 'ব্র্যান্ডিং, লোগো ও ভিজ্যুয়াল পরিচিতি',
      en: 'Branding, Logo & Visual Identity',
    },
    shortDesc: {
      bn: 'মৌলিক লোগো, কালার প্যালেট, টাইপোগ্রাফি এবং পূর্ণাঙ্গ ব্র্যান্ড গাইডলাইন তৈরি।',
      en: 'Original logo design, color systems, typography, and practical brand guidelines.',
    },
    fullDesc: {
      bn: 'একটি সুস্পষ্ট ভিজ্যুয়াল পরিচিতি আপনার ব্যবসাকে বাজারে আলাদা করে তোলে। আমরা গবেষণাভিত্তিক লোগো ডিজাইন, ব্র্যান্ড কালার, ফন্ট নির্বাচন এবং ব্যবহারের নিয়মাবলি (Brand Guideline) তৈরি করি।',
      en: 'A clear visual identity helps your business stand out and stay memorable. We craft original logos, color palettes, typography pairings, and brand guidelines for consistent use.',
    },
    idealFor: [
      { bn: 'নতুন ব্যবসা ও স্টার্টআপ', en: 'New businesses & startups' },
      { bn: 'রিব্র্যান্ডিং করতে আগ্রহী প্রতিষ্ঠান', en: 'Established brands ready to refresh' },
      { bn: 'ব্যক্তিগত ব্র্যান্ড', en: 'Personal brands' },
    ],
    expectedOutcomes: [
      { bn: 'অনন্য ও সহজে চেনা যায় এমন ব্র্যান্ড লুক', en: 'Distinctive, recognizable brand look' },
      { bn: 'প্রিন্ট ও ডিজিটাল—সব মাধ্যমের জন্য প্রস্তুত ফাইল', en: 'Print- and digital-ready brand assets' },
      { bn: 'ভবিষ্যৎ ডিজাইনের জন্য নির্দিষ্ট নির্দেশিকা', en: 'Clear visual rules for future design work' },
    ],
  },
  {
    id: 'web-development',
    icon: 'globe',
    title: {
      bn: 'ওয়েবসাইট ও ল্যান্ডিং পেজ তৈরি',
      en: 'Website & Landing Page Development',
    },
    shortDesc: {
      bn: 'দ্রুতগতির, মোবাইল-বান্ধব এবং SEO-প্রস্তুত বিজনেস ওয়েবসাইট ও ক্যাম্পেইন ল্যান্ডিং পেজ।',
      en: 'Fast, mobile-responsive, SEO-ready business websites and focused campaign landing pages.',
    },
    fullDesc: {
      bn: 'আধুনিক ব্যবসার ডিজিটাল ঠিকানা হলো একটি নির্ভরযোগ্য ওয়েবসাইট। আমরা পরিচ্ছন্ন ডিজাইন, দ্রুত লোডিং স্পিড, মোবাইল রেসপন্সিভনেস এবং সহজ যোগাযোগ ব্যবস্থাসহ ওয়েবসাইট ও ল্যান্ডিং পেজ তৈরি করি।',
      en: 'Your website is your digital home base. We design and build fast, responsive, accessible websites and landing pages structured to present your offer clearly and capture inquiries.',
    },
    idealFor: [
      { bn: 'কর্পোরেট ও সার্ভিস ব্যবসা', en: 'Corporate & service businesses' },
      { bn: 'ই-কমার্স ও প্রোডাক্ট ল্যান্ডিং পেজ', en: 'E-commerce & product landing pages' },
      { bn: 'শিক্ষা প্রতিষ্ঠান ও স্টার্টআপ', en: 'Educational institutes & startups' },
    ],
    expectedOutcomes: [
      { bn: 'মোবাইল, ট্যাবলেট ও ডেস্কটপে সুন্দর অভিজ্ঞতা', en: 'Smooth experience on every screen size' },
      { bn: 'গ্রাহকের তথ্য ও অনুসন্ধান সংগ্রহের সহজ মাধ্যম', en: 'Clear inquiry & consultation flow' },
      { bn: 'SEO ও বিজ্ঞাপন ল্যান্ডিংয়ের জন্য উপযোগী কাঠামো', en: 'Clean foundation for SEO and ad traffic' },
    ],
  },
  {
    id: 'seo-content',
    icon: 'search',
    title: {
      bn: 'SEO এবং কনটেন্ট মার্কেটিং',
      en: 'SEO & Content Marketing',
    },
    shortDesc: {
      bn: 'সার্চ ইঞ্জিনে ওয়েবসাইটের দৃশ্যমানতা বাড়াতে অন-পেজ SEO, কীওয়ার্ড গবেষণা ও মানসম্মত কনটেন্ট।',
      en: 'On-page SEO, keyword research, technical hygiene, and helpful content to grow organic visibility.',
    },
    fullDesc: {
      bn: 'দীর্ঘমেয়াদী অর্গানিক ট্র্যাফিকের জন্য সঠিক SEO কাঠামো এবং তথ্যবহুল কনটেন্ট জরুরি। আমরা কীওয়ার্ড গবেষণা, অন-পেজ অপ্টিমাইজেশন, মেটা স্ট্রাকচার এবং পাঠকবান্ধব কনটেন্ট তৈরি করে সহায়তা করি।',
      en: 'Sustainable organic discovery comes from strong site structure and genuinely useful content. We handle keyword research, on-page optimization, and structured content planning.',
    },
    idealFor: [
      { bn: 'ওয়েবসাইট রয়েছে এমন ব্যবসা', en: 'Businesses with an active website' },
      { bn: 'দীর্ঘমেয়াদী অর্গানিক দর্শক গড়তে আগ্রহী ব্র্যান্ড', en: 'Brands investing in long-term organic reach' },
      { bn: 'শিক্ষা, স্বাস্থ্য ও সার্ভিস প্রতিষ্ঠান', en: 'Education, healthcare & service sectors' },
    ],
    expectedOutcomes: [
      { bn: 'সার্চ ইঞ্জিনের জন্য পরিষ্কার ওয়েবসাইট কাঠামো', en: 'Search-friendly site architecture' },
      { bn: 'প্রাসঙ্গিক অনুসন্ধানে ওয়েবসাইটের উপস্থিতি উন্নয়ন', en: 'Improved relevance for target search queries' },
      { bn: 'গ্রাহকের প্রশ্নের উত্তর দেয় এমন স্থায়ী কনটেন্ট', en: 'Evergreen content that educates prospects' },
    ],
  },
  {
    id: 'video-reels',
    icon: 'video',
    title: {
      bn: 'ভিডিও এডিটিং ও রিলস তৈরি',
      en: 'Video Editing & Reels Production',
    },
    shortDesc: {
      bn: 'Facebook Reels, Instagram Reels, YouTube Shorts এবং প্রোমোশনাল ভিডিওর পেশাদার এডিটিং।',
      en: 'Crisp editing, motion captions, and pacing for Reels, Shorts, and brand promotional videos.',
    },
    fullDesc: {
      bn: 'শর্ট-ফর্ম ভিডিও এখন দর্শকের কাছে পৌঁছানোর অন্যতম কার্যকর মাধ্যম। আপনার ধারণ করা ফুটেজ বা পণ্যের ক্লিপ থেকে আমরা সাবটাইটেল, সাউন্ড ডিজাইন ও পরিচ্ছন্ন এডিটিংয়ের মাধ্যমে প্রকাশযোগ্য রিলস ও ভিডিও তৈরি করি।',
      en: 'Short-form video is one of the strongest ways to communicate quickly. We turn raw footage into polished Reels, Shorts, and promo edits with clean pacing, captions, and audio balance.',
    },
    idealFor: [
      { bn: 'ব্যক্তিগত ব্র্যান্ড ও কনটেন্ট ক্রিয়েটর', en: 'Personal brands & educators' },
      { bn: 'রেস্টুরেন্ট, ফ্যাশন ও ই-কমার্স', en: 'Restaurants, fashion & e-commerce' },
      { bn: 'সার্ভিস ও কোচিং প্রতিষ্ঠান', en: 'Service & training businesses' },
    ],
    expectedOutcomes: [
      { bn: 'প্ল্যাটফর্মের ফরম্যাট অনুযায়ী পরিপাটি ভিডিও', en: 'Platform-native vertical & widescreen edits' },
      { bn: 'স্পষ্ট সাবটাইটেল ও আকর্ষণীয় শুরু (Hook)', en: 'Clear subtitles and structured openings' },
      { bn: 'নিয়মিত ভিডিও প্রকাশের সহজ প্রক্রিয়া', en: 'Streamlined recurring video workflow' },
    ],
  },
  {
    id: 'strategy-reporting',
    icon: 'barChart',
    title: {
      bn: 'মার্কেটিং কৌশল, পরামর্শ ও মাসিক রিপোর্ট',
      en: 'Marketing Strategy, Consultation & Monthly Reporting',
    },
    shortDesc: {
      bn: 'ব্যবসার বর্তমান অবস্থা বিশ্লেষণ, ধাপে ধাপে মার্কেটিং রোডম্যাপ এবং সহজবোধ্য মাসিক রিপোর্ট।',
      en: 'Digital audits, step-by-step marketing roadmaps, and clear monthly performance reports.',
    },
    fullDesc: {
      bn: 'অনেক সময় শুধু বিজ্ঞাপন দিলেই ফল আসে না—দরকার হয় সঠিক দিকনির্দেশনা। আমরা আপনার ডিজিটাল চ্যানেল বিশ্লেষণ করে বাস্তবসম্মত রোডম্যাপ তৈরি করি এবং প্রতিটি কাজের অগ্রগতি সহজ ভাষায় মাসিক রিপোর্টে তুলে ধরি।',
      en: 'Tactics work best with clear direction. We audit your current digital channels, map out prioritized actions, and provide plain-language monthly reports so you always know what is working.',
    },
    idealFor: [
      { bn: 'ডিজিটাল মার্কেটিং শুরু করতে যাওয়া ব্যবসা', en: 'Businesses starting their digital journey' },
      { bn: 'বিদ্যমান প্রচারণার মান যাচাই করতে আগ্রহী ব্র্যান্ড', en: 'Brands reviewing existing marketing efforts' },
      { bn: 'স্টার্টআপ ফাউন্ডার ও মার্কেটিং টিম', en: 'Startup founders & lean teams' },
    ],
    expectedOutcomes: [
      { bn: 'লক্ষ্য ও বাজেট অনুযায়ী স্পষ্ট কর্মপরিকল্পনা', en: 'Clear action plan matched to your budget' },
      { bn: 'কী কাজ করছে আর কী পরিবর্তন দরকার তার পরিষ্কার চিত্র', en: 'Visibility into what works and what needs adjustment' },
      { bn: 'পরবর্তী মাসের জন্য তথ্যভিত্তিক সুপারিশ', en: 'Actionable recommendations for each next cycle' },
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sample-ecommerce-launch',
    isSample: true,
    category: 'ads',
    categoryLabel: { bn: 'বিজ্ঞাপন ও ল্যান্ডিং পেজ', en: 'Ads & Landing Page' },
    title: {
      bn: 'নমুনা কেস: লাইফস্টাইল ই-কমার্স ক্যাম্পেইন কাঠামো',
      en: 'Sample Case: Lifestyle E-Commerce Campaign System',
    },
    businessType: { bn: 'ই-কমার্স (নমুনা)', en: 'E-Commerce (Sample)' },
    summary: {
      bn: 'একটি অনলাইন পোশাক ও লাইফস্টাইল ব্র্যান্ডের জন্য পণ্যভিত্তিক Meta বিজ্ঞাপন কাঠামো, ক্যারোসেল ক্রিয়েটিভ এবং মোবাইল-প্রথম ল্যান্ডিং পেজের নমুনা পরিকল্পনা।',
      en: 'A sample campaign architecture featuring structured Meta ad sets, product carousel creatives, and a mobile-first landing page for an online lifestyle brand.',
    },
    deliverables: [
      { bn: 'অডিয়েন্স ও ফানেল পরিকল্পনা', en: 'Audience & funnel planning' },
      { bn: '৬টি স্ট্যাটিক ও ক্যারোসেল অ্যাড ক্রিয়েটিভ', en: '6 static & carousel ad creatives' },
      { bn: 'পণ্যভিত্তিক ল্যান্ডিং পেজ লেআউট', en: 'Dedicated product landing page layout' },
    ],
    sampleOutcomeNote: {
      bn: 'নমুনা প্রজেক্ট — বাস্তব ক্লায়েন্টের ফলাফল প্রজেক্ট সম্পন্ন হওয়ার পর অনুমতিক্রমে এখানে যুক্ত করা হবে।',
      en: 'Sample project — verified client outcomes will be published here with permission once engagements conclude.',
    },
    accentFrom: 'from-blue-600/30',
    accentTo: 'to-cyan-500/20',
  },
  {
    id: 'sample-restaurant-social',
    isSample: true,
    category: 'social',
    categoryLabel: { bn: 'সোশ্যাল মিডিয়া ও রিলস', en: 'Social Media & Reels' },
    title: {
      bn: 'নমুনা কেস: ক্যাফে ও রেস্টুরেন্ট কনটেন্ট সিস্টেম',
      en: 'Sample Case: Cafe & Restaurant Content System',
    },
    businessType: { bn: 'রেস্টুরেন্ট ও ক্যাফে (নমুনা)', en: 'Restaurant & Cafe (Sample)' },
    summary: {
      bn: 'স্থানীয় রেস্টুরেন্টের মেনু হাইলাইট, শর্ট রিলস স্টোরিবোর্ড, মাসিক পোস্ট ক্যালেন্ডার এবং লোকেশনভিত্তিক প্রোমোশন কাঠামোর নমুনা।',
      en: 'A sample monthly content system combining menu highlights, short-form Reels templates, posting calendar, and local reach campaign setup.',
    },
    deliverables: [
      { bn: 'মাসিক কনটেন্ট ক্যালেন্ডার টেমপ্লেট', en: 'Monthly content calendar template' },
      { bn: 'ফুড রিলস এডিটিং ও ক্যাপশন ফরম্যাট', en: 'Food Reels editing & caption framework' },
      { bn: 'লোকেশন-টার্গেটেড প্রচারণা সেটআপ', en: 'Location-targeted campaign structure' },
    ],
    sampleOutcomeNote: {
      bn: 'নমুনা প্রজেক্ট — এটি আমাদের কাজের কাঠামো ও উপস্থাপনার উদাহরণ হিসেবে দেখানো হয়েছে।',
      en: 'Sample project — shown to illustrate our deliverable structure and creative approach.',
    },
    accentFrom: 'from-purple-600/30',
    accentTo: 'to-blue-500/20',
  },
  {
    id: 'sample-edtech-web',
    isSample: true,
    category: 'web',
    categoryLabel: { bn: 'ওয়েবসাইট ও SEO', en: 'Website & SEO' },
    title: {
      bn: 'নমুনা কেস: শিক্ষা প্রতিষ্ঠানের ভর্তি পোর্টাল ও SEO',
      en: 'Sample Case: Educational Institute Web & SEO',
    },
    businessType: { bn: 'শিক্ষা প্রতিষ্ঠান (নমুনা)', en: 'Education (Sample)' },
    summary: {
      bn: 'একটি প্রশিক্ষণ ও শিক্ষা প্রতিষ্ঠানের কোর্স পরিচিতি, অনলাইন রেজিস্ট্রেশন ফর্ম এবং সার্চ-বান্ধব পেজ কাঠামোর নমুনা।',
      en: 'A sample responsive institute website featuring clear course catalogs, inquiry forms, and structured on-page SEO foundations.',
    },
    deliverables: [
      { bn: 'মোবাইল-বান্ধব ওয়েবসাইট ডিজাইন', en: 'Mobile-responsive website design' },
      { bn: 'ভর্তি অনুসন্ধান ফর্ম ও WhatsApp সংযোগ', en: 'Admission inquiry form & WhatsApp integration' },
      { bn: 'অন-পেজ SEO ও স্কিমা প্রস্তুতি', en: 'On-page SEO & clean URL architecture' },
    ],
    sampleOutcomeNote: {
      bn: 'নমুনা প্রজেক্ট — বাস্তব ওয়েবসাইট লিংক ও পারফরম্যান্স ডেটা ক্লায়েন্ট প্রজেক্ট অনুযায়ী যুক্ত হবে।',
      en: 'Sample project — live URLs and metrics will be added from real client launches.',
    },
    accentFrom: 'from-sky-500/30',
    accentTo: 'to-indigo-600/20',
  },
  {
    id: 'sample-startup-branding',
    isSample: true,
    category: 'branding',
    categoryLabel: { bn: 'ব্র্যান্ডিং ও ভিজ্যুয়াল পরিচিতি', en: 'Branding & Identity' },
    title: {
      bn: 'নমুনা কেস: টেক স্টার্টআপ ব্র্যান্ড আইডেন্টিটি কিট',
      en: 'Sample Case: Tech Startup Brand Identity Kit',
    },
    businessType: { bn: 'স্টার্টআপ (নমুনা)', en: 'Startup (Sample)' },
    summary: {
      bn: 'একটি নতুন ডিজিটাল স্টার্টআপের লোগো সিস্টেম, ডার্ক ও লাইট মোড কালার গাইড, টাইপোগ্রাফি এবং সোশ্যাল মিডিয়া ব্র্যান্ড টেমপ্লেটের নমুনা।',
      en: 'A sample visual identity package including logo marks, dark/light color tokens, typography rules, and reusable social templates.',
    },
    deliverables: [
      { bn: 'প্রাইমারি ও আইকন লোগো ভ্যারিয়েশন', en: 'Primary & mark logo variations' },
      { bn: 'কালার প্যালেট ও টাইপোগ্রাফি গাইড', en: 'Color palette & typography system' },
      { bn: 'সোশ্যাল কিট ও প্রেজেন্টেশন স্লাইড স্টাইল', en: 'Social kit & deck styling' },
    ],
    sampleOutcomeNote: {
      bn: 'নমুনা প্রজেক্ট — আপনার ব্যবসার জন্য সম্পূর্ণ মৌলিক ও কাস্টম ব্র্যান্ডিং তৈরি করা হয়।',
      en: 'Sample project — every client identity is designed from scratch for their brand.',
    },
    accentFrom: 'from-violet-600/30',
    accentTo: 'to-fuchsia-500/20',
  },
  {
    id: 'sample-personal-video',
    isSample: true,
    category: 'video',
    categoryLabel: { bn: 'ভিডিও এডিটিং ও পার্সোনাল ব্র্যান্ড', en: 'Video & Personal Brand' },
    title: {
      bn: 'নমুনা কেস: পার্সোনাল ব্র্যান্ড শর্ট ভিডিও সিরিজ',
      en: 'Sample Case: Personal Brand Short-Form Video Series',
    },
    businessType: { bn: 'ব্যক্তিগত ব্র্যান্ড (নমুনা)', en: 'Personal Brand (Sample)' },
    summary: {
      bn: 'একজন পরামর্শক বা প্রশিক্ষকের জন্য ধারাবাহিক শর্ট ভিডিও, বাংলা সাবটাইটেল ডিজাইন এবং YouTube Shorts/Reels প্রকাশনা পদ্ধতির নমুনা।',
      en: 'A sample short-form video workflow for consultants and educators with clean Bengali/English captions, pacing, and thumbnail consistency.',
    },
    deliverables: [
      { bn: 'ভিডিও হুক ও স্ক্রিপ্ট গাইডলাইন', en: 'Hook & script structure guide' },
      { bn: 'সাবটাইটেলসহ শর্ট ভিডিও এডিটিং', en: 'Captioned Reels & Shorts editing' },
      { bn: 'থাম্বনেইল ও কভার ডিজাইন টেমপ্লেট', en: 'Consistent cover & thumbnail templates' },
    ],
    sampleOutcomeNote: {
      bn: 'নমুনা প্রজেক্ট — কনসালটেশনে আপনার নিশ অনুযায়ী নমুনা পরিকল্পনা আলোচনা করা হয়।',
      en: 'Sample project — we tailor video formats to your niche during consultation.',
    },
    accentFrom: 'from-indigo-500/30',
    accentTo: 'to-sky-500/20',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '০১',
    title: { bn: 'আলোচনা', en: 'Discovery' },
    shortDesc: {
      bn: 'আপনার ব্যবসা, লক্ষ্য গ্রাহক, বর্তমান অবস্থা এবং বাজেট ভালোভাবে বোঝা।',
      en: 'Understanding your business, target audience, current channels, and budget.',
    },
    details: {
      bn: 'প্রথম ধাপে আমরা ফ্রি কনসালটেশনের মাধ্যমে আপনার ব্যবসার মূল চ্যালেঞ্জ, পণ্য বা সেবার বৈশিষ্ট্য এবং স্বল্প ও দীর্ঘমেয়াদী লক্ষ্য জেনে নিই।',
      en: 'We begin with a focused consultation to learn about your offer, customer profile, past efforts, and realistic short- and long-term priorities.',
    },
    deliverable: {
      bn: 'ফলাফল: চাহিদা ও লক্ষ্য সারসংক্ষেপ',
      en: 'Output: Goals & Needs Brief',
    },
  },
  {
    stepNumber: '০২',
    title: { bn: 'পরিকল্পনা', en: 'Strategy' },
    shortDesc: {
      bn: 'সঠিক প্ল্যাটফর্ম, কনটেন্ট দিকনির্দেশনা, সময়সূচি ও বাস্তবসম্মত রোডম্যাপ তৈরি।',
      en: 'Mapping the right channels, messaging direction, timeline, and actionable roadmap.',
    },
    details: {
      bn: 'আপনার লক্ষ্য ও বাজেটের সঙ্গে সামঞ্জস্য রেখে কোন সেবা আগে দরকার, কী ধরনের কনটেন্ট তৈরি হবে এবং কাজের ধাপ কী হবে তা পরিষ্কারভাবে নির্ধারণ করা হয়।',
      en: 'We outline which channels matter most, define creative direction, set clear milestones, and share a transparent proposal before work starts.',
    },
    deliverable: {
      bn: 'ফলাফল: কৌশলগত কর্মপরিকল্পনা ও কোটেশন',
      en: 'Output: Action Plan & Scope',
    },
  },
  {
    stepNumber: '০৩',
    title: { bn: 'তৈরি', en: 'Creation' },
    shortDesc: {
      bn: 'ডিজাইন, কনটেন্ট, ভিডিও, ব্র্যান্ড অ্যাসেট বা ওয়েবসাইট তৈরি ও আপনার অনুমোদন নেওয়া।',
      en: 'Designing creatives, content, videos, brand assets, or websites for your review.',
    },
    details: {
      bn: 'পরিকল্পনা অনুযায়ী আমাদের টিম ক্রিয়েটিভ ডিজাইন, কপি, ভিডিও এডিটিং বা ওয়েবসাইট ডেভেলপমেন্ট সম্পন্ন করে এবং প্রকাশের আগে আপনার মতামত নিয়ে চূড়ান্ত করে।',
      en: 'Our team produces the agreed deliverables—from visuals and copy to landing pages—and walks you through revisions prior to launch.',
    },
    deliverable: {
      bn: 'ফলাফল: অনুমোদিত ডিজিটাল অ্যাসেট',
      en: 'Output: Approved Creative & Tech Assets',
    },
  },
  {
    stepNumber: '০৪',
    title: { bn: 'চালু', en: 'Launch' },
    shortDesc: {
      bn: 'ক্যাম্পেইন, কনটেন্ট শিডিউল বা ওয়েবসাইট সঠিকভাবে লাইভ করা ও ট্র্যাকিং যাচাই।',
      en: 'Publishing campaigns, content schedules, or websites with clean tracking checks.',
    },
    details: {
      bn: 'সব কিছু যাচাই করে (ট্র্যাকিং, লিংক, মোবাইল ভিউ, অডিয়েন্স সেটিংস) ক্যাম্পেইন বা ওয়েবসাইট লাইভ করা হয় যাতে শুরু থেকেই নির্ভুল তথ্য পাওয়া যায়।',
      en: 'We verify links, responsiveness, tracking setup, and targeting before going live so every launch starts cleanly.',
    },
    deliverable: {
      bn: 'ফলাফল: সচল ক্যাম্পেইন / লাইভ প্ল্যাটফর্ম',
      en: 'Output: Live Campaign or Website',
    },
  },
  {
    stepNumber: '০৫',
    title: { bn: 'পরিমাপ ও উন্নতি', en: 'Measure & Improve' },
    shortDesc: {
      bn: 'নিয়মিত ডেটা বিশ্লেষণ, মাসিক রিপোর্ট এবং পরবর্তী ধাপের জন্য ক্রমাগত উন্নয়ন।',
      en: 'Tracking real metrics, delivering monthly reports, and refining what comes next.',
    },
    details: {
      bn: 'কাজ চালুর পর আমরা পারফরম্যান্স পর্যবেক্ষণ করি, সহজবোধ্য মাসিক রিপোর্ট প্রদান করি এবং ডেটার ভিত্তিতে কনটেন্ট ও বিজ্ঞাপন আরও কার্যকর করার পদক্ষেপ নিই।',
      en: 'After launch, we review real performance indicators, share plain-language monthly reports, and adjust creatives or targeting for steady improvement.',
    },
    deliverable: {
      bn: 'ফলাফল: মাসিক রিপোর্ট ও উন্নয়ন পরিকল্পনা',
      en: 'Output: Monthly Report & Next Steps',
    },
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    tier: 'Starter',
    subtitle: {
      bn: 'নতুন বা ছোট ব্যবসার নিয়মিত ডিজিটাল উপস্থিতি শুরু করার জন্য',
      en: 'For small or new businesses building a consistent digital presence',
    },
    idealFor: {
      bn: 'উপযোগী: ছোট ব্যবসা, নতুন উদ্যোগ, ব্যক্তিগত ব্র্যান্ড',
      en: 'Best for: Small businesses, new ventures, personal brands',
    },
    pricingLabel: { bn: 'কোটেশন নিন', en: 'Get a Quote' },
    pricingNote: {
      bn: 'কাজের পরিধি ও প্রয়োজন অনুযায়ী মাসিক ফি নির্ধারিত হয়',
      en: 'Monthly retainer scoped to your exact deliverables',
    },
    features: [
      { bn: 'Facebook ও Instagram পেজ অপ্টিমাইজেশন ও পরিচালনা', en: 'Facebook & Instagram page optimization & management' },
      { bn: 'নিয়মিত সোশ্যাল মিডিয়া পোস্ট ডিজাইন ও ক্যাপশন', en: 'Regular social media post designs & copywriting' },
      { bn: 'প্রাথমিক Meta বিজ্ঞাপন সেটআপ ও পর্যবেক্ষণ', en: 'Foundational Meta Ads setup & monitoring' },
      { bn: 'মাসিক পারফরম্যান্স সারসংক্ষেপ রিপোর্ট', en: 'Monthly performance summary report' },
      { bn: 'মাসে ১টি পরিকল্পনা ও পর্যালোচনা কল', en: '1 monthly planning & review call' },
    ],
    ctaLabel: { bn: 'Starter কোটেশন নিন', en: 'Request Starter Quote' },
  },
  {
    id: 'growth',
    tier: 'Growth',
    badge: { bn: 'সবচেয়ে জনপ্রিয় কাঠামো', en: 'Most Popular Setup' },
    highlighted: true,
    subtitle: {
      bn: 'ব্যবসার প্রচারণা, কনটেন্ট ও বিজ্ঞাপন সমন্বিতভাবে এগিয়ে নেওয়ার জন্য',
      en: 'For growing brands aligning paid ads, content, and reels together',
    },
    idealFor: {
      bn: 'উপযোগী: ই-কমার্স, রেস্টুরেন্ট, মাঝারি ব্যবসা ও স্টার্টআপ',
      en: 'Best for: E-commerce, restaurants, growing SMBs & startups',
    },
    pricingLabel: { bn: 'কোটেশন নিন', en: 'Get a Quote' },
    pricingNote: {
      bn: 'প্ল্যাটফর্ম সংখ্যা ও কনটেন্ট ভলিউম অনুযায়ী কাস্টম কোটেশন',
      en: 'Quoted based on channels, content volume & ad scope',
    },
    features: [
      { bn: 'Facebook, Instagram ও Google/YouTube বিজ্ঞাপন পরিচালনা', en: 'Meta + Google/YouTube ads planning & management' },
      { bn: 'বিজ্ঞাপনের ক্রিয়েটিভ ব্যানার ও শর্ট প্রোমো ভিডিও/রিলস', en: 'Ad creatives, banners & short-form Reels/video edits' },
      { bn: 'পূর্ণাঙ্গ মাসিক কনটেন্ট ক্যালেন্ডার ও পেজ ব্যবস্থাপনা', en: 'Full monthly content calendar & page management' },
      { bn: 'ল্যান্ডিং পেজ বা ওয়েবসাইট উন্নয়ন পরামর্শ ও SEO সহায়তা', en: 'Landing page / website guidance & on-page SEO support' },
      { bn: 'বিস্তারিত মাসিক অ্যানালিটিক্স রিপোর্ট ও স্ট্র্যাটেজি মিটিং', en: 'Detailed monthly analytics report & strategy review' },
    ],
    ctaLabel: { bn: 'Growth কোটেশন নিন', en: 'Request Growth Quote' },
  },
  {
    id: 'custom',
    tier: 'Custom',
    subtitle: {
      bn: 'নির্দিষ্ট প্রজেক্ট বা পূর্ণাঙ্গ ব্র্যান্ডিং + ওয়েব + মার্কেটিং সমাধানের জন্য',
      en: 'For bespoke projects or full-stack branding, web & marketing needs',
    },
    idealFor: {
      bn: 'উপযোগী: শিক্ষা প্রতিষ্ঠান, বড় ক্যাম্পেইন, সম্পূর্ণ রিব্র্যান্ডিং বা ওয়েবসাইট প্রজেক্ট',
      en: 'Best for: Institutes, major launches, full rebrands or custom web builds',
    },
    pricingLabel: { bn: 'কোটেশন নিন', en: 'Get a Quote' },
    pricingNote: {
      bn: 'এককালীন প্রজেক্ট অথবা দীর্ঘমেয়াদী রিটেইনার—দুটোই সম্ভব',
      en: 'Available as one-time projects or tailored retainers',
    },
    features: [
      { bn: 'সম্পূর্ণ ব্র্যান্ডিং, লোগো ও ভিজ্যুয়াল গাইডলাইন', en: 'Complete branding, logo & visual identity guidelines' },
      { bn: 'কাস্টম বিজনেস ওয়েবসাইট বা একাধিক ল্যান্ডিং পেজ', en: 'Custom business website or multi-page funnel builds' },
      { bn: 'মাল্টি-চ্যানেল বিজ্ঞাপন, SEO ও কনটেন্ট মার্কেটিং', en: 'Multi-channel ads, SEO & content marketing' },
      { bn: 'ডেডিকেটেড ভিডিও ও রিলস প্রোডাকশন সাপোর্ট', en: 'Dedicated video & Reels production workflow' },
      { bn: 'আপনার চাহিদা অনুযায়ী কাস্টম রিপোর্টিং ও পরামর্শ', en: 'Bespoke reporting cadence & strategic advisory' },
    ],
    ctaLabel: { bn: 'Custom প্রস্তাবনা চান', en: 'Request Custom Proposal' },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'demo-review-1',
    isDemo: true,
    author: { bn: 'নমুনা গ্রাহক — ই-কমার্স উদ্যোক্তা', en: 'Demo Client — E-Commerce Founder' },
    role: { bn: 'অনলাইন ফ্যাশন ও লাইফস্টাইল শপ (ডেমো)', en: 'Online Fashion & Lifestyle Store (Demo)' },
    quote: {
      bn: '“একই টিমের কাছে বিজ্ঞাপন, ক্রিয়েটিভ ডিজাইন ও পেজ ব্যবস্থাপনা থাকায় আমাদের সময় বেঁচেছে এবং প্রতিটি মাসের রিপোর্ট বুঝতে অনেক সহজ হয়েছে।”',
      en: '“Having ads, creatives, and page management with one team saved us time and made monthly performance reviews much clearer.”',
    },
    serviceUsed: { bn: 'বিজ্ঞাপন ও ক্রিয়েটিভ ডিজাইন', en: 'Paid Ads & Creative Design' },
  },
  {
    id: 'demo-review-2',
    isDemo: true,
    author: { bn: 'নমুনা গ্রাহক — রেস্টুরেন্ট স্বত্বাধিকারী', en: 'Demo Client — Restaurant Owner' },
    role: { bn: 'ক্যাফে ও ডাইনিং ব্র্যান্ড (ডেমো)', en: 'Cafe & Dining Brand (Demo)' },
    quote: {
      bn: '“তারা কোনো অতিরঞ্জিত প্রতিশ্রুতি দেয়নি; বরং আমাদের মেনু ও লোকেশন অনুযায়ী বাস্তবসম্মত কনটেন্ট এবং রিলস পরিকল্পনা করে ধাপে ধাপে কাজ করেছে।”',
      en: '“Instead of overpromising, they built a realistic content and Reels plan around our menu and location and executed it step by step.”',
    },
    serviceUsed: { bn: 'সোশ্যাল মিডিয়া ও রিলস', en: 'Social Media & Reels' },
  },
  {
    id: 'demo-review-3',
    isDemo: true,
    author: { bn: 'নমুনা গ্রাহক — প্রশিক্ষণ প্রতিষ্ঠান সমন্বয়ক', en: 'Demo Client — Institute Coordinator' },
    role: { bn: 'দক্ষতা উন্নয়ন ও শিক্ষা প্রতিষ্ঠান (ডেমো)', en: 'Skills & Education Institute (Demo)' },
    quote: {
      bn: '“আমাদের নতুন ওয়েবসাইটটি মোবাইলে খুব দ্রুত লোড হয় এবং ভর্তিচ্ছুরা সহজেই তথ্য ও যোগাযোগের ফর্ম খুঁজে পায়।”',
      en: '“Our new website loads fast on mobile, and prospective students can easily find course details and submit inquiries.”',
    },
    serviceUsed: { bn: 'ওয়েবসাইট ও SEO', en: 'Website & SEO' },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'how-to-start',
    category: { bn: 'কাজ শুরু', en: 'Getting Started' },
    question: {
      bn: 'আপনাদের সঙ্গে কাজ শুরু করার প্রক্রিয়া কী?',
      en: 'How do we get started working together?',
    },
    answer: {
      bn: 'প্রথমে আমাদের যোগাযোগ ফর্ম বা WhatsApp-এর মাধ্যমে একটি ফ্রি কনসালটেশন বুক করুন। আলোচনায় আপনার ব্যবসার ধরন, লক্ষ্য এবং বাজেট বুঝে আমরা একটি লিখিত প্রস্তাবনা ও কোটেশন পাঠাই। আপনার সম্মতির পর ধাপে ধাপে কাজ শুরু হয়।',
      en: 'Start by requesting a free consultation via our contact form or WhatsApp. After discussing your business, goals, and budget, we share a clear written proposal and quote. Once approved, we kick off onboarding.',
    },
  },
  {
    id: 'timeline',
    category: { bn: 'সময়', en: 'Timeline' },
    question: {
      bn: 'একটি ওয়েবসাইট, ব্র্যান্ডিং বা মার্কেটিং ক্যাম্পেইন শুরু করতে কত সময় লাগে?',
      en: 'How long does it take to launch a website, branding, or ad campaign?',
    },
    answer: {
      bn: 'কাজের পরিধির ওপর সময় নির্ভর করে। সাধারণত সোশ্যাল মিডিয়া ও বিজ্ঞাপন সেটআপ ৫–১০ কর্মদিবসে, ব্র্যান্ডিং ২–৩ সপ্তাহে এবং একটি পূর্ণাঙ্গ ওয়েবসাইট ৩–৬ সপ্তাহের মধ্যে সম্পন্ন হয়। কনসালটেশনে আপনাকে নির্দিষ্ট সময়সূচি জানানো হয়।',
      en: 'Timelines depend on scope. Typically, social media and ad setups take 5–10 business days, branding takes 2–3 weeks, and a complete website takes 3–6 weeks. Exact milestones are shared in your proposal.',
    },
  },
  {
    id: 'budget-pricing',
    category: { bn: 'বাজেট', en: 'Budget' },
    question: {
      bn: 'আপনাদের সেবার নির্দিষ্ট দাম ওয়েবসাইটে দেওয়া নেই কেন?',
      en: 'Why are fixed prices not listed on the website?',
    },
    answer: {
      bn: 'প্রতিটি ব্যবসার চাহিদা, কনটেন্টের পরিমাণ, প্ল্যাটফর্ম সংখ্যা এবং লক্ষ্য ভিন্ন হয়। সবার জন্য এক ধরাবাঁধা মূল্য রাখলে অনেক সময় ছোট ব্যবসার ওপর বাড়তি চাপ পড়ে বা বড় প্রজেক্টের চাহিদা পূরণ হয় না। তাই আলোচনা করে আপনার প্রয়োজন অনুযায়ী স্বচ্ছ কোটেশন দেওয়া হয়।',
      en: 'Every business has different channels, content volume, and goals. Fixed pricing often overcharges smaller teams or under-scopes larger projects. We provide a transparent, itemized quote after understanding your needs.',
    },
  },
  {
    id: 'ad-spend',
    category: { bn: 'বিজ্ঞাপন খরচ', en: 'Ad Spend' },
    question: {
      bn: 'বিজ্ঞাপন পরিচালনার খরচের মধ্যে কি Facebook/Google-এর অ্যাড বাজেট অন্তর্ভুক্ত থাকে?',
      en: 'Is the Facebook/Google ad budget included in your management fee?',
    },
    answer: {
      bn: 'না, এজেন্সি সার্ভিস ফি এবং বিজ্ঞাপন প্ল্যাটফর্মের (Meta, Google, YouTube) অ্যাড বাজেট আলাদা রাখা হয়। এতে আপনি পরিষ্কারভাবে দেখতে পারেন কত টাকা সরাসরি বিজ্ঞাপনে খরচ হচ্ছে এবং কত টাকা ব্যবস্থাপনায়।',
      en: 'No. Agency management fees and platform ad spend (Meta, Google, YouTube) are kept separate so you always have complete transparency into how much goes directly to media spend.',
    },
  },
  {
    id: 'results-expectation',
    category: { bn: 'ফলাফল ও বাস্তবতা', en: 'Expectations' },
    question: {
      bn: 'আপনারা কি নিশ্চিত বিক্রি বা নির্দিষ্ট সংখ্যক লিডের গ্যারান্টি দেন?',
      en: 'Do you guarantee a specific number of sales or leads?',
    },
    answer: {
      bn: 'না, আমরা কোনো অবাস্তব বা অতিরঞ্জিত প্রতিশ্রুতি দিই না। বিক্রির ফলাফল পণ্যের মান, মূল্য, বাজারের চাহিদা, কাস্টমার সার্ভিস এবং বিজ্ঞাপন বাজেটসহ অনেক বিষয়ের ওপর নির্ভর করে। আমাদের প্রতিশ্রুতি হলো পেশাদার পরিকল্পনা, মানসম্মত কনটেন্ট, সঠিক ক্যাম্পেইন পরিচালনা এবং নিয়মিত ডেটাভিত্তিক উন্নতি।',
      en: 'No—we do not make unrealistic guarantees. Final sales depend on product-market fit, pricing, customer response, and budget. What we commit to is disciplined strategy, quality execution, transparent tracking, and continuous optimization.',
    },
  },
  {
    id: 'reporting',
    category: { bn: 'রিপোর্ট', en: 'Reporting' },
    question: {
      bn: 'কাজের অগ্রগতি ও ফলাফল কীভাবে জানতে পারব?',
      en: 'How will I track progress and campaign performance?',
    },
    answer: {
      bn: 'প্রতি মাসে সহজবোধ্য ভাষায় একটি পারফরম্যান্স রিপোর্ট দেওয়া হয়—যেখানে রিচ, এনগেজমেন্ট, ক্লিক, খরচ এবং গুরুত্বপূর্ণ পর্যবেক্ষণ তুলে ধরা হয়। পাশাপাশি পরবর্তী মাসের উন্নয়ন পরিকল্পনা নিয়ে আলোচনা করা হয়।',
      en: 'You receive a clear monthly report covering key metrics such as reach, engagement, clicks, spend, and insights—along with practical recommendations for the upcoming month.',
    },
  },
];

export const ABOUT_CONTENT = {
  introTitle: {
    bn: 'বাস্তবসম্মত পরিকল্পনা, পরিচ্ছন্ন কাজ এবং দীর্ঘমেয়াদী আস্থা',
    en: 'Practical Strategy, Clean Execution, and Long-Term Trust',
  },
  introDesc: {
    bn: 'ABM Infotech গড়ে উঠেছে একটি সহজ ভাবনা থেকে—ব্যবসাগুলোর যেন ওয়েবসাইট, ভিডিও অ্যাড ও সব ধরনের অ্যাড সলিউশনের জন্য আলাদা আলাদা জায়গায় না ঘুরে এক নির্ভরযোগ্য টিমের কাছ থেকে মানসম্মত ডিজিটাল সেবা পায়। আমরা অতিরঞ্জিত প্রচারণার বদলে স্পষ্ট যোগাযোগ, সময়নিষ্ঠা এবং তথ্যভিত্তিক কাজে বিশ্বাস করি।',
    en: 'ABM Infotech was built around a simple idea: businesses deserve one dependable team for websites, video ads, and complete digital ad solutions without juggling disconnected vendors. We value clear communication, craft, and data-informed decisions over hype.',
  },
  values: [
    {
      title: { bn: 'স্বচ্ছতা ও সততা', en: 'Clarity & Honesty' },
      desc: {
        bn: 'যা বাস্তবে সম্ভব আমরা তাই বলি। কাজের পরিধি, সময়, খরচ ও রিপোর্ট—সব কিছুতেই পূর্ণ স্বচ্ছতা বজায় রাখা হয়।',
        en: 'We set realistic expectations and maintain full transparency across scope, timelines, pricing, and reporting.',
      },
    },
    {
      title: { bn: 'মানসম্মত উপস্থাপনা', en: 'Craft & Consistency' },
      desc: {
        bn: 'একটি পোস্ট ডিজাইন হোক বা পূর্ণাঙ্গ ওয়েবসাইট—প্রতিটি কাজে পরিচ্ছন্ন ডিজাইন, সহজ পাঠযোগ্যতা এবং ব্র্যান্ডের মান ধরে রাখা হয়।',
        en: 'Whether it is a single social post or a full website, we prioritize clean design, readability, and brand consistency.',
      },
    },
    {
      title: { bn: 'তথ্যভিত্তিক উন্নতি', en: 'Data-Guided Iteration' },
      desc: {
        bn: 'অনুমানের ওপর নয়, বরং বাস্তব ডেটা ও দর্শকের প্রতিক্রিয়া বিশ্লেষণ করে আমরা ধাপে ধাপে ক্যাম্পেইন ও কনটেন্ট উন্নত করি।',
        en: 'We do not guess—we review performance metrics and audience feedback to refine campaigns and content over time.',
      },
    },
  ],
  teamRoles: [
    {
      role: { bn: 'মার্কেটিং স্ট্র্যাটেজি ও বিজ্ঞাপন টিম', en: 'Strategy & Paid Media Team' },
      focus: {
        bn: 'Meta, Google ও YouTube ক্যাম্পেইন পরিকল্পনা, অডিয়েন্স রিসার্চ এবং ডেটা বিশ্লেষণ।',
        en: 'Meta, Google & YouTube campaign planning, audience research, and analytics.',
      },
    },
    {
      role: { bn: 'ক্রিয়েটিভ ডিজাইন ও ব্র্যান্ডিং টিম', en: 'Creative & Branding Team' },
      focus: {
        bn: 'লোগো, ব্র্যান্ড গাইডলাইন, সোশ্যাল মিডিয়া ডিজাইন এবং বিজ্ঞাপনের ভিজ্যুয়াল তৈরি।',
        en: 'Logos, visual identity systems, social media graphics, and ad creatives.',
      },
    },
    {
      role: { bn: 'ভিডিও এডিটিং ও কনটেন্ট টিম', en: 'Video & Content Team' },
      focus: {
        bn: 'বাংলা ও ইংরেজি কপিরাইটিং, কনটেন্ট ক্যালেন্ডার, রিলস ও শর্ট ভিডিও এডিটিং।',
        en: 'Bilingual copywriting, content calendars, Reels, and promotional video editing.',
      },
    },
    {
      role: { bn: 'ওয়েব ডেভেলপমেন্ট ও SEO টিম', en: 'Web & SEO Team' },
      focus: {
        bn: 'দ্রুতগতির রেসপন্সিভ ওয়েবসাইট, ল্যান্ডিং পেজ, অ্যাক্সেসিবিলিটি এবং অন-পেজ SEO।',
        en: 'Fast responsive websites, landing pages, accessibility, and on-page SEO.',
      },
    },
  ],
  howWeWork: [
    {
      bn: 'প্রতিটি ক্লায়েন্টের জন্য নির্দিষ্ট যোগাযোগ মাধ্যম ও নিয়মিত আপডেট',
      en: 'Dedicated communication channel and regular progress updates',
    },
    {
      bn: 'যেকোনো ডিজাইন বা ক্যাম্পেইন লাইভ করার আগে গ্রাহকের অনুমোদন',
      en: 'Client review and approval before any creative or campaign goes live',
    },
    {
      bn: 'ক্লায়েন্টের নিজস্ব অ্যাড অ্যাকাউন্ট ও ওয়েবসাইট অ্যাসেটের পূর্ণ মালিকানা',
      en: 'Full client ownership of ad accounts, domains, and website assets',
    },
    {
      bn: 'সহজ বাংলা বা ইংরেজিতে মাসিক রিপোর্ট ও পরবর্তী মাসের রোডম্যাপ',
      en: 'Plain-language monthly reports in Bengali or English with next-step plans',
    },
  ],
};

export const BUSINESS_TYPE_OPTIONS: Array<{ value: string; label: LocalizedText }> = [
  { value: 'smb', label: { bn: 'ছোট ও মাঝারি ব্যবসা (SME)', en: 'Small & Medium Business (SME)' } },
  { value: 'ecommerce', label: { bn: 'ই-কমার্স / অনলাইন শপ', en: 'E-Commerce / Online Store' } },
  { value: 'restaurant', label: { bn: 'রেস্টুরেন্ট / ক্যাফে / ফুড ব্র্যান্ড', en: 'Restaurant / Cafe / Food Brand' } },
  { value: 'education', label: { bn: 'শিক্ষা বা প্রশিক্ষণ প্রতিষ্ঠান', en: 'Educational / Training Institute' } },
  { value: 'personal-brand', label: { bn: 'ব্যক্তিগত ব্র্যান্ড / ক্রিয়েটর', en: 'Personal Brand / Creator' } },
  { value: 'startup', label: { bn: 'স্টার্টআপ / টেক ব্যবসা', en: 'Startup / Tech Business' } },
  { value: 'other', label: { bn: 'অন্যান্য', en: 'Other' } },
];
