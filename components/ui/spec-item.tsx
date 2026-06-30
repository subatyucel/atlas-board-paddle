import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SpecItemProps {
  icon: ReactNode;
  label: string;
  value: string;
  className?: string;
  truncate?: boolean;
}

export default function SpecItem({
  icon,
  label,
  value,
  className,
  truncate,
}: SpecItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 sm:gap-3 rounded-xl bg-white/5 p-3 sm:p-4 border border-white/5',
        className,
      )}
    >
      <div className="shrink-0">{icon}</div>

      <div className="flex flex-col overflow-hidden min-w-0">
        <span className="text-[10px] sm:text-xs font-light text-white/50">
          {label}
        </span>

        <span
          className={cn(
            'text-xs md:text-sm font-medium text-white leading-tight wrap-break-word',
            truncate && 'truncate',
          )}
          title={value}
        >
          {value}
        </span>
      </div>
    </div>
  );
}
