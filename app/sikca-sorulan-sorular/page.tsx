import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import BgImage from '@/components/ui/background-image';
import { faq } from '@/constants/faq';

export default function FaqPage() {
  return (
    <section className="relative flex min-h-screen w-full items-start justify-center overflow-hidden pt-32 pb-24">
      <BgImage
        imageClass="scale-105 blur-sm opacity-70 blur-[8px]"
        overlayClass="bg-black/60"
        quality={50}
      />

      <div className="relative z-10 container mx-auto px-4 max-w-5xl  md:py-24 ">
        {/* Heading section */}
        <div className="flex flex-col gap-4 text-center mb-12">
          <span className="text-sm font-semibold tracking-[0.3em] uppercase text-white/60">
            Bilgi Merkezi
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold uppercase tracking-wider drop-shadow-lg text-white">
            Sıkça Sorulan Sorular
          </h1>
          <p className="text-lg font-light text-white/80 leading-relaxed text-balance mt-2">
            Maceraya atılmadan önce aklınıza takılan tüm soruların cevapları
            burada.
          </p>
        </div>

        {/* Faq Accordion*/}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 md:p-8">
          <Accordion type="single" collapsible className="w-full text-white">
            {faq.map((faq, index) => {
              return (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-white/10 border-b last:border-0"
                >
                  <AccordionTrigger className="text-left font-medium text-base md:text-lg hover:text-white/80 cursor-pointer transition-colors py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/80 font-light text-sm md:text-base leading-relaxed pb-6 text-balance">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
