import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ComingSoon({ pageName }: { pageName: string }) {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg-2.jpg"
          alt="Atlas Board Paddle"
          fill
          priority
          className="object-cover object-center scale-105 blur-md"
          quality={60}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center text-white px-4 max-w-xl">
        <span className="text-xs font-semibold tracking-[0.3em] uppercase text-white/60 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
          {pageName}
        </span>

        <h1 className="mt-8 font-playfair text-4xl md:text-6xl font-bold uppercase tracking-wider drop-shadow-lg">
          Çok Yakında
        </h1>

        <div className="w-16 h-0.5 bg-white/30 my-6 rounded-full" />

        <p className="text-base md:text-lg font-light text-white/80 leading-relaxed text-balance drop-shadow-md">
          Sizler için harika bir deneyim hazırlıyoruz. En kısa sürede kürekleri
          kapıp buraları keşfedeceğiz.
        </p>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="mt-10 rounded-full border border-white/20 bg-white/5 px-8 py-6 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black cursor-pointer group"
        >
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Anasayfaya Dön
          </Link>
        </Button>
      </div>
    </section>
  );
}
