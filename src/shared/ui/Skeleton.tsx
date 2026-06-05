import { cn } from '@shared/lib';

interface Props {
  className?: string;
}

export function Skeleton({ className }: Props) {
  return (
    <div className={cn('bg-surface2 rounded-xl animate-pulse', className)} />
  );
}
