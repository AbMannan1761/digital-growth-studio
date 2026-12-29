import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} ${className}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-gradient-to-r from-emerald-50 via-sky-50 to-violet-50 px-4 py-1 text-xs font-bold tracking-wide text-violet-700 shadow-2xs sm:text-sm">
          <span
            className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-fuchsia-500"
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2 className="headline-gradient-vivid text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl leading-snug">
        {title}
      </h2>
      <div
        className={`mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-fuchsia-500 ${
          isCenter ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
};
