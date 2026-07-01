import BoardModelCard from '@/components/BoardModelCard';
import PageHeader from '@/components/PageHeader';
import PageSectionContainer from '@/components/PageSectionContainer';
import { MODELS } from '@/constants/models';

export default function ModelsPage() {
  return (
    <PageSectionContainer
      bgImageProps={{
        imageClass: 'scale-105 blur-sm opacity-80',
        overlayClass: 'bg-black/60',
        quality: 50,
      }}
    >
      <PageHeader
        tagline="Ekipmanlarımız"
        title="Board Modelleri"
        description=" Her seviyeye ve maceraya uygun yüksek kaliteli ve güvenli paddle board seçeneklerimizle tanışın."
        // className="mb-16"
      />

      {/* Board Cards */}
      <div className="flex flex-col gap-12">
        {MODELS.map((board) => (
          <BoardModelCard key={board.id} board={board} />
        ))}
      </div>
    </PageSectionContainer>
  );
}
