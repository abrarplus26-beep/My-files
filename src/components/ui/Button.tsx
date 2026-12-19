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
  // Primary: Operator.X signature Blaze Orange (#FC5102) action button
  primary:
    'bg-[#FC5102] text-[#FFFFFF] font-semibold border border-[#FC5102] hover:bg-[#C23D00] hover:border-[#C23D00]',
  // Secondary: Clean high-contrast neutral surface
  secondary:
    'bg-[#F5F5F5] dark:bg-[#191715] text-[#0D0D0D] dark:text-[#FFFFFF] font-medium border border-black/15 dark:border-white/20 hover:bg-[#EAEAEA] dark:hover:bg-[#262320]',
  // Outline: Minimal sharp hairline border button
  outline:
    'bg-transparent text-[#0D0D0D] dark:text-[#FFFFFF] font-medium border border-black/25 dark:border-white/25 hover:border-[#FC5102] dark:hover:border-[#FC5102] hover:text-[#FC5102] dark:hover:text-[#FC5102]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-[4px] px-5 py-2.5 text-[14px] font-[family-name:var(--font-display)] tracking-[0.01em] transition-all duration-150 ease-[var(--ease-calm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FC5102] cursor-pointer select-none min-h-[44px]';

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
