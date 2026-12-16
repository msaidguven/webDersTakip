import './studio.css';
import { redirect } from 'next/navigation';
import { getStudioAdminSession } from './auth/studioAdminAuth';
import { StudioApp } from './components/StudioApp';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Ders Takip AI Video Studio',
  description: 'Ders Takip Yapay Zekâ Destekli Animasyonlu Video Ders Üretim Stüdyosu',
};

export default async function StudioPage() {
  const session = await getStudioAdminSession();
  if (!session.authenticated) {
    redirect('/login?redirectTo=/studio');
  }
  if (!session.isAdmin) {
    redirect('/');
  }

  return <StudioApp />;
}
