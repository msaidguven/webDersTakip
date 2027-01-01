'use client';

// Soru Defterim (/ilerlemem/defterim):
//   1) Yapamadıklarım: user_question_stats'tan yanlış yapılan sorular (get_my_wrong_questions RPC)
//   2) Favori Sorularım: student_saved_items (kind = 'question') kayıtları
// Tek kaynaklı InlineQuestionBody ile yerinde SRS uyumlu çözüm + tek tıkla Mini Tekrar Testi (QuizClient).
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from "@/app/src/components/AppLink";
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Loader2,
  Play,
  Star,
  Trash2,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useMyProfileBasics } from '@/app/src/hooks/useMyGradeSlug';
import {
  deleteStudyItem,
  fetchMySavedItems,
  fetchMyWrongQuestions,
  saveStudyItem,
  type SavedStudyItem,
  type WrongQuestionItem,
} from '@/app/src/lib/savedStudyItems';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { subjectStyle } from '@/app/src/lib/subjectStyle';
import { AuthPrompt } from '@/app/src/components/AuthPrompt';
import { InlineQuestionBody } from '@/app/src/components/StudyNotesCard';
import QuizClient from '@/app/src/components/QuizClient';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';

type NotebookTab = 'wrong' | 'saved';

function SoruDefterimContent() {
  const searchParams = useSearchParams();
  const initialParamTab = searchParams?.get('sekme') === 'favoriler' ? 'saved' : 'wrong';

  const { user, loading: authLoading, supabase } = useAuth();
  const role = useProfileRole();
  const isTeacher = role === 'teacher';
  const roleLoading = !!user && role === null;
  const profile = useMyProfileBasics();

  const [tab, setTab] = useState<NotebookTab>(initialParamTab);
  const [onlyUnresolved, setOnlyUnresolved] = useState(true);
  const [lessonFilter, setLessonFilter] = useState<string>('all');

  const [wrongItems, setWrongItems] = useState<WrongQuestionItem[] | null>(null);
  const [savedItems, setSavedItems] = useState<SavedStudyItem[] | null>(null);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  // Mini tekrar testi oynatıcı durumu
  const [testLoading, setTestLoading] = useState(false);
  const [testError, setTestError] = useState<string | null>(null);
  const [activeTest, setActiveTest] = useState<{
    mode: NotebookTab;
    questions: QuizQuestion[];
    gradeId: number | null;
    scopeLabel: string;
  } | null>(null);

  const loadNotebook = useCallback(async () => {
    if (!user) return;
    const [wrong, allSaved] = await Promise.all([
      fetchMyWrongQuestions(supabase, { gradeId: profile?.gradeId ?? null, limit: 80 }),
      fetchMySavedItems(supabase),
    ]);
    const savedQuestions = allSaved.filter((it) => it.kind === 'question');
    setWrongItems(wrong);
    setSavedItems(savedQuestions);
    // İlk açılışta hiç yanlış soru yoksa ama favori varsa otomatik Favoriler sekmesini aç
    if (initialParamTab === 'wrong' && wrong.length === 0 && savedQuestions.length > 0) {
      setTab('saved');
    }
  }, [user, supabase, profile?.gradeId, initialParamTab]);

  useEffect(() => {
    if (!user || isTeacher || roleLoading) return;
    let cancelled = false;
    (async () => {
      if (cancelled) return;
      await loadNotebook();
    })();
    return () => {
      cancelled = true;
    };
  }, [user, isTeacher, roleLoading, loadNotebook]);

  const savedQuestionIds = useMemo(() => {
    const set = new Set<number>();
    for (const it of savedItems ?? []) {
      if (it.question?.questionId) set.add(it.question.questionId);
    }
    return set;
  }, [savedItems]);

  const activeLessons = useMemo(() => {
    const set = new Set<string>();
    const source = tab === 'wrong' ? wrongItems ?? [] : savedItems ?? [];
    for (const it of source) {
      if (it.lessonName) set.add(it.lessonName);
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'tr-TR'));
  }, [tab, wrongItems, savedItems]);

  // Sekme değişince o sekmede olmayan ders filtresini sıfırla
  const effectiveLessonFilter =
    lessonFilter !== 'all' && activeLessons.includes(lessonFilter) ? lessonFilter : 'all';

  const visibleWrong = useMemo(() => {
    if (!wrongItems) return [];
    return wrongItems.filter((it) => {
      if (onlyUnresolved && it.lastAnswerCorrect) return false;
      if (effectiveLessonFilter !== 'all' && it.lessonName !== effectiveLessonFilter) return false;
      return true;
    });
  }, [wrongItems, onlyUnresolved, effectiveLessonFilter]);

  const visibleSaved = useMemo(() => {
    if (!savedItems) return [];
    return savedItems.filter((it) => {
      if (effectiveLessonFilter !== 'all' && it.lessonName !== effectiveLessonFilter) return false;
      return true;
    });
  }, [savedItems, effectiveLessonFilter]);

  const unresolvedWrongCount = useMemo(
    () => (wrongItems ?? []).filter((w) => !w.lastAnswerCorrect).length,
    [wrongItems]
  );

  const handleToggleFavorite = async (item: WrongQuestionItem) => {
    if (!user || togglingId === item.questionId) return;
    setTogglingId(item.questionId);
    try {
      const res = await saveStudyItem(supabase, {
        kind: 'question',
        questionId: item.questionId,
        excerpt: item.question?.questionText?.slice(0, 260) ?? item.topicTitle ?? 'Soru',
        toggle: true,
      });
      setWrongItems((prev) =>
        prev ? prev.map((w) => (w.questionId === item.questionId ? { ...w, isSaved: res.isSaved } : w)) : prev
      );
      // Favori listesini arka planda güncelle
      const refreshed = await fetchMySavedItems(supabase);
      setSavedItems(refreshed.filter((it) => it.kind === 'question'));
    } finally {
      setTogglingId(null);
    }
  };

  const handleRemoveSaved = async (savedItemId: number, questionId?: number) => {
    if (!user || togglingId === savedItemId) return;
    setTogglingId(savedItemId);
    try {
      await deleteStudyItem(supabase, savedItemId);
      setSavedItems((prev) => (prev ? prev.filter((it) => it.id !== savedItemId) : prev));
      if (questionId) {
        setWrongItems((prev) =>
          prev ? prev.map((w) => (w.questionId === questionId ? { ...w, isSaved: false } : w)) : prev
        );
      }
    } finally {
      setTogglingId(null);
    }
  };

  const startMiniTest = async () => {
    if (testLoading) return;
    setTestLoading(true);
    setTestError(null);
    try {
      const qs = new URLSearchParams({ mode: tab });
      if (effectiveLessonFilter !== 'all') qs.set('lesson', effectiveLessonFilter);
      const res = await fetch(`/api/defterim-test?${qs.toString()}`);
      if (!res.ok) {
        setTestError('Test şu an başlatılamadı. Biraz sonra tekrar dene.');
        return;
      }
      const data = (await res.json()) as { questions?: QuizQuestion[]; gradeId?: number | null };
      if (!data.questions || data.questions.length === 0) {
        setTestError('Bu filtrede test olarak çözülebilecek soru bulunamadı.');
        return;
      }
      const prefix = tab === 'wrong' ? 'Yapamadıklarım Tekrarı' : 'Favori Sorularım';
      const scopeLabel = effectiveLessonFilter !== 'all' ? `${prefix} · ${effectiveLessonFilter}` : prefix;
      setActiveTest({
        mode: tab,
        questions: data.questions,
        gradeId: data.gradeId ?? profile?.gradeId ?? null,
        scopeLabel,
      });
    } catch {
      setTestError('Bağlantı hatası. Tekrar dene.');
    } finally {
      setTestLoading(false);
    }
  };

  const activeCount = tab === 'wrong' ? visibleWrong.length : visibleSaved.length;
  const isDataLoading = wrongItems === null || savedItems === null;

  return (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 pb-6 pt-4 sm:gap-7 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8">
        <div>
          <Link
            href="/ilerlemem"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-default"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            İlerlemem&apos;e dön
          </Link>
        </div>

        {/* Hero */}
        <header className={`flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-7 ${r.panel} ${r.hero}`}>
          <span className={r.scan} aria-hidden="true" />
          <div className="flex flex-col gap-1.5">
            <span className={`inline-flex w-fit items-center gap-2 ${r.label}`}>
              <i className={r.led} aria-hidden="true" />
              Sınav öncesi tekrar defteri
            </span>
            <h1 className={`text-2xl font-extrabold leading-tight sm:text-3xl ${r.chrome}`}>
              Soru Defterim
            </h1>
            <p className="max-w-[54ch] text-sm text-muted-foreground">
              Yanlış yaptığın ve yıldızladığın sorular tek yerde. Kart içinde hemen tekrar çöz ya da mini test başlat.
            </p>
          </div>

          {user && !isTeacher && !isDataLoading && activeCount > 0 && (
            <button
              type="button"
              onClick={() => void startMiniTest()}
              disabled={testLoading}
              className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white transition active:scale-[0.98] disabled:opacity-60 ${r.btnNeon} ${r.btnText}`}
            >
              {testLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              )}
              <span>
                {tab === 'wrong' ? 'Yapamadıklarımdan Test Başlat' : 'Favorilerimden Test Başlat'}
              </span>
            </button>
          )}
        </header>

        {testError && (
          <p role="alert" className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-700 dark:text-rose-300">
            {testError}
          </p>
        )}

        {authLoading || roleLoading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-surface-elevated" />
        ) : !user ? (
          <AuthPrompt message="Yapamadığın ve kaydettiğin soruları sınav öncesi tekrar etmek için giriş yap." />
        ) : isTeacher ? (
          <section className={`flex flex-col items-start gap-3 p-6 ${r.panel}`}>
            <p className="text-base font-bold text-default">Soru Defterim öğrenciler içindir</p>
            <p className="text-sm text-muted-foreground">
              Öğretmen hesabınla Yazılı Hazırla ekranından klasik soru havuzuna erişebilirsin.
            </p>
            <Link
              href="/yazili-sorulari"
              className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-bold text-white ${r.btnNeon}`}
            >
              Yazılı Hazırla <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        ) : (
          <>
            {/* Sekmeler + Filtreler */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className={r.tabs} role="tablist" aria-label="Defter sekmeleri">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'wrong'}
                    onClick={() => setTab('wrong')}
                    className={`${r.tab} ${tab === 'wrong' ? r.tabActive : ''}`}
                  >
                    <AlertCircle className="mr-1.5 inline h-3.5 w-3.5" aria-hidden="true" />
                    Yapamadıklarım ({unresolvedWrongCount})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'saved'}
                    onClick={() => setTab('saved')}
                    className={`${r.tab} ${tab === 'saved' ? r.tabActive : ''}`}
                  >
                    <Star className="mr-1.5 inline h-3.5 w-3.5" aria-hidden="true" />
                    Favori Sorularım ({savedItems?.length ?? 0})
                  </button>
                </div>

                {tab === 'wrong' && (wrongItems?.length ?? 0) > 0 && (
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={onlyUnresolved}
                      onChange={(e) => setOnlyUnresolved(e.target.checked)}
                      className="h-4 w-4 rounded border-default accent-cyan-600"
                    />
                    Yalnız son cevabı yanlış olanlar
                  </label>
                )}
              </div>

              {activeLessons.length > 1 && (
                <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]" role="group" aria-label="Ders filtresi">
                  <button
                    type="button"
                    aria-pressed={effectiveLessonFilter === 'all'}
                    onClick={() => setLessonFilter('all')}
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      effectiveLessonFilter === 'all'
                        ? `${r.neonBorder} ${r.tint}`
                        : 'border-[var(--edge)] bg-[var(--panel-solid)] text-muted-foreground hover:text-default'
                    }`}
                  >
                    Tüm dersler
                  </button>
                  {activeLessons.map((lesson) => {
                    const st = subjectStyle(lesson);
                    const active = effectiveLessonFilter === lesson;
                    return (
                      <button
                        key={lesson}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setLessonFilter(lesson)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? `${r.neonBorder} ${r.tint}`
                            : 'border-[var(--edge)] bg-[var(--panel-solid)] text-muted-foreground hover:text-default'
                        }`}
                      >
                        <span className={`h-2 w-2 rounded-full ${st.bar}`} aria-hidden="true" />
                        {lesson}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* İçerik Listesi */}
            {isDataLoading ? (
              <div className="flex flex-col gap-3" aria-busy="true" aria-label="Sorular yükleniyor">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-44 animate-pulse rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)]" />
                ))}
              </div>
            ) : tab === 'wrong' ? (
              visibleWrong.length === 0 ? (
                <div className={`flex flex-col items-start gap-3 p-6 ${r.panel}`}>
                  <p className="text-sm font-bold text-default">
                    {onlyUnresolved && (wrongItems?.length ?? 0) > 0
                      ? 'Son çözümünde yanlış kalan sorun yok — harika!'
                      : 'Henüz yanlış yaptığın bir soru yok.'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Soru çözdükçe yanlış yaptığın sorular otomatik burada toplanır; sınav öncesi tek tıkla tekrar edebilirsin.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {onlyUnresolved && (wrongItems?.length ?? 0) > 0 && (
                      <button
                        type="button"
                        onClick={() => setOnlyUnresolved(false)}
                        className={`inline-flex min-h-9 items-center rounded-xl px-3.5 text-xs font-bold ${r.btnGhost}`}
                      >
                        Eskiden yanlış yaptıklarımı da göster ({wrongItems?.length})
                      </button>
                    )}
                    <Link
                      href="/soru-bankasi"
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold text-white ${r.btnNeon}`}
                    >
                      Soru Bankası&apos;na git <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="flex flex-col gap-4">
                  {visibleWrong.map((item) => {
                    const st = item.lessonName ? subjectStyle(item.lessonName) : null;
                    const isStarred = item.isSaved || savedQuestionIds.has(item.questionId);
                    return (
                      <li key={item.questionId} className={`flex flex-col gap-3.5 p-4 sm:p-5 ${r.panel}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            {item.lessonName && st && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--bg)]/60 px-2.5 py-0.5 font-bold text-default">
                                <span className={`h-2 w-2 rounded-full ${st.bar}`} aria-hidden="true" />
                                {item.lessonName}
                              </span>
                            )}
                            {item.topicTitle && (
                              <span className="font-semibold text-muted-foreground">{item.topicTitle}</span>
                            )}
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold ${
                                item.lastAnswerCorrect
                                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                  : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {item.lastAnswerCorrect ? (
                                <>
                                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  Son çözüm doğru ({item.wrongAttempts} eski yanlış)
                                </>
                              ) : (
                                <>
                                  <AlertCircle className="h-3 w-3" aria-hidden="true" />
                                  {item.wrongAttempts} yanlış
                                </>
                              )}
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={togglingId === item.questionId}
                            onClick={() => void handleToggleFavorite(item)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors disabled:opacity-50 ${
                              isStarred
                                ? 'border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300'
                                : 'border-[var(--edge)] bg-[var(--bg)]/50 text-muted-foreground hover:text-default'
                            }`}
                          >
                            <Star className={`h-3.5 w-3.5 ${isStarred ? 'fill-current' : ''}`} aria-hidden="true" />
                            {isStarred ? 'Favoride' : 'Favorile'}
                          </button>
                        </div>

                        <InlineQuestionBody
                          question={item.question}
                          fallbackExcerpt={item.topicTitle}
                          displayHeading={item.topicTitle}
                        />

                        <div className="flex items-center justify-end border-t border-[var(--edge)] pt-2.5">
                          <Link
                            href={item.href}
                            className={`inline-flex items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
                          >
                            Soruyu soru bankasında aç
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )
            ) : visibleSaved.length === 0 ? (
              <div className={`flex flex-col items-start gap-3 p-6 ${r.panel}`}>
                <p className="text-sm font-bold text-default">Henüz favori sorun yok.</p>
                <p className="text-sm text-muted-foreground">
                  Test çözerken veya soru bankasında önemli gördüğün sorularda &quot;Notlarıma Ekle&quot; butonuna basarak sınav öncesi tekrar listeni oluşturabilirsin.
                </p>
                <Link
                  href="/soru-bankasi"
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold text-white ${r.btnNeon}`}
                >
                  Soru Bankası&apos;na git <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <ul className="flex flex-col gap-4">
                {visibleSaved.map((item) => {
                  const st = item.lessonName ? subjectStyle(item.lessonName) : null;
                  return (
                    <li key={item.id} className={`flex flex-col gap-3.5 p-4 sm:p-5 ${r.panel}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-bold text-amber-700 dark:text-amber-300">
                            <Bookmark className="h-3 w-3 fill-current" aria-hidden="true" />
                            Favori
                          </span>
                          {item.lessonName && st && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--bg)]/60 px-2.5 py-0.5 font-bold text-default">
                              <span className={`h-2 w-2 rounded-full ${st.bar}`} aria-hidden="true" />
                              {item.lessonName}
                            </span>
                          )}
                          {item.topicTitle && (
                            <span className="font-semibold text-muted-foreground">{item.topicTitle}</span>
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={togglingId === item.id}
                          onClick={() => void handleRemoveSaved(item.id, item.question?.questionId)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--edge)] px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400 disabled:opacity-50"
                          title="Favorilerden kaldır"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Kaldır
                        </button>
                      </div>

                      <InlineQuestionBody
                        question={item.question}
                        fallbackExcerpt={item.excerpt}
                        displayHeading={item.topicTitle}
                      />

                      <div className="flex items-center justify-end border-t border-[var(--edge)] pt-2.5">
                        <Link
                          href={item.href}
                          className={`inline-flex items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
                        >
                          Soruyu soru bankasında aç
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </main>

      {activeTest && typeof document !== 'undefined' && createPortal(
        <QuizClient
          presentation="player"
          scopeLabel={activeTest.scopeLabel}
          exitHref="/ilerlemem/defterim"
          exitLabel="Defterime Dön"
          onExit={() => {
            setActiveTest(null);
            void loadNotebook();
          }}
          initialQuestions={activeTest.questions}
          reloadEndpoint={`/api/defterim-test?mode=${activeTest.mode}${effectiveLessonFilter !== 'all' ? `&lesson=${encodeURIComponent(effectiveLessonFilter)}` : ''}`}
          gradeId={activeTest.gradeId}
          lessonId={null}
          unitId={null}
          topicId={null}
        />,
        document.body
      )}
    </div>
  );
}

export default function SoruDefterimPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-10"><div className="h-64 animate-pulse rounded-2xl bg-surface-elevated" /></div>}>
      <SoruDefterimContent />
    </Suspense>
  );
}
