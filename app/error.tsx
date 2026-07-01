'use client';

import PageHeader from '@/components/PageHeader';
import PageSectionContainer from '@/components/PageSectionContainer';
import CtaButton from '@/components/ui/cta-button';
import { ArrowLeft } from 'lucide-react';

export default function Error() {
  return (
    <PageSectionContainer
      bgImageProps={{
        imageClass: 'scale-105 blur-sm opacity-80',
        overlayClass: 'bg-black/60',
        quality: 50,
      }}
    >
      <PageHeader
        tagline="Hata"
        title="Eyvah, Bir Terslik Var!"
        description="Sayfayı yüklerken beklenmedik bir dalgayla karşılaştık. Lütfen birazdan tekrar deneyin."
      />

      <div className="flex flex-col gap-4">
        <CtaButton href="/" target="_self">
          <ArrowLeft />
          Ana Sayfaya Dön
        </CtaButton>
      </div>
    </PageSectionContainer>
  );
}
