import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface BaseProps {
  variant?: ButtonVariant;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Primary: Apple carbon black fill, pure white text
  primary:
    'bg-[#1d1d1f] text-white border border-transparent hover:bg-black shadow-[0_6px_18px_rgba(0,0,0,0.14)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.2)]',
  // Secondary: Apple soft platinum surface, carbon black text
  secondary:
    'bg-[#f5f5f7] text-[#1d1d1f] border border-black/10 hover:bg-[#e8e8ed] shadow-[0_2px_10px_rgba(0,0,0,0.04)]',
  // Outline: pure white fill, crisp dark border, carbon black text
  outline:
    'bg-white text-[#1d1d1f] border border-black/20 hover:border-black/40 hover:bg-[#f5f5f7] shadow-[0_2px_10px_rgba(0,0,0,0.03)]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-[14px] font-medium font-[family-name:var(--font-display)] tracking-[-0.01em] transition-all duration-150 ease-[var(--ease-calm)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1d1f] cursor-pointer select-none min-h-[44px]';

export function Button({
  variant = 'primary',
  withArrow = false,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const combinedClassName = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-calm)] group-hover:translate-x-1"
        />
      )}
    </>
  );

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={combinedClassName} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={combinedClassName}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
