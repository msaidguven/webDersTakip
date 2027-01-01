// /yazili-sorulari/5-sinif/matematik/1-donem-1-yazili — bir yazılının konu konu klasik soruları, cevap
// anahtarıyla (bkz. docs/yazili-sorulari-plani.md). Sorular herkese açık; cevaplar
// <details> içinde (JS'siz çalışır, arama motoru da okur). Sorusu olmayan yazılı 404 (ince sayfa üretmeyelim).
// 2026-11-01 sadeleştirme (kullanıcı): öğrenci alanı tek panel, YaziliStudy — 1) konu seç, 2) yazılı provası çöz |
// soruları gör (filtre: konu + zorluk). Prova/havuz sekmeleri, konu sekmeleri ve hazır deneme kağıtları kaldırıldı.
// En altta kapalı "Öğretmenler için" (MEB senaryo tablosu, PDF, yazılı hazırla; öğretmene kendiliğinden açılır).
import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import Link from "@/app/src/components/AppLink";
import { notFound } from 'next/navigation';
import { SITE_URL } from '@/app/src/lib/site';
import { renderPlainTextMath } from '@/app/src/lib/topicContentV11';
import { buildSoruBankasiBreadcrumbJsonLd } from '@/app/src/lib/soruBankasiPageData';
import { getYaziliExam, getYaziliLesson, YAZILI_INDEX_PATH } from '@/app/src/lib/yazili/publicData';
import { splitAnswerLines } from '@/app/src/lib/yazili/formatAnswer';
import { difficultyBand } from '@/app/src/lib/yazili/papers';
import { joinTr, pageShellCls, SoruBankasiMobileBar } from '@/app/src/components/SoruBankasiHeader';
import { YaziliSvg } from '@/app/src/components/yazili/YaziliSvg';
import { YaziliStudy, YAZILI_LIST_CLASS, type StudyQuestionItem } from '@/app/src/components/yazili/YaziliStudy';
import { HideForAuthenticated } from '@/app/src/components/yazili/YaziliTeacherSection';
import { YaziliAdminEditProvider, YaziliEditButton } from '@/app/src/components/yazili/YaziliAdminEdit';
import { YaziliPaperPickerProvider, YaziliPickButton, YaziliQuestionCardShell } from '@/app/src/components/yazili/YaziliPaperPickerContext';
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

function AnswerBody({ text }: { text: string }) {
  const lines = splitAnswerLines(text);
  if (lines.length <= 1) {
    return (
      <p>
        <b className="text-default">Cevap:</b> <MathHtml text={text} className="text-default" />
      </p>
    );
  }
  const hasExplicitIndex = lines.every((l) => l.explicitIndex);
  return (
    <div className="flex flex-col gap-1.5">
      <p className="font-bold text-default">Cevap:</p>
      <ul
        className={
          hasExplicitIndex
            ? 'flex list-none flex-col gap-1 pl-0 text-default'
            : 'flex list-disc flex-col gap-1 pl-4 text-default marker:text-[var(--neon)]'
        }
      >
        {lines.map((line, idx) => (
          <li key={idx} className="leading-relaxed">
            {line.label ? (
              <>
                <b className="text-default">{line.label}</b>{' '}
                <MathHtml text={line.rest} className="text-default" />
              </>
            ) : (
              <MathHtml text={line.text} className="text-default" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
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
  const studyTopics = topics.map((t) => ({
    id: t.id,
    title: t.title,
    unitTitle: t.unitTitle,
    unitOrder: t.unitOrder ?? 0,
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
    t.questions.map((q) => ({ id: q.id, text: q.text, topicTitle: t.title, loCode: q.loCode, modelAnswer: q.modelAnswer }))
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
        loCode: q.loCode,
        node: (
          <YaziliQuestionCardShell key={q.id} questionId={q.id}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.unitTitle ? `${t.unitTitle} · ${t.title}` : t.title}
              </span>
              {q.loCode && (
                <span className="shrink-0 rounded-md border border-[var(--edge)] px-1.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  {q.loCode}
                </span>
              )}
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
                      <AnswerBody text={q.modelAnswer} />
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
          </YaziliQuestionCardShell>
        ),
      };
    })
  );

  return (
    <div className={`${pageShellCls} lg:!min-h-[calc(100dvh-4.5rem)]`}>
      {/* Mobil uygulama üst çubuğu (< 1024px): global mobil header gizli olduğu için en üstte tek temiz bar */}
      <SoruBankasiMobileBar
        backHref={lessonHubPath}
        backLabel={`${lessonHubName} yazılılarına dön`}
        title={`${data.gradeName} ${data.lessonName}`}
        badge={`${exam.questionCount} soru`}
      />

      <div className="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6 lg:pb-3 lg:pt-3">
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

        <YaziliPaperPickerProvider examId={exam.id} examTitle={defaultPaperTitle} questions={questionSummaries}>
          <div className="flex min-w-0 flex-col gap-6">
            <YaziliAdminEditProvider>
              <YaziliStudy
                topics={studyTopics}
                items={questionItems}
                exam={{ sinif, ders, yazili, loOptions: data.loOptions, scenarios, scenarioCount: exam.national ? 0 : scenarioCount }}
                header={{
                  title,
                  backHref: lessonHubPath,
                  backLabel: lessonHubName,
                  questionCount: exam.questionCount,
                }}
              />
            </YaziliAdminEditProvider>

            {/* Tanıtım metni ve kaynak bildirimi (SEO) en altta: girişli kullanıcıda gizli, sayfa tek ekrana sığar. */}
            <HideForAuthenticated>
              <div className="flex flex-col gap-6">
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
                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                  <Link
                    href={`/${sinif}/${ders}`}
                    className={`font-semibold hover:underline underline-offset-4 ${r.accent}`}
                  >
                    {data.gradeName} {data.lessonName} Konu Anlatımları →
                  </Link>
                  <Link
                    href={`/soru-bankasi/${sinif}/${ders}`}
                    className={`font-semibold hover:underline underline-offset-4 ${r.accent}`}
                  >
                    {data.lessonName} Soru Bankası →
                  </Link>
                </div>
              </section>
              <OfficialSourceNotice
                sources={['odsgm', usesNewCurriculum(sinif) ? 'tymm' : 'mufredat']}
                description="Bu sayfadaki yazılı soruları, MEB tarafından yayımlanan ortak yazılı konu-soru dağılım tabloları referans alınarak hazırlanmıştır."
              />
              </div>
            </HideForAuthenticated>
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
