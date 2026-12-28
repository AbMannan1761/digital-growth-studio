/**
 * Centralized Brand Configuration
 * Change the brand name, contact details, WhatsApp number, or accent settings here
 * and the entire website updates automatically.
 */

export const BRAND_CONFIG = {
  name: {
    bn: 'ডিজিটাল গ্রোথ স্টুডিও',
    en: 'Digital Growth Studio',
  },
  shortName: {
    bn: 'ডিজিটাল গ্রোথ',
    en: 'DGS',
  },
  tagline: {
    bn: 'এক জায়গায় আপনার ব্যবসার পূর্ণাঙ্গ ডিজিটাল সমাধান',
    en: 'Your Complete Digital Growth Partner Under One Roof',
  },
  contact: {
    // Replace with real business contact info before going live
    email: 'hello@digitalgrowthstudio.example',
    phoneDisplay: {
      bn: '+৮৮০ ১XXX-XXXXXX (ডেমো)',
      en: '+880 1XXX-XXXXXX (Demo)',
    },
    // International format without '+' or spaces for wa.me links (replace with real number)
    whatsappNumber: '8801700000000',
    whatsappDefaultMessage: {
      bn: 'আসসালামু আলাইকুম, আমি ডিজিটাল গ্রোথ স্টুডিও থেকে একটি ফ্রি কনসালটেশন নিতে চাই।',
      en: 'Hello, I would like to book a free consultation with Digital Growth Studio.',
    },
    location: {
      bn: 'ঢাকা, বাংলাদেশ (অনলাইন ও অফলাইন সেবা)',
      en: 'Dhaka, Bangladesh (Online & On-site)',
    },
    workingHours: {
      bn: 'শনিবার – বৃহস্পতিবার, সকাল ১০টা – সন্ধ্যা ৭টা',
      en: 'Saturday – Thursday, 10:00 AM – 7:00 PM',
    },
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
  /**
   * Backend Integration Config
   * Set `contactApiEndpoint` to your real backend URL (e.g. Formspree, Next API, Supabase Edge Function)
   * and set `isDemoMode` to `false` when ready for production.
   */
  integration: {
    isDemoMode: true,
    contactApiEndpoint: '',
  },
} as const;

export function getWhatsAppUrl(lang: 'bn' | 'en', customMessage?: string): string {
  const text = customMessage ?? BRAND_CONFIG.contact.whatsappDefaultMessage[lang];
  return `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
