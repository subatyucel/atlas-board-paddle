'use client';

import Link from 'next/link';
import {
  Sheet,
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
              className="flex flex-col items-center justify-center"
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
                    <Link
                      key={route.href}
                      href={route.href}
                      className={cn(
                        'text-lg transition-colors hover:text-foreground',
                        isActive
                          ? 'text-foreground font-bold underline decoration-2 underline-offset-8'
                          : 'font-medium text-foreground/80',
                      )}
                    >
                      {route.label}
                    </Link>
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
