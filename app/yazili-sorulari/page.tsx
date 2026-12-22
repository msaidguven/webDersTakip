// /yazili-sorulari — yayındaki tüm yazılılar, sınıf sekmeli, ders → yazılı kartları. Üstte tarihi belli yaklaşan yazılılar.
import type { Metadata } from 'next';
import Link from '@/app/src/components/AppLink';
import { FileEdit, ArrowRight, CheckCircle2, FileText, HelpCircle } from 'lucide-react';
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
  const totalQuestions = allExams.reduce((n, e) => n + e.questionCount, 0);
  // Tarihi geçmiş olanlar da sunucuda listede; "yaklaşan" sırası tarihe göre. Geri sayım tarayıcıda.
  const dated = allExams.filter((e) => e.examDate).sort((a, b) => a.examDate!.localeCompare(b.examDate!));

  const heroStats = (
    <dl className="grid grid-cols-3 gap-2 sm:gap-3 md:min-w-[340px]" aria-label="Yazılı havuzu istatistikleri">
      <div className={`px-2.5 py-2.5 sm:px-4 sm:py-3 ${r.stat}`}>
        <dt className="flex items-center gap-1 text-[10px] font-medium leading-tight text-muted-foreground sm:gap-1.5 sm:text-[11px]">
          <FileText className={`hidden h-3.5 w-3.5 shrink-0 sm:inline ${r.accent}`} aria-hidden="true" />
          <span>Toplam Yazılı</span>
        </dt>
        <dd className={`mt-1 text-base sm:text-xl ${r.statValue}`}>
          {allExams.length.toLocaleString('tr-TR')}
        </dd>
      </div>
      <div className={`px-2.5 py-2.5 sm:px-4 sm:py-3 ${r.stat}`}>
        <dt className="flex items-center gap-1 text-[10px] font-medium leading-tight text-muted-foreground sm:gap-1.5 sm:text-[11px]">
          <HelpCircle className={`hidden h-3.5 w-3.5 shrink-0 sm:inline ${r.accent}`} aria-hidden="true" />
          <span>Toplam Soru</span>
        </dt>
        <dd className={`mt-1 text-base sm:text-xl ${r.statValue}`}>
          {totalQuestions.toLocaleString('tr-TR')}
        </dd>
      </div>
      <div className={`px-2.5 py-2.5 sm:px-4 sm:py-3 ${r.stat}`}>
        <dt className="flex items-center gap-1 text-[10px] font-medium leading-tight text-muted-foreground sm:gap-1.5 sm:text-[11px]">
          <CheckCircle2 className={`hidden h-3.5 w-3.5 shrink-0 sm:inline ${r.accent}`} aria-hidden="true" />
          <span>Cevap Anahtarı</span>
        </dt>
        <dd className={`mt-1 text-base sm:text-xl ${r.statValue}`}>
          {totalQuestions > 0 ? '%100' : '—'}
        </dd>
      </div>
    </dl>
  );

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
          eyebrow="2026-2027 · MEB müfredatına uygun"
          title="Yazılıya Hazırlık Merkezi"
          intro="Sınıfını ve dersini seç, yazılı sorularını çözerek sınavlara hazırlan."
          pills={['Açık uçlu sorular', 'Cevap anahtarlı', 'Ücretsiz']}
          aside={heroStats}
        />

        {dated.length > 0 && (
          <section aria-labelledby="yaklasan" className={`mt-5 p-4 sm:mt-6 sm:p-5 ${r.panel}`}>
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

        {/* Öğretmenler için sade sınav hazırlama yönlendirmesi — öğrenci akışının altında */}
        <section
          aria-labelledby="ogretmen-sinav-hazirlama"
          className={`mt-8 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6 ${r.panel}`}
        >
          <div className="flex items-start gap-3.5">
            <span className={`mt-0.5 h-10 w-10 shrink-0 ${r.chipBox}`} aria-hidden="true">
              <FileEdit className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <div>
              <p className={r.label}>Öğretmenler İçin</p>
              <h2 id="ogretmen-sinav-hazirlama" className="mt-0.5 text-base font-bold text-default sm:text-lg">
                Öğretmenler İçin Sınav Hazırlama
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm text-muted-foreground">
                Soru havuzundan istediğiniz soruları seçerek kendi yazılı sınavınızı hazırlayın.
              </p>
            </div>
          </div>
          <Link
            href="/ogretmen/yazili"
            className={`inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold sm:w-auto ${r.btnGhost} ${r.btnText}`}
          >
            <span>Yazılı Sınavı Hazırla</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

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
