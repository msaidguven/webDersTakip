// app/soru-bankasi/page.tsx
// /soru-bankasi hiyerarşisinin kökü — sınıfları listeler, buradan [sinif]/page.tsx'e (dersler)
// iniliyor. Anasayfadaki "Soru Bankası" kısayolları artık doğrudan bir sınıfa değil buraya
// linkleniyor (kullanıcının 2026-09-06 isteği).
import type { Metadata } from 'next';
import Link from 'next/link';
import { GradeMetalCard } from '@/app/src/components/GradeMetalCard';
import { SITE_URL } from '@/app/src/lib/site';
import { getSoruBankasiGradesIndexData, buildSoruBankasiIndexPath, buildSoruBankasiGradePath, buildSoruBankasiBreadcrumbJsonLd } from '@/app/src/lib/soruBankasiPageData';
import { getGradeDescription, formatGradeRange } from '@/app/src/lib/homeMapping';
import { SoruBankasiAbout, SoruBankasiHeader, pageInnerCls, pageShellCls } from '@/app/src/components/SoruBankasiHeader';
import { SoruBankasiStudentGuard } from './SoruBankasiStudentGuard';
import r from '../src/components/robotic/robotic.module.css';

// Taslak/admin önizlemesi göstermiyor (public + is_active filtreli), bu yüzden ISR ile
// cache'lenebiliyor — bkz. [sinif]/page.tsx'teki aynı desen.
// 2026-10-02 günlük fallback'a inmişti (Vercel aktif CPU sınırı aşılıyordu — saatlik yenileme botlar
// dolaştıkça aynı sayfayı günde 24 kez baştan üretiyordu). İçerik/soru değişince sayfa zaten
// anında yenileniyor (bkz. app/src/lib/topicPageRevalidation.ts); bu süre yalnızca tarihe bağlı
// bilgiler (ör. müfredat haftası) için üst sınır. Segment config literal olmak zorunda.
// 7 gün (2026-10-04, Vercel Fluid Active CPU sınırı aşıldı): içerik yayını/soru onayı ilgili sayfayı
// zaten anında yeniler (revalidatePath); tüm sayfalar pazartesi 03:00 TR'de (yeni müfredat haftası)
// toplu yenilenir — bkz. app/src/lib/scheduledCacheRefresh.ts.
export const revalidate = false;

export default async function SoruBankasiIndexPage() {
  const data = await getSoruBankasiGradesIndexData();
  const path = buildSoruBankasiIndexPath();

  const gradeRange = formatGradeRange(data.grades.map((g) => g.level));
  const withQuestions = data.grades.filter((g) => g.questionCount > 0);
  const questionCount = withQuestions.reduce((n, g) => n + g.questionCount, 0);

  // 2026-10-03 yenilemesi (soru bankası sayfalarının ortak dili). Sınıf kartında soru yoksa
  // açıklama (getGradeDescription) gösterilir.
  return (
    <div className={pageShellCls}>
      <div className={pageInnerCls}>
        <script
          id="structured-data-soru-bankasi-index-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildSoruBankasiBreadcrumbJsonLd([{ name: 'Soru Bankası', path }])).replace(/</g, '\\u003c'),
          }}
        />

        <SoruBankasiHeader
          crumbs={[]}
          eyebrow="Ders Takip · MEB müfredatına uygun"
          title="Soru Bankası"
          pills={[`${withQuestions.length} sınıf`, `${questionCount} soru`, 'Cevap anahtarlı', 'Ücretsiz']}
        />

        <SoruBankasiStudentGuard>
          <section aria-labelledby="sinifini-sec" className="mt-6 sm:mt-10">
            <h2 id="sinifini-sec" className={`text-xl font-bold tracking-tight text-default uppercase sm:text-2xl ${r.display}`}>Sınıfını seç</h2>
            {data.grades.length ? (
              <div className="mt-4 flex flex-col gap-8">
                {[
                  { label: 'Ortaokul', items: data.grades.filter((g) => g.level <= 8) },
                  { label: 'Lise', items: data.grades.filter((g) => g.level > 8) },
                ].map(({ label, items }) =>
                  items.length === 0 ? null : (
                    <div key={label} className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <h3 className={`shrink-0 rounded-full border ${r.neonBorder} bg-background/80 px-3 py-1 text-xs font-bold tracking-wide ${r.accent}`}>
                          {label}
                        </h3>
                        <span className={`h-px flex-1 ${r.tint}`} aria-hidden="true" />
                      </div>
                      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                        {items.map((grade) => (
                          <li key={grade.slug}>
                            <GradeMetalCard href={buildSoruBankasiGradePath(grade.slug)} level={grade.level} title={grade.name}>
                              {grade.questionCount > 0 ? `${grade.questionCount.toLocaleString('tr-TR')} soru` : getGradeDescription(grade.level)}
                            </GradeMetalCard>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                )}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">Henüz sınıf eklenmemiş.</p>
            )}
          </section>

          <SoruBankasiAbout text={`${gradeRange || 'Tüm sınıflar'} için ünite ve konulara ayrılmış, cevap anahtarlı ve açıklamalı sorular. Sınıfını seç; dersler, üniteler ve konular üzerinden istediğin soruya ulaş ya da kendini kısa testlerle dene.`}>
            <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
              Ders Takip soru bankasında çoktan seçmeli, boşluk doldurma, doğru/yanlış ve eşleştirme türlerinde binlerce
              kazanım odaklı soru yer alır. Soruları üye olmadan cevap anahtarı ve açıklamalarıyla inceleyebilir,
              ücretsiz üyelikle yanlış yaptığınız soruları aralıklı tekrar sisteminde takip edebilirsiniz.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/yazili-sorulari"
                className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
              >
                Yazılı Soruları
              </Link>
              <Link
                href="/yillik-plan"
                className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
              >
                Haftalık Yıllık Plan
              </Link>
              <Link
                href="/ders-takip-cizelgesi"
                className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
              >
                Ders Takip Çizelgesi
              </Link>
            </div>
          </SoruBankasiAbout>
        </SoruBankasiStudentGuard>
      </div>
    </div>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSoruBankasiGradesIndexData();
  const path = buildSoruBankasiIndexPath();
  const canonicalUrl = `${SITE_URL}${path}`;
  const gradeNames = data.grades.map((g) => g.name).join(', ');
  const title = 'Soru Bankası - Tüm Sınıflar';
  const description = gradeNames
    ? `${gradeNames} için cevap anahtarlı, ücretsiz soru bankaları.`
    : 'Tüm sınıflar için cevap anahtarlı, ücretsiz soru bankaları.';

  return {
    title,
    description,
    robots: {
      index: data.hasQuestions,
      follow: data.hasQuestions,
      googleBot: { index: data.hasQuestions, follow: data.hasQuestions, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
    },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Ders Takip',
      locale: 'tr_TR',
      type: 'article',
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary', title, description },
  };
}
