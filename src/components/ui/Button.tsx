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
  // Primary (10% Accent): Lime #B6FF2E fill, #121313 text
  primary:
    'bg-[#B6FF2E] text-[#121313] font-semibold border border-transparent hover:bg-[#C6FF57] shadow-[0_6px_22px_rgba(182,255,46,0.2)] hover:shadow-[0_10px_28px_rgba(182,255,46,0.3)]',
  // Secondary (30% Primary): Violet #6A00F4 fill, white text
  secondary:
    'bg-[#6A00F4] text-white font-semibold border border-white/10 hover:bg-[#7A18FA] shadow-[0_6px_22px_rgba(106,0,244,0.28)]',
  // Outline: light/dark neutral surface
  outline:
    'bg-white dark:bg-[#191A1F] text-[#121313] dark:text-[#F4F4F5] font-medium border border-black/20 dark:border-white/20 hover:border-black/40 dark:hover:border-white/40 hover:bg-[#F3F4F6] dark:hover:bg-[#22232B]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-[14px] font-[family-name:var(--font-display)] tracking-[-0.01em] transition-all duration-150 ease-[var(--ease-calm)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] cursor-pointer select-none min-h-[44px]';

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
