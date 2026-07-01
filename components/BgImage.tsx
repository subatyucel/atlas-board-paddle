import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface BgImageProps {
  src?: string;
  alt?: string;
  overlayClass?: string;
  imageClass?: string;
  wrapperClass?: string;
  quality?: number;
  priority?: boolean;
}

export default function BgImage({
  src = '/images/hero-bg-2.jpg',
  alt = 'Atlas Board Paddle',
  overlayClass = 'bg-black/40',
  imageClass,
  wrapperClass,
  quality = 75,
  priority = true,
}: BgImageProps) {
  return (
    <div className={cn('absolute inset-0 z-0 bg-[#066F71]', wrapperClass)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        quality={quality}
        sizes="100vw"
        className={cn('object-cover object-center', imageClass)}
      />

      <div className={cn('absolute inset-0', overlayClass)} />
    </div>
  );
}
