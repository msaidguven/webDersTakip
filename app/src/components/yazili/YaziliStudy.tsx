'use client';

// Yazılı sayfasının ana etkileşim alanı:
//  - Öğrenci/misafir: 1) ünite/konu seç, 2) yazılı provası başlat | soruları gör
//  - Öğretmen/admin:  sorular doğrudan açık (sayfa başına 10 soru), üstte Ünite/Konu + Zorluk filtresi,
//                     her soruda tek dokunuşla Seç (otomatik hesaba kaydolur).
// Tüm sorular sunucu HTML'inde durur (SEO); aktif sayfada olmayanlar display:none ile gizlenir.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from '@/app/src/components/AppLink';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, FileDown, FileText, GripVertical, ListChecks, Loader2, Plus, RotateCcw, ScanEye, SlidersHorizontal, X } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { YaziliLiveExam, type LiveExamProps } from '@/app/src/components/yazili/YaziliLiveExam';
import { useYaziliPaperPicker, type TeacherTab } from '@/app/src/components/yazili/YaziliPaperPickerContext';
import { ColumnsIcon, PaperPreview } from '@/app/src/components/yazili/YaziliPaperPreview';
import MathText from '@/app/src/components/MathText';
import { DIFFICULTY_BAND_LABEL, type DifficultyBand, type LoOption } from '@/app/src/lib/yazili/papers';
import { splitAnswerLines } from '@/app/src/lib/yazili/formatAnswer';
import { useDismiss } from '@/app/src/lib/useDismiss';
import { BottomSheet } from '@/app/src/components/ui/BottomSheet';
import r from '@/app/src/components/robotic/robotic.module.css';
import y from '@/app/src/components/yazili/yazili.module.css';

export type StudyTopic = {
  id: number;
  title: string;
  unitTitle: string;
  unitOrder?: number;
  count: number;
  loCodes: string[];
  inScope?: boolean;
  bandCounts: Record<DifficultyBand, number>;
};

export type StudyQuestionItem = {
  id: number;
  topicId: number;
  band: DifficultyBand;
  loCode: string | null;
  node: ReactNode;
};

export const YAZILI_LIST_CLASS = 'yazili-question-list';
const BANDS = Object.keys(DIFFICULTY_BAND_LABEL) as DifficultyBand[];
const TEACHER_PAGE_SIZE = 10;
const STUDENT_PAGE_SIZE = 1;

type StudyQuestionStatus = 'learned' | 'review';
const STUDY_DRAFTS_KEY = 'yazili-study-drafts-v1';
const STUDY_ANSWER_MAX_LEN = 2000;
const STATUS_API_CHUNK = 500;

function readStudyDrafts(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STUDY_DRAFTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function writeStudyDraft(questionId: number, value: string) {
  if (typeof window === 'undefined') return;
  try {
    const drafts = readStudyDrafts();
    const key = String(questionId);
    if (value.trim().length === 0) delete drafts[key];
    else drafts[key] = value;
    window.localStorage.setItem(STUDY_DRAFTS_KEY, JSON.stringify(drafts));
  } catch {
    // Gizli sekme veya depolama doluysa sessizce geç.
  }
}

// Öğrenci çalışma modunda soru başına isteğe bağlı, tarayıcıda saklanan kısa cevap alanı
// ve hesaba (DB) kaydedilen Öğrendim / Tekrar çöz durum düğmeleri.
function StudentAnswerBox({
  questionId,
  status,
  saving,
  statusHint,
  onSetStatus,
}: {
  questionId: number;
  status: StudyQuestionStatus | null;
  saving: boolean;
  statusHint: string | null;
  onSetStatus: (next: StudyQuestionStatus | null) => void;
}) {
  const [value, setValue] = useState<string>(() => readStudyDrafts()[String(questionId)] ?? '');

  const onChange = (next: string) => {
    setValue(next);
    writeStudyDraft(questionId, next);
  };

  const toggleStatus = (target: StudyQuestionStatus) => {
    onSetStatus(status === target ? null : target);
  };

  return (
    <div className="mt-2.5 rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)]/80 p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={`yazili-cevap-taslak-${questionId}`}
          className="text-xs font-semibold text-muted-foreground"
        >
          Kendi cevabın <span className="font-normal">(isteğe bağlı)</span>
        </label>
        <div className="flex items-center gap-1.5" role="group" aria-label="Soru çalışma durumu">
          <button
            type="button"
            disabled={saving}
            aria-pressed={status === 'learned'}
            onClick={() => toggleStatus('learned')}
            className={`inline-flex min-h-7 items-center gap-1 rounded-lg border px-2.5 text-xs font-bold transition-colors disabled:opacity-60 ${
              status === 'learned'
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'border-[var(--edge)] bg-transparent text-muted-foreground hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Öğrendim
          </button>
          <button
            type="button"
            disabled={saving}
            aria-pressed={status === 'review'}
            onClick={() => toggleStatus('review')}
            className={`inline-flex min-h-7 items-center gap-1 rounded-lg border px-2.5 text-xs font-bold transition-colors disabled:opacity-60 ${
              status === 'review'
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-600 dark:text-amber-400'
                : 'border-[var(--edge)] bg-transparent text-muted-foreground hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            Tekrar çöz
          </button>
        </div>
      </div>
      <textarea
        id={`yazili-cevap-taslak-${questionId}`}
        rows={3}
        maxLength={STUDY_ANSWER_MAX_LEN}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="İstersen önce kendi cevabını yazıp örnek cevapla karşılaştırabilirsin…"
        className="min-h-[4.75rem] w-full resize-y rounded-xl border border-[var(--edge)] bg-[var(--bg)]/50 px-3 py-2 text-sm leading-relaxed text-default outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-[var(--neon)]"
      />
      {(value.length > 0 || statusHint) && (
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-muted-foreground">
            {statusHint ? (
              <span className="font-medium text-amber-600 dark:text-amber-400">{statusHint}</span>
            ) : value.trim().length > 0 ? (
              'Bu tarayıcıda otomatik kaydedildi.'
            ) : null}
          </p>
          {value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="text-xs font-semibold text-muted-foreground transition-colors hover:text-rose-500"
            >
              Temizle
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const toggleIn = <T,>(set: Set<T>, v: T) => {
  const next = new Set(set);
  if (next.has(v)) next.delete(v);
  else next.add(v);
  return next;
};

type UnitGroup = { unitTitle: string; unitOrder: number; topics: StudyTopic[]; totalQuestions: number };

function groupByUnit(topics: StudyTopic[]): UnitGroup[] {
  const map = new Map<string, UnitGroup>();
  for (const t of topics) {
    const key = t.unitTitle.trim() || 'Konular';
    let group = map.get(key);
    if (!group) {
      group = { unitTitle: key, unitOrder: t.unitOrder ?? 0, topics: [], totalQuestions: 0 };
      map.set(key, group);
    }
    group.topics.push(t);
    group.totalQuestions += t.count;
  }
  return [...map.values()].sort((a, b) => {
    if (a.unitOrder && b.unitOrder && a.unitOrder !== b.unitOrder) return a.unitOrder - b.unitOrder;
    return 0;
  });
}

function pageButtons(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) out.push('ellipsis');
  for (let p = start; p <= end; p++) out.push(p);
  if (end < total - 1) out.push('ellipsis');
  out.push(total);
  return out;
}

export function YaziliStudy({
  topics,
  items,
  exam,
  header,
}: {
  topics: StudyTopic[];
  items: StudyQuestionItem[];
  exam: LiveExamProps;
  header?: { title: string; backHref: string; backLabel: string; questionCount: number };
}) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const role = useProfileRole();
  const picker = useYaziliPaperPicker();
  const isTeacher = Boolean(picker?.enabled);
  // Oturum veya rol henüz çözülmediyse öğrenci kartını flash etme (authLoading dahil!).
  const waitingForRole = authLoading || (isAuthenticated && role === null);

  const selectableTopics = useMemo(() => topics.filter((t) => t.count > 0), [topics]);
  const inScopeTopics = useMemo(() => selectableTopics.filter((t) => t.inScope !== false), [selectableTopics]);

  const [selected, setSelected] = useState<Set<number>>(() => new Set());
  const [bands, setBands] = useState<Set<DifficultyBand>>(() => new Set<DifficultyBand>(['kolay']));
  const [selectedLoCodes, setSelectedLoCodes] = useState<Set<string> | null>(null);
  const [onlyReview, setOnlyReview] = useState(false);
  const [questionStatuses, setQuestionStatuses] = useState<Record<number, StudyQuestionStatus>>({});
  const [savingStatusIds, setSavingStatusIds] = useState<Set<number>>(() => new Set());
  const [statusHintById, setStatusHintById] = useState<Record<number, string>>({});
  const [localTeacherTab, setLocalTeacherTab] = useState<TeacherTab>('pick');
  const teacherTab = picker ? picker.teacherTab : localTeacherTab;
  const [previewOpen, setPreviewOpen] = useState(false);
  const [columnWarning, setColumnWarning] = useState(false);
  const [showList, setShowList] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileLoOpen, setMobileLoOpen] = useState(false);
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);
  const scrollBoxRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const closeMobileSheet = useCallback(() => {
    setShowList(false);
    setMobileLoOpen(false);
  }, []);

  const setTeacherTab = useCallback(
    (tab: TeacherTab) => {
      if (picker) picker.setTeacherTab(tab);
      else setLocalTeacherTab(tab);
      if (tab !== 'pick') closeMobileSheet();
    },
    [picker, closeMobileSheet]
  );

  const itemIdsKey = useMemo(() => items.map((it) => it.id).join(','), [items]);

  useEffect(() => {
    if (!isAuthenticated || isTeacher || !itemIdsKey) return;
    let cancelled = false;
    const allIds = itemIdsKey.split(',').filter(Boolean);
    const chunks: string[][] = [];
    for (let i = 0; i < allIds.length; i += STATUS_API_CHUNK) {
      chunks.push(allIds.slice(i, i + STATUS_API_CHUNK));
    }
    (async () => {
      const merged: Record<number, StudyQuestionStatus> = {};
      for (const chunk of chunks) {
        const res = await fetch(`/api/yazili/calisma-durumu?ids=${chunk.join(',')}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { statuses?: Record<string, StudyQuestionStatus> };
        for (const [k, v] of Object.entries(data.statuses ?? {})) {
          merged[Number(k)] = v;
        }
      }
      if (!cancelled) setQuestionStatuses(merged);
    })().catch(() => {
      // Ağ hatasında sessizce geç; kullanıcı tıklayınca tekrar dener.
    });
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isTeacher, itemIdsKey]);

  const handleSetQuestionStatus = useCallback(
    async (questionId: number, next: StudyQuestionStatus | null) => {
      if (!isAuthenticated) {
        setStatusHintById((prev) => ({
          ...prev,
          [questionId]: 'Kaydetmek için giriş yapmalısın.',
        }));
        return;
      }
      const prevStatus = questionStatuses[questionId] ?? null;
      setStatusHintById((prev) => {
        if (!(questionId in prev)) return prev;
        const copy = { ...prev };
        delete copy[questionId];
        return copy;
      });
      setQuestionStatuses((prev) => {
        const copy = { ...prev };
        if (next === null) delete copy[questionId];
        else copy[questionId] = next;
        return copy;
      });
      setSavingStatusIds((prev) => new Set(prev).add(questionId));
      try {
        const res = await fetch('/api/yazili/calisma-durumu', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId, status: next }),
        });
        if (!res.ok) throw new Error('status_save_failed');
      } catch {
        setQuestionStatuses((prev) => {
          const copy = { ...prev };
          if (prevStatus === null) delete copy[questionId];
          else copy[questionId] = prevStatus;
          return copy;
        });
        setStatusHintById((prev) => ({
          ...prev,
          [questionId]: 'Kaydedilemedi, tekrar dene.',
        }));
      } finally {
        setSavingStatusIds((prev) => {
          const copy = new Set(prev);
          copy.delete(questionId);
          return copy;
        });
      }
    },
    [isAuthenticated, questionStatuses]
  );

  const reviewCount = useMemo(
    () => items.reduce((n, it) => (questionStatuses[it.id] === 'review' ? n + 1 : n), 0),
    [items, questionStatuses]
  );

  const selectedLoCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of items) {
      if (!selected.has(it.topicId) || !it.loCode) continue;
      counts.set(it.loCode, (counts.get(it.loCode) ?? 0) + 1);
    }
    return counts;
  }, [items, selected]);

  const loOptions = useMemo(
    () =>
      (exam.loOptions ?? [])
        .filter((o) => (selectedLoCounts.get(o.code) ?? 0) > 0)
        .map((o) => ({ ...o, pool: selectedLoCounts.get(o.code) ?? 0 })),
    [exam.loOptions, selectedLoCounts]
  );

  const effectiveSelectedLoCodes = useMemo(() => {
    if (!selectedLoCodes) return null;
    const valid = new Set(loOptions.map((o) => o.code));
    const next = new Set([...selectedLoCodes].filter((code) => valid.has(code)));
    return next.size === 0 ? null : next;
  }, [selectedLoCodes, loOptions]);

  const allUnitGroups = useMemo(() => groupByUnit(topics), [topics]);
  const hasMultipleUnits = allUnitGroups.length > 1 || (allUnitGroups.length === 1 && allUnitGroups[0].unitTitle !== 'Konular');
  const sidebarUnits = useMemo(
    () =>
      allUnitGroups.map((group, idx) => ({
        key: `unit-${idx}`,
        unitNo: group.unitOrder > 0 ? group.unitOrder : idx + 1,
        group,
      })),
    [allUnitGroups]
  );
  const [activeUnitKey, setActiveUnitKey] = useState<string | null>(null);
  const activeUnitKeyResolved = activeUnitKey ? (sidebarUnits.find((u) => u.key === activeUnitKey)?.key ?? null) : null;

  const loCodes = useMemo(() => [...new Set(topics.filter((t) => selected.has(t.id)).flatMap((t) => t.loCodes))], [topics, selected]);
  const filteredItems = useMemo(
    () =>
      items.filter(
        (it) =>
          selected.has(it.topicId) &&
          bands.has(it.band) &&
          (!effectiveSelectedLoCodes || (it.loCode !== null && effectiveSelectedLoCodes.has(it.loCode))) &&
          (!onlyReview || questionStatuses[it.id] === 'review')
      ),
    [items, selected, bands, effectiveSelectedLoCodes, onlyReview, questionStatuses]
  );
  const pageSize = isTeacher ? TEACHER_PAGE_SIZE : STUDENT_PAGE_SIZE;
  const visibleTotal = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(visibleTotal / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const endIdx = Math.min(visibleTotal, startIdx + pageSize);
  const activeIds = useMemo(
    () => new Set(filteredItems.slice(startIdx, endIdx).map((it) => it.id)),
    [filteredItems, startIdx, endIdx]
  );

  const selectedTopicTitle = useMemo(
    () => (selected.size === 1 ? topics.find((t) => selected.has(t.id))?.title ?? null : null),
    [topics, selected]
  );
  const summary = [
    selected.size === 0
      ? 'Konu seçilmedi'
      : selectedTopicTitle ?? `${selected.size} konu`,
    effectiveSelectedLoCodes ? `${effectiveSelectedLoCodes.size} kazanım` : null,
    bands.size < BANDS.length
      ? BANDS.filter((b) => bands.has(b)).map((b) => DIFFICULTY_BAND_LABEL[b]).join(', ') || 'Zorluk seçilmedi'
      : null,
    onlyReview ? 'Tekrar çöz' : null,
  ].filter(Boolean).join(' · ');

  const toggleLoCode = (code: string) => {
    setSelectedLoCodes((prev) => {
      const valid = new Set(loOptions.map((o) => o.code));
      const next = prev ? new Set([...prev].filter((c) => valid.has(c))) : new Set<string>();
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next.size === 0 ? null : next;
    });
    setPage(1);
  };
  const clearLoCodes = () => {
    setSelectedLoCodes(null);
    setPage(1);
  };

  const selectSingleTopic = (id: number) => {
    setSelected(new Set([id]));
    setPage(1);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setShowList(true);
    }
  };
  const toggleBand = (b: DifficultyBand) => {
    setBands((s) => toggleIn(s, b));
    setPage(1);
  };
  const openList = () => {
    setShowList(true);
  };
  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
    requestAnimationFrame(() => {
      if (scrollBoxRef.current) scrollBoxRef.current.scrollTop = 0;
    });
  };

  const mobileSheetOpen = !waitingForRole && isMobile && showList && (!isTeacher || teacherTab === 'pick');

  const topicSelectorCard = (
    <div aria-labelledby="calis-baslik" className="flex flex-col p-4 sm:p-5 lg:h-full">
      <div className="flex items-center justify-between gap-2">
        <h2 id="calis-baslik" className="flex items-center gap-2 text-sm font-bold text-default sm:text-base">
          {!isTeacher && <span className={`h-6 w-6 shrink-0 text-xs sm:h-7 sm:w-7 ${r.chipBox}`} aria-hidden="true">1</span>}
          {isTeacher ? 'Ünite ve Konular' : 'Hangi konuya çalışacaksın?'}
        </h2>
      </div>

      {sidebarUnits.length > 0 && hasMultipleUnits ? (
        <div className="mt-3 min-h-0 flex-1 overflow-y-auto rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] divide-y divide-[var(--edge)]">
          {sidebarUnits.map(({ key, unitNo, group }) => {
            const unitSelectable = group.topics.filter((t) => t.count > 0);
            const hasQuestions = unitSelectable.length > 0;
            const hasSelectedInUnit = unitSelectable.some((t) => selected.has(t.id));
            const open = key === activeUnitKeyResolved;

            return (
              <div key={key} className="transition-colors">
                <div className={`flex items-center gap-2.5 px-3 py-2.5 ${open ? 'bg-[color-mix(in_srgb,var(--neon)_6%,transparent)]' : 'hover:bg-[color-mix(in_srgb,var(--neon)_4%,transparent)]'}`}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActiveUnitKey((cur) => (cur === key ? null : key))}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[10px] font-bold uppercase tracking-wide ${open ? r.accent : 'text-muted-foreground'}`}>
                        {unitNo}. Ünite
                      </span>
                      <span className={`mt-0.5 block text-xs font-bold leading-snug sm:text-[13px] ${open ? r.accent : hasQuestions ? 'text-default' : 'text-muted-foreground'}`}>
                        {group.unitTitle}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                          hasSelectedInUnit ? 'bg-[var(--neon)]/15 text-[var(--neon)]' : 'bg-[var(--track)] text-muted-foreground'
                        }`}
                      >
                        {hasSelectedInUnit ? 'Seçili' : hasQuestions ? `${group.totalQuestions} soru` : '0 soru'}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </div>

                {open && (
                  <ul
                    role="radiogroup"
                    aria-label={`${unitNo}. Ünite konuları`}
                    className="border-t border-[var(--edge)] bg-[var(--bg)]/40 py-1.5 pl-4 pr-2"
                  >
                    {group.topics.map((t) => (
                      <li key={t.id} className="py-0.5">
                        <TopicRadioButton
                          title={t.title}
                          count={t.count}
                          selected={selected.has(t.id)}
                          disabled={t.count === 0}
                          onSelect={() => selectSingleTopic(t.id)}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <ul
          role="radiogroup"
          aria-label="Konular"
          className="mt-2.5 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pr-1"
        >
          {inScopeTopics.map((t) => (
            <li key={t.id}>
              <TopicRadioButton
                title={t.title}
                count={t.count}
                selected={selected.has(t.id)}
                disabled={t.count === 0}
                onSelect={() => selectSingleTopic(t.id)}
              />
            </li>
          ))}
        </ul>
      )}

      {isTeacher ? (
        <div className="mt-3 lg:hidden">
          <button
            type="button"
            onClick={openList}
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold ${r.btnGhost}`}
          >
            <ListChecks className="h-4 w-4" aria-hidden="true" /> Soruları gör ({visibleTotal})
          </button>
        </div>
      ) : (
        <>
          <h2 className="mt-5 flex items-center gap-2 text-sm font-bold text-default sm:text-base">
            <span className={`h-6 w-6 shrink-0 text-xs sm:h-7 sm:w-7 ${r.chipBox}`} aria-hidden="true">2</span>
            Nasıl çalışmak istersin?
          </h2>
          <div className="mt-2.5">
            {selected.size === 0 ? (
              <p className="text-sm text-muted-foreground">Başlamak için en az bir konu seç.</p>
            ) : (
              <YaziliLiveExam
                {...exam}
                loCodes={loCodes}
                secondary={
                  <button type="button" onClick={openList} className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold lg:hidden ${r.btnGhost}`}>
                    <ListChecks className="h-4 w-4" aria-hidden="true" /> Soruları gör ({visibleTotal})
                  </button>
                }
              />
            )}
          </div>
        </>
      )}
    </div>
  );

  const filterControlsNode = (
    <div className="flex flex-wrap items-center gap-1.5">
      <div role="group" aria-label="Zorluk filtresi" className="flex flex-wrap items-center gap-1">
        {BANDS.map((b) => {
          const active = bands.has(b);
          return (
            <button
              key={b}
              type="button"
              aria-pressed={active}
              onClick={() => toggleBand(b)}
              className={`inline-flex min-h-8 items-center rounded-xl border px-2.5 text-xs font-bold transition-colors ${
                active
                  ? `${r.neonBorder} ${r.tint} ${r.accent}`
                  : 'border-[var(--edge)] bg-transparent text-muted-foreground hover:text-default'
              }`}
            >
              {DIFFICULTY_BAND_LABEL[b]}
            </button>
          );
        })}
      </div>
      {!isTeacher && isAuthenticated && (
        <button
          type="button"
          aria-pressed={onlyReview}
          onClick={() => {
            setOnlyReview((v) => !v);
            setPage(1);
          }}
          className={`inline-flex min-h-8 items-center gap-1 rounded-xl border px-2.5 text-xs font-bold transition-colors ${
            onlyReview
              ? 'border-amber-500/50 bg-amber-500/15 text-amber-600 dark:text-amber-400'
              : 'border-[var(--edge)] bg-transparent text-muted-foreground hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          Tekrar çöz{reviewCount > 0 ? ` (${reviewCount})` : ''}
        </button>
      )}
      {isTeacher && loOptions.length > 0 && (
        isMobile ? (
          <button
            type="button"
            aria-expanded={mobileLoOpen}
            onClick={() => setMobileLoOpen((v) => !v)}
            className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors ${
              mobileLoOpen || effectiveSelectedLoCodes
                ? `${r.neonBorder} ${r.tint} ${r.accent}`
                : `${r.btnGhost} border-[var(--edge)]`
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            {effectiveSelectedLoCodes ? `Kazanım (${effectiveSelectedLoCodes.size})` : 'Kazanım'}
          </button>
        ) : (
          <LoFilterMenu
            loOptions={loOptions}
            selectedLoCodes={effectiveSelectedLoCodes}
            onToggleLoCode={toggleLoCode}
            onClearLoCodes={clearLoCodes}
          />
        )
      )}
    </div>
  );

  const emptyListText = onlyReview
    ? 'Bu seçimde "Tekrar çöz" olarak işaretlediğin soru yok.'
    : selected.size === 0
      ? hasMultipleUnits
        ? 'Yazılı sorularını görmek için bir ünite açıp konu seç.'
        : 'Yazılı sorularını görmek için bir konu seç.'
      : bands.size === 0
        ? 'Soruları görmek için en az bir zorluk seç.'
        : 'Bu seçimde soru yok. Farklı bir konu ya da zorluk seç.';

  const questionsListNode = (
    <div
      ref={listRef}
      className={`${YAZILI_LIST_CLASS} hidden min-w-0 scroll-mt-[120px] border-t border-[var(--edge)] p-4 sm:p-5 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:scroll-mt-[80px] lg:border-t-0`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--edge)] pb-3">
        <p className="min-w-0 text-sm">
          <b className="text-default">
            {visibleTotal === 0
              ? '0 soru'
              : isTeacher
                ? `${startIdx + 1}–${endIdx} / ${visibleTotal} soru`
                : `Soru ${safePage} / ${visibleTotal}`}
          </b>
          <span className="text-muted-foreground"> · {summary}</span>
        </p>
        <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
          {filterControlsNode}
        </div>
        <div className="lg:hidden">
          <FilterMenu
            unitGroups={allUnitGroups}
            hasMultipleUnits={allUnitGroups.length > 1 || hasMultipleUnits}
            selected={selected}
            onSelectTopic={selectSingleTopic}
            bands={bands}
            onToggleBand={toggleBand}
            loOptions={isTeacher ? loOptions : []}
            selectedLoCodes={effectiveSelectedLoCodes}
            onToggleLoCode={toggleLoCode}
            onClearLoCodes={clearLoCodes}
          />
        </div>
      </div>

      <ol
        ref={scrollBoxRef}
        className={`mt-3 flex flex-col gap-2.5 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-1.5 ${y.poolList}`}
        style={{ counterReset: `soru ${startIdx}` }}
      >
        {items.map((it) => {
          const isActive = activeIds.has(it.id);
          return (
            <li
              key={it.id}
              data-zorluk={it.band}
              style={isActive ? undefined : { display: 'none' }}
            >
              {it.node}
              {!isTeacher && !mobileSheetOpen && isActive && (
                <StudentAnswerBox
                  key={it.id}
                  questionId={it.id}
                  status={questionStatuses[it.id] ?? null}
                  saving={savingStatusIds.has(it.id)}
                  statusHint={statusHintById[it.id] ?? null}
                  onSetStatus={(next) => void handleSetQuestionStatus(it.id, next)}
                />
              )}
            </li>
          );
        })}
      </ol>

      {visibleTotal === 0 && (
        <p className={`mt-3 rounded-xl p-4 text-sm text-muted-foreground ${r.item}`}>
          {emptyListText}
        </p>
      )}

      {totalPages > 1 && (
        <nav aria-label="Soru sayfaları" className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--edge)] pt-3">
          <button
            type="button"
            onClick={() => goToPage(safePage - 1)}
            disabled={safePage <= 1}
            className={`inline-flex min-h-10 items-center gap-1 rounded-xl px-3 text-sm font-bold disabled:pointer-events-none disabled:opacity-40 ${r.btnGhost}`}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Önceki
          </button>

          {isTeacher ? (
            <div className="flex flex-wrap items-center justify-center gap-1">
              {pageButtons(safePage, totalPages).map((entry, idx) =>
                entry === 'ellipsis' ? (
                  <span key={`e-${idx}`} className="px-1.5 text-sm text-muted-foreground" aria-hidden="true">…</span>
                ) : (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => goToPage(entry)}
                    aria-current={entry === safePage ? 'page' : undefined}
                    className={`grid h-9 min-w-9 place-items-center rounded-xl px-2 text-sm font-bold ${
                      entry === safePage ? `${r.btnNeon} ${r.btnText} text-white` : r.btnGhost
                    }`}
                  >
                    {entry}
                  </button>
                )
              )}
            </div>
          ) : (
            <span className="text-sm font-bold tabular-nums text-muted-foreground">
              {safePage} / {totalPages}
            </span>
          )}

          <button
            type="button"
            onClick={() => goToPage(safePage + 1)}
            disabled={safePage >= totalPages}
            className={`inline-flex min-h-10 items-center gap-1 rounded-xl px-3 text-sm font-bold disabled:pointer-events-none disabled:opacity-40 ${r.btnGhost}`}
          >
            Sonraki <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );

  if (waitingForRole) {
    return <div aria-busy="true" aria-label="Sayfa hazırlanıyor" className={`h-44 animate-pulse rounded-2xl ${r.panel}`} />;
  }

  const renderTeacherSteps = (extraCls: string) =>
    picker && isTeacher ? (
      <nav
        aria-label="Yazılı hazırlama adımları"
        className={`grid grid-cols-3 gap-1 border-b border-[var(--edge)] bg-[var(--bg)]/40 p-1.5 ${extraCls}`}
      >
        {[
          {
            id: 'pick' as const,
            no: 1,
            title: 'Soru seç',
            sub: `${picker.items.length} soru`,
            done: picker.items.length > 0 && teacherTab !== 'pick',
          },
          {
            id: 'edit' as const,
            no: 2,
            title: 'Düzenle',
            sub: (
              <>
                <span className="sm:hidden">{picker.totalPoints} puan</span>
                <span className="hidden sm:inline">
                  {picker.items.length} soru · {picker.totalPoints} puan
                </span>
              </>
            ),
            done: false,
          },
          { id: 'download' as const, no: 3, title: 'İndir', sub: 'PDF · Word', done: false },
        ].map((step) => {
          const active = teacherTab === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setTeacherTab(step.id)}
              aria-current={active ? 'step' : undefined}
              className={`flex items-center justify-center gap-2 rounded-xl border px-2 py-1.5 text-left transition-colors ${
                active
                  ? `${r.neonBorder} ${r.tint}`
                  : 'border-transparent hover:bg-[color-mix(in_srgb,var(--neon)_5%,transparent)]'
              }`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                  step.done
                    ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                    : active
                      ? 'border border-[var(--neon)]/50 bg-[var(--neon)]/10 text-[var(--neon)]'
                      : 'border border-[var(--edge)] text-muted-foreground'
                }`}
                aria-hidden="true"
              >
                {step.done ? <Check className="h-3.5 w-3.5" /> : step.no}
              </span>
              <span className="min-w-0">
                <span className={`block truncate text-xs font-bold sm:text-[13px] ${active ? r.accent : 'text-default'}`}>
                  {step.title}
                </span>
                <span className="block truncate text-[11px] text-muted-foreground">{step.sub}</span>
              </span>
            </button>
          );
        })}
      </nav>
    ) : null;

  const ptsOk = picker ? picker.totalPoints === 100 : false;

  const teacherEditNode = picker ? (
    <div className="flex min-w-0 flex-col p-4 sm:p-5 lg:h-full lg:min-h-0">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--edge)] pb-3">
        <div>
          <h2 className={`text-base font-extrabold uppercase text-default ${r.display}`}>KAĞIDIM</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Oklarla sırayı değiştir, puanı kutudan güncelle.
          </p>
        </div>
        <span className={`text-xs font-bold tabular-nums ${ptsOk ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
          {picker.items.length} soru · {picker.totalPoints} puan
        </span>
      </div>

      <div className="mt-3">
        <label htmlFor="yazili-tab-baslik" className="mb-1 block text-xs font-bold text-muted-foreground">
          Yazılı başlığı
        </label>
        <input
          id="yazili-tab-baslik"
          type="text"
          value={picker.draftTitle}
          onChange={(e) => picker.setDraftTitle(e.target.value)}
          maxLength={120}
          className="min-h-9 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm text-default outline-none focus:border-[var(--neon)]"
        />
      </div>

      <div className="mt-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-1">
        {picker.items.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-muted-foreground">Henüz soru seçmedin.</p>
            <button
              type="button"
              onClick={() => setTeacherTab('pick')}
              className={`mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-bold ${r.btnGhost}`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" /> Soru ekle
            </button>
          </div>
        ) : (
          <ol className="flex flex-col gap-2">
            {picker.items.map((item, idx) => {
              const q = picker.questionById.get(item.id);
              if (!q) return null;
              return (
                <li key={item.id} className={`flex flex-col gap-2.5 rounded-2xl px-3.5 py-3 sm:flex-row sm:items-center sm:gap-2 sm:px-3 sm:py-2.5 ${r.item}`}>
                  <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-2">
                    <GripVertical className="hidden h-4 w-4 shrink-0 text-muted-foreground/60 sm:block" aria-hidden="true" />
                    <span className="w-5 shrink-0 pt-0.5 text-center text-sm font-extrabold tabular-nums text-default sm:pt-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-relaxed text-default sm:line-clamp-2 sm:leading-snug">
                        <MathText text={q.text} />
                      </p>
                      {q.modelAnswer && (
                        <div className="mt-1.5 rounded-r-lg border-l-2 border-emerald-500/80 bg-emerald-500/[0.08] px-2.5 py-1.5 text-xs leading-snug text-emerald-950 dark:border-emerald-400/75 dark:bg-emerald-400/[0.1] dark:text-emerald-100 sm:text-[13px]">
                          {(() => {
                            const ansLines = splitAnswerLines(q.modelAnswer);
                            if (ansLines.length <= 1) {
                              return (
                                <p>
                                  <span className="font-bold text-emerald-700 dark:text-emerald-300">Cevap:</span>{' '}
                                  <MathText text={q.modelAnswer} />
                                </p>
                              );
                            }
                            return (
                              <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-emerald-700 dark:text-emerald-300">Cevap:</span>
                                <ul className={ansLines.every((l) => l.explicitIndex) ? 'flex list-none flex-col gap-0.5 pl-0' : 'flex list-disc flex-col gap-0.5 pl-4 marker:text-emerald-500'}>
                                  {ansLines.map((line, i) => (
                                    <li key={i}>
                                      {line.label ? (
                                        <>
                                          <strong className="font-semibold">{line.label}</strong>{' '}
                                          <MathText text={line.rest} />
                                        </>
                                      ) : (
                                        <MathText text={line.text} />
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })()}
                        </div>
                      )}
                      <span className="mt-1 block text-[11px] font-medium text-muted-foreground sm:mt-0.5">
                        {q.loCode ? `${q.loCode} · ` : ''}{q.topicTitle}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[var(--edge)] pt-2 sm:border-t-0 sm:pt-0">
                    <div className="flex shrink-0 items-center gap-1">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={item.points}
                        onChange={(e) => picker.setItemPoints(item.id, Number(e.target.value))}
                        aria-label={`${idx + 1}. soru puanı`}
                        className="h-8 w-12 rounded-lg border border-[var(--edge)] bg-[var(--panel-solid)] px-1.5 text-center text-xs font-bold tabular-nums text-default outline-none focus:border-[var(--neon)]"
                      />
                      <span className="text-xs font-semibold text-muted-foreground">p</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-0.5 sm:flex-col">
                      <button
                        type="button"
                        onClick={() => picker.moveQuestion(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`${idx + 1}. soruyu yukarı taşı`}
                        className="grid h-7 w-7 place-items-center rounded text-muted-foreground transition-colors hover:bg-[var(--track)] hover:text-default disabled:opacity-30 sm:h-5 sm:w-5"
                      >
                        <ArrowUp className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => picker.moveQuestion(idx, 1)}
                        disabled={idx === picker.items.length - 1}
                        aria-label={`${idx + 1}. soruyu aşağı taşı`}
                        className="grid h-7 w-7 place-items-center rounded text-muted-foreground transition-colors hover:bg-[var(--track)] hover:text-default disabled:opacity-30 sm:h-5 sm:w-5"
                      >
                        <ArrowDown className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => picker.removeQuestion(item.id)}
                      aria-label={`${idx + 1}. soruyu çıkar`}
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--edge)] pt-3">
        <p className={`text-xs font-bold ${ptsOk ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
          {ptsOk ? 'Toplam 100 puan ✓' : `Toplam ${picker.totalPoints} puan — 100 olmalı`}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {picker.items.length > 0 && (
            <button
              type="button"
              onClick={picker.distributePoints}
              className={`text-xs font-bold hover:underline ${r.accent}`}
            >
              Puanları eşit dağıt
            </button>
          )}
          <button
            type="button"
            onClick={() => setTeacherTab('pick')}
            className="inline-flex items-center gap-1 text-xs font-bold text-default hover:underline"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Soru ekle
          </button>
          {picker.items.length > 0 && (
            <button
              type="button"
              onClick={picker.clearAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-rose-500"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Temizle
            </button>
          )}
          <button
            type="button"
            onClick={() => setTeacherTab('download')}
            disabled={picker.items.length === 0}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold text-white disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
          >
            İndir <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  ) : null;

  const paperInputCls = 'mt-1 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 py-2 text-sm text-default outline-none focus:border-[var(--neon)]';

  const requireColumns = () => {
    if (picker && picker.columns === null) {
      setColumnWarning(true);
      return false;
    }
    setColumnWarning(false);
    return true;
  };

  const teacherDownloadNode = picker ? (
    <div className="flex min-w-0 flex-col p-4 sm:p-6 lg:h-full lg:min-h-0 lg:overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--edge)] pb-3">
        <div>
          <h2 className={`text-base font-extrabold uppercase text-default ${r.display}`}>Kağıt bilgileri ve indir</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {picker.draftTitle} · {picker.items.length} soru · {picker.totalPoints} puan
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTeacherTab('edit')}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold ${r.btnGhost}`}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Düzenlemeye dön
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-xs font-medium text-muted-foreground">
          Okul adı
          <input
            type="text"
            value={picker.school}
            onChange={(e) => picker.updatePaperInfo({ school: e.target.value })}
            maxLength={120}
            placeholder="Boş bırakırsan elle yazılacak satır çıkar"
            className={paperInputCls}
          />
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          Öğretmen adı (isteğe bağlı)
          <input
            type="text"
            value={picker.teacherName}
            onChange={(e) => picker.updatePaperInfo({ teacherName: e.target.value })}
            maxLength={120}
            placeholder="İmza alanında görünür"
            className={paperInputCls}
          />
        </label>
        <label className="text-xs font-medium text-muted-foreground sm:col-span-2">
          Sınav başlığı
          <input
            type="text"
            value={picker.draftTitle}
            onChange={(e) => picker.setDraftTitle(e.target.value)}
            maxLength={120}
            className={paperInputCls}
          />
        </label>
        <fieldset
          className={`text-xs font-medium text-muted-foreground sm:col-span-2 ${
            columnWarning && picker.columns === null ? 'rounded-2xl border border-amber-500/60 bg-amber-500/[0.06] p-3 -mx-1' : ''
          }`}
        >
          <legend className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span>Sayfa düzeni</span>
            <span className="text-[11px] font-normal text-muted-foreground/80">
              Cevap anahtarı her zaman tek sütun üretilir.
            </span>
          </legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2" role="radiogroup">
            {([1, 2] as const).map((n) => {
              const active = picker.columns === n;
              return (
                <label
                  key={n}
                  className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-[var(--neon)] bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] text-[var(--neon)]'
                      : 'border-[var(--edge)] text-muted-foreground hover:text-default'
                  }`}
                >
                  <input
                    type="radio"
                    name="yazili-sayfa-duzeni"
                    checked={active}
                    onChange={() => {
                      picker.setColumns(n);
                      setColumnWarning(false);
                    }}
                    className="sr-only"
                  />
                  <ColumnsIcon count={n} />
                  {n === 1 ? 'Tek sütun' : 'İki sütun'}
                </label>
              );
            })}
          </div>
          {columnWarning && picker.columns === null && (
            <p role="alert" className="mt-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
              Lütfen önce sütun sayısını seçin (Tek sütun veya İki sütun).
            </p>
          )}
        </fieldset>
      </div>

      {picker.error && (
        <p role="alert" className="mt-4 rounded-xl bg-rose-500/15 px-3.5 py-2.5 text-xs font-semibold text-rose-500">
          {picker.error}
        </p>
      )}

      {picker.items.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-[var(--edge)] py-8 text-center">
          <p className="text-sm text-muted-foreground">İndirmek için önce en az 1 soru seçmelisin.</p>
          <button
            type="button"
            onClick={() => setTeacherTab('pick')}
            className={`mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-bold ${r.btnGhost}`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Soru seç
          </button>
        </div>
      ) : (
        <>
          {!ptsOk && (
            <p className="mt-4 text-xs font-semibold text-amber-600 dark:text-amber-400">
              Toplam {picker.totalPoints} puan.{' '}
              <button type="button" onClick={() => setTeacherTab('edit')} className="underline">
                Düzenle
              </button>{' '}
              adımında 100&apos;e tamamlayabilirsin (indirme yine de açık).
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => {
                if (!requireColumns()) return;
                setPreviewOpen(true);
              }}
              className={`flex min-h-12 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold ${r.btnGhost}`}
            >
              <ScanEye className="h-4 w-4" aria-hidden="true" /> Önizle
            </button>
            <button
              type="button"
              onClick={() => {
                if (!requireColumns()) return;
                void picker.downloadPdf(false);
              }}
              disabled={picker.downloading}
              className={`flex min-h-12 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold text-white disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
            >
              {picker.busy === 'paper' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <FileDown className="h-4 w-4" aria-hidden="true" />}
              {picker.busy === 'paper' ? 'Hazırlanıyor…' : 'Sınav Kâğıdı (PDF)'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!requireColumns()) return;
                void picker.downloadWord();
              }}
              disabled={picker.downloading}
              className={`flex min-h-12 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold disabled:opacity-50 ${r.btnGhost}`}
            >
              {picker.busy === 'word' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <FileText className="h-4 w-4" aria-hidden="true" />}
              {picker.busy === 'word' ? 'Hazırlanıyor…' : 'Word (.docx)'}
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] leading-snug text-muted-foreground">
            <p>
              Word dosyası düzenlenebilir; içinde cevap anahtarı ayrı sayfadadır. Okul, öğretmen ve sütun tercihin bu cihazda saklanır.
            </p>
            <button
              type="button"
              onClick={() => void picker.downloadPdf(true)}
              disabled={picker.downloading}
              className={`inline-flex shrink-0 items-center gap-1 font-semibold hover:underline disabled:opacity-50 ${r.accent}`}
            >
              {picker.busy === 'key' ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> : <FileDown className="h-3 w-3" aria-hidden="true" />}
              {picker.busy === 'key' ? 'Hazırlanıyor…' : 'Cevap anahtarı (PDF) indir'}
            </button>
          </div>
        </>
      )}

      {previewOpen && (
        <PaperPreview
          load={(answerKey) =>
            fetch('/api/ogretmen/yazili/onizleme', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: picker.buildPaperBody(answerKey),
            })
          }
          busy={picker.busy}
          onDownload={(kind) => {
            if (kind === 'word') void picker.downloadWord();
            else void picker.downloadPdf(kind === 'key');
          }}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </div>
  ) : null;

  const rightColumnNode =
    isTeacher && teacherTab === 'edit'
      ? teacherEditNode
      : isTeacher && teacherTab === 'download'
        ? teacherDownloadNode
        : questionsListNode;

  return (
    <section className={`overflow-hidden lg:flex lg:h-[calc(100dvh-6rem)] lg:min-h-[480px] lg:flex-col ${r.panel}`}>
      {header && (
        <div className="hidden shrink-0 items-center justify-between gap-3 border-b border-[var(--edge)] px-4 py-2 lg:flex">
          <div className="flex min-w-0 items-center gap-2">
            <Link
              href={header.backHref}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-[var(--track)] hover:text-default"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="max-w-[14rem] truncate">{header.backLabel}</span>
            </Link>
            <span className="text-muted-foreground/40" aria-hidden="true">/</span>
            <h1 className={`truncate text-sm font-extrabold uppercase tracking-tight text-default ${r.display}`}>
              {header.title}
            </h1>
          </div>
          <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">
            {header.questionCount} soru · Cevap anahtarlı
          </span>
        </div>
      )}
      {renderTeacherSteps('lg:hidden')}
      <div className="grid grid-cols-1 items-stretch lg:min-h-0 lg:flex-1 lg:grid-cols-[26rem_minmax(0,1fr)] xl:grid-cols-[28rem_minmax(0,1fr)]">
        <div className={`${isTeacher && teacherTab !== 'pick' ? 'hidden lg:block ' : ''}lg:h-full lg:min-h-0 lg:overflow-hidden lg:border-r lg:border-[var(--edge)]`}>
          {topicSelectorCard}
        </div>
        <div className="flex min-w-0 flex-col lg:h-full lg:min-h-0">
          {renderTeacherSteps('hidden lg:grid shrink-0')}
          <div className="min-w-0 lg:min-h-0 lg:flex-1">
            {rightColumnNode}
          </div>
        </div>
      </div>

      {/* Mobilde konuya dokununca soruları aşağı kaydırmak yerine tam ekran pencerede göster */}
      <BottomSheet
        open={mobileSheetOpen}
        onClose={closeMobileSheet}
        fullScreen
        title={selectedTopicTitle ?? (selected.size > 0 ? `${selected.size} konu` : 'Yazılı Soruları')}
        subtitle={
          visibleTotal === 0
            ? '0 soru'
            : isTeacher
              ? `${startIdx + 1}–${endIdx} / ${visibleTotal} soru`
              : `Soru ${safePage} / ${visibleTotal}`
        }
        badge={isTeacher && picker ? `${picker.items.length} seçili` : undefined}
        icon={<ListChecks className={`h-5 w-5 ${r.accent}`} />}
        scrollResetKey={`${safePage}-${[...selected].join(',')}`}
        footer={
          totalPages > 1 ? (
            <nav aria-label="Soru sayfaları" className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage <= 1}
                className={`inline-flex min-h-11 items-center gap-1 rounded-xl px-3.5 text-sm font-bold disabled:pointer-events-none disabled:opacity-40 ${r.btnGhost}`}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Önceki
              </button>
              <span className="text-sm font-bold tabular-nums text-muted-foreground">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage >= totalPages}
                className={`inline-flex min-h-11 items-center gap-1 rounded-xl px-3.5 text-sm font-bold disabled:pointer-events-none disabled:opacity-40 ${r.btnGhost}`}
              >
                Sonraki <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          ) : undefined
        }
      >
        <div className="mb-3 border-b border-[var(--edge)] pb-3">
          {filterControlsNode}
          {isTeacher && loOptions.length > 0 && mobileLoOpen && (
            <div className="mt-2.5 rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] p-3">
              <LoChecklist
                labelId="mobil-filtre-kazanim"
                loOptions={loOptions}
                selectedLoCodes={effectiveSelectedLoCodes}
                onToggleLoCode={toggleLoCode}
                onClearLoCodes={clearLoCodes}
              />
            </div>
          )}
        </div>
        {visibleTotal === 0 ? (
          <p className={`rounded-xl p-4 text-sm text-muted-foreground ${r.item}`}>
            {emptyListText}
          </p>
        ) : (
          <ol
            className={`flex flex-col gap-2.5 ${y.poolList}`}
            style={{ counterReset: `soru ${startIdx}` }}
          >
            {filteredItems.slice(startIdx, endIdx).map((it) => (
              <li key={it.id} data-zorluk={it.band}>
                {it.node}
                {!isTeacher && (
                  <StudentAnswerBox
                    key={it.id}
                    questionId={it.id}
                    status={questionStatuses[it.id] ?? null}
                    saving={savingStatusIds.has(it.id)}
                    statusHint={statusHintById[it.id] ?? null}
                    onSetStatus={(next) => void handleSetQuestionStatus(it.id, next)}
                  />
                )}
              </li>
            ))}
          </ol>
        )}
      </BottomSheet>
    </section>
  );
}

// Öğrenci konu seçimi için tek-seçimli radio görünümlü buton.
function TopicRadioButton({
  title,
  count,
  selected,
  disabled,
  onSelect,
}: {
  title: string;
  count: number;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={onSelect}
      className={`flex min-h-10 w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
        selected
          ? `${r.neonBorder} ${r.tint}`
          : 'border-transparent hover:bg-[color-mix(in_srgb,var(--neon)_7%,transparent)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
          selected ? 'border-[var(--neon)] bg-[var(--neon)]/15' : 'border-[var(--edge)] bg-transparent'
        }`}
      >
        {selected && <span className="h-2 w-2 rounded-full bg-[var(--neon)]" />}
      </span>
      <span className={`min-w-0 flex-1 text-xs leading-snug sm:text-[13px] ${selected ? `font-bold ${r.accent}` : disabled ? 'font-medium text-muted-foreground' : 'font-medium text-default'}`}>
        {title}
      </span>
      <span className={`shrink-0 text-[11px] tabular-nums ${selected ? `${r.accent} font-semibold` : 'text-muted-foreground'}`}>
        {count} soru
      </span>
    </button>
  );
}

// Filtre düğmesi: zorluk + ünite/konu + (öğretmen için) kazanım seçimi.
function FilterMenu({
  unitGroups,
  hasMultipleUnits,
  selected,
  onSelectTopic,
  bands,
  onToggleBand,
  loOptions,
  selectedLoCodes,
  onToggleLoCode,
  onClearLoCodes,
}: {
  unitGroups: UnitGroup[];
  hasMultipleUnits: boolean;
  selected: Set<number>;
  onSelectTopic: (id: number) => void;
  bands: Set<DifficultyBand>;
  onToggleBand: (b: DifficultyBand) => void;
  loOptions: LoOption[];
  selectedLoCodes: Set<string> | null;
  onToggleLoCode: (code: string) => void;
  onClearLoCodes: () => void;
}) {
  const [openMode, setOpenMode] = useState<'sheet' | 'popover' | null>(null);
  const open = openMode !== null;
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpenMode(null), []);
  useDismiss(ref, openMode === 'popover', close);
  const box = 'h-4 w-4 shrink-0 accent-[var(--neon)]';
  const row = 'flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2 text-sm text-default hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)]';

  const toggleMenu = () => {
    if (open) {
      setOpenMode(null);
      return;
    }
    const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches;
    setOpenMode(isMobile ? 'sheet' : 'popover');
  };

  const filterBody = (
    <>
      <div role="group" aria-labelledby="filtre-zorluk">
        <p id="filtre-zorluk" className={`mb-1 ${r.label}`}>Zorluk</p>
        <div className="flex flex-wrap gap-x-2">
          {BANDS.map((b) => (
            <label key={b} className={row}>
              <input type="checkbox" className={box} checked={bands.has(b)} onChange={() => onToggleBand(b)} />
              {DIFFICULTY_BAND_LABEL[b]}
            </label>
          ))}
        </div>
      </div>
      <div role="radiogroup" aria-labelledby="filtre-konu" className="mt-3 border-t border-[var(--edge)] pt-3">
        <p id="filtre-konu" className={`mb-1.5 ${r.label}`}>Ünite ve Konu</p>
        <div className="flex max-h-72 flex-col gap-2 overflow-y-auto sm:max-h-72">
          {unitGroups.map((group, idx) => {
            const unitNo = group.unitOrder > 0 ? group.unitOrder : idx + 1;
            const unitSelectable = group.topics.filter((t) => t.count > 0);
            const hasQuestions = unitSelectable.length > 0;
            return (
              <div key={group.unitTitle}>
                {hasMultipleUnits && (
                  <p className={`px-2 py-1 text-xs font-bold uppercase ${r.accent} ${!hasQuestions ? 'opacity-65' : ''}`}>
                    {unitNo}. Ünite · {group.unitTitle}
                  </p>
                )}
                <div className={hasMultipleUnits ? 'pl-2' : ''}>
                  {group.topics.map((t) => (
                    <TopicRadioButton
                      key={t.id}
                      title={t.title}
                      count={t.count}
                      selected={selected.has(t.id)}
                      disabled={t.count === 0}
                      onSelect={() => onSelectTopic(t.id)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {loOptions.length > 0 && (
        <div role="group" aria-labelledby="filtre-kazanim" className="mt-3 border-t border-[var(--edge)] pt-3">
          <LoChecklist
            labelId="filtre-kazanim"
            loOptions={loOptions}
            selectedLoCodes={selectedLoCodes}
            onToggleLoCode={onToggleLoCode}
            onClearLoCodes={onClearLoCodes}
          />
        </div>
      )}
    </>
  );

  return (
    <div ref={ref} className="relative shrink-0">
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={toggleMenu} className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-bold ${r.btnGhost}`}>
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> {loOptions.length > 0 ? 'Konu / Kazanım' : 'Ünite / Konu'}
      </button>
      {openMode === 'popover' && (
        <div role="dialog" aria-label="Soruları süz" className={`absolute right-0 z-30 mt-2 w-[22rem] p-3 ${r.menu}`}>
          {filterBody}
        </div>
      )}
      <BottomSheet
        open={openMode === 'sheet'}
        onClose={close}
        title="Soruları süz"
        subtitle="Zorluk ve ünite/konu seçin"
        icon={<SlidersHorizontal className={`h-5 w-5 ${r.accent}`} />}
        footer={
          <button
            type="button"
            onClick={close}
            className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl text-sm font-bold ${r.btnNeon} ${r.btnText}`}
          >
            Tamam
          </button>
        }
      >
        {filterBody}
      </BottomSheet>
    </div>
  );
}

// Masaüstü için yalnızca kazanım seçici (konu/ünite tekrarı olmadan).
function LoFilterMenu({
  loOptions,
  selectedLoCodes,
  onToggleLoCode,
  onClearLoCodes,
}: {
  loOptions: LoOption[];
  selectedLoCodes: Set<string> | null;
  onToggleLoCode: (code: string) => void;
  onClearLoCodes: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex min-h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors ${
          selectedLoCodes ? `${r.neonBorder} ${r.tint} ${r.accent}` : `${r.btnGhost} border-[var(--edge)]`
        }`}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        {selectedLoCodes ? `Kazanım (${selectedLoCodes.size})` : 'Kazanım'}
      </button>
      {open && (
        <div role="dialog" aria-label="Kazanımları süz" className={`absolute right-0 z-30 mt-2 w-[22rem] max-w-[calc(100vw-2rem)] p-3 ${r.menu}`}>
          <LoChecklist
            labelId="web-filtre-kazanim"
            loOptions={loOptions}
            selectedLoCodes={selectedLoCodes}
            onToggleLoCode={onToggleLoCode}
            onClearLoCodes={onClearLoCodes}
          />
        </div>
      )}
    </div>
  );
}

function LoChecklist({
  labelId,
  loOptions,
  selectedLoCodes,
  onToggleLoCode,
  onClearLoCodes,
}: {
  labelId: string;
  loOptions: LoOption[];
  selectedLoCodes: Set<string> | null;
  onToggleLoCode: (code: string) => void;
  onClearLoCodes: () => void;
}) {
  const box = 'h-4 w-4 shrink-0 accent-[var(--neon)]';
  const row = 'flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2 text-sm text-default hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)]';

  return (
    <div role="group" aria-labelledby={labelId}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <p id={labelId} className={r.label}>Kazanımlar</p>
        {selectedLoCodes && (
          <button type="button" onClick={onClearLoCodes} className={`text-xs font-semibold ${r.accent} hover:underline`}>
            Tümü
          </button>
        )}
      </div>
      <div className="flex max-h-48 flex-col gap-1 overflow-y-auto">
        {loOptions.map((lo) => (
          <label key={lo.code} className={`${row} items-start py-1.5`}>
            <input
              type="checkbox"
              className={`${box} mt-0.5`}
              checked={selectedLoCodes ? selectedLoCodes.has(lo.code) : false}
              onChange={() => onToggleLoCode(lo.code)}
            />
            <span className="min-w-0 flex-1 text-xs leading-snug">
              <b className="text-default">{lo.code}</b>
              {lo.title ? <span className="text-muted-foreground"> · {lo.title}</span> : null}
              <span className="ml-1 text-[11px] text-muted-foreground">({lo.pool})</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
