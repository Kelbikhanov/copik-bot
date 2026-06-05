import { cn } from '@shared/lib';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: Props) {
  return (
    <button
      className={cn(
        'w-full h-[52px] rounded-[14px] font-extrabold text-[15px] transition-colors flex items-center justify-center gap-2.5 font-sans cursor-pointer border-0 disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'primary' && 'bg-accent text-ink',
        variant === 'ghost' && 'bg-transparent text-ash',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
