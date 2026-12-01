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
  // Primary: navy fill, white text
  primary:
    'bg-[var(--navy)] text-[var(--white)] border border-transparent hover:bg-[var(--navy-hover)] shadow-[0_6px_20px_rgba(13,52,122,0.22)] hover:shadow-[0_10px_26px_rgba(13,52,122,0.28)]',
  // Secondary: sky fill, NAVY text (never white text on --sky)
  secondary:
    'bg-[var(--sky)] text-[var(--navy)] border border-transparent hover:bg-[#64a7cf] shadow-[0_6px_18px_rgba(115,179,217,0.28)] hover:shadow-[0_10px_24px_rgba(115,179,217,0.36)]',
  // Outline: white fill, navy 1.5px border, navy text
  outline:
    'bg-[var(--white)] text-[var(--navy)] border-[1.5px] border-[var(--navy)] hover:bg-[var(--pale-blue)] shadow-[0_4px_14px_rgba(13,52,122,0.06)] hover:shadow-[0_8px_20px_rgba(13,52,122,0.12)]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-[13px] px-6 py-3 text-[15px] font-medium font-[family-name:var(--font-display)] transition-all duration-150 ease-[var(--ease-calm)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)] cursor-pointer select-none min-h-[44px]';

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
