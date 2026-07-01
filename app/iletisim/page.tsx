import ContactCard from '@/components/ContactCard';
import PageHeader from '@/components/PageHeader';
import PageSectionContainer from '@/components/PageSectionContainer';
import SvgIcon from '@/components/ui/svg-icon';
import { CONTACTS, whatsappUrl } from '@/constants/contacts';
import { Phone } from 'lucide-react';

export const metadata = {
  title: 'İletişim',
  description:
    "İzmir'de Paddle, SUP board kiralama, fiyatlar ve uygun rotalar hakkında bilgi almak için bizimle WhatsApp, telefon veya Instagram üzerinden anında iletişime geçin.",
};

export default function ContactPage() {
  return (
    <PageSectionContainer
      bgImageProps={{
        imageClass: 'scale-105 blur-sm opacity-80',
        overlayClass: 'bg-black/60',
        quality: 50,
      }}
      containerClassName="lg:flex-row"
    >
      <PageHeader
        tagline="İletişim"
        title="Bize Ulaşın"
        description=" İzmir'in eşsiz koylarında yaşayacağınız bir sonraki maceranızı planlamak için buradayız. Kiralama, ekipmanlar veya rotalar hakkında her türlü sorunuz için bize çekinmeden ulaşabilirsiniz."
        className="lg:text-left"
      />

      {/* Right side contact cards */}
      <div className="flex flex-col gap-4">
        {/* Whatsapp */}
        <ContactCard
          href={whatsappUrl()}
          subtitle="Whatsapp"
          title={CONTACTS.phoneNumber.label}
          iconBgClass="bg-green-500/20"
          icon={<SvgIcon id="whatsapp" className="text-white/70" />}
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
          icon={<SvgIcon id="instagram" className="text-pink-400" />}
        />
      </div>
    </PageSectionContainer>
  );
}
