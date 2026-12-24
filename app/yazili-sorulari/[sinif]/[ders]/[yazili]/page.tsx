// /yazili-sorulari/5-sinif/matematik/1-donem-1-yazili — bir yazılının konu konu klasik soruları, cevap
// anahtarıyla (bkz. docs/yazili-sorulari-plani.md). Sorular herkese açık; cevaplar
// <details> içinde (JS'siz çalışır, arama motoru da okur). Sorusu olmayan yazılı 404 (ince sayfa üretmeyelim).
// 2026-11-01 sadeleştirme (kullanıcı): öğrenci alanı tek panel, YaziliStudy — 1) konu seç, 2) yazılı provası çöz |
// soruları gör (filtre: konu + zorluk). Prova/havuz sekmeleri, konu sekmeleri ve hazır deneme kağıtları kaldırıldı.
// En altta kapalı "Öğretmenler için" (MEB senaryo tablosu, PDF, yazılı hazırla; öğretmene kendiliğinden açılır).
import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SITE_URL } from '@/app/src/lib/site';
import { renderPlainTextMath } from '@/app/src/lib/topicContentV11';
import { buildSoruBankasiBreadcrumbJsonLd } from '@/app/src/lib/soruBankasiPageData';
import { getYaziliExam, getYaziliLesson, YAZILI_INDEX_PATH } from '@/app/src/lib/yazili/publicData';
import { difficultyBand } from '@/app/src/lib/yazili/papers';
import { SoruBankasiHeader, joinTr, pageInnerCls, pageShellCls } from '@/app/src/components/SoruBankasiHeader';
import { SoruBankasiNavList } from '@/app/src/components/SoruBankasiNavList';
import { ExamCountdown } from '@/app/src/components/yazili/ExamCountdown';
import { YaziliSvg } from '@/app/src/components/yazili/YaziliSvg';
import { YaziliStudy, YAZILI_LIST_CLASS, type StudyQuestionItem } from '@/app/src/components/yazili/YaziliStudy';
import { HideForTeacher, YaziliTeacherSection } from '@/app/src/components/yazili/YaziliTeacherSection';
import { YaziliAdminEditProvider, YaziliEditButton } from '@/app/src/components/yazili/YaziliAdminEdit';
import { YaziliPaperPickerProvider, YaziliPickButton, YaziliSidebarSelectedCard } from '@/app/src/components/yazili/YaziliPaperPickerContext';
import { OfficialSourceNotice } from '@/app/src/components/OfficialSourceNotice';
import { usesNewCurriculum } from '@/app/src/lib/curriculumModel';
import r from '@/app/src/components/robotic/robotic.module.css';
import y from '@/app/src/components/yazili/yazili.module.css';

// Soru eklenince/yazılı yayınlanınca sayfa anında yenilenir (revalidatePath); süre üst sınır.
export const revalidate = false;

interface Params {
  sinif: string;
  ders: string;
  yazili: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return [];
}

function MathHtml({ text, className }: { text: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: renderPlainTextMath(text) }} />;
}

export default async function YaziliExamPage({ params }: { params: Promise<Params> }) {
  const { sinif, ders, yazili } = await params;
  const [data, lessonData] = await Promise.all([getYaziliExam(sinif, ders, yazili), getYaziliLesson(sinif, ders)]);
  if (!data || !data.exam.questionCount) notFound();

  const { exam, topics, scenarios, scenarioCount } = data;
  // Üst sayfa: o sınıfın bu dersi (dersin tüm yazılıları).
  const lessonHubName = `${data.gradeName} ${data.lessonName}`;
  const lessonHubPath = lessonData?.lessonPath ?? YAZILI_INDEX_PATH;
  const title = `${data.gradeName} ${data.lessonName} ${exam.label} Soruları`;
  const topicNames = topics.filter((t) => t.inScope !== false && t.questions.length).map((t) => t.title);
  const intro =
    `${data.gradeName} ${data.lessonName} ${exam.label.toLocaleLowerCase('tr')} için ${joinTr(topicNames)} konularından ` +
    `${exam.questionCount} açık uçlu soru. Her sorunun cevabı var; sorular 2026-2027 MEB ortak yazılı ` +
    (exam.national ? 'sınavının kapsamına göre hazırlandı.' : 'konu-soru dağılım tablosundaki öğrenme çıktılarına göre hazırlandı.');

  // Öğrenci ve öğretmen alanı: konu başına soru listesi sunucuda çizilir (SEO), ünite/konu süzme ve
  // öğretmen soru seçimi istemcide (YaziliStudy + YaziliPaperPickerProvider).
  const shownTopics = topics.filter((t) => t.questions.length);
  const studyTopics = shownTopics.map((t) => ({
    id: t.id,
    title: t.title,
    unitTitle: t.unitTitle,
    count: t.questions.length,
    loCodes: t.loCodes,
    inScope: t.inScope !== false,
    bandCounts: {
      kolay: t.questions.filter((q) => difficultyBand(q.difficulty) === 'kolay').length,
      orta: t.questions.filter((q) => difficultyBand(q.difficulty) === 'orta').length,
      zor: t.questions.filter((q) => difficultyBand(q.difficulty) === 'zor').length,
    },
  }));
  const questionSummaries = shownTopics.flatMap((t) =>
    t.questions.map((q) => ({ id: q.id, text: q.text, topicTitle: t.title }))
  );
  const defaultPaperTitle = `${data.gradeName} ${data.lessonName} Dersi ${exam.label} Sınavı`;
  const questionItems: StudyQuestionItem[] = shownTopics.flatMap((t) =>
    t.questions.map((q, qi) => {
      const n = qi + 1;
      const band = difficultyBand(q.difficulty);
      const svg = q.svgContent ? <YaziliSvg svgContent={q.svgContent} /> : null;
      return {
        id: q.id,
        topicId: t.id,
        band,
        node: (
          <div className={`rounded-2xl p-4 sm:p-5 ${r.item}`}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.unitTitle ? `${t.unitTitle} · ${t.title}` : t.title}
              </span>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-start gap-3 sm:min-w-0 sm:flex-1">
                <span className={`h-8 w-8 shrink-0 text-sm ${r.chipBox} ${y.poolNum}`} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  {q.svgPosition === 'above' && svg}
                  <p className="leading-relaxed text-default"><span className="sr-only">Soru {n}: </span><MathHtml text={q.text} /></p>
                  {q.svgPosition === 'below' && svg}
                  <details className="group mt-3">
                    <summary className={`cursor-pointer select-none text-sm font-semibold ${r.accent}`}>Cevabı göster</summary>
                    <div className="mt-2 flex flex-col gap-2 rounded-xl border border-[var(--edge)] p-3 text-sm">
                      <p><b className="text-default">Cevap:</b> <MathHtml text={q.modelAnswer} className="text-default" /></p>
                      {q.answerSvgContent && <YaziliSvg svgContent={q.answerSvgContent} label={`Soru ${n} cevap görseli`} />}
                    </div>
                  </details>
                </div>
              </div>
              <div className="flex items-center justify-end gap-1.5 sm:flex-col sm:items-end sm:justify-start">
                <YaziliPickButton questionId={q.id} />
                <YaziliEditButton questionId={q.id} />
              </div>
            </div>
          </div>
        ),
      };
    })
  );

  return (
    <div className={pageShellCls}>
      {/* Mobil uygulama üst çubuğu (< 1024px): !sticky (.root > * { position: relative } kuralını geçer) */}
      <div className={`!sticky top-14 z-30 flex items-center gap-3 border-b bg-[color-mix(in_srgb,var(--panel-solid)_90%,transparent)] px-4 py-2.5 backdrop-blur-md sm:top-[4.5rem] sm:px-6 lg:hidden ${r.divider}`}>
        <Link
          href={lessonHubPath}
          aria-label={`${lessonHubName} yazılılarına dön`}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform active:scale-95 ${r.iconBtn}`}
        >
          <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
        </Link>
        <span className={`min-w-0 flex-1 truncate text-sm font-bold text-default ${r.display}`}>
          {data.gradeName} {data.lessonName}
        </span>
        <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground ${r.divider}`}>
          {exam.questionCount} soru
        </span>
      </div>

      <div className={pageInnerCls}>
        <noscript>
          <style>{`.${YAZILI_LIST_CLASS}{display:block!important}`}</style>
        </noscript>
        <script
          id="structured-data-yazili-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              buildSoruBankasiBreadcrumbJsonLd([
                { name: 'Yazılı Soruları', path: YAZILI_INDEX_PATH },
                { name: lessonHubName, path: lessonHubPath },
                { name: exam.label, path: exam.path },
              ])
            ).replace(/</g, '\\u003c'),
          }}
        />
        <script
          id="structured-data-yazili-resource"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['LearningResource', 'Quiz'],
              name: title,
              description: intro,
              url: `${SITE_URL}${exam.path}`,
              mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${exam.path}` },
              inLanguage: 'tr-TR',
              isAccessibleForFree: true,
              learningResourceType: 'Yazılı Soruları',
              educationalLevel: data.gradeName,
              about: { '@type': 'Thing', name: `${data.gradeName} ${data.lessonName} ${exam.label}` },
              ...(topicNames.length ? { teaches: topicNames } : {}),
              numberOfQuestions: exam.questionCount,
              author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Ders Takip' },
              publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Ders Takip' },
            }).replace(/</g, '\\u003c'),
          }}
        />

        <SoruBankasiHeader
          crumbs={[
            { name: 'Yazılı Soruları', href: YAZILI_INDEX_PATH },
            { name: lessonHubName, href: lessonHubPath },
          ]}
          lessonName={data.lessonName}
          eyebrow="2026-2027 · MEB ortak yazılıya uygun"
          title={title}
          pills={[
            `${exam.questionCount} soru`,
            'Cevap anahtarlı',
            ...(exam.national ? ['Ülke geneli sınav'] : scenarioCount > 0 ? [`${scenarioCount} MEB senaryosu`] : []),
          ]}
        >
          {exam.examDate && (
            <p className={`mt-4 text-sm ${r.accent}`}>
              <ExamCountdown examDate={exam.examDate} />
            </p>
          )}
        </SoruBankasiHeader>

        <YaziliPaperPickerProvider examId={exam.id} examTitle={defaultPaperTitle} questions={questionSummaries}>
          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-x-8">
            <div className="flex min-w-0 flex-col gap-8">
              <YaziliAdminEditProvider>
                <YaziliStudy
                  topics={studyTopics}
                  items={questionItems}
                  exam={{ sinif, ders, yazili, loOptions: data.loOptions, scenarios, scenarioCount: exam.national ? 0 : scenarioCount }}
                />
              </YaziliAdminEditProvider>

            <YaziliTeacherSection>
              <section aria-labelledby="kapsam">
                <h3 id="kapsam" className="text-base font-bold text-default">Hangi konudan kaç soru çıkar?</h3>
                {exam.national ? (
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    Bu yazılı <b className="text-default">ülke geneli ortak sınav</b> olarak yapılıyor: soru kitapçığını Millî Eğitim Bakanlığı
                    hazırlayıp okullara gönderiyor, sorular açık uçlu. Kapsamdaki konular: {joinTr(topics.map((t) => t.title))}.
                  </p>
                ) : (
                  <>
                    <p className="mt-2 text-sm text-muted-foreground">
                      MEB her öğrenme çıktısından kaç soru sorulacağını {scenarioCount} senaryo olarak yayımladı; okulunuzdaki zümre bunlardan birini seçer.
                    </p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full min-w-[30rem] text-sm">
                        <caption className="sr-only">MEB konu-soru dağılımı, senaryo başına soru sayısı</caption>
                        <thead>
                          <tr className="text-left text-xs text-muted-foreground">
                            <th scope="col" className="py-1.5 pr-3 font-semibold">Konu</th>
                            {Array.from({ length: scenarioCount }, (_, i) => (
                              <th key={i} scope="col" className="px-1 text-center font-semibold">{i + 1}. senaryo</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {scenarios.map((s) => (
                            <tr key={s.loCode} className="border-t border-[var(--edge)]">
                              <th scope="row" className="py-2 pr-3 text-left font-medium text-default">
                                {s.topicTitles.join(', ') || s.loCode}
                                <span className="ml-1.5 text-xs font-normal text-muted-foreground">{s.loCode}</span>
                              </th>
                              {Array.from({ length: scenarioCount }, (_, i) => (
                                <td key={i} className="px-1 text-center">{s.counts[i + 1] ?? '–'}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </section>

              {/* Öğretmen kazanımı (2026-10-22): bu havuzdan kendi kağıdını kurma → öğretmen paneli. */}
              <section aria-labelledby="ogretmen-cta">
                <h3 id="ogretmen-cta" className="text-base font-bold text-default">Kendi yazılınızı hazırlayın</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bu sorulardan seçin, puanlayın, MEB dağılımına göre kontrol edin; PDF ya da Word indirin.
                </p>
                <Link href={`/ogretmen/yazili?yazili=${exam.id}`} className={`mt-3 inline-flex min-h-9 items-center rounded-xl px-3 text-sm font-bold ${r.btnGhost}`}>
                  Yazılı hazırla →
                </Link>
              </section>
            </YaziliTeacherSection>

            {/* Tanıtım metni (SEO) en altta: kullanıcı akışını bölmez, arama motoru okur. */}
            <section aria-labelledby="yazili-hakkinda" className={`p-5 sm:p-6 ${r.panel}`}>
              <h2 id="yazili-hakkinda" className="text-base font-bold text-default">Bu yazılı hakkında</h2>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">{intro}</p>
              <p className="mt-2.5 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                Açık uçlu yazılı sorularını çözmeden önce eksik kaldığınız başlıkları dersin konu anlatımlarından
                tekrar edebilir, ardından cevap anahtarıyla kendi yanıtlarınızı karşılaştırabilirsiniz. Soru veya
                çözümde hata fark ederseniz{' '}
                <Link href="/iletisim" className={`font-semibold underline underline-offset-2 ${r.accent}`}>
                  iletişim sayfamızdan
                </Link>{' '}
                bildirebilirsiniz.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/${sinif}/${ders}`}
                  className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  {data.gradeName} {data.lessonName} Konu Anlatımları
                </Link>
                <Link
                  href={`/soru-bankasi/${sinif}/${ders}`}
                  className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  {data.lessonName} Soru Bankası
                </Link>
              </div>
            </section>

            <OfficialSourceNotice
              sources={['odsgm', usesNewCurriculum(sinif) ? 'tymm' : 'mufredat']}
              description="Bu sayfadaki yazılı soruları, MEB tarafından yayımlanan ortak yazılı konu-soru dağılım tabloları referans alınarak hazırlanmıştır."
            />
          </div>

          <aside className="hidden lg:sticky lg:top-24 lg:flex lg:flex-col lg:gap-4" aria-label="Yazılı gezinmesi">
            <YaziliSidebarSelectedCard />
            <SoruBankasiNavList
              id="ders-yazililari"
              title={`${lessonHubName} yazılıları`}
              items={(lessonData?.exams ?? []).map((e) => ({
                key: e.id,
                href: e.path,
                label: e.label,
                meta: `${e.questionCount} soru`,
                badge: `${e.term}·${e.examNo}`,
                lessonName: '',
                current: e.id === exam.id,
                isPage: true,
              }))}
            />
            <HideForTeacher>
              <a href="#ogretmenler-icin" className={`p-4 text-sm ${r.panel}`}>
                <span className="font-bold text-default">Öğretmen misiniz?</span>{' '}
                <span className={r.accent}>Kendi yazılınızı hazırlayın →</span>
              </a>
            </HideForTeacher>
          </aside>
        </div>
        </YaziliPaperPickerProvider>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sinif, ders, yazili } = await params;
  const data = await getYaziliExam(sinif, ders, yazili);
  if (!data || !data.exam.questionCount) return { title: 'Yazılı Bulunamadı' };

  const canonicalUrl = `${SITE_URL}${data.exam.path}`;
  const title = `${data.gradeName} ${data.lessonName} ${data.exam.label} Soruları ve Cevapları (2026-2027)`;
  const description =
    `${data.gradeName} ${data.lessonName} ${data.exam.label.toLocaleLowerCase('tr')} soruları: ${joinTr(data.topics.filter((t) => t.questions.length).map((t) => t.title))}. ` +
    `MEB ortak yazılıya uygun ${data.exam.questionCount} açık uçlu soru ve cevap anahtarı.`;
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: { title, description, url: canonicalUrl, siteName: 'Ders Takip', locale: 'tr_TR', type: 'article', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary', title, description },
  };
}
