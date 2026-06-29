import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { whatsappUrl } from '@/constants/contacts';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-10">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg-2.jpg"
          alt="Atlas Board Paddle"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality="85"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center gap-7 text-white px-4">
        <svg className="w-30 h-30 md:w-50 md:h-50 fill-white">
          <use href="/svgs/sprite.svg#logo"></use>
        </svg>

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

        <Button
          asChild
          size="lg"
          variant="outline"
          className="rounded-full border-2 border-white bg-transparent px-10 py-6 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black"
        >
          <Link href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            Hemen Kirala
          </Link>
        </Button>
      </div>
    </section>
  );
}
