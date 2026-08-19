import { type ButtonHTMLAttributes, type ReactNode } from 'react';

type Variant = 'gold' | 'outline' | 'ghost';

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: 'md' | 'lg';
  className?: string;
  icon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const base =
  'group inline-flex items-center justify-center gap-2.5 font-body font-semibold uppercase tracking-wider transition-all duration-300 ease-out rounded-btn select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink';

const sizes = {
  md: 'px-6 py-3 text-xs',
  lg: 'px-8 py-4 text-sm',
};

const variants: Record<Variant, string> = {
  gold: 'bg-gold-gradient text-ink hover:bg-white hover:text-ink shadow-[0_8px_30px_-12px_rgba(212,160,23,0.55)] hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,0.25)]',
  outline:
    'border border-gold/70 text-white hover:bg-white hover:text-ink hover:border-white',
  ghost: 'text-white/80 hover:text-gold',
};

export function Button({
  children,
  href,
  variant = 'gold',
  size = 'md',
  className = '',
  icon,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
