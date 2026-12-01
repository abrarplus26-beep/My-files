import type { HTMLAttributes, ReactNode } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  as?: 'div' | 'article' | 'section' | 'aside';
}

export function GlassCard({
  children,
  interactive = false,
  as: Component = 'div',
  className = '',
  ...props
}: GlassCardProps) {
  return (
    <Component
      className={`glass-surface ${interactive ? 'glass-interactive' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
