'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROUTES } from '@/constants/nav-routes';
import { cn } from '@/lib/utils';
import { CONTACTS, whatsappUrl } from '@/constants/contacts';
import SvgIcon from './ui/svg-icon';
import MobileMenu from './MobileMenu';
import CtaButton from './ui/cta-button';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 w-full',
        'border-b border-white/10',
        'bg-cyan-400/10 backdrop-blur-xs',
        'text-white',
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="shrink-0 flex items-center">
          <SvgIcon className=" h-14 w-14 fill-white" id="logo" />
        </Link>

        {/* Desktop navbar */}
        <nav className="hidden md:flex items-center gap-6  font-medium">
          {ROUTES.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  'transition-colors hover:text-white text-white',
                  isActive
                    ? 'text-white font-semibold underline decoration-2 underline-offset-10'
                    : 'text-white/70',
                )}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>

        <CtaButton href={whatsappUrl()} className="px-4 md:px-6 py-4">
          <SvgIcon id="whatsapp" />
          {CONTACTS.phoneNumber.label}
        </CtaButton>

        {/* Mobile navbar */}
        <div className="md:hidden">
          <MobileMenu routes={ROUTES} />
        </div>
      </div>
    </header>
  );
}
