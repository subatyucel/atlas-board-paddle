import PageHeader from '@/components/PageHeader';
import PageSectionContainer from '@/components/PageSectionContainer';
import CtaButton from '@/components/ui/cta-button';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <PageSectionContainer
      bgImageProps={{
        imageClass: 'scale-105 blur-sm opacity-80',
        overlayClass: 'bg-black/60',
        quality: 50,
      }}
    >
      <PageHeader
        tagline="Bulunamadı"
        title="Sayfa Bulunamadı"
        description="Aradığınız sayfa kaldırılmış veya hatalı bir linke tıkladınız."
      />

      <CtaButton href="/" target="_self">
        <ArrowLeft />
        Ana Sayfaya Dön
      </CtaButton>
    </PageSectionContainer>
  );
}
