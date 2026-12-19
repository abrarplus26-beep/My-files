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
  // Primary: Stark high-contrast monochrome button
  primary:
    'bg-[#0A0A0A] dark:bg-[#F5F5F5] text-[#FAFAFA] dark:text-[#0A0A0A] font-semibold border border-[#0A0A0A] dark:border-[#F5F5F5] hover:bg-[#26262A] dark:hover:bg-[#E2E2E5]',
  // Secondary: Clean muted tonal surface
  secondary:
    'bg-[#EFEFF2] dark:bg-[#1C1C20] text-[#0A0A0A] dark:text-[#F5F5F5] font-medium border border-black/15 dark:border-white/15 hover:bg-[#E4E4E8] dark:hover:bg-[#27272C]',
  // Outline: Minimal hairline border button
  outline:
    'bg-transparent text-[#0A0A0A] dark:text-[#F5F5F5] font-medium border border-black/25 dark:border-white/25 hover:border-[#0A0A0A] dark:hover:border-[#F5F5F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-[4px] px-5 py-2.5 text-[14px] font-[family-name:var(--font-display)] tracking-[-0.01em] transition-all duration-150 ease-[var(--ease-calm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] cursor-pointer select-none min-h-[44px]';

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
