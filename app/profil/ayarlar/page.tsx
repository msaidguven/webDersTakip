import { redirect } from 'next/navigation';

const SECTION_MAP: Record<string, string> = {
  hesap: 'bilgiler',
  okul: 'okul',
  tercihler: 'tercihler',
  bildirimler: 'tercihler',
  guvenlik: 'guvenlik',
};

export default async function AyarlarPage({
  searchParams,
}: {
  searchParams: Promise<{ bolum?: string }>;
}) {
  const { bolum } = await searchParams;
  const target = (bolum && SECTION_MAP[bolum]) || 'bilgiler';
  redirect(`/profil?sekme=${target}`);
}
