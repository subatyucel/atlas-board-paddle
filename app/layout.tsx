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
    default: "Atlas Board Paddle | İzmir'de Sup Board Kirala",
    template: '%s | Atlas Board Paddle',
  },
  description:
    "Sup Board kiralama hizmetimizden faydalanarak İzmir'de koyların ve ege denizinin tadını doruklarında yaşayın.",
  keywords: [
    'paddle board kiralama',
    'izmir sup kiralama',
    'şişme sörf tahtası',
    'urla paddle board',
    'çeşme sup',
    'foça sup board kirala',
    'izmir board kiralama',
    'atlas board paddle',
    'eggory 335',
  ],
  authors: [{ name: 'Atlas Board Team' }],
  creator: 'Atlas Board',
  manifest: '/site.webmanifest',

  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },

  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'www.atlasboardpaddle.com',
    title: "Atlas Board Paddle | İzmir'de Sup Board Kirala",
    description:
      'Atlas Board Paddle ile ihtiyacınıza en uygun, yüksek kaliteli board modellerini ve profesyonel hizmetlerimizi keşfedin.',
    siteName: 'Atlas Board Paddle',
    images: [
      {
        url: '/images/opengraph.png',
        width: 1200,
        height: 630,
        alt: 'Atlas Board Paddle İzmir',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: "Atlas Board Paddle | İzmir'de SUP Board Kirala",
    description:
      "Sup Board kiralama hizmetimizden faydalanarak İzmir'de koyların ve ege denizinin tadını doruklarında yaşayın.",
    images: ['/images/opengraph.png'],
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
