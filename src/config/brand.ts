/**
 * Centralized Brand Configuration
 * Change the brand name, contact details, WhatsApp number, or accent settings here
 * and the entire website updates automatically.
 */

export const BRAND_CONFIG = {
  name: {
    bn: 'ABM Infotech',
    en: 'ABM Infotech',
  },
  shortName: {
    bn: 'ABM Infotech',
    en: 'ABM Infotech',
  },
  tagline: {
    bn: 'ওয়েবসাইট, ভিডিও অ্যাড এবং সব ধরনের ডিজিটাল ও অ্যাড সলিউশন এক জায়গায়',
    en: 'Complete Digital Services: Websites, Video Ads & Full Ad Solutions',
  },
  contact: {
    contactPerson: {
      bn: 'ইঞ্জিনিয়ার আব্দুল মান্নান',
      en: 'Engr. Abdul Mannan',
    },
    email: 'hello@abminfotech.example',
    phoneRaw: '+8801928571761',
    phoneDisplay: {
      bn: '01928571761',
      en: '01928571761',
    },
    // International format without '+' or spaces for wa.me links
    whatsappNumber: '8801928571761',
    whatsappDefaultMessage: {
      bn: 'আসসালামু আলাইকুম ইঞ্জিনিয়ার আব্দুল মান্নান ভাই, আমি ABM Infotech থেকে ডিজিটাল সার্ভিস সম্পর্কে জানতে চাই।',
      en: 'Hello Engr. Abdul Mannan, I would like to inquire about digital services from ABM Infotech.',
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
