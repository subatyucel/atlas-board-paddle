import { CONTACTS, whatsappUrl } from '@/constants/contacts';
import { ROUTES } from '@/constants/nav-routes';
import { MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-zinc-950 text-white/80 border-t border-white/10">
      <div className="container mx-auto px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 w-max">
              <svg className=" h-14 w-14 fill-white">
                <use href="/svgs/sprite.svg#logo"></use>
              </svg>
            </Link>

            <p className="mt-2 text-sm font-light leading-relaxed text-white/60 text-balance max-w-sm">
              PADDLE &bull; EXPLORE &bull; REPEAT <br />
              İzmir&apos;in eşsiz koylarında özgürlüğü keşfet. Yüksek kaliteli
              ekipmanlar ve profesyonel hizmetle maceraya atıl.
            </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white tracking-wider uppercase text-sm">
              Hızlı Bağlantılar
            </h3>

            <nav className="flex flex-col gap-3 text-sm font-light">
              {ROUTES.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="w-max transition-colors hover:text-white"
                >
                  {route.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white tracking-wider uppercase text-sm">
              Bize Ulaşın
            </h3>

            <ul className="flex flex-col gap-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-white/50" />
                <span>{CONTACTS.location.label}</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-white/50" />
                <Link
                  href={`tel:+${CONTACTS.phoneNumber.number}`}
                  className="transition-colors hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CONTACTS.phoneNumber.label}
                </Link>
              </li>

              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white/50">
                  <use href="/svgs/sprite.svg#whatsapp"></use>
                </svg>

                <Link
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {CONTACTS.phoneNumber.label}
                </Link>
              </li>

              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white/50 ">
                  <use href="/svgs/sprite.svg#instagram"></use>
                </svg>

                <Link
                  href={CONTACTS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {CONTACTS.instagram.label}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 flex items-center container mx-auto justify-center py-4">
        <p className="text-xs font-light text-white/50">
          &copy; {currentYear} Atlas Board Paddle. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
