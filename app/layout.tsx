import type { Metadata } from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Atlas Board Paddle | İzmir Sup Board Kirala',
    template: '%s | Atlas Board Paddle',
  },
  description:
    "Sup Board kiralama hizmetimizden faydalanarak İzmir'de koyların ve ege denizinin tadını doruklarında yaşayın.",
  manifest: '/site.webmanifest',

  openGraph: {
    title: 'Atlas Board Paddle',
    description:
      'Atlas Board Paddle ile ihtiyacınıza en uygun, yüksek kaliteli board modellerini ve profesyonel hizmetlerimizi keşfedin.',
    url: 'www.atlasboardpaddle.com',
    siteName: 'Atlas Board Paddle',
    locale: 'tr_TR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${montserrat.variable} h-full`}
    >
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
