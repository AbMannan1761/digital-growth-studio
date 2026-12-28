import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PACKAGES } from '../../data/content';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

interface PackagesPreviewProps {
  showViewAllButton?: boolean;
}

export const PackagesPreview: React.FC<PackagesPreviewProps> = ({ showViewAllButton = true }) => {
  const { lang, t } = useLanguage();

  return (
    <section className="border-y border-slate-800/80 bg-[#080d1b]/65 py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'প্যাকেজসমূহ' : 'Packages'}
          title={
            lang === 'bn'
              ? 'ব্যবসার পর্যায় অনুযায়ী Starter, Growth ও Custom প্যাকেজ'
              : 'Flexible Starter, Growth & Custom Packages'
          }
          subtitle={
            lang === 'bn'
              ? 'কোনো লুকানো খরচ বা অপ্রয়োজনীয় সেবা নয়। আপনার ব্যবসার লক্ষ্য ও বাজেট জেনে আমরা নির্দিষ্ট কোটেশন প্রদান করি।'
              : 'No hidden fees or one-size-fits-all pricing. Tell us your goals and we will prepare a transparent quote.'
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-3xl p-7 transition-transform duration-200 ${
                pkg.highlighted
                  ? 'border border-blue-500/60 bg-gradient-to-b from-[#132042] to-[#0c1326] shadow-2xl shadow-blue-950/50'
                  : 'glass-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-2xl font-bold text-white">{pkg.tier}</h3>
                  {pkg.badge && (
                    <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
                      {t(pkg.badge)}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{t(pkg.subtitle)}</p>

                <div className="mt-5 rounded-2xl border border-slate-800/90 bg-[#070b17]/80 p-4">
                  <p className="text-xl font-bold text-sky-300">{t(pkg.pricingLabel)}</p>
                  <p className="mt-1 text-xs text-slate-400">{t(pkg.pricingNote)}</p>
                </div>

                <p className="mt-4 text-xs font-semibold text-violet-300">{t(pkg.idealFor)}</p>

                <ul className="mt-5 space-y-3 border-t border-slate-800/80 pt-5">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <span>{t(feat)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  to={`/contact?package=${encodeURIComponent(pkg.tier)}`}
                  variant={pkg.highlighted ? 'primary' : 'outline'}
                  size="md"
                  className="w-full"
                >
                  {t(pkg.ctaLabel)}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        {showViewAllButton && (
          <div className="mt-10 text-center">
            <Button to="/packages" variant="ghost" size="md">
              {lang === 'bn' ? 'প্যাকেজ তুলনা ও বিস্তারিত দেখুন' : 'Compare Packages in Detail'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
