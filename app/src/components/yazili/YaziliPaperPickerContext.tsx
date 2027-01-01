'use client';

// Yazılı sayfasında öğretmen/admin için tek dokunuşla soru seçme, hesaba otomatik kaydetme
// (telefonda seç → PC'de aç), seçilenleri tek listede görme ve doğrudan Word (.docx) indirme.
// Öğrenci ve misafirlerde hiçbir ek UI çizmez; sunucu HTML'i (SEO/ISR) etkilenmez.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Check, CloudCheck, Eye, FileDown, FileText, Loader2, Plus, Trash2, X } from 'lucide-react';
import { useIsTeacherOrAdmin } from '@/app/src/components/yazili/YaziliTeacherSection';
import MathText from '@/app/src/components/MathText';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import {
  PAPER_COLUMNS_STORAGE_KEY,
  PAPER_INFO_STORAGE_KEY,
  readPaperStorage,
  writePaperStorage,
  type PaperBusy,
} from '@/app/src/components/yazili/YaziliPaperPreview';
import r from '@/app/src/components/robotic/robotic.module.css';

function YaziliPickerDrawerBackGuard({ open, onClose }: { open: boolean; onClose: () => void }) {
  useDismissOnBack(open, onClose);
  return null;
}

export type QuestionSummary = { id: number; text: string; topicTitle: string; loCode?: string | null; modelAnswer?: string | null };
export type DraftPaperItem = { id: number; points: number };
export type TeacherTab = 'pick' | 'edit' | 'download';

type SaveState = 'idle' | 'saving' | 'saved' | 'error';

interface PickerContextValue {
  enabled: boolean;
  loadingDraft: boolean;
  items: DraftPaperItem[];
  selectedIds: number[];
  selectedSet: Set<number>;
  orderAndPointsById: Map<number, { order: number; points: number }>;
  totalPoints: number;
  draftTitle: string;
  setDraftTitle: (title: string) => void;
  school: string;
  teacherName: string;
  updatePaperInfo: (patch: { school?: string; teacherName?: string }) => void;
  columns: 1 | 2 | null;
  setColumns: (n: 1 | 2) => void;
  buildPaperBody: (answerKey: boolean) => string;
  saveState: SaveState;
  busy: PaperBusy;
  downloading: boolean;
  error: string | null;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  teacherTab: TeacherTab;
  setTeacherTab: (tab: TeacherTab) => void;
  toggleQuestion: (id: number) => void;
  removeQuestion: (id: number) => void;
  moveQuestion: (index: number, delta: -1 | 1) => void;
  setItemPoints: (id: number, points: number) => void;
  distributePoints: () => void;
  clearAll: () => void;
  downloadWord: () => Promise<void>;
  downloadPdf: (answerKey?: boolean) => Promise<void>;
  examId: number;
  questionById: Map<number, QuestionSummary>;
}

const PickerContext = createContext<PickerContextValue | null>(null);

function equalPoints(n: number): number[] {
  if (!n) return [];
  const base = Math.floor(100 / n);
  const rem = 100 - base * n;
  return Array.from({ length: n }, (_, i) => base + (i >= n - rem ? 1 : 0));
}

export function useYaziliPaperPicker() {
  return useContext(PickerContext);
}

export function YaziliPaperPickerProvider({
  examId,
  examTitle,
  questions,
  children,
}: {
  examId: number;
  examTitle: string;
  questions: QuestionSummary[];
  children: ReactNode;
}) {
  const enabled = useIsTeacherOrAdmin();
  const [items, setItems] = useState<DraftPaperItem[]>([]);
  const [autoPoints, setAutoPoints] = useState(true);
  const [draftTitle, setDraftTitle] = useState<string>(examTitle);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [busy, setBusy] = useState<PaperBusy>(null);
  const downloading = busy !== null;
  const [error, setError] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [teacherTab, setTeacherTab] = useState<TeacherTab>('pick');
  const [paperInfo, setPaperInfo] = useState<{ school: string; teacherName: string }>(() => {
    const saved = readPaperStorage<{ school?: string; teacherName?: string }>(PAPER_INFO_STORAGE_KEY);
    return { school: saved?.school ?? '', teacherName: saved?.teacherName ?? '' };
  });
  const [columns, setColumnsState] = useState<1 | 2 | null>(() => {
    const saved = readPaperStorage<number>(PAPER_COLUMNS_STORAGE_KEY);
    return saved === 1 || saved === 2 ? saved : null;
  });

  const updatePaperInfo = useCallback((patch: { school?: string; teacherName?: string }) => {
    setPaperInfo((prev) => {
      const next = { ...prev, ...patch };
      writePaperStorage(PAPER_INFO_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const setColumns = useCallback((n: 1 | 2) => {
    setColumnsState(n);
    setError((prev) => (prev === 'Lütfen önce sütun sayısını seçin (Tek sütun veya İki sütun).' ? null : prev));
    writePaperStorage(PAPER_COLUMNS_STORAGE_KEY, n);
  }, []);

  const validIds = useMemo(() => new Set(questions.map((q) => q.id)), [questions]);
  const questionById = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const selectedIds = useMemo(() => items.map((i) => i.id), [items]);
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const orderAndPointsById = useMemo(
    () => new Map(items.map((it, idx) => [it.id, { order: idx + 1, points: it.points }])),
    [items]
  );
  const totalPoints = useMemo(() => items.reduce((s, it) => s + it.points, 0), [items]);
  const hydratedRef = useRef(false);
  const dirtyRef = useRef(false);

  const applyPoints = useCallback((nextItems: DraftPaperItem[], auto: boolean): DraftPaperItem[] => {
    if (!auto) return nextItems;
    const pts = equalPoints(nextItems.length);
    return nextItems.map((it, i) => ({ ...it, points: pts[i] ?? 0 }));
  }, []);

  // Öğretmen/admin oturumu açıldığında daha önce (telefondan veya PC'den) kaydedilen taslağı çek.
  useEffect(() => {
    if (!enabled) {
      hydratedRef.current = false;
      dirtyRef.current = false;
      return;
    }
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) setLoadingDraft(true);
    });
    fetch(`/api/ogretmen/yazili/taslak?examId=${examId}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {
        draft?: { items?: { id: number; points?: number }[]; autoPoints?: boolean; title?: string } | null;
        profileDefaults?: { school?: string; teacherName?: string } | null;
      } | null) => {
        if (cancelled) return;
        const auto = data?.draft?.autoPoints !== false;
        const loadedItems = Array.isArray(data?.draft?.items)
          ? data!.draft!.items!
              .map((i) => ({ id: Number(i.id), points: Number.isFinite(Number(i.points)) ? Math.max(0, Math.round(Number(i.points))) : 0 }))
              .filter((i) => validIds.has(i.id))
          : [];
        setAutoPoints(auto);
        setItems(applyPoints(loadedItems, auto));
        if (data?.draft?.title) setDraftTitle(data.draft.title);
        if (loadedItems.length > 0) setSaveState('saved');
        // Okul/öğretmen bilgisi bu cihazda elle düzenlenmediyse profilden doldur.
        const savedInfo = readPaperStorage<{ school?: string; teacherName?: string }>(PAPER_INFO_STORAGE_KEY);
        if (!savedInfo && data?.profileDefaults) {
          setPaperInfo({
            school: data.profileDefaults.school ?? '',
            teacherName: data.profileDefaults.teacherName ?? '',
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          hydratedRef.current = true;
          setLoadingDraft(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, examId, validIds, applyPoints]);

  // Her seçim değişikliğinde otomatik olarak hesaba kaydet (500ms bekletmeli).
  useEffect(() => {
    if (!enabled || !hydratedRef.current || !dirtyRef.current) return;
    setSaveState('saving');
    const timer = setTimeout(() => {
      fetch('/api/ogretmen/yazili/taslak', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examId, items, autoPoints, title: draftTitle }),
        keepalive: true,
      })
        .then((res) => setSaveState(res.ok ? 'saved' : 'error'))
        .catch(() => setSaveState('error'));
    }, 500);
    return () => clearTimeout(timer);
  }, [enabled, examId, items, autoPoints, draftTitle]);

  const toggleQuestion = useCallback(
    (id: number) => {
      dirtyRef.current = true;
      setError(null);
      setItems((prev) => {
        const exists = prev.some((x) => x.id === id);
        const next = exists ? prev.filter((x) => x.id !== id) : [...prev, { id, points: 0 }];
        return applyPoints(next, autoPoints);
      });
    },
    [autoPoints, applyPoints]
  );

  const removeQuestion = useCallback(
    (id: number) => {
      dirtyRef.current = true;
      setError(null);
      setItems((prev) => applyPoints(prev.filter((x) => x.id !== id), autoPoints));
    },
    [autoPoints, applyPoints]
  );

  const moveQuestion = useCallback((index: number, delta: -1 | 1) => {
    dirtyRef.current = true;
    setError(null);
    setItems((prev) => {
      const target = index + delta;
      if (index < 0 || index >= prev.length || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  }, []);

  const setItemPoints = useCallback((id: number, points: number) => {
    dirtyRef.current = true;
    setAutoPoints(false);
    const safePts = Number.isFinite(points) ? Math.max(0, Math.min(100, Math.round(points))) : 0;
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, points: safePts } : it)));
  }, []);

  const distributePoints = useCallback(() => {
    dirtyRef.current = true;
    setAutoPoints(true);
    setItems((prev) => applyPoints(prev, true));
  }, [applyPoints]);

  const clearAll = useCallback(() => {
    dirtyRef.current = true;
    setError(null);
    setItems([]);
  }, []);

  const buildPaperBody = useCallback(
    (answerKey: boolean) =>
      JSON.stringify({
        examId,
        items,
        school: paperInfo.school,
        teacherName: paperInfo.teacherName,
        title: draftTitle,
        answerKey,
        columns: columns ?? 1,
      }),
    [examId, items, paperInfo.school, paperInfo.teacherName, draftTitle, columns]
  );

  const downloadPaper = useCallback(
    async (kind: Exclude<PaperBusy, null>, endpoint: string, answerKey: boolean, fallbackName: string, errLabel: string) => {
      if (!items.length || busy !== null) return;
      if (!answerKey && columns === null) {
        setError('Lütfen önce sütun sayısını seçin (Tek sütun veya İki sütun).');
        return;
      }
      setBusy(kind);
      setError(null);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: buildPaperBody(answerKey),
        });
        if (!res.ok) {
          const body = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error || errLabel);
        }
        const blob = await res.blob();
        const cd = res.headers.get('Content-Disposition') || '';
        const match = cd.match(/filename="([^"]+)"/);
        const fileName = match?.[1] || fallbackName;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      } catch (err) {
        setError(err instanceof Error ? err.message : errLabel);
      } finally {
        setBusy(null);
      }
    },
    [items.length, busy, columns, buildPaperBody]
  );

  const downloadWord = useCallback(
    () => downloadPaper('word', '/api/ogretmen/yazili/word', false, 'yazili-kagidi.docx', 'Word dosyası indirilemedi'),
    [downloadPaper]
  );

  const downloadPdf = useCallback(
    (answerKey = false) =>
      downloadPaper(
        answerKey ? 'key' : 'paper',
        '/api/ogretmen/yazili/pdf',
        answerKey,
        answerKey ? 'cevap-anahtari.pdf' : 'yazili-kagidi.pdf',
        'PDF dosyası indirilemedi'
      ),
    [downloadPaper]
  );

  const updateDraftTitle = useCallback((nextTitle: string) => {
    dirtyRef.current = true;
    setDraftTitle(nextTitle);
  }, []);

  const value = useMemo<PickerContextValue>(
    () => ({
      enabled,
      loadingDraft,
      items,
      selectedIds,
      selectedSet,
      orderAndPointsById,
      totalPoints,
      draftTitle,
      setDraftTitle: updateDraftTitle,
      school: paperInfo.school,
      teacherName: paperInfo.teacherName,
      updatePaperInfo,
      columns,
      setColumns,
      buildPaperBody,
      saveState,
      busy,
      downloading,
      error,
      drawerOpen,
      setDrawerOpen,
      teacherTab,
      setTeacherTab,
      toggleQuestion,
      removeQuestion,
      moveQuestion,
      setItemPoints,
      distributePoints,
      clearAll,
      downloadWord,
      downloadPdf,
      examId,
      questionById,
    }),
    [enabled, loadingDraft, items, selectedIds, selectedSet, orderAndPointsById, totalPoints, draftTitle, updateDraftTitle, paperInfo.school, paperInfo.teacherName, updatePaperInfo, columns, setColumns, buildPaperBody, saveState, busy, downloading, error, drawerOpen, teacherTab, toggleQuestion, removeQuestion, moveQuestion, setItemPoints, distributePoints, clearAll, downloadWord, downloadPdf, examId, questionById]
  );

  return (
    <PickerContext.Provider value={value}>
      {children}

      {/* Mobilde sabit alt seçim çubuğu açıkken son ünitenin/kartın üstüne binmemesi için kaydırma boşluğu */}
      {enabled && selectedIds.length > 0 && teacherTab === 'pick' && (
        <div className="h-24 shrink-0 lg:hidden" aria-hidden="true" />
      )}

      {/* Öğretmen sabit alt araç çubuğu: yalnız mobilde (< lg) ve 1. adımda (Soru seç) */}
      {enabled && selectedIds.length > 0 && teacherTab === 'pick' && (
        <div
          role="region"
          aria-label="Seçilen yazılı soruları"
          className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-2xl lg:hidden"
        >
          <div className={`flex items-center justify-between gap-2 rounded-2xl p-3 shadow-2xl ${r.panel} ${r.neonBorder}`}>
            <div className="flex min-w-0 items-center gap-2.5 pl-1">
              <span className={`inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-xl px-2 text-sm font-extrabold ${r.chipBox}`}>
                {selectedIds.length}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-default">{selectedIds.length} soru seçildi</p>
                <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  {saveState === 'saving' ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> Hesaba kaydediliyor…
                    </>
                  ) : saveState === 'error' ? (
                    <span className="text-rose-500">Kaydedilemedi, tekrar denenecek</span>
                  ) : (
                    <>
                      <CloudCheck className="h-3 w-3 text-emerald-500" aria-hidden="true" /> Hesabında kayıtlı
                    </>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setTeacherTab('edit');
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl px-4 text-sm font-bold text-white ${r.btnNeon} ${r.btnText}`}
            >
              Sonraki <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {error && (
            <p role="alert" className="mt-1.5 rounded-xl bg-rose-500/95 px-3 py-1.5 text-center text-xs font-semibold text-white shadow">
              {error}
            </p>
          )}
        </div>
      )}

      {/* Seçilen Sorular Çekmecesi / Modalı */}
      <YaziliPickerDrawerBackGuard open={Boolean(enabled && drawerOpen)} onClose={() => setDrawerOpen(false)} />
      {enabled && drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="secilen-sorular-baslik"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className={`flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl ${r.panel}`}>
            <header className={`flex items-center justify-between gap-3 border-b px-5 py-4 ${r.divider}`}>
              <div>
                <h2 id="secilen-sorular-baslik" className={`text-base font-bold uppercase text-default sm:text-lg ${r.display}`}>
                  Seçtiğin sorular ({selectedIds.length})
                </h2>
                <p className="text-xs text-muted-foreground">
                  Hesabında otomatik saklanır — telefonda seçip bilgisayardan indirip yazdırabilirsin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Kapat"
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${r.iconBtn}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <div className="mb-3">
                <label htmlFor="yazili-baslik-input" className="mb-1 block text-xs font-bold text-muted-foreground">
                  Yazılı başlığı
                </label>
                <input
                  id="yazili-baslik-input"
                  type="text"
                  value={draftTitle}
                  onChange={(e) => updateDraftTitle(e.target.value)}
                  maxLength={120}
                  className="min-h-10 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm text-default outline-none focus:border-[var(--neon)]"
                />
              </div>
              {selectedIds.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">Henüz soru seçmedin.</p>
              ) : (
                <ol className="flex flex-col gap-2.5">
                  {selectedIds.map((id, idx) => {
                    const q = questionById.get(id);
                    if (!q) return null;
                    return (
                      <li key={id} className={`flex items-start gap-3 rounded-2xl p-3.5 ${r.item}`}>
                        <span className={`h-7 w-7 shrink-0 text-xs ${r.chipBox}`}>{idx + 1}</span>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[11px] font-semibold text-muted-foreground">{q.topicTitle}</span>
                          <p className="mt-0.5 line-clamp-3 text-sm leading-relaxed text-default">
                            <MathText text={q.text} />
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeQuestion(id)}
                          aria-label={`${idx + 1}. soruyu çıkar`}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            <footer className={`flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3.5 ${r.divider}`}>
              <div className="flex items-center gap-2">
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-xs font-semibold text-muted-foreground hover:text-rose-500"
                  >
                    Tümünü temizle
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void downloadPdf(true)}
                  disabled={!selectedIds.length || downloading}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold sm:text-sm ${r.btnGhost}`}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" /> Cevap Anahtarı (PDF)
                </button>
                <button
                  type="button"
                  onClick={() => void downloadPdf(false)}
                  disabled={!selectedIds.length || downloading}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold sm:text-sm ${r.btnGhost}`}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" /> PDF indir
                </button>
                <button
                  type="button"
                  onClick={() => void downloadWord()}
                  disabled={!selectedIds.length || downloading}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-bold text-white sm:text-sm ${r.btnNeon} ${r.btnText}`}
                >
                  {downloading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <FileText className="h-4 w-4" aria-hidden="true" />}
                  Word indir (.docx)
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </PickerContext.Provider>
  );
}

// Her soru kartının sağ üstünde (yalnız öğretmen/admin için) tek dokunuşla ekle/çıkar düğmesi.
export function YaziliPickButton({ questionId }: { questionId: number }) {
  const ctx = useYaziliPaperPicker();
  if (!ctx?.enabled) return null;
  const picked = ctx.selectedSet.has(questionId);
  return (
    <button
      type="button"
      onClick={() => ctx.toggleQuestion(questionId)}
      aria-pressed={picked}
      aria-label={picked ? 'Kağıttan çıkar' : 'Kağıda ekle'}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
        picked ? `${r.btnNeon} ${r.btnText} text-white` : r.btnGhost
      }`}
    >
      {picked ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

// Soru kartı kabuğu: öğretmen soruyu seçtiğinde kartı camgöbeği vurgular ve "Kağıtta · N. soru · P puan" rozetini gösterir.
export function YaziliQuestionCardShell({ questionId, children }: { questionId: number; children: ReactNode }) {
  const ctx = useYaziliPaperPicker();
  const info = ctx?.enabled ? ctx.orderAndPointsById.get(questionId) : undefined;
  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 transition-colors ${
        info ? `${r.item} ${r.neonBorder} ${r.tint}` : r.item
      }`}
    >
      {info && (
        <div className="mb-2.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-600 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-cyan-500 dark:text-slate-950">
            <Check className="h-3 w-3" aria-hidden="true" />
            Kağıtta · {info.order}. soru · {info.points} puan
          </span>
        </div>
      )}
      {children}
    </div>
  );
}

// Masaüstü sağ sidebar kartı: öğretmen/admin en az 1 soru seçtiğinde soru metinleriyle canlı listeyi gösterir.
export function YaziliSidebarSelectedCard() {
  const ctx = useYaziliPaperPicker();
  if (!ctx?.enabled || ctx.selectedIds.length === 0) return null;

  const { selectedIds, questionById, saveState, downloading, error, removeQuestion, clearAll, downloadWord, downloadPdf, setDrawerOpen } = ctx;

  return (
    <section
      aria-labelledby="sidebar-secilen-sorular"
      className={`flex flex-col gap-3 rounded-2xl p-4 ${r.panel} ${r.neonBorder}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 id="sidebar-secilen-sorular" className={`text-xs font-extrabold uppercase tracking-wide text-default ${r.display}`}>
            Seçtiğin sorular ({selectedIds.length})
          </h2>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
            {saveState === 'saving' ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> Kaydediliyor…
              </>
            ) : saveState === 'error' ? (
              <span className="text-rose-500">Kaydedilemedi</span>
            ) : (
              <>
                <CloudCheck className="h-3 w-3 text-emerald-500" aria-hidden="true" /> Hesabında kayıtlı
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="shrink-0 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-rose-500"
        >
          Temizle
        </button>
      </div>

      <ol className="flex max-h-[38vh] flex-col gap-2 overflow-y-auto pr-0.5">
        {selectedIds.map((id, idx) => {
          const q = questionById.get(id);
          if (!q) return null;
          return (
            <li key={id} className={`flex items-start gap-2 rounded-xl p-2.5 ${r.item}`}>
              <span className={`h-6 w-6 shrink-0 text-[11px] ${r.chipBox}`}>{idx + 1}</span>
              <div className="min-w-0 flex-1">
                <span className="block truncate text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {q.topicTitle}
                </span>
                <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-default">
                  <MathText text={q.text} />
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeQuestion(id)}
                aria-label={`${idx + 1}. soruyu çıkar`}
                className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>

      {error && (
        <p role="alert" className="rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-rose-500">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-1.5 pt-0.5">
        <button
          type="button"
          onClick={() => void downloadWord()}
          disabled={downloading}
          className={`inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold text-white ${r.btnNeon} ${r.btnText}`}
        >
          {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <FileText className="h-3.5 w-3.5" aria-hidden="true" />}
          Word indir (.docx)
        </button>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => void downloadPdf(false)}
            disabled={downloading}
            className={`inline-flex min-h-9 items-center justify-center gap-1 rounded-xl px-2.5 text-xs font-bold ${r.btnGhost}`}
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" /> PDF indir
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`inline-flex min-h-9 items-center justify-center gap-1 rounded-xl px-2.5 text-xs font-bold ${r.btnGhost}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Düzenle
          </button>
        </div>
      </div>
    </section>
  );
}
