import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
};

type AnchorButtonProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  to?: never;
};

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:via-sky-500 hover:to-violet-500 border border-blue-400/25',
  secondary:
    'bg-slate-800/90 text-slate-100 hover:bg-slate-700/90 border border-slate-700/80',
  outline:
    'bg-transparent text-slate-100 border border-slate-700 hover:border-blue-400/70 hover:bg-blue-500/10',
  ghost:
    'bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent',
  whatsapp:
    'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 border border-emerald-400/25',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm sm:text-base rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-base rounded-xl gap-2.5',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const classes = `inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    return (
      <a
        href={rest.href}
        target={rest.target}
        rel={rest.rel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} {...buttonProps} className={classes}>
      {children}
    </button>
  );
};
