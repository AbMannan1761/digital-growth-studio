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
    'bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 text-white shadow-lg shadow-teal-500/25 hover:from-emerald-600 hover:via-sky-600 hover:to-violet-600 border border-white/20',
  secondary:
    'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-600/25 hover:from-violet-700 hover:to-fuchsia-700 border border-white/20',
  outline:
    'bg-white text-slate-800 border-2 border-slate-200 hover:border-violet-400 hover:text-violet-700 hover:bg-violet-50/50',
  ghost:
    'bg-transparent text-slate-700 hover:text-violet-700 hover:bg-violet-50/70 border border-transparent',
  whatsapp:
    'bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:from-emerald-600 hover:to-green-700 shadow-md shadow-emerald-600/25 border border-emerald-400/25',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-lg gap-1.5',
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
  const classes = `inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-500 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    return (
      <a href={rest.href} target={rest.target} rel={rest.rel} className={classes}>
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
