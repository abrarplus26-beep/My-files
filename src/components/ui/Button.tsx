import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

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
  // Primary: Pure Apple Monochrome Pill (#000000 in Light, #FFFFFF in Dark)
  primary:
    'bg-[#000000] dark:bg-[#FFFFFF] text-[#FFFFFF] dark:text-[#000000] font-semibold border border-[#000000] dark:border-[#FFFFFF] hover:bg-[#2C2C2E] hover:border-[#2C2C2E] dark:hover:bg-[#E5E5EA] dark:hover:border-[#E5E5EA]',
  // Secondary: Apple Light Gray / Dark Slate Pill
  secondary:
    'bg-[#F5F5F7] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold border border-black/10 dark:border-white/15 hover:bg-[#E5E5EA] dark:hover:bg-[#2C2C2E]',
  // Outline: Minimal Monochrome Bordered Pill
  outline:
    'bg-transparent text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold border border-black/20 dark:border-white/25 hover:border-[#000000] dark:hover:border-[#FFFFFF] hover:bg-[#F5F5F7] dark:hover:bg-[#1C1C1E]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-[15px] sm:text-[16px] font-[family-name:var(--font-display)] tracking-[-0.015em] transition-all duration-150 ease-[var(--ease-calm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] dark:focus-visible:outline-[#FFFFFF] cursor-pointer select-none min-h-[48px]';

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
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-calm)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
