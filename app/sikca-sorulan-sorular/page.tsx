import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faq } from '@/constants/faq';
import PageHeader from '@/components/PageHeader';
import PageSectionContainer from '@/components/PageSectionContainer';

export const metadata = {
  title: 'Sıkça Sorulan Sorular',
  description:
    'Paddle board yapması zor mu? Taşıma kapasitesi ne kadar? Can yeleği veriliyor mu? Merak ettiğiniz tüm soruların yanıtları bilgi merkezimizde.',
};

export default function FaqPage() {
  return (
    <PageSectionContainer
      bgImageProps={{
        imageClass: 'scale-105 blur-sm opacity-80',
        overlayClass: 'bg-black/60',
        quality: 50,
      }}
    >
      {/* Heading section */}
      <PageHeader
        tagline="Bilgi Merkezi"
        title="Sıkça Sorulan Sorular"
        description="Maceraya atılmadan önce aklınıza takılan tüm soruların cevapları burada."
      />

      {/* Faq Accordion*/}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 md:p-8 w-full max-4xl">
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
    </PageSectionContainer>
  );
}
