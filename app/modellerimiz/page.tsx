import BgImage from '@/components/BgImage';
import BoardModelCard from '@/components/BoardModelCard';
import { MODELS } from '@/constants/models';

export default function ModelsPage() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center overflow-hidden pt-32 pb-24">
      <BgImage
        imageClass="scale-105 blur-sm opacity-80"
        overlayClass="bg-black/60"
        quality={50}
      />

      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col gap-4 text-center mb-16">
          <span className="text-sm font-semibold tracking-[0.3em] uppercase text-white/60">
            Ekipmanlarımız
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wider drop-shadow-lg text-white">
            Board Modelleri
          </h1>
          <p className="text-lg font-light text-white/70 leading-relaxed text-balance mt-2 max-w-2xl mx-auto">
            Her seviyeye ve maceraya uygun, yüksek kaliteli ve güvenli paddle
            board seçeneklerimizle tanışın.
          </p>
        </div>

        {/* Board Cards */}
        <div className="flex flex-col gap-12">
          {MODELS.map((board) => (
            <BoardModelCard key={board.id} board={board} />
          ))}
        </div>
      </div>
    </section>
  );
}
