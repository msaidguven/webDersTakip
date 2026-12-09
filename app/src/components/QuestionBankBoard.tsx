'use client';

// Soru bankası konu sayfasındaki soru LİSTESİ (2026-10-03 yenilemesi; eskiden tek soru modu +
// optik panel). Sorular alt alta kart; her kart QuestionAnswerKeyItem ile tıklanarak çözülür
// (şık seç → doğru/yanlış + açıklama, ya da "Cevabı Göster"). İlk PAGE_SIZE soru açık, gerisi
// "Sonraki 10 soru" ile onar onar (ya da "Tümünü göster" ile) açılır; soru türü filtresi var.
// Optik soru haritası (QuestionBankOptik, 2026-10-04): masaüstünde listenin solunda kaydırmayı
// takip eden tek sütun (OptikRail), mobilde yüzen düğme.
//
// SEO: TÜM sorular her zaman render edilir — gizli olanlar yalnız display:none (bot ve kullanıcı
// AYNI HTML'i alır, cloaking değil); JS kapalıyken <noscript> override'ı (.question-bank-item,
// bkz. [konu]/page.tsx) hepsini açar. Cevap durumu bu oturuma özel, backend'e yazılmaz (puanlı
// test TestStatusCard'da).
//
// Giriş yapmış ÖĞRENCİ yalnız testte çözdüğü soruları istatistikleriyle görür, cevap anahtarı
// açık (bkz. useQuestionBankViewer); misafir, öğretmen ve admin tüm listeyi.
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Award, CheckCircle2, ChevronDown, MessageCircle, Minus, Monitor, Plus, RotateCcw, X, XCircle } from 'lucide-react';
import { formatQuestionContext, type QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import type { TopicLoFilterOption } from '@/app/src/lib/kazanimPlan';
import { QuestionAnswerKeyItem, TYPE_LABELS } from '@/app/src/components/QuizClient';
import QuestionCardHeader, { HelpfulQuestionButton, QuestionDifficultyBadge, SaveQuestionButton, ShareQuestionButton } from '@/app/src/components/QuestionCardHeader';
import {
  fetchMyLikedQuestionIds,
  fetchQuestionPublicStats,
  recordGuestQuestionAttempt,
  type QuestionPublicStat,
} from '@/app/src/lib/questionPublicStats';
import UnitDiscussion from '@/app/src/components/UnitDiscussion';
import { useIsAdmin, useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useAuth } from '@/app/src/context/AuthContext';
import { fetchMySavedRefs } from '@/app/src/lib/savedStudyItems';
import { FOCUS_QUESTION_EVENT } from '@/app/src/lib/soruBankasiEvents';
import { useQuestionBankViewer, type QuestionStat } from '@/app/src/hooks/useQuestionBankViewer';
import QuestionBankOptik, { OptikRail, type OptikStatus } from '@/app/src/components/QuestionBankOptik';
import { StudentTopicScorecard, type StudentQuestionView } from '@/app/src/components/StudentTopicScorecard';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { TeacherWhatsAppShare } from '@/app/src/components/teacher/TeacherWhatsAppShare';
import { QuestionBoardModeModal } from '@/app/src/components/teacher/QuestionBoardModeModal';

// Kapatma: X / Escape / backdrop tıklaması — bkz. QuizModal.tsx'teki aynı desen
// (bu sayfada route değişmediği için o component'i doğrudan kullanamıyoruz, aynı
// davranışı burada tekrar ediyoruz: body scroll kilidi + Escape dinleyici).
function CommentsModal({ index, onClose, children }: { index: number; onClose: () => void; children: React.ReactNode }) {
  useDismissOnBack(true, onClose);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full flex-col bg-surface sm:h-auto sm:max-h-[85vh] sm:w-full sm:max-w-2xl sm:rounded-2xl sm:border sm:border-default"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-default bg-surface px-4 py-3 sm:rounded-t-2xl">
          <h3 className="text-sm font-black text-default">Soru {index + 1} — Yorumlar</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-surface-elevated hover:text-default transition-colors"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
        {/* min-h-0, flex öğesinin içeriğine göre büyümesini engelleyip flex-1'in gerçek bir
            yükseklik sınırı olarak çalışmasını sağlıyor — bu olmadan overflow-y-auto etkisiz
            kalıyor ve mobilde alttaki yorumlara kaydırarak ulaşılamıyordu (kullanıcı bildirimi,
            2026-09-03). */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}

type AnswerStatus = 'correct' | 'incorrect' | 'revealed';
type TypeFilter = 'all' | QuizQuestion['type'];

const SCOREABLE_TYPES = new Set<QuizQuestion['type']>(['multiple_choice', 'blank', 'matching']);
const PAGE_SIZE = 10;
const FONT_SCALE_KEY = 'soru-bankasi-font-scale';
const MIN_SCALE = 1;
const MAX_SCALE = 2.2;
const SCALE_STEP = 0.2;

// Yazı boyutu tercihi localStorage'da (cihaza özel); sunucuda ve ilk hydration'da 1.
const SCALE_EVENT = 'soru-bankasi:font-scale';
function readScale(): number {
  try {
    const saved = Number(localStorage.getItem(FONT_SCALE_KEY));
    return saved >= MIN_SCALE && saved <= MAX_SCALE ? saved : MIN_SCALE;
  } catch {
    return MIN_SCALE;
  }
}
function subscribeScale(onChange: () => void) {
  window.addEventListener(SCALE_EVENT, onChange);
  return () => window.removeEventListener(SCALE_EVENT, onChange);
}
function setScale(update: (v: number) => number) {
  try {
    localStorage.setItem(FONT_SCALE_KEY, String(update(readScale())));
  } catch {
    // depolama kapalı (gizli sekme vb.) — tercih kaydedilmez
  }
  window.dispatchEvent(new Event(SCALE_EVENT));
}

function relativeDay(iso: string | null): string | null {
  if (!iso) return null;
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (days <= 0) return 'bugün';
  if (days === 1) return 'yarın';
  return `${days} gün sonra`;
}

// Öğrencinin bu soruyla geçmişi (useQuestionBankViewer → user_question_stats).
function QuestionStatStrip({ stat }: { stat: QuestionStat }) {
  const review = stat.is_mastered ? null : relativeDay(stat.next_review_at);
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-black sm:text-xs">
      <span className="flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-1 text-indigo-600 dark:text-indigo-300">
        <RotateCcw className="h-3 w-3" /> {stat.total_attempts} kez çözdün
      </span>
      <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-3 w-3" /> {stat.correct_attempts} doğru
      </span>
      <span className="flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-1 text-rose-600 dark:text-rose-400">
        <XCircle className="h-3 w-3" /> {stat.wrong_attempts} yanlış
      </span>
      {stat.last_answer_correct != null && (
        <span className="rounded-full border border-default px-2.5 py-1 text-muted-foreground">
          Son cevabın: <span className={stat.last_answer_correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>{stat.last_answer_correct ? 'doğru' : 'yanlış'}</span>
        </span>
      )}
      {stat.is_mastered ? (
        <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-amber-700 dark:text-amber-300">
          <Award className="h-3 w-3" /> Öğrendin
        </span>
      ) : review ? (
        <span className="rounded-full border border-default px-2.5 py-1 text-muted-foreground">Tekrar: {review}</span>
      ) : null}
    </div>
  );
}

export default function QuestionBankBoard({
  questions: initialQuestions,
  basePath,
  gradeId,
  lessonId,
  unitId,
  commentCounts,
  topicTitle,
  gradeName,
  lessonName,
  loFilters = [],
}: {
  questions: QuizQuestion[];
  basePath: string;
  gradeId: number;
  lessonId: number;
  unitId: number;
  commentCounts: Record<number, number>;
  topicTitle?: string;
  gradeName?: string;
  lessonName?: string;
  loFilters?: TopicLoFilterOption[];
}) {
  const isAdmin = useIsAdmin();
  const profileRole = useProfileRole();
  const isTeacherOrAdmin = profileRole === 'teacher' || profileRole === 'admin';
  const [boardModeOpen, setBoardModeOpen] = useState(false);
  const { user, supabase } = useAuth();
  const [questions, setQuestions] = useState(initialQuestions);
  const [loFilter, setLoFilter] = useState<number | null>(null);
  useEffect(() => {
    if (loFilters.length < 2) return;
    const raw = Number(new URLSearchParams(window.location.search).get('lo'));
    if (Number.isInteger(raw) && loFilters.some((f) => f.id === raw)) {
      setLoFilter(raw);
    }
  }, [loFilters]);
  const loQuestionIdSet = useMemo(() => {
    if (loFilter == null) return null;
    const found = loFilters.find((f) => f.id === loFilter);
    return found ? new Set(found.questionIds) : null;
  }, [loFilter, loFilters]);
  const loFilteredQuestions = useMemo(
    () => (loQuestionIdSet ? questions.filter((q) => loQuestionIdSet.has(q.id)) : questions),
    [questions, loQuestionIdSet]
  );
  const [savedQuestionIds, setSavedQuestionIds] = useState<Set<number>>(() => new Set());
  const [publicStats, setPublicStats] = useState<Map<number, QuestionPublicStat>>(() => new Map());
  const [likedQuestionIds, setLikedQuestionIds] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    if (initialQuestions.length === 0) return;
    let cancelled = false;
    const ids = initialQuestions.map((q) => q.id);
    fetchQuestionPublicStats(supabase, ids).then((map) => {
      if (!cancelled) setPublicStats(map);
    });
    return () => {
      cancelled = true;
    };
  }, [supabase, initialQuestions]);

  useEffect(() => {
    if (!user || initialQuestions.length === 0) return;
    let cancelled = false;
    const ids = initialQuestions.map((q) => q.id);
    fetchMySavedRefs(supabase, { questionIds: ids }).then(({ savedQuestionIds: savedIds }) => {
      if (!cancelled) setSavedQuestionIds(savedIds);
    });
    fetchMyLikedQuestionIds(supabase, user.id, ids).then((likedIds) => {
      if (!cancelled) setLikedQuestionIds(likedIds);
    });
    return () => {
      cancelled = true;
    };
  }, [user, supabase, initialQuestions]);

  const handleQuestionSavedChange = useCallback((questionId: number, isSaved: boolean) => {
    setSavedQuestionIds((prev) => {
      const next = new Set(prev);
      if (isSaved) next.add(questionId);
      else next.delete(questionId);
      return next;
    });
  }, []);

  const handleQuestionLikedChange = useCallback((questionId: number, isLiked: boolean, delta: number) => {
    setLikedQuestionIds((prev) => {
      const next = new Set(prev);
      if (isLiked) next.add(questionId);
      else next.delete(questionId);
      return next;
    });
    setPublicStats((prev) => {
      const next = new Map(prev);
      const cur = next.get(questionId) ?? { attemptCount: 0, correctCount: 0, likeCount: 0 };
      next.set(questionId, { ...cur, likeCount: Math.max(0, cur.likeCount + delta) });
      return next;
    });
  }, []);
  const viewer = useQuestionBankViewer(initialQuestions.map((q) => q.id));
  const studentMode = viewer.status === 'student';
  // Öğrenci görünümünde liste varsayılan olarak kapalı (önce gelişim karnesi görünür);
  // kullanıcı Yanlışlarım / Doğrularım / Çözdüklerim kartına basınca ilgili sorular açılır.
  const [studentView, setStudentView] = useState<StudentQuestionView>('none');
  const solvedQuestions = useMemo(
    () => (studentMode ? loFilteredQuestions.filter((q) => viewer.stats.has(q.id)) : loFilteredQuestions),
    [studentMode, loFilteredQuestions, viewer.stats]
  );
  const shownQuestions = useMemo(() => {
    if (!studentMode) return loFilteredQuestions;
    if (studentView === 'wrong') return solvedQuestions.filter((q) => viewer.stats.get(q.id)?.last_answer_correct === false);
    if (studentView === 'correct') return solvedQuestions.filter((q) => viewer.stats.get(q.id)?.last_answer_correct !== false);
    return solvedQuestions;
  }, [studentMode, studentView, loFilteredQuestions, solvedQuestions, viewer.stats]);
  const listOpen = !studentMode || studentView !== 'none';
  const solvedRef = useRef(solvedQuestions);
  const shownRef = useRef(shownQuestions);
  useEffect(() => {
    solvedRef.current = solvedQuestions;
    shownRef.current = shownQuestions;
  });
  // Öğrenci paylaşım linkiyle (?soru=ID) henüz çözmediği bir soruya geldiyse.
  const [lockedSharedQuestion, setLockedSharedQuestion] = useState(false);
  const [answers, setAnswers] = useState<Record<number, AnswerStatus>>({});
  const scale = useSyncExternalStore(subscribeScale, readScale, () => MIN_SCALE);
  const [filter, setFilter] = useState<TypeFilter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  // n: aynı soruya tekrar tıklanınca da (optik) yeniden kaydırılsın diye.
  const [focus, setFocus] = useState<{ id: number; n: number } | null>(null);
  const focusedId = focus?.id ?? null;
  // Yorumlar modalde; UnitDiscussion yalnız modal açılınca monte edilir (soru başına sorgu olmasın).
  const [commentsForId, setCommentsForId] = useState<number | null>(null);
  // Profildeki "Yorumlarım" linkleri vurgulanacak kaydı da taşır (ör. "c88" yorum, "a56" AI cevabı).
  const [highlightTarget, setHighlightTarget] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ questionId: number; target?: string }>).detail;
      if (detail?.questionId == null) return;
      setCommentsForId(detail.questionId);
      setHighlightTarget(detail.target ?? null);
    };
    window.addEventListener('soru-bankasi:open-comments', handler);
    return () => window.removeEventListener('soru-bankasi:open-comments', handler);
  }, []);

  // ?soru=ID paylaşım linki (bkz. QuestionBankHighlight): listeyi aç, filtreyi kaldır, soruya kaydır.
  useEffect(() => {
    const handler = (e: Event) => {
      const questionId = (e as CustomEvent<{ questionId: number }>).detail?.questionId;
      if (questionId == null) return;
      const found = solvedRef.current.some((q) => q.id === questionId);
      setLockedSharedQuestion(!found);
      if (!found) return;
      const index = solvedRef.current.findIndex((q) => q.id === questionId);
      setStudentView('all');
      setFilter('all');
      setVisibleCount((prev) => Math.max(prev, index + 1));
      setFocus((prev) => ({ id: questionId, n: (prev?.n ?? 0) + 1 }));
    };
    window.addEventListener(FOCUS_QUESTION_EVENT, handler);
    return () => window.removeEventListener(FOCUS_QUESTION_EVENT, handler);
  }, []);

  // Kaydırma, soru görünür olduktan SONRA. Sayfa ilk yüklenirken üstteki istemci bileşenleri
  // (test kartı vb.) yüksekliği değiştirip yumuşak kaydırmayı yarıda kesiyor — anında kaydır,
  // sayfa oturunca hedef hâlâ yerinde değilse bir kez daha düzelt.
  useEffect(() => {
    if (focus == null) return;
    const focusedId = focus.id;
    const scrollToTarget = () => {
      const el = document.getElementById(`soru-${focusedId}`);
      if (!el) return;
      const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'instant' });
    };
    scrollToTarget();
    const timer = window.setTimeout(scrollToTarget, 600);
    return () => window.clearTimeout(timer);
  }, [focus]);


  const typeCounts = useMemo(() => {
    const counts = new Map<QuizQuestion['type'], number>();
    for (const q of shownQuestions) counts.set(q.type, (counts.get(q.type) ?? 0) + 1);
    return [...counts.entries()];
  }, [shownQuestions]);

  const matching = filter === 'all' ? shownQuestions : shownQuestions.filter((q) => q.type === filter);
  // Filtreli görünümde de onar onar (kullanıcı isteği, 2026-10-04); filtre değişince ilk 10'a döner.
  const limit = listOpen ? Math.min(visibleCount, matching.length) : 0;
  const visibleIds = new Set(matching.slice(0, limit).map((q) => q.id));
  const hiddenCount = listOpen ? matching.length - visibleIds.size : 0;

  const scoreableIds = useMemo(() => new Set(questions.filter((q) => SCOREABLE_TYPES.has(q.type)).map((q) => q.id)), [questions]);
  const correctCount = Object.entries(answers).filter(([id, st]) => st === 'correct' && scoreableIds.has(Number(id))).length;
  const incorrectCount = Object.entries(answers).filter(([id, st]) => st === 'incorrect' && scoreableIds.has(Number(id))).length;

  const handleSelectStudentView = (next: StudentQuestionView) => {
    setStudentView(next);
    setFilter('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleAnswered = useCallback((questionId: number, status: AnswerStatus) => {
    setAnswers((prev) => (questionId in prev ? prev : { ...prev, [questionId]: status }));
    if (!user && (status === 'correct' || status === 'incorrect')) {
      const isCorrect = status === 'correct';
      void recordGuestQuestionAttempt(supabase, questionId, isCorrect).then((recorded) => {
        if (!recorded) return;
        setPublicStats((prev) => {
          const next = new Map(prev);
          const cur = next.get(questionId) ?? { attemptCount: 0, correctCount: 0, likeCount: 0 };
          next.set(questionId, {
            ...cur,
            attemptCount: cur.attemptCount + 1,
            correctCount: cur.correctCount + (isCorrect ? 1 : 0),
          });
          return next;
        });
      });
    }
  }, [user, supabase]);

  const selectFilter = (next: TypeFilter) => {
    setFilter(next);
    setVisibleCount(PAGE_SIZE);
  };

  // Optik: gizli soruya atlanırsa filtre kalkar ve liste o soruya kadar açılır.
  const jumpTo = useCallback((questionId: number) => {
    const index = shownRef.current.findIndex((q) => q.id === questionId);
    if (index === -1) return;
    setFilter('all');
    setVisibleCount((prev) => Math.max(prev, index + 1));
    setFocus((prev) => ({ id: questionId, n: (prev?.n ?? 0) + 1 }));
  }, []);

  const optikStatus = (id: number): OptikStatus => {
    if (!studentMode) return answers[id];
    const last = viewer.stats.get(id)?.last_answer_correct;
    return last == null ? undefined : last ? 'correct' : 'incorrect';
  };
  // Optik yalnız listede görünen soruları gösterir (kullanıcı isteği, 2026-10-04): ilk 10 soru açıksa
  // 10 kutu, "Sonraki 10 soru" ile liste uzadıkça optik de uzar. Numara listedeki sırayla aynı.
  const optikItems = shownQuestions.flatMap((q, i) => (visibleIds.has(q.id) ? [{ id: q.id, number: i + 1 }] : []));
  const optikAnswered = studentMode ? optikItems.length : Object.keys(answers).length;

  const handleDeleted = useCallback((questionId: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
  }, []);

  const chipCls = (active: boolean) =>
    `inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-all active:scale-[0.98] ${
      active ? 'border-transparent bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950' : 'border-default bg-background text-muted-foreground hover:text-default'
    }`;

  return (
    <>
      {lockedSharedQuestion && (
        <p className="mb-4 rounded-2xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-800 dark:text-amber-300">
          Paylaşılan soruyu henüz çözmedin. Testi başlatınca karşına çıkacak; çözdükten sonra burada cevabı ve istatistiğinle görünür.
        </p>
      )}

      {studentMode && (
        <StudentTopicScorecard
          totalQuestions={questions.length}
          stats={viewer.stats}
          activeView={studentView}
          onSelectView={handleSelectStudentView}
        />
      )}

      {listOpen && shownQuestions.length > 0 && (
        <div className="mb-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            {studentMode ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-default">
                  {studentView === 'wrong'
                    ? `Yanlış yaptığın sorular (${shownQuestions.length})`
                    : studentView === 'correct'
                      ? `Doğru yaptığın sorular (${shownQuestions.length})`
                      : `Tüm çözdüğün sorular (${shownQuestions.length})`}
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectStudentView('none')}
                  className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-default px-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-default"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" /> Gizle
                </button>
              </div>
            ) : correctCount + incorrectCount > 0 ? (
              <p className="flex items-center gap-3 text-muted-foreground" aria-live="polite">
                <span>Bu sayfada:</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> {correctCount} doğru</span>
                <span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400"><XCircle className="h-4 w-4" aria-hidden="true" /> {incorrectCount} yanlış</span>
              </p>
            ) : (
              <p className="text-muted-foreground">Bir şık seç, cevabın anında kontrol edilsin.</p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {isTeacherOrAdmin && (
                <>
                  <button
                    type="button"
                    onClick={() => setBoardModeOpen(true)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-500/18 dark:text-indigo-300"
                    title="Soruları sınıfta tek tek, cevaplar gizli sun"
                  >
                    <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Akıllı Tahta Modu</span>
                  </button>
                  <TeacherWhatsAppShare
                    kind="test"
                    topicTitle={topicTitle ?? 'Konu Testi'}
                    gradeName={gradeName}
                    lessonName={lessonName}
                    path={basePath}
                  />
                </>
              )}
              <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-default bg-background" role="group" aria-label="Yazı boyutu">
                <button type="button" onClick={() => setScale((v) => Math.max(MIN_SCALE, Math.round((v - SCALE_STEP) * 100) / 100))} disabled={scale <= MIN_SCALE} aria-label="Yazıyı küçült" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-default disabled:opacity-40">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-xs font-semibold text-muted-foreground">%{Math.round(scale * 100)}</span>
                <button type="button" onClick={() => setScale((v) => Math.min(MAX_SCALE, Math.round((v + SCALE_STEP) * 100) / 100))} disabled={scale >= MAX_SCALE} aria-label="Yazıyı büyüt" title="Yazıyı büyüt (akıllı tahta için)" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-default disabled:opacity-40">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          {loFilters.length > 1 && (
            <div role="group" aria-label="Konu başlığı" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
              <button
                type="button"
                aria-pressed={loFilter == null}
                onClick={() => {
                  setLoFilter(null);
                  setFilter('all');
                  setVisibleCount(PAGE_SIZE);
                }}
                className={chipCls(loFilter == null)}
              >
                Tümü <span className="opacity-60">{questions.length}</span>
              </button>
              {loFilters.map((lo) => (
                <button
                  key={lo.id}
                  type="button"
                  aria-pressed={loFilter === lo.id}
                  onClick={() => {
                    setLoFilter(lo.id);
                    setFilter('all');
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={chipCls(loFilter === lo.id)}
                >
                  {lo.title} <span className="opacity-60">{lo.questionIds.length}</span>
                </button>
              ))}
            </div>
          )}
          {typeCounts.length > 1 && (
            <div role="group" aria-label="Soru türü" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
              <button type="button" aria-pressed={filter === 'all'} onClick={() => selectFilter('all')} className={chipCls(filter === 'all')}>
                Tümü <span className="opacity-60">{shownQuestions.length}</span>
              </button>
              {typeCounts.map(([type, count]) => (
                <button key={type} type="button" aria-pressed={filter === type} onClick={() => selectFilter(type)} className={chipCls(filter === type)}>
                  {TYPE_LABELS[type]} <span className="opacity-60">{count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {listOpen && (
        <div className="flex items-start gap-3">
        <div className="hidden w-12 shrink-0 self-stretch lg:block">
          <OptikRail items={optikItems} statusOf={optikStatus} onJump={jumpTo} />
        </div>
        <ol className="flex min-w-0 flex-1 flex-col gap-3">
          {shownQuestions.map((q, i) => {
            const stat = studentMode ? viewer.stats.get(q.id) : undefined;
            return (
              <li
                key={q.id}
                id={`soru-${q.id}`}
                // Gizleme inline display:none + ayrı işaretleyici class — noscript override'ı SADECE
                // soru kartlarını hedeflesin diye (bkz. [konu]/page.tsx).
                className={`question-bank-item scroll-mt-24 rounded-[20px] border bg-background p-4 transition-shadow sm:p-5 ${
                  focusedId === q.id ? 'border-indigo-400 ring-2 ring-indigo-500/30' : 'border-default'
                }`}
                style={{ display: visibleIds.has(q.id) ? undefined : 'none' }}
              >
                <QuestionCardHeader question={q} number={i + 1} isAdmin={isAdmin} onDeleted={handleDeleted} />
                {publicStats.get(q.id) && (
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <QuestionDifficultyBadge stat={publicStats.get(q.id)} />
                  </div>
                )}
                {stat && <QuestionStatStrip stat={stat} />}
                {studentMode ? (
                  <QuestionAnswerKeyItem question={q} fontScale={scale} />
                ) : (
                  <QuestionAnswerKeyItem question={q} fontScale={scale} interactive onAnswered={handleAnswered} />
                )}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-default pt-3">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setCommentsForId(q.id)}
                      className="flex min-h-9 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> Yorumlar{commentCounts[q.id] ? ` (${commentCounts[q.id]})` : ''}
                    </button>
                    {(studentMode || viewer.status === 'staff' || answers[q.id] === 'correct' || answers[q.id] === 'incorrect') && (
                      <HelpfulQuestionButton
                        questionId={q.id}
                        liked={!!user && likedQuestionIds.has(q.id)}
                        likeCount={publicStats.get(q.id)?.likeCount ?? 0}
                        onLikedChange={handleQuestionLikedChange}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <SaveQuestionButton
                      question={q}
                      saved={!!user && savedQuestionIds.has(q.id)}
                      onSavedChange={handleQuestionSavedChange}
                    />
                    <ShareQuestionButton question={q} basePath={basePath} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      )}

      {hiddenCount > 0 && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-default bg-background font-semibold text-default transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            Sonraki {Math.min(PAGE_SIZE, hiddenCount)} soru <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
          {hiddenCount > PAGE_SIZE && (
            <button
              type="button"
              onClick={() => setVisibleCount(matching.length)}
              className="min-h-9 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-default hover:underline"
            >
              Kalan {hiddenCount} sorunun tümünü göster
            </button>
          )}
        </div>
      )}

      {listOpen && (
        <QuestionBankOptik
          items={optikItems}
          statusOf={optikStatus}
          onJump={jumpTo}
          answeredCount={optikAnswered}
        />
      )}

      {commentsForId != null && (() => {
        const commentQuestionIndex = questions.findIndex((q) => q.id === commentsForId);
        const activeQuestion = commentQuestionIndex === -1 ? null : questions[commentQuestionIndex];
        if (!activeQuestion) return null;
        return (
          <CommentsModal index={commentQuestionIndex} onClose={() => setCommentsForId(null)}>
            <UnitDiscussion
              gradeId={gradeId}
              lessonId={lessonId}
              unitId={unitId}
              quizQuestionId={activeQuestion.id}
              questionContext={formatQuestionContext(activeQuestion)}
              defaultExpanded
              hideToggle
              highlightTarget={highlightTarget}
              isAdmin={isAdmin}
            />
          </CommentsModal>
        );
      })()}
      {isTeacherOrAdmin && (
        <QuestionBoardModeModal
          open={boardModeOpen}
          onClose={() => setBoardModeOpen(false)}
          questions={matching.length > 0 ? matching : shownQuestions}
          title={topicTitle ?? 'Soru Bankası'}
          subtitle={[gradeName, lessonName].filter(Boolean).join(' · ') || undefined}
        />
      )}
    </>
  );
}
