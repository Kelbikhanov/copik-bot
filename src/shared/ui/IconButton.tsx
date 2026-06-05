import { cn } from '@shared/lib';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function IconButton({ className, children, ...props }: Props) {
  return (
    <button
      className={cn(
        'w-10 h-10 rounded-xl bg-surface/90 backdrop-blur-md border border-[var(--border)] flex items-center justify-center text-ink cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
