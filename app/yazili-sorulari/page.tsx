// /yazili-sorulari — yayındaki tüm yazılılar, sınıf sekmeli, ders → yazılı kartları. Üstte tarihi belli yaklaşan yazılılar.
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/app/src/lib/site';
import { buildSoruBankasiBreadcrumbJsonLd } from '@/app/src/lib/soruBankasiPageData';
import { getYaziliIndex, YAZILI_INDEX_PATH } from '@/app/src/lib/yazili/publicData';
import { SoruBankasiAbout, SoruBankasiHeader, pageInnerCls, pageShellCls } from '@/app/src/components/SoruBankasiHeader';
import { ExamCountdown } from '@/app/src/components/yazili/ExamCountdown';
import { YaziliIndexClient } from '@/app/src/components/yazili/YaziliIndexClient';
import { OfficialSourceNotice } from '@/app/src/components/OfficialSourceNotice';
import r from '@/app/src/components/robotic/robotic.module.css';

export const revalidate = false;

export default async function YaziliIndexPage() {
  const grades = await getYaziliIndex();
  const allExams = grades.flatMap((g) => g.lessons.flatMap((l) => l.exams.map((e) => ({ ...e, gradeName: g.name, lessonName: l.name }))));
  // Tarihi geçmiş olanlar da sunucuda listede; "yaklaşan" sırası tarihe göre. Geri sayım tarayıcıda.
  const dated = allExams.filter((e) => e.examDate).sort((a, b) => a.examDate!.localeCompare(b.examDate!));

  return (
    <div className={pageShellCls}>
      <div className={pageInnerCls}>
        <script
          id="structured-data-yazili-index-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildSoruBankasiBreadcrumbJsonLd([{ name: 'Yazılı Soruları', path: YAZILI_INDEX_PATH }])).replace(/</g, '\\u003c'),
          }}
        />
        <SoruBankasiHeader
          crumbs={[]}
          eyebrow="2026-2027 · MEB ortak yazılıya uygun"
          title="Yazılı Soruları"
          pills={[`${allExams.length} yazılı`, `${allExams.reduce((n, e) => n + e.questionCount, 0)} soru`, 'Cevap anahtarlı', 'Ücretsiz']}
        />

        {dated.length > 0 && (
          <section aria-labelledby="yaklasan" className={`mt-5 p-4 sm:mt-8 sm:p-6 ${r.panel}`}>
            <h2 id="yaklasan" className={r.label}>Tarihi belli yazılılar</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {dated.map((e) => (
                <li key={e.id}>
                  <Link href={e.path} className={`flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 p-3 active:scale-[0.99] ${r.item} ${r.itemHover}`}>
                    <span className="font-semibold text-default">{e.gradeName} {e.lessonName} · {e.label}</span>
                    <ExamCountdown examDate={e.examDate!} className={`text-sm ${r.accent}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <YaziliIndexClient grades={grades} />

        {/* Açıklama listelerin altında (soru bankası sayfalarıyla aynı düzen): telefonda sınıf listesine ulaşmak için kaydırmak gerekmesin. */}
        <SoruBankasiAbout text="Sınıfa ve derse göre 1. ve 2. dönem yazılı soruları. Sorular MEB'in konu-soru dağılım tablolarındaki konulara göre hazırlandı; her sorunun cevabı var.">
          <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
            Yazılıya hazırlanırken önce eksik olduğunuz konuların anlatımlarını gözden geçirip ardından açık uçlu
            örnek soruları kâğıda yazarak çözmeniz gerçek sınav performansınızı artırır. Öğretmenler, ilgili yazılı
            sayfasındaki soru havuzundan seçim yaparak kendi sınav kâğıtlarını PDF veya Word biçiminde oluşturabilir.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/soru-bankasi"
              className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
            >
              Soru Bankası
            </Link>
            <Link
              href="/yillik-plan"
              className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
            >
              Haftalık Yıllık Plan
            </Link>
            <Link
              href="/takdir-tesekkur-hesaplama"
              className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
            >
              Takdir / Teşekkür Hesaplama
            </Link>
          </div>
        </SoruBankasiAbout>
        <OfficialSourceNotice
          sources={['odsgm', 'tymm']}
          description="Bu sayfadaki yazılı soruları, MEB tarafından yayımlanan ortak yazılı konu-soru dağılım tabloları referans alınarak hazırlanmıştır."
          className="mt-4"
        />
      </div>
    </div>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const grades = await getYaziliIndex();
  const canonicalUrl = `${SITE_URL}${YAZILI_INDEX_PATH}`;
  const title = 'Yazılı Soruları 2026-2027 — 1. ve 2. Dönem, Cevap Anahtarlı';
  const description = 'Ortaokul yazılı soruları: sınıf ve derse göre 1. dönem 1. ve 2. yazılı, tüm dersler, MEB ortak yazılı konu-soru dağılımına uygun, cevap anahtarıyla.';
  const hasContent = grades.length > 0;
  return {
    title,
    description,
    robots: { index: hasContent, follow: true },
    alternates: { canonical: canonicalUrl },
    openGraph: { title, description, url: canonicalUrl, siteName: 'Ders Takip', locale: 'tr_TR', type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary', title, description },
  };
}
