import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="hero-pastel-bg flex min-h-[60vh] items-center justify-center px-4 py-20">
      <div className="glass-card max-w-lg rounded-3xl p-8 text-center sm:p-10">
        <p className="text-sm font-extrabold tracking-widest text-emerald-600">404</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          {lang === 'bn' ? 'পেজটি খুঁজে পাওয়া যায়নি' : 'Page Not Found'}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {lang === 'bn'
            ? 'আপনি যে লিংকটি খুঁজছেন তা পরিবর্তন হয়েছে বা আর নেই। হোমপেজে ফিরে গিয়ে প্রয়োজনীয় তথ্য দেখতে পারেন।'
            : 'The page you are looking for does not exist or has been moved. Return home to continue browsing.'}
        </p>
        <div className="mt-7">
          <Button to="/" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {lang === 'bn' ? 'হোমপেজে ফিরে যান' : 'Back to Home'}
          </Button>
        </div>
      </div>
    </section>
  );
};
