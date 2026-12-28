// app/soru-bankasi/page.tsx
// /soru-bankasi hiyerarşisinin kökü — sınıfları, derslere hızlı erişimi, her sınıf için
// günün sorusunu, bu haftanın kazanım testlerini ve yeni sorular eklenen konuları sunar.
// Giriş yapmış öğrenci SoruBankasiStudentGuard ile doğrudan kendi sınıfına yönlendirilir;
// misafir, öğretmen ve arama motoru botları ise tam ISR vitrinini görür.
import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { SITE_URL } from '@/app/src/lib/site';
import { getSoruBankasiGradesIndexData, buildSoruBankasiIndexPath, buildSoruBankasiBreadcrumbJsonLd } from '@/app/src/lib/soruBankasiPageData';
import { getSoruBankasiHubData } from '@/app/src/lib/soruBankasiHubData';
import { formatGradeRange } from '@/app/src/lib/homeMapping';
import { SoruBankasiAbout, SoruBankasiHeader, pageInnerCls, pageShellCls } from '@/app/src/components/SoruBankasiHeader';
import { SoruBankasiHubClient } from '@/app/src/components/SoruBankasiHubClient';
import { SoruBankasiStudentGuard } from './SoruBankasiStudentGuard';
import r from '../src/components/robotic/robotic.module.css';

// 7 gün / olay tabanlı ISR: kullanıcı onayı olmadan ASLA 3600 (1 saat) vb. kısa süreye düşürülmez
// (AGENTS.md kural 11). İçerik yayını/soru onayı ilgili sayfayı anında yeniler; pazartesi 00:01 TR'de
// weekly-cache-refresh + warmupCriticalPages çalışır.
export const revalidate = false;

const FAQ_ITEMS = [
  {
    q: 'Ders Takip soru bankasındaki sorular ücretsiz mi?',
    a: 'Evet. Tüm sınıflardaki çoktan seçmeli, boşluk doldurma, doğru/yanlış ve eşleştirme soruları üye olmadan da ücretsiz çözülebilir ve cevap anahtarlarıyla incelenebilir.',
  },
  {
    q: 'Sorular MEB müfredatına ve haftalık plana uygun mu?',
    a: 'Evet. Sorular sınıf, ders, ünite ve kazanım konularına göre düzenlenir; ayrıca bu haftanın kazanım testleri bölümünden okulda işlenen güncel konulara doğrudan ulaşabilirsiniz.',
  },
  {
    q: 'Yanlış yaptığım soruları nasıl tekrar edebilirim?',
    a: 'Ücretsiz üye girişi yaptığınızda yanlış çözdüğünüz sorular otomatik olarak aralıklı tekrar sistemine eklenir ve düzenli aralıklarla karşınıza çıkar.',
  },
];

export default async function SoruBankasiIndexPage() {
  const hubData = await getSoruBankasiHubData();
  const path = buildSoruBankasiIndexPath();

  const gradeRange = formatGradeRange(hubData.grades.map((g) => g.level));
  const questionCount = hubData.totalQuestions;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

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
        <script
          id="structured-data-soru-bankasi-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <SoruBankasiHeader
          crumbs={[]}
          eyebrow="Ders Takip · MEB müfredatına uygun"
          title="Soru Bankası"
          pills={[
            `${hubData.grades.length} sınıf`,
            `${questionCount.toLocaleString('tr-TR')} soru`,
            'Cevap anahtarlı',
            'Ücretsiz',
          ]}
        />

        <SoruBankasiStudentGuard>
          <SoruBankasiHubClient data={hubData} />

          <SoruBankasiAbout
            text={`${gradeRange || 'Tüm sınıflar'} için ünite ve konulara ayrılmış, cevap anahtarlı ve açıklamalı online testler. Sınıfını seç; dersler, bu haftanın kazanım testleri ve yeni eklenen sorular üzerinden istediğin teste ulaş.`}
          >
            <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
              Ders Takip soru bankasında çoktan seçmeli, boşluk doldurma, doğru/yanlış ve eşleştirme türlerinde binlerce
              kazanım odaklı soru yer alır. Soruları üye olmadan cevap anahtarı ve açıklamalarıyla inceleyebilir,
              ücretsiz üyelikle yanlış yaptığınız soruları aralıklı tekrar sisteminde takip edebilirsiniz.
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {FAQ_ITEMS.map((item) => (
                <div key={item.q} className={`rounded-xl p-3.5 ${r.item}`}>
                  <dt className="text-xs font-bold text-default sm:text-sm">{item.q}</dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.a}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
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
  const gradeNames = data.grades.filter((g) => g.questionCount > 0).map((g) => g.name).join(', ');
  const title = 'Soru Bankası - Tüm Sınıflar | Cevap Anahtarlı Konu Testleri';
  const description = gradeNames
    ? `${gradeNames} için MEB müfredatına uygun, cevap anahtarlı, günün sorusu ve haftalık kazanım testleriyle ücretsiz online soru bankası.`
    : 'Tüm sınıflar için cevap anahtarlı, ücretsiz online soru bankası ve konu testleri.';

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
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary', title, description },
  };
}
