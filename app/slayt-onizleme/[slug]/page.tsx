import { notFound } from 'next/navigation';
import CustomSlideDeckPlayer from '@/app/src/slide-preview/components/CustomSlideDeckPlayer';
import { findTopicSlidePreviewBySlug } from '@/app/src/slide-preview/topicSlideRegistry';

export default async function SlaytOnizlemePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = findTopicSlidePreviewBySlug(slug);
  if (!meta) notFound();

  return <CustomSlideDeckPlayer meta={meta} />;
}
