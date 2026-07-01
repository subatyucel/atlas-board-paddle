import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileMenu({
  routes,
}: {
  routes: { href: string; label: string }[];
}) {
  const pathname = usePathname();
  return (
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

        <nav className="flex flex-col gap-6">
          {routes.map((route) => {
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
        </nav>
      </SheetContent>
    </Sheet>
  );
}
