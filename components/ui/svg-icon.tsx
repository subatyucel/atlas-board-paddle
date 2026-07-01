import { cn } from '@/lib/utils';

export default function SvgIcon({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  return (
    <svg className={cn('w-6 h-6 fill-white/70 ', className)}>
      <use href={`/svgs/sprite.svg#${id}`}></use>
    </svg>
  );
}
