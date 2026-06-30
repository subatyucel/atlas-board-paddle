'use client';

import Link from 'next/link';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { Button } from './ui/button';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { ROUTES } from '@/constants/nav-routes';
import { cn } from '@/lib/utils';
import { CONTACTS, whatsappUrl } from '@/constants/contacts';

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
          <svg className=" h-14 w-14 fill-white">
            <use href="/svgs/sprite.svg#logo"></use>
          </svg>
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

        <Button
          asChild
          size="lg"
          variant="outline"
          className="rounded-full border-2 border-white bg-transparent px-4 md:px-6 py-4 text-xs md:text-sm font-semibold tracking-widest text-white transition-all hover:bg-white hover:text-black flex justify-center items-center gap-2 text-center"
        >
          <Link href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <svg className="w-5 h-5">
              <use href="/svgs/sprite.svg#whatsapp"></use>
            </svg>
            {CONTACTS.phoneNumber.label}
          </Link>
        </Button>

        {/* Mobile navbar */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Menüyü Aç"
                className="cursor-pointer"
              >
                <Menu className="h-8 w-8" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className={cn(
                'flex flex-col pt-16 items-center justify-center',
                'border-l border-white/10',
                'bg-zinc-950/75 backdrop-blur-md',
                'text-white',
              )}
            >
              <div className="sr-only">
                <SheetTitle>Gezinme Menüsü</SheetTitle>
                <SheetDescription>
                  Sitede gezinmek için bağlantı listesi
                </SheetDescription>
              </div>

              <div className="flex flex-col gap-6">
                {ROUTES.map((route) => {
                  const isActive = pathname === route.href;

                  return (
                    <SheetClose asChild key={route.href}>
                      <Link
                        href={route.href}
                        className={cn(
                          'text-lg transition-colors text-white',
                          isActive
                            ? 'text-white font-bold underline decoration-2 underline-offset-8'
                            : 'font-medium text-white/80',
                        )}
                      >
                        {route.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
