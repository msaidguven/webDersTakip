// /yazili-sorulari/5-sinif/matematik — bir sınıfın o dersindeki bütün yayındaki yazılılar.
import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { SITE_URL } from '@/app/src/lib/site';
import { buildSoruBankasiBreadcrumbJsonLd } from '@/app/src/lib/soruBankasiPageData';
import { getYaziliLesson, YAZILI_INDEX_PATH } from '@/app/src/lib/yazili/publicData';
import { examLabel, type ExamNo, type ExamTerm } from '@/app/src/lib/yazili/common';
import { SoruBankasiHeader, joinTr, pageInnerCls, pageShellCls } from '@/app/src/components/SoruBankasiHeader';
import { SoruBankasiNavList } from '@/app/src/components/SoruBankasiNavList';
import { ExamCountdown } from '@/app/src/components/yazili/ExamCountdown';
import { OfficialSourceNotice } from '@/app/src/components/OfficialSourceNotice';
import { usesNewCurriculum } from '@/app/src/lib/curriculumModel';
import r from '@/app/src/components/robotic/robotic.module.css';

export const revalidate = false;

interface Params {
  sinif: string;
  ders: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return [];
}

export default async function YaziliLessonPage({ params }: { params: Promise<Params> }) {
  const { sinif, ders } = await params;
  const data = await getYaziliLesson(sinif, ders);
  if (!data) notFound();

  const name = `${data.gradeName} ${data.lessonName}`;
  const total = data.exams.reduce((n, e) => n + e.questionCount, 0);

  return (
    <div className={pageShellCls}>
      <div className={pageInnerCls}>
        <script
          id="structured-data-yazili-lesson-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              buildSoruBankasiBreadcrumbJsonLd([
                { name: 'Yazılı Soruları', path: YAZILI_INDEX_PATH },
                { name, path: data.lessonPath },
              ])
            ).replace(/</g, '\\u003c'),
          }}
        />
        <SoruBankasiHeader
          crumbs={[{ name: 'Yazılı Soruları', href: YAZILI_INDEX_PATH }]}
          lessonName={data.lessonName}
          eyebrow="2026-2027 · MEB ortak yazılıya uygun"
          title={`${name} Yazılı Soruları`}
          pills={[`${data.exams.length} yazılı`, `${total} soru`, 'Cevap anahtarlı', 'Ücretsiz']}
        />

        <div className={`mt-10 grid grid-cols-1 items-start gap-6 lg:gap-x-8 ${data.otherLessons.length ? 'lg:grid-cols-[minmax(0,1fr)_350px]' : ''}`}>
          <div className="flex min-w-0 flex-col gap-8">
            <section aria-labelledby="yazililar">
              <h2 id="yazililar" className="text-base font-bold text-default">Hangi yazılıya çalışacaksın?</h2>
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {([
                  [1, 1],
                  [1, 2],
                  [2, 1],
                  [2, 2],
                ] as [ExamTerm, ExamNo][]).map(([term, examNo]) => {
                  const e = data.exams.find((item) => item.term === term && item.examNo === examNo);
                  if (e) {
                    return (
                      <li key={`${term}-${examNo}`}>
                        <Link href={e.path} className={`group flex h-full items-center gap-3 p-4 ${r.item} ${r.itemHover}`}>
                          <span className={`h-10 w-10 shrink-0 text-xs ${r.chipBox}`} aria-hidden="true">
                            {term}·{examNo}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className={`block font-semibold text-default ${r.groupHoverAccent}`}>{e.label}</span>
                            <span className="block text-sm text-muted-foreground">
                              {e.questionCount} soru{e.national ? ' · Ülke geneli sınav' : ''}
                            </span>
                            {e.examDate && <ExamCountdown examDate={e.examDate} className={`block text-xs ${r.accent}`} />}
                          </span>
                          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  }
                  return (
                    <li key={`${term}-${examNo}`}>
                      <div
                        aria-disabled="true"
                        className="flex h-full cursor-default select-none items-center gap-3 rounded-2xl border border-dashed border-[var(--edge)] p-4 opacity-55"
                      >
                        <span className={`h-10 w-10 shrink-0 text-xs ${r.chipBox}`} aria-hidden="true">
                          {term}·{examNo}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-muted-foreground">{examLabel(term, examNo)}</span>
                          <span className="block text-sm text-muted-foreground">Yakında</span>
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section aria-labelledby="yazili-hakkinda" className={`p-5 sm:p-6 ${r.panel}`}>
              <h2 id="yazili-hakkinda" className="text-base font-bold text-default">Bu dersin yazılıları hakkında</h2>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                {name} için {joinTr(data.exams.map((e) => e.label.toLocaleLowerCase('tr')))} dönemlerinde toplam {total} açık uçlu soru.
                Her sorunun cevabı var; sorular 2026-2027 MEB ortak yazılı konu-soru dağılım tablolarındaki konulara göre hazırlandı.
                Yazılı seç, soruları konu ve zorluğa göre süz ya da yapay zekâ puanlı yazılı provası çöz.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/${sinif}/${ders}`}
                  className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  {name} Konu Anlatımları
                </Link>
                <Link
                  href={`/soru-bankasi/${sinif}/${ders}`}
                  className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  {name} Soru Bankası
                </Link>
                <Link
                  href="/yillik-plan"
                  className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  Yıllık Plan
                </Link>
              </div>
            </section>

            <OfficialSourceNotice
              sources={['odsgm', usesNewCurriculum(sinif) ? 'tymm' : 'mufredat']}
              description="Bu sayfadaki yazılı soruları, MEB tarafından yayımlanan ortak yazılı konu-soru dağılım tabloları referans alınarak hazırlanmıştır."
            />
          </div>

          {data.otherLessons.length > 0 && (
            <aside className="flex flex-col gap-4 lg:sticky lg:top-24" aria-label="Diğer dersler">
              <SoruBankasiNavList
                id="diger-dersler"
                title={`${data.gradeName} diğer dersleri`}
                items={data.otherLessons.map((l) => ({
                  key: l.slug,
                  href: l.path,
                  label: l.name,
                  meta: `${l.examCount} yazılı · ${l.questionCount} soru`,
                  lessonName: l.name,
                  current: false,
                  isPage: true,
                }))}
              />
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sinif, ders } = await params;
  const data = await getYaziliLesson(sinif, ders);
  if (!data) return { title: 'Yazılı Bulunamadı' };
  const name = `${data.gradeName} ${data.lessonName}`;
  const canonicalUrl = `${SITE_URL}${data.lessonPath}`;
  const title = `${name} Yazılı Soruları (2026-2027) — 1. ve 2. Dönem, Cevap Anahtarlı`;
  const description = `${name} yazılı soruları: ${joinTr(data.exams.map((e) => e.label.toLocaleLowerCase('tr')))}. MEB ortak yazılıya uygun açık uçlu sorular ve cevap anahtarı, ücretsiz.`;
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: { title, description, url: canonicalUrl, siteName: 'Ders Takip', locale: 'tr_TR', type: 'article', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary', title, description },
  };
}
