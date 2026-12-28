import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CTABanner } from '../components/ui/CTABanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { useLanguage } from '../context/LanguageContext';
import { COMMON_TEXT, PAGE_META, SERVICES } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export const ServicesPage: React.FC = () => {
  usePageMeta(PAGE_META.services);
  const { lang, t } = useLanguage();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <>
      <section className="pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'bn' ? 'আমাদের সেবাসমূহ' : 'Our Services'}
            title={
              lang === 'bn'
                ? 'আপনার ব্যবসার প্রয়োজন অনুযায়ী পূর্ণাঙ্গ ডিজিটাল সেবা'
                : 'Complete Digital Services Tailored to Your Business'
            }
            subtitle={
              lang === 'bn'
                ? 'প্রতিটি সেবার পরিষ্কার বর্ণনা, কার জন্য উপযোগী এবং বাস্তবসম্মতভাবে কী ফল আশা করা যায় তা নিচে তুলে ধরা হলো।'
                : 'See what each service includes, who it fits best, and the realistic outcomes you can expect.'
            }
          />
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="glass-card scroll-mt-24 rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left overview */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-sky-300">
                      <ServiceIcon name={service.icon} className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-slate-400">
                      {lang === 'bn' ? `সেবা ০${index + 1}` : `SERVICE 0${index + 1}`}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl leading-snug">
                    {t(service.title)}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {t(service.fullDesc)}
                  </p>

                  <div className="mt-6">
                    <Button
                      to={`/contact?service=${encodeURIComponent(service.id)}`}
                      size="sm"
                    >
                      {lang === 'bn' ? 'এই সেবা নিয়ে কথা বলুন' : 'Inquire About This Service'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                {/* Right details */}
                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-2xl border border-slate-800/90 bg-[#080d1b]/90 p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet-300">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      <h3>{lang === 'bn' ? 'কার জন্য উপযোগী' : 'Who It Is For'}</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {service.idealFor.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                            aria-hidden="true"
                          />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-800/90 bg-[#080d1b]/90 p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-sky-300">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <h3>
                        {lang === 'bn' ? 'কী ফল পাওয়া যেতে পারে' : 'Expected Outcomes'}
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {service.expectedOutcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                            aria-hidden="true"
                          />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner
        title={
          lang === 'bn'
            ? 'কোন সেবা আপনার ব্যবসার জন্য সবচেয়ে উপযোগী বুঝতে পারছেন না?'
            : 'Not Sure Which Service Fits Your Business Right Now?'
        }
        subtitle={
          lang === 'bn'
            ? `${t(COMMON_TEXT.freeConsultation)}—আমরা আপনার বর্তমান অবস্থা শুনে প্রয়োজনীয় সেবার অগ্রাধিকার সাজিয়ে দেব।`
            : 'Book a free consultation—we will review your current setup and help prioritize what matters most.'
        }
      />
    </>
  );
};
