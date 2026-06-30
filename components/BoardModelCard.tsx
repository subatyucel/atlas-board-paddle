import { CheckCircle2, Gauge, Ruler, ShieldCheck, Weight } from 'lucide-react';
import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { whatsappUrl } from '@/constants/contacts';
import SpecItem from './ui/spec-item';

interface BoardModelProps {
  id: string;
  name: string;
  description: string;
  image: string;
  specs: {
    dimensions: string;
    capacity: string;
    pressure: string;
    material: string;
  };
  features: string[];
}

export default function BoardModelCard({ board }: { board: BoardModelProps }) {
  return (
    <div className="flex flex-col lg:flex-row overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
      {/* Left side board img */}
      <div className="relative w-full lg:w-2/5 h-80 lg:h-auto bg-white/5 flex items-center justify-center p-8">
        <Image
          src={board.image}
          alt={board.name}
          fill
          className="object-contain p-4 drop-shadow-2xl"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>

      {/* Right side details */}
      <div className="flex w-full lg:w-3/5 flex-col p-8 md:p-12">
        <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-wide text-white">
          {board.name}
        </h2>
        <p className="mt-4 text-white/70 font-light leading-relaxed text-balance">
          {board.description}
        </p>

        {/* Technical features */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <SpecItem
            icon={<Ruler className="h-6 w-6 text-cyan-400" />}
            label="Ölçüler"
            value={board.specs.dimensions}
          />

          <SpecItem
            icon={<Weight className="h-6 w-6 text-cyan-400" />}
            label="Kapasite"
            value={board.specs.capacity}
          />

          <SpecItem
            icon={<Gauge className="h-6 w-6 text-cyan-400" />}
            label="Basınç"
            value={board.specs.pressure}
          />

          <SpecItem
            icon={<ShieldCheck className="h-6 w-6 text-cyan-400" />}
            label="Malzeme"
            value={board.specs.material}
          />
        </div>

        {/* why this model */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4">
            Neden Bu Model?
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {board.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm font-light text-white/80"
              >
                <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/*Cta */}
        <div className="mt-10">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold tracking-widest px-8"
          >
            <Link
              href={whatsappUrl(
                `Merhaba, ${board.name} modelini kiralamak istiyorum. Bilgi alabilir miyim?`,
              )}
              target="_blank"
            >
              BU MODELİ KİRALA
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
