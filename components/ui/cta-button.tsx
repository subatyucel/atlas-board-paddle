import { cn } from '@/lib/utils';
import { Button } from './button';
import { ReactNode } from 'react';
import Link from 'next/link';

export default function CtaButton({
  children,
  href,
  className,
  target = '_blank',
}: {
  children: ReactNode;
  href: string;
  className?: string;
  target?: string;
}) {
  return (
    <Button
      asChild
      size="lg"
      variant="outline"
      className={cn(
        'rounded-full border-2 border-white bg-transparent px-10 py-6 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black flex justify-center items-center gap-2 text-center',
        className,
      )}
    >
      <Link href={href} target={target} rel="noopener noreferrer">
        {children}
      </Link>
    </Button>
  );
}
