import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { StaticPageLayout } from '@/app/src/components/StaticPageLayout';

export const metadata: Metadata = {
  title: 'Sayfa Bulunamadı',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div data-no-ads="true">
      <StaticPageLayout title="Sayfa Bulunamadı">
        <p>Aradığınız sayfa kaldırılmış, taşınmış ya da hiç var olmamış olabilir.</p>
        <p>
          <Link href="/">Ana sayfaya</Link> dönüp aradığınız sınıf veya dersi oradan bulabilirsiniz.
        </p>
      </StaticPageLayout>
    </div>
  );
}
