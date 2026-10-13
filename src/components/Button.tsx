import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const baseClasses =
  'inline-flex items-center justify-center gap-2 font-heading font-semibold rounded-xl transition-all duration-200 focus-visible:outline-3 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-dark hover:text-white active:bg-primary-darker shadow-md hover:shadow-lg',
  secondary:
    'bg-accent-yellow text-navy hover:bg-accent-yellow-dark active:scale-[0.98] shadow-sm hover:shadow-md',
  outline:
    'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  ghost:
    'text-primary hover:bg-secondary/40',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

type ButtonBaseProps = {
  variant?: Variant;
  size?: Size;
};

type AsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
    to?: never;
    href?: never;
  };

type AsLink = ButtonBaseProps &
  Omit<LinkProps, 'className'> & {
    as: 'link';
    href?: never;
  };

type AsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    to?: never;
  };

type ButtonProps = AsButton | AsLink | AsAnchor;

export default function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', as = 'button', ...rest } = props;
  const className = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`;

  if (as === 'link') {
    const { to, children, ...linkRest } = rest as Omit<AsLink, 'as' | 'variant' | 'size'>;
    return (
      <Link to={to!} className={className} {...linkRest}>
        {children}
      </Link>
    );
  }

  if (as === 'a') {
    const { children, ...anchorRest } = rest as Omit<AsAnchor, 'as' | 'variant' | 'size'>;
    return (
      <a className={className} {...anchorRest}>
        {children}
      </a>
    );
  }

  const { children, ...btnRest } = rest as Omit<AsButton, 'as' | 'variant' | 'size'>;
  return (
    <button className={className} {...btnRest}>
      {children}
    </button>
  );
}
