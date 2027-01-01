'use client';

// Soru bankası ünite sayfasındaki konu listesi + girişli öğrenci için ünite karnesi.
// SEO & Misafir / Öğretmen / Admin: tüm konu listesi ve iç linkler her ekranda (mobil+masaüstü)
// %100 açık ve ISR HTML'inde render edilir (Google mobile-first indexing'e sıfır zarar).
// Girişli öğrenci (role === 'student'): üstte konu sayfasındaki ortak StudentTopicScorecard
// (halka + Yanlışlarım / Doğrularım / Çözdüklerim / Teste başla) görünür; butonlara basılınca
// yalnız öğrencinin çözdüğü sorular lazy-fetch ile çekilir (/api/soru-bankasi/unit-solved-questions).
// Mobilde girişli öğrencide konu listesi katlanabilir alan içinde sadeleştirilir; masaüstünde açıktır.
import { useCallback, useEffect, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { ChevronDown, ChevronRight, Loader2 } from 'lucide-react';
import { NeonSubjectIcon } from './robotic/NeonSubjectIcon';
import { NeonCount } from './robotic/NeonCount';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { QUESTION_BANK_STATS_REFRESH_EVENT, type QuestionStat } from '@/app/src/hooks/useQuestionBankViewer';
import { START_UNIT_TEST_EVENT } from '@/app/src/lib/soruBankasiEvents';
import { hasClientSession } from '@/app/src/lib/clientSession';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { QuestionAnswerKeyItem } from '@/app/src/components/QuizClient';
import { StudentTopicScorecard, type StudentQuestionView } from '@/app/src/components/StudentTopicScorecard';
import r from './robotic/robotic.module.css';

interface TopicForList {
  id: number;
  number: number;
  title: string;
  slug: string;
  questionCount: number;
  heroImageUrl: string | null;
}

interface TopicStatEntry {
  topicId: number;
  poolSize: number;
  solved: number;
  correct: number;
  wrong: number;
}

const VIEW_LABELS: Record<Exclude<StudentQuestionView, 'none'>, string> = {
  wrong: 'Yanlış yaptığın sorular',
  correct: 'Doğru yaptığın sorular',
  all: 'Çözdüğün tüm sorular',
};

export default function SoruBankasiUnitTopicAnalytics({
  unitId,
  unitTitle,
  topics,
  lessonName,
  gradeSlug,
  lessonSlug,
  unitSlug,
}: {
  unitId: number;
  unitTitle: string;
  topics: TopicForList[];
  lessonName: string;
  gradeSlug: string;
  lessonSlug: string;
  unitSlug: string;
}) {
  const { user } = useAuth();
  const role = useProfileRole();
  const isStudent = Boolean(user && role === 'student');

  const [statsByTopic, setStatsByTopic] = useState<Record<number, TopicStatEntry> | null>(null);
  const [questionStats, setQuestionStats] = useState<Map<number, QuestionStat>>(new Map());
  const [activeView, setActiveView] = useState<StudentQuestionView>('none');
  const [loadedQuestions, setLoadedQuestions] = useState<Partial<Record<Exclude<StudentQuestionView, 'none'>, QuizQuestion[]>>>({});
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [mobileTopicsOpen, setMobileTopicsOpen] = useState(false);

  const totalQuestions = topics.reduce((sum, t) => sum + t.questionCount, 0);

  const loadStats = useCallback(() => {
    const topicIds = topics.map((t) => t.id).join(',');
    hasClientSession()
      .then((loggedIn) => (loggedIn ? fetch(`/api/soru-bankasi/unit-topic-status?unitId=${unitId}&topicIds=${topicIds}`) : null))
      .then((res) => (res?.ok ? res.json() : null))
      .then((data: { loggedIn?: boolean; topics?: TopicStatEntry[] } | null) => {
        if (!data?.loggedIn || !data.topics) return;
        const map: Record<number, TopicStatEntry> = {};
        for (const t of data.topics) map[t.topicId] = t;
        setStatsByTopic(map);
      })
      .catch(() => {});

    if (isStudent) {
      fetch(`/api/soru-bankasi/unit-solved-questions?unitId=${unitId}&filter=all&statsOnly=1`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { stats?: QuestionStat[] } | null) => {
          if (!data?.stats) return;
          const map = new Map<number, QuestionStat>();
          for (const st of data.stats) map.set(st.question_id, st);
          setQuestionStats(map);
        })
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitId, isStudent]);

  useEffect(() => {
    loadStats();
    const onRefresh = () => {
      setLoadedQuestions({});
      loadStats();
    };
    window.addEventListener(QUESTION_BANK_STATS_REFRESH_EVENT, onRefresh);
    return () => window.removeEventListener(QUESTION_BANK_STATS_REFRESH_EVENT, onRefresh);
  }, [loadStats]);

  const handleSelectView = useCallback(
    (view: StudentQuestionView) => {
      setActiveView(view);
      setQuestionsError(null);
      if (view === 'none') return;
      if (loadedQuestions[view]) return;
      setQuestionsLoading(true);
      fetch(`/api/soru-bankasi/unit-solved-questions?unitId=${unitId}&filter=${view}`)
        .then((res) => {
          if (!res.ok) throw new Error('Sorular yüklenemedi');
          return res.json();
        })
        .then((data: { questions?: QuizQuestion[]; stats?: QuestionStat[] }) => {
          const qs = data.questions ?? [];
          setLoadedQuestions((prev) => ({ ...prev, [view]: qs }));
          if (data.stats?.length) {
            setQuestionStats((prev) => {
              const next = new Map(prev);
              for (const st of data.stats!) next.set(st.question_id, st);
              return next;
            });
          }
        })
        .catch(() => setQuestionsError('Sorular yüklenirken bir sorun oluştu.'))
        .finally(() => setQuestionsLoading(false));
    },
    [loadedQuestions, unitId]
  );

  const launchUnitTest = useCallback(() => {
    window.dispatchEvent(new Event(START_UNIT_TEST_EVENT));
  }, []);

  const topicList = (
    <ol className={`overflow-hidden rounded-2xl divide-y divide-slate-200/75 dark:divide-slate-700/50 sm:flex sm:flex-col sm:gap-3 sm:divide-y-0 sm:overflow-visible sm:rounded-none ${r.panel} sm:!border-0 sm:!bg-transparent sm:!shadow-none sm:before:!content-none sm:after:!content-none`}>
      {topics.map((topic) => {
        const stat = statsByTopic?.[topic.id];
        const total = stat?.poolSize || topic.questionCount;
        const pct = stat && total ? Math.min(100, Math.round((stat.solved / total) * 100)) : 0;
        const accuracy = stat && stat.solved > 0 ? Math.round((stat.correct / stat.solved) * 100) : null;
        const desktopThumb = topic.heroImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={topic.heroImageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="hidden h-20 w-32 shrink-0 rounded-xl bg-surface-elevated object-cover sm:block"
          />
        ) : (
          <span className="hidden sm:inline-flex">
            <NeonSubjectIcon lessonName={lessonName} className="h-20 w-32" iconClassName="h-7 w-7" />
          </span>
        );

        const mobileNum = (
          <span
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold tabular-nums sm:hidden ${
              stat && stat.solved > 0
                ? 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                : 'border-slate-200/90 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400'
            }`}
            aria-hidden="true"
          >
            {topic.number}
          </span>
        );

        if (topic.questionCount === 0) {
          return (
            <li
              key={topic.id}
              className={`flex items-start gap-3 px-4 py-3.5 opacity-65 sm:items-center sm:gap-4 sm:rounded-[20px] sm:p-4 ${r.panel} max-sm:!border-0 max-sm:!bg-transparent max-sm:!shadow-none max-sm:before:!content-none max-sm:after:!content-none`}
            >
              {mobileNum}
              {desktopThumb}
              <span className="min-w-0 flex-1">
                <span className={`hidden text-xs font-semibold sm:block ${r.accent}`}>{topic.number}. konu</span>
                <span className="block font-sans text-[14px] font-semibold leading-snug text-default sm:mt-0.5 sm:text-base">
                  {topic.title}
                </span>
                <span className="mt-0.5 block font-sans text-xs text-muted-foreground sm:mt-1 sm:text-sm">
                  Sorular yakında eklenecek
                </span>
              </span>
            </li>
          );
        }
        return (
          <li key={topic.id}>
            <Link
              href={`/soru-bankasi/${gradeSlug}/${lessonSlug}/${unitSlug}/${topic.slug}`}
              className={`group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50/80 active:bg-slate-100/70 dark:hover:bg-white/[0.03] sm:items-center sm:gap-4 sm:rounded-[20px] sm:p-4 sm:transition-all sm:hover:shadow-[0_10px_24px_-14px_rgba(16,16,40,0.3)] ${r.panel} ${r.itemHover} max-sm:!border-0 max-sm:!bg-transparent max-sm:!shadow-none max-sm:before:!content-none max-sm:after:!content-none`}
            >
              {mobileNum}
              {desktopThumb}
              <span className="min-w-0 flex-1">
                <span className={`hidden text-xs font-semibold sm:block ${r.accent}`}>{topic.number}. konu</span>
                <span className={`block font-sans text-[14px] font-semibold leading-[1.35] text-default transition-colors sm:mt-0.5 sm:text-base ${r.groupHoverAccent}`}>
                  {topic.title}
                </span>
                {stat && stat.solved > 0 ? (
                  <span className="mt-1.5 block sm:mt-2">
                    <span className="flex items-center gap-2 font-sans text-[12px] text-muted-foreground">
                      <span className="whitespace-nowrap tabular-nums">
                        <strong className="font-semibold text-default">{stat.solved}/{total}</strong> soru
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                      <span className={`whitespace-nowrap font-medium tabular-nums ${
                        accuracy != null && accuracy >= 70
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : accuracy != null && accuracy < 50
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-muted-foreground'
                      }`}>
                        %{accuracy} doğru
                      </span>
                    </span>
                    <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-slate-200/75 dark:bg-slate-700/60 sm:h-1.5" aria-hidden="true">
                      <span
                        className={`block h-full rounded-full transition-all duration-500 ${
                          accuracy != null && accuracy >= 70
                            ? 'bg-emerald-500'
                            : accuracy != null && accuracy < 50
                              ? 'bg-rose-500'
                              : r.btnNeon
                        }`}
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </span>
                  </span>
                ) : (
                  <>
                    <span className="mt-0.5 block font-sans text-[12px] font-medium tabular-nums text-muted-foreground sm:hidden">
                      {topic.questionCount} soru
                    </span>
                    <span className="mt-1.5 hidden sm:block">
                      <NeonCount value={topic.questionCount} unit="soru" />
                    </span>
                  </>
                )}
              </span>
              <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 sm:mt-0 sm:h-5 sm:w-5" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ol>
  );

  const visibleQuestions = activeView !== 'none' ? loadedQuestions[activeView] : undefined;

  return (
    <div>
      {isStudent && (
        <div className="mb-5">
          <StudentTopicScorecard
            totalQuestions={totalQuestions}
            stats={questionStats}
            activeView={activeView}
            onSelectView={handleSelectView}
            onLaunchTest={launchUnitTest}
            testActionLabel="Teste başla"
          />

          {activeView !== 'none' && (
            <div className={`mb-5 rounded-[20px] p-3.5 sm:p-5 ${r.panel}`}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className={`text-sm font-extrabold uppercase tracking-wide text-default ${r.display}`}>
                  {VIEW_LABELS[activeView]}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveView('none')}
                  className="text-xs font-semibold text-muted-foreground hover:text-default"
                >
                  Gizle
                </button>
              </div>

              {questionsLoading && !visibleQuestions ? (
                <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sorular yükleniyor…</span>
                </div>
              ) : questionsError ? (
                <p className="py-4 text-center text-sm font-medium text-rose-500">{questionsError}</p>
              ) : visibleQuestions && visibleQuestions.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {visibleQuestions.map((q, idx) => (
                    <QuestionAnswerKeyItem
                      key={q.id}
                      question={q}
                      index={idx}
                      interactive={false}
                    />
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-sm text-muted-foreground">Bu filtrede görüntülenecek soru yok.</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Girişli öğrencide mobilde konular katlanabilir (ilk ekranda sade karne); masaüstünde
          ve misafir/Googlebot/öğretmen/admin'de her zaman tamamen açık. Üstteki büyük tekrarlı
          ünite başlığı yalnız konu listesinin açık olduğu görünümlerde (misafir/öğretmen/SEO) yer alır. */}
      {isStudent ? (
        <>
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTopicsOpen((v) => !v)}
              aria-expanded={mobileTopicsOpen}
              className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 ${r.panel}`}
            >
              <span className="font-sans text-[14px] font-semibold text-default">
                Ünitenin konuları <span className="font-medium text-muted-foreground">({topics.length})</span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${mobileTopicsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {mobileTopicsOpen && <div className="mt-3">{topicList}</div>}
          </div>
          <div className="hidden lg:block">
            <h2 id="konular" className={`mb-3 text-lg font-bold tracking-tight text-default uppercase ${r.display}`}>
              Ünitenin konuları
            </h2>
            {topicList}
          </div>
        </>
      ) : (
        <>
          <h2 id="konular" className={`text-xl font-bold tracking-tight text-default uppercase sm:text-2xl ${r.display}`}>
            {unitTitle} ünitesinin konuları
          </h2>
          <p className="mb-4 mt-1 text-sm text-muted-foreground">
            Bir konu seç; soruları cevap anahtarı ve açıklamalarıyla gör.
          </p>
          {topicList}
        </>
      )}
    </div>
  );
}
