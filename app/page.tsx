import BgImage from '@/components/BgImage';
import CtaButton from '@/components/ui/cta-button';
import SvgIcon from '@/components/ui/svg-icon';
import { CONTACTS, whatsappUrl } from '@/constants/contacts';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Atlas Board Paddle',
    image: 'https://www.atlasboardpaddle.com/images/opengraph.png',
    '@id': 'https://www.atlasboardpaddle.com',
    url: 'https://www.atlasboardpaddle.com',
    telephone: CONTACTS.phoneNumber.label,
    priceRange: '$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'İzmir',
      addressCountry: 'TR',
    },
    areaServed: [
      {
        '@type': 'city',
        name: 'İzmir',
      },
      {
        '@type': 'City',
        name: 'Urla',
      },
      {
        '@type': 'City',
        name: 'Çeşme',
      },
      {
        '@type': 'City',
        name: 'Karaburun',
      },
      {
        '@type': 'City',
        name: 'Mordoğan',
      },
      {
        '@type': 'City',
        name: 'Foça',
      },
      {
        '@type': 'City',
        name: 'Eski Foça',
      },
      {
        '@type': 'City',
        name: 'Yeni Foça',
      },
      {
        '@type': 'City',
        name: 'Alaçatı',
      },
      {
        '@type': 'City',
        name: 'Karşıyaka',
      },
      {
        '@type': 'City',
        name: 'Güzelbahçe',
      },
    ],

    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-10">
        {/* Background image */}
        <BgImage />

        {/* content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center gap-7 text-white px-4">
          <SvgIcon className="w-30 h-30 md:w-50 md:h-50 fill-white" id="logo" />

          <h1 className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-6 text-4xl md:text-5xl xl:text-7xl font-playfair font-bold uppercase tracking-widest drop-shadow-2xl">
            <span>PADDLE</span>
            <span>&bull;</span>
            <span>EXPLORE</span>
            <span>&bull;</span>
            <span>REPEAT</span>
          </h1>

          <p className="text-lg md:text-2xl font-light text-balance drop-shadow-2xl">
            İzmir&apos;in eşsiz koylarında özgürlüğü keşfet.
          </p>

          <CtaButton href={whatsappUrl()}>Hemen Kirala</CtaButton>
        </div>
      </section>
    </>
  );
}
