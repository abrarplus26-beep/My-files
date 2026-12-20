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
  // Primary: Airfolio high-contrast ink pill (#111111 in Light, #F5F5F3 in Dark) with cobalt hover
  primary:
    'bg-[#111111] dark:bg-[#F5F5F3] text-[#FFFFFF] dark:text-[#0C0C0E] font-semibold border border-[#111111] dark:border-[#F5F5F3] hover:bg-[#0071E3] hover:border-[#0071E3] dark:hover:bg-[#2997FF] dark:hover:border-[#2997FF] dark:hover:text-[#0C0C0E]',
  // Secondary: Warm gallery cloud-stone pill
  secondary:
    'bg-[#ECECEA] dark:bg-[#1E1E22] text-[#111111] dark:text-[#F5F5F3] font-medium border border-[#111111]/10 dark:border-white/15 hover:bg-[#E2E2DF] dark:hover:bg-[#27272C]',
  // Outline: Minimal Airfolio bordered pill button
  outline:
    'bg-transparent text-[#111111] dark:text-[#F5F5F3] font-medium border border-[#111111]/20 dark:border-white/25 hover:border-[#0071E3] dark:hover:border-[#2997FF] hover:text-[#0071E3] dark:hover:text-[#2997FF]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-5 py-2.5 text-[14px] font-[family-name:var(--font-display)] tracking-[-0.01em] transition-all duration-150 ease-[var(--ease-calm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] cursor-pointer select-none min-h-[44px]';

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
