import { ReactNode } from 'react';
import BgImage, { type BgImageProps } from './BgImage';
import { cn } from '@/lib/utils';

interface PageSectionContainerProps {
  children: ReactNode;
  bgImageProps?: Partial<BgImageProps>;
  containerClassName?: string;
  sectionClassName?: string;
  withTopPadding?: boolean;
  fullHeight?: boolean;
}

export default function PageSectionContainer({
  children,
  bgImageProps,
  containerClassName,
  sectionClassName,
  withTopPadding = true,
  fullHeight = true,
}: PageSectionContainerProps) {
  return (
    <section
      className={cn(
        'relative flex overflow-hidden',
        fullHeight && 'min-h-screen',
        withTopPadding && 'pt-10 md:pt-32',
        sectionClassName,
      )}
    >
      {bgImageProps && <BgImage {...bgImageProps} />}
      <div
        className={cn(
          'relative z-10 w-full container mx-auto px-4 py-12 max-w-5xl flex flex-col items-center gap-12',
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
