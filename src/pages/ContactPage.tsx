import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { DemoNotice } from '../components/ui/DemoNotice';
import { SectionHeader } from '../components/ui/SectionHeader';
import { BRAND_CONFIG, getWhatsAppUrl } from '../config/brand';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_TYPE_OPTIONS, COMMON_TEXT, PAGE_META, SERVICES } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitContactInquiry } from '../lib/contactApi';

interface FormState {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export const ContactPage: React.FC = () => {
  usePageMeta(PAGE_META.contact);
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();

  const initialService = useMemo(() => {
    const paramService = searchParams.get('service');
    if (paramService && SERVICES.some((s) => s.id === paramService)) {
      return paramService;
    }
    return '';
  }, [searchParams]);

  const initialMessage = useMemo(() => {
    const pkg = searchParams.get('package');
    if (!pkg) return '';
    return lang === 'bn'
      ? `আমি ${pkg} প্যাকেজ সম্পর্কে বিস্তারিত জানতে ও কোটেশন নিতে আগ্রহী।`
      : `I would like to learn more and request a quote for the ${pkg} package.`;
  }, [searchParams, lang]);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    businessType: '',
    service: initialService,
    message: initialMessage,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    mode: 'demo' | 'live';
    referenceId: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = form.phone.replace(/\D/g, '');

    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name =
        lang === 'bn' ? 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।' : 'Please enter your full name.';
    }

    if (!form.phone.trim() || phoneDigits.length < 8) {
      next.phone =
        lang === 'bn'
          ? 'একটি সঠিক ফোন বা WhatsApp নম্বর দিন।'
          : 'Please enter a valid phone or WhatsApp number.';
    }

    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email =
        lang === 'bn' ? 'একটি সঠিক ইমেইল ঠিকানা লিখুন।' : 'Please enter a valid email address.';
    }

    if (!form.businessType) {
      next.businessType =
        lang === 'bn' ? 'ব্যবসার ধরন নির্বাচন করুন।' : 'Please select your business type.';
    }

    if (!form.service) {
      next.service =
        lang === 'bn' ? 'প্রয়োজনীয় সেবা নির্বাচন করুন।' : 'Please select the service you need.';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message =
        lang === 'bn'
          ? 'আপনার প্রয়োজন সম্পর্কে অন্তত ১০ অক্ষরের সংক্ষিপ্ত বার্তা লিখুন।'
          : 'Please write at least 10 characters about your project or goals.';
    }

    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitContactInquiry({
      ...form,
      language: lang,
      submittedAt: new Date().toISOString(),
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        lang === 'bn'
          ? 'বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা WhatsApp-এ যোগাযোগ করুন।'
          : 'Unable to submit right now. Please try again or reach out via WhatsApp.'
      );
      return;
    }

    setSubmittedResult({ mode: result.mode, referenceId: result.referenceId });
    setForm({
      name: '',
      phone: '',
      email: '',
      businessType: '',
      service: '',
      message: '',
    });
    setErrors({});
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-500 focus:bg-white focus:outline-none sm:text-base';

  return (
    <section className="hero-pastel-bg pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'যোগাযোগ ও ফ্রি কনসালটেশন' : 'Contact & Free Consultation'}
          title={
            lang === 'bn'
              ? 'আপনার ব্যবসার প্রয়োজন জানান, একসাথে পরিকল্পনা করি'
              : 'Tell Us About Your Business & Let’s Plan Together'
          }
          subtitle={
            lang === 'bn'
              ? 'নিচের ফর্মটি পূরণ করুন অথবা সরাসরি WhatsApp-এ বার্তা পাঠান। আমরা সাধারণত ১ কর্মদিবসের মধ্যে যোগাযোগ করি।'
              : 'Fill out the form below or message us directly on WhatsApp. We typically respond within one business day.'
          }
        />

        {BRAND_CONFIG.integration.isDemoMode && (
          <DemoNotice
            className="mx-auto mt-8 max-w-5xl"
            title={lang === 'bn' ? 'ডেমো ফর্ম মোড সক্রিয়' : 'Demo Form Mode Active'}
            description={
              lang === 'bn'
                ? 'এই ফর্মটি বর্তমানে ডেমো মোডে চালু আছে—ভ্যালিডেশন ও সাবমিশন প্রক্রিয়া সম্পূর্ণ কার্যকর, তবে এখনো কোনো লাইভ ব্যাকএন্ড সার্ভার সংযুক্ত করা হয়নি। `src/config/brand.ts`-এ API এন্ডপয়েন্ট বসালেই এটি সরাসরি লাইভ হবে।'
                : 'This form is currently in demo mode—validation and submission work end-to-end without sending data to a live backend. Add your API endpoint in `src/config/brand.ts` to go live.'
            }
          />
        )}

        <div className="mx-auto mt-10 grid max-w-6xl gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            {submittedResult ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center sm:p-8"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
                  {submittedResult.mode === 'demo'
                    ? lang === 'bn'
                      ? 'ডেমো বার্তা সফলভাবে গৃহীত হয়েছে!'
                      : 'Demo Inquiry Recorded!'
                    : lang === 'bn'
                      ? 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে!'
                      : 'Your Inquiry Has Been Sent!'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {submittedResult.mode === 'demo'
                    ? lang === 'bn'
                      ? 'এটি একটি ডেমো সাবমিশন (ব্যাকএন্ড সংযুক্ত নয়)। বাস্তব যোগাযোগের জন্য নিচের WhatsApp বাটন ব্যবহার করতে পারেন।'
                      : 'This was a demo submission (no backend connected yet). For direct contact, you can also use the WhatsApp button.'
                    : lang === 'bn'
                      ? 'ধন্যবাদ! আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।'
                      : 'Thank you! Our team will reach out to you shortly.'}
                </p>
                <p className="mt-4 inline-block rounded-lg border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-mono font-semibold text-emerald-700">
                  {lang === 'bn' ? 'রেফারেন্স আইডি: ' : 'Reference ID: '}
                  {submittedResult.referenceId}
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmittedResult(null)}
                  >
                    {lang === 'bn' ? 'আরেকটি বার্তা পাঠান' : 'Send Another Message'}
                  </Button>
                  <Button
                    href={getWhatsAppUrl(lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t(COMMON_TEXT.whatsappCta)}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-700">
                      {lang === 'bn' ? 'আপনার নাম' : 'Your Name'}{' '}
                      <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={lang === 'bn' ? 'যেমন: তানভীর আহমেদ' : 'e.g. Tanvir Ahmed'}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`${inputBaseClass} ${
                        errors.name ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-700">
                      {lang === 'bn' ? 'ফোন / WhatsApp নম্বর' : 'Phone / WhatsApp Number'}{' '}
                      <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+880 1XXX-XXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`${inputBaseClass} ${
                        errors.phone ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-700">
                    {lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}{' '}
                    <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@business.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-rose-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Business Type */}
                  <div>
                    <label
                      htmlFor="contact-business-type"
                      className="block text-sm font-semibold text-slate-700"
                    >
                      {lang === 'bn' ? 'ব্যবসার ধরন' : 'Business Type'}{' '}
                      <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-business-type"
                      name="businessType"
                      value={form.businessType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.businessType)}
                      aria-describedby={errors.businessType ? 'error-business-type' : undefined}
                      className={`${inputBaseClass} ${
                        errors.businessType ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    >
                      <option value="">
                        {lang === 'bn' ? 'নির্বাচন করুন...' : 'Select business type...'}
                      </option>
                      {BUSINESS_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {t(opt.label)}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p id="error-business-type" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.businessType}
                      </p>
                    )}
                  </div>

                  {/* Needed Service */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-slate-700"
                    >
                      {lang === 'bn' ? 'প্রয়োজনীয় সেবা' : 'Needed Service'}{' '}
                      <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`${inputBaseClass} ${
                        errors.service ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    >
                      <option value="">
                        {lang === 'bn' ? 'সেবা নির্বাচন করুন...' : 'Select a service...'}
                      </option>
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {t(srv.title)}
                        </option>
                      ))}
                      <option value="multiple">
                        {lang === 'bn'
                          ? 'একাধিক সেবা / পূর্ণাঙ্গ প্যাকেজ'
                          : 'Multiple Services / Full Package'}
                      </option>
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-700">
                    {lang === 'bn' ? 'আপনার বার্তা / প্রজেক্ট বিবরণ' : 'Your Message / Project Brief'}{' '}
                    <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder={
                      lang === 'bn'
                        ? 'আপনার ব্যবসা, বর্তমান চ্যালেঞ্জ বা কী ধরনের সেবা খুঁজছেন তা সংক্ষেপে লিখুন...'
                        : 'Briefly share your business goals, timeline, or what you need help with...'
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.message ? 'border-rose-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting
                    ? lang === 'bn'
                      ? 'পাঠানো হচ্ছে...'
                      : 'Sending...'
                    : lang === 'bn'
                      ? 'ফ্রি কনসালটেশন অনুরোধ পাঠান'
                      : 'Send Free Consultation Request'}
                </Button>
              </form>
            )}
          </div>

          {/* Right Contact Info & WhatsApp */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">
                {lang === 'bn' ? 'সরাসরি যোগাযোগ করুন' : 'Direct Contact Channels'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lang === 'bn'
                  ? 'দ্রুত আলোচনার জন্য WhatsApp-এ বার্তা পাঠাতে পারেন অথবা ইমেইলে আপনার প্রয়োজন জানাতে পারেন।'
                  : 'Message us on WhatsApp for faster replies or email your brief anytime.'}
              </p>

              <div className="mt-6">
                <Button
                  href={getWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {t(COMMON_TEXT.whatsappCta)}
                </Button>
              </div>

              <ul className="mt-7 space-y-4 border-t border-slate-100 pt-6 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <User className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">
                      {lang === 'bn' ? 'যোগাযোগকারী' : 'Contact Person'}
                    </p>
                    <p className="font-bold text-slate-900">
                      {BRAND_CONFIG.contact.contactPerson[lang]}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">
                      {lang === 'bn' ? 'ফোন / WhatsApp' : 'Phone / WhatsApp'}
                    </p>
                    <a
                      href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
                      className="font-bold text-slate-900 hover:text-emerald-700"
                    >
                      {BRAND_CONFIG.contact.phoneDisplay[lang]}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">{lang === 'bn' ? 'ইমেইল' : 'Email'}</p>
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.email}`}
                      className="font-semibold text-slate-900 hover:text-emerald-700 break-all"
                    >
                      {BRAND_CONFIG.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">{lang === 'bn' ? 'অবস্থান' : 'Location'}</p>
                    <p className="font-semibold text-slate-900">{BRAND_CONFIG.contact.location[lang]}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">
                      {lang === 'bn' ? 'কর্মঘণ্টা' : 'Working Hours'}
                    </p>
                    <p className="font-semibold text-slate-900">
                      {BRAND_CONFIG.contact.workingHours[lang]}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6">
              <h3 className="text-base font-bold text-slate-900">
                {lang === 'bn'
                  ? 'ফ্রি কনসালটেশনে কী আলোচনা হবে?'
                  : 'What Happens in the Free Consultation?'}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>
                  •{' '}
                  {lang === 'bn'
                    ? 'আপনার ব্যবসার বর্তমান ডিজিটাল অবস্থার সংক্ষিপ্ত পর্যালোচনা'
                    : 'A quick review of your current digital channels'}
                </li>
                <li>
                  •{' '}
                  {lang === 'bn'
                    ? 'কোন সেবা আগে শুরু করা উচিত তার বাস্তবসম্মত পরামর্শ'
                    : 'Practical guidance on which services to prioritize'}
                </li>
                <li>
                  •{' '}
                  {lang === 'bn'
                    ? 'কাজের সময়সূচি ও প্রয়োজন অনুযায়ী কোটেশন ধারণা'
                    : 'Estimated timeline and transparent quote overview'}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
