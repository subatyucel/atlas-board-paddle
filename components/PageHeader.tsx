import { cn } from '@/lib/utils';

interface PageHeaderProps {
  tagline: string;
  title: string;
  description: string;
  className?: string;
  descriptionClassName?: string;
}

export default function PageHeader({
  tagline,
  title,
  description,
  className,
  descriptionClassName,
}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-4 text-center', className)}>
      <span className="text-sm font-semibold tracking-[0.3em] uppercase text-white/60">
        {tagline}
      </span>

      <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wider drop-shadow-lg text-white">
        {title}
      </h1>

      <p
        className={cn(
          'text-lg font-light text-white/70 leading-relaxed text-balance mt-2 max-w-2xl mx-auto',
          descriptionClassName,
        )}
      >
        {description}
      </p>
    </div>
  );
}
