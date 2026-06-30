import BgImage from '@/components/ui/background-image';
import ContactCard from '@/components/ui/contact-card';
import { CONTACTS, whatsappUrl } from '@/constants/contacts';
import { Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-20">
      <BgImage
        imageClass="scale-105 blur-sm opacity-80"
        overlayClass="bg-black/60"
        quality={50}
      />

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-24 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="flex flex-col gap-6 text-white text-center lg:text-left">
            <span className="text-sm font-semibold tracking-[0.3em] uppercase text-white/60">
              İletişim
            </span>
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wider drop-shadow-lg">
              Bize Ulaşın
            </h1>
            <p className="text-lg font-light text-white/80 leading-relaxed text-balance">
              İzmir&apos;in eşsiz koylarında yaşayacağınız bir sonraki
              maceranızı planlamak için buradayız. Kiralama, ekipmanlar veya
              rotalar hakkında her türlü sorunuz için bize çekinmeden
              ulaşabilirsiniz.
            </p>
          </div>

          {/* Right side contact cards */}
          <div className="flex flex-col gap-4">
            {/* Whatsapp */}
            <ContactCard
              href={whatsappUrl()}
              subtitle="Whatsapp"
              title={CONTACTS.phoneNumber.label}
              iconBgClass="bg-green-500/20"
              icon={
                <svg className="w-6 h-6 text-white/70 ">
                  <use href="/svgs/sprite.svg#whatsapp"></use>
                </svg>
              }
            />

            {/* Phone*/}
            <ContactCard
              href={`tel:+${CONTACTS.phoneNumber.number}`}
              subtitle="Telefon"
              title={CONTACTS.phoneNumber.label}
              iconBgClass="bg-white/10"
              icon={<Phone className="h-6 w-6 text-white/70" />}
            />

            {/* Instagram */}
            <ContactCard
              href={CONTACTS.instagram.url}
              subtitle="Instagram"
              title={CONTACTS.instagram.label}
              iconBgClass="bg-pink-500/20"
              icon={
                <svg className="w-6 h-6 text-pink-400 ">
                  <use href="/svgs/sprite.svg#instagram"></use>
                </svg>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
