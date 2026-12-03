'use client';

// Motor 1: Arama Operatörü Laboratuvarı (filter_sandbox).
// Ortaokul (5–9. sınıf) bilişsel yük ve Mayer çoklu ortam ilkelerine uygun arama motoru simülasyonu:
// - Başlangıçta tüm ham sonuçlar (örn. 6 sonuç) görünür; operatör eklendikçe 6 → 3 → 1 daralması somut izlenir.
// - Filtreleme sabit if/else yerine dinamik operatör ayrıştırıcısıyla (site:, filetype:, intitle:, -) çalışır.
// - Kullanılan çipler havuzdan kaybolmaz ("Kullanıldı" durumunda kalır), arama kutusu min-height ile sayfa kaydırmaz.
// - 15 sn hareketsizlikte eksik doğru operatör çipi hafifçe parlar ve ipucu kullanımı kaydedilir.
// - Tüm görevler bittiğinde yıldız puanlaması, görev metrikleri (onComplete(results)) ve gerçek arama transfer kartı sunulur.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Compass,
  Copy,
  GripVertical,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import type {
  V3FilterSandboxActivityResults,
  V3FilterSandboxFilter,
  V3FilterSandboxItem,
  V3FilterSandboxTask,
  V3FilterSandboxTaskResult,
  V3FilterSandboxVisual,
} from '@/app/src/lib/interactiveLesson/typesV3';
import s from '../../v3.module.css';
import { ACCENT_PALETTES, type AccentKey } from './labTheme';
import { LabProgressDots } from './LabStepControls';

const IDLE_HINT_MS = 15_000;

const CONFETTI_COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6', '#f43f5e', '#14b8a6'];
const CONFETTI_PIECES = Array.from({ length: 22 }, (_, i) => {
  const spread = ((i % 11) - 5) * 22;
  return {
    leftPct: 12 + ((i * 37) % 76),
    dxPx: spread,
    dyPx: 70 + (i % 4) * 24,
    rotDeg: (i % 2 === 0 ? 1 : -1) * (180 + (i % 5) * 55),
    durSec: 0.95 + (i % 5) * 0.14,
    delaySec: (i % 6) * 0.04,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  };
});

type DragState = {
  filterId: string;
  label: string;
  source: 'pool' | 'search';
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  moved: boolean;
  overDropZone: boolean;
};

type ParsedOperator =
  | { kind: 'site'; value: string }
  | { kind: 'filetype'; value: string }
  | { kind: 'intitle'; value: string }
  | { kind: 'exclude'; value: string }
  | { kind: 'custom' };

type TaskRuntimeState = {
  orderedFilters: V3FilterSandboxFilter[];
  selectedIds: string[];
  /** En son "Ara" ile uygulanan filtreler; başlangıçta [] (tüm 6 ham sonuç görünür). */
  searchedIds: string[];
  hasSearchedOnce: boolean;
  attempts: number;
  hintUsed: boolean;
  accumulatedMs: number;
  searchAnimSeq: number;
  result: V3FilterSandboxTaskResult | null;
};

/** Dinamik operatör ayrıştırıcı: yeni görevler eklendiğinde if/else yazmadan çalışır. */
export function parseSearchOperator(rawToken: string): ParsedOperator {
  const token = rawToken.trim();
  const lower = token.toLowerCase();
  if (lower.startsWith('site:')) {
    const val = lower.slice('site:'.length).trim().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
    if (val) return { kind: 'site', value: val };
  }
  if (lower.startsWith('filetype:')) {
    const val = lower.slice('filetype:'.length).trim().replace(/^\./, '');
    if (val) return { kind: 'filetype', value: val };
  }
  if (lower.startsWith('intitle:')) {
    const val = token.slice('intitle:'.length).trim().replace(/^["']|["']$/g, '').toLocaleLowerCase('tr-TR');
    if (val) return { kind: 'intitle', value: val };
  }
  if (token.startsWith('-') && token.length > 1 && !token.includes(':')) {
    return { kind: 'exclude', value: token.slice(1).trim().toLocaleLowerCase('tr-TR') };
  }
  return { kind: 'custom' };
}

function extractDomainAndPath(meta?: string): { domain: string; path: string } {
  if (!meta) return { domain: '', path: '' };
  const cleaned = meta.trim().replace(/^https?:\/\//i, '');
  const slashIdx = cleaned.indexOf('/');
  if (slashIdx === -1) {
    return { domain: cleaned, path: '' };
  }
  return {
    domain: cleaned.slice(0, slashIdx),
    path: cleaned.slice(slashIdx),
  };
}

function resolveItemDomain(item: V3FilterSandboxItem): string {
  if (item.domain?.trim()) {
    return item.domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
  }
  return extractDomainAndPath(item.meta).domain.toLowerCase().replace(/^www\./, '');
}

const KNOWN_FILE_BADGES = new Set(['pdf', 'pptx', 'ppt', 'docx', 'doc', 'xlsx', 'xls', 'csv', 'txt', 'web', 'html']);

function resolveItemFileType(item: V3FilterSandboxItem): string {
  if (item.fileType?.trim()) {
    return item.fileType.trim().toLowerCase().replace(/^\./, '');
  }
  const badgeNorm = item.badge?.trim().toLowerCase();
  if (badgeNorm && KNOWN_FILE_BADGES.has(badgeNorm)) {
    return badgeNorm;
  }
  const metaPath = extractDomainAndPath(item.meta).path.toLowerCase();
  const extMatch = metaPath.match(/\.([a-z0-9]{2,5})(?:$|[?#])/);
  if (extMatch) return extMatch[1];
  return 'web';
}

function doesItemMatchFilter(item: V3FilterSandboxItem, filter: V3FilterSandboxFilter): boolean {
  const op = parseSearchOperator(filter.queryToken || filter.label);
  switch (op.kind) {
    case 'site': {
      const domain = resolveItemDomain(item);
      if (!domain) return item.matches.includes(filter.id);
      return domain === op.value || domain.endsWith(`.${op.value}`);
    }
    case 'filetype': {
      const fileType = resolveItemFileType(item);
      return fileType === op.value;
    }
    case 'intitle': {
      return item.title.toLocaleLowerCase('tr-TR').includes(op.value);
    }
    case 'exclude': {
      const haystack = `${item.title} ${item.meta ?? ''} ${item.snippet ?? ''}`.toLocaleLowerCase('tr-TR');
      return !haystack.includes(op.value);
    }
    case 'custom':
    default:
      return item.matches.includes(filter.id);
  }
}

/** Aktif operatör listesine göre sonuçları dinamik süzer (boş listede tüm sonuçları döndürür). */
export function filterItemsByOperators(
  items: V3FilterSandboxItem[],
  activeFilters: V3FilterSandboxFilter[],
): V3FilterSandboxItem[] {
  if (activeFilters.length === 0) return items;
  return items.filter((item) => activeFilters.every((f) => doesItemMatchFilter(item, f)));
}

/** Puanlama kuralı: ilk denemede ipucusuz = 3 yıldız, ipucuyla veya 2. denemede = 2 yıldız, 3+ deneme = 1 yıldız. */
export function computeTaskStars(attempts: number, hintUsed: boolean): 1 | 2 | 3 {
  if (attempts <= 1 && !hintUsed) return 3;
  if (attempts <= 2) return 2;
  return 1;
}

function shuffleFilters(
  filters: V3FilterSandboxFilter[],
  goalIds: string[],
): V3FilterSandboxFilter[] {
  if (filters.length <= 1) return filters;
  const goalSet = new Set(goalIds);
  const copy = [...filters];
  const hasDistractor = copy.some((f) => !goalSet.has(f.id));

  const allGoalsAtFront = (arr: V3FilterSandboxFilter[]) =>
    hasDistractor &&
    goalSet.size > 0 &&
    goalSet.size < arr.length &&
    arr.slice(0, goalSet.size).every((f) => goalSet.has(f.id));

  for (let attempt = 0; attempt < 6; attempt++) {
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (!allGoalsAtFront(copy)) break;
  }

  if (allGoalsAtFront(copy) && copy.length >= 3) {
    const lastIdx = copy.length - 1;
    [copy[1], copy[lastIdx]] = [copy[lastIdx], copy[1]];
  }
  return copy;
}

function normalizeTasks(visual: V3FilterSandboxVisual): V3FilterSandboxTask[] {
  if (Array.isArray(visual.tasks) && visual.tasks.length > 0) {
    return visual.tasks;
  }
  return [
    {
      id: 'task-1',
      task: visual.task,
      baseQuery: visual.baseQuery,
      filters: visual.filters,
      items: visual.items,
      goalFilterIds: visual.goalFilterIds,
      successNote: visual.successNote,
    },
  ];
}

function createInitialTaskStates(tasks: V3FilterSandboxTask[]): TaskRuntimeState[] {
  return tasks.map((t) => ({
    orderedFilters: shuffleFilters(t.filters, t.goalFilterIds),
    selectedIds: [],
    searchedIds: [],
    hasSearchedOnce: false,
    attempts: 0,
    hintUsed: false,
    accumulatedMs: 0,
    searchAnimSeq: 0,
    result: null,
  }));
}

type FeedbackMessage = {
  tone: 'error' | 'hint';
  prefix: string;
  text: string;
};

/** Yanlış operatöre veya eksik daraltmaya özel, cevabı doğrudan söylemeyen düşündürücü geri bildirim üretir. */
function buildSearchFeedback(params: {
  task: V3FilterSandboxTask;
  searchedFilters: V3FilterSandboxFilter[];
  goalFilters: V3FilterSandboxFilter[];
  goalSet: Set<string>;
  remainingCount: number;
}): FeedbackMessage {
  const { task, searchedFilters, goalFilters, goalSet, remainingCount } = params;
  const countPrefix = `${remainingCount} sonuç kaldı.`;

  if (searchedFilters.length === 0) {
    return {
      tone: 'hint',
      prefix: 'Daraltma gerekli',
      text: `${remainingCount} sonuç bir arada listeleniyor. İlgisiz siteleri ve dosya türlerini elemek için uygun operatörleri ekleyip Ara'ya bas.`,
    };
  }

  const parsedSearched = searchedFilters.map((f) => ({
    filter: f,
    isGoal: goalSet.has(f.id),
    op: parseSearchOperator(f.queryToken || f.label),
  }));

  const siteOps = parsedSearched.filter((x) => x.op.kind === 'site');
  const fileOps = parsedSearched.filter((x) => x.op.kind === 'filetype');

  if (fileOps.length > 1) {
    return {
      tone: 'error',
      prefix: 'Çakışan operatör',
      text: `${countPrefix} Aynı anda birden fazla dosya türü seçildi; bir belge aynı anda iki farklı türde olamaz. Dosya türü operatörlerini gözden geçir.`,
    };
  }

  if (siteOps.length > 1) {
    return {
      tone: 'error',
      prefix: 'Çakışan operatör',
      text: `${countPrefix} Aynı anda birden fazla web sitesi seçildi; bir sayfa tek bir sitede yer alır. Site operatörlerini gözden geçir.`,
    };
  }

  const wrongFileOp = fileOps.find((x) => !x.isGoal);
  const wrongSiteOp = siteOps.find((x) => !x.isGoal);
  const wrongCustomOp = parsedSearched.find((x) => !x.isGoal && x.op.kind !== 'site' && x.op.kind !== 'filetype');

  const expectedGoalFile = goalFilters
    .map((gf) => parseSearchOperator(gf.queryToken || gf.label))
    .find((op): op is { kind: 'filetype'; value: string } => op.kind === 'filetype');
  const formatLabel =
    task.targetFormatLabel?.trim() ||
    (expectedGoalFile ? expectedGoalFile.value.toUpperCase() : 'farklı bir dosya türü');
  const siteLabel = task.targetSiteLabel?.trim() || 'görevde belirtilen kurumun sitesi';

  if (wrongFileOp && wrongSiteOp) {
    return {
      tone: 'error',
      prefix: 'Operatörleri kontrol et',
      text: `${countPrefix} Bu görevde yalnızca ${siteLabel} içindeki ${formatLabel} isteniyor; seçtiğin site ve dosya türü operatörlerini gözden geçir.`,
    };
  }

  if (wrongFileOp) {
    return {
      tone: 'error',
      prefix: 'Dosya türü uyuşmuyor',
      text: `${countPrefix} Bu görevde ${formatLabel} isteniyor, dosya türü operatörünü gözden geçir.`,
    };
  }

  if (wrongSiteOp) {
    return {
      tone: 'error',
      prefix: 'Site adresi uyuşmuyor',
      text: `${countPrefix} Bu görevde yalnızca ${siteLabel} içindeki sonuçlar isteniyor, site operatörünü gözden geçir.`,
    };
  }

  if (wrongCustomOp) {
    return {
      tone: 'error',
      prefix: 'Uyumsuz filtre',
      text: `${countPrefix} Görevdeki koşullarla uyuşmayan bir operatör seçildi, arama kutusundaki çipleri gözden geçir.`,
    };
  }

  // Buraya gelindiyse seçilen tüm operatörler doğru kümenin alt kümesidir ama henüz eksik operatör vardır.
  const searchedSet = new Set(searchedFilters.map((f) => f.id));
  const missingGoals = goalFilters.filter((gf) => !searchedSet.has(gf.id));
  const missingOps = missingGoals.map((gf) => parseSearchOperator(gf.queryToken || gf.label));

  if (missingOps.some((op) => op.kind === 'filetype')) {
    return {
      tone: 'hint',
      prefix: 'Daraltmaya devam et',
      text: `${countPrefix} Siteyi doğru daralttın; şimdi yalnızca istenen dosya türünü (${formatLabel}) bırakacak operatörü düşün.`,
    };
  }

  if (missingOps.some((op) => op.kind === 'site')) {
    return {
      tone: 'hint',
      prefix: 'Daraltmaya devam et',
      text: `${countPrefix} Dosya türü doğru; şimdi sonuçları yalnızca ${siteLabel} ile sınırlayacak operatörü düşün.`,
    };
  }

  return {
    tone: 'hint',
    prefix: 'Daraltmaya devam et',
    text: `${countPrefix} Tek hedef belgeye inmek için bir operatör daha ekleyip tekrar Ara.`,
  };
}

function StarRow({ stars, sizeClass = 'h-4 w-4' }: { stars: 1 | 2 | 3; sizeClass?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${stars} / 3 yıldız`}>
      {[1, 2, 3].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={`${sizeClass} ${
            n <= stars ? 'fill-amber-400 text-amber-400 drop-shadow-sm' : 'fill-slate-200 text-slate-300'
          }`}
        />
      ))}
    </span>
  );
}

function renderTakeawayWithCodeChips(text: string) {
  const parts = text.split(/(site:|filetype:)/g);
  return parts.map((part, idx) =>
    part === 'site:' || part === 'filetype:' ? (
      <code
        key={idx}
        className="mx-0.5 rounded-md border border-emerald-300 bg-white px-1.5 py-0.5 font-mono font-extrabold text-emerald-900"
      >
        {part}
      </code>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export function FilterSandboxLab(props: {
  visual: V3FilterSandboxVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: (results?: V3FilterSandboxActivityResults) => void;
}) {
  const visualIdentity = useMemo(() => {
    const tasks = normalizeTasks(props.visual);
    return tasks.map((t) => `${t.id}:${t.filters.map((f) => f.id).join(',')}`).join('|');
  }, [props.visual]);

  return <FilterSandboxLabInner key={visualIdentity} {...props} />;
}

function FilterSandboxLabInner({
  visual,
  accent = 'amber',
  soundOn = true,
  onComplete,
}: {
  visual: V3FilterSandboxVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: (results?: V3FilterSandboxActivityResults) => void;
}) {
  const palette = ACCENT_PALETTES[accent] ?? ACCENT_PALETTES.amber;
  const tasks = useMemo(() => normalizeTasks(visual), [visual]);
  const isMultiTask = tasks.length > 1;

  const [taskIdx, setTaskIdx] = useState(0);
  const [taskStates, setTaskStates] = useState<TaskRuntimeState[]>(() => createInitialTaskStates(tasks));
  const [showSummary, setShowSummary] = useState(false);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [activeHintFilterId, setActiveHintFilterId] = useState<string | null>(null);
  const [interactionTick, setInteractionTick] = useState(0);
  const [confettiBurstKey, setConfettiBurstKey] = useState<number | null>(null);
  const [copiedQuery, setCopiedQuery] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const searchBarRef = useRef<HTMLDivElement | null>(null);
  const poolChipRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const taskStartedAtRef = useRef<number | null>(null);
  const activityCompletedRef = useRef(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentTask = tasks[taskIdx] ?? tasks[0];
  const currentState = taskStates[taskIdx] ?? taskStates[0];
  const isCurrentSolved = currentState.result !== null;

  const bumpInteraction = useCallback(() => {
    setActiveHintFilterId(null);
    setInteractionTick((n) => n + 1);
  }, []);

  // Sekme görünürlüğü takibi: arka planda kalan sekmede süre veya 15 sn hareketsizlik sayacı haksız ilerlemesin.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      const visible = document.visibilityState !== 'hidden';
      setIsTabVisible(visible);
      if (!visible && taskStartedAtRef.current !== null) {
        const delta = Math.max(0, Date.now() - taskStartedAtRef.current);
        taskStartedAtRef.current = null;
        setTaskStates((prev) =>
          prev.map((st, idx) =>
            idx === taskIdx && st.result === null
              ? { ...st, accumulatedMs: st.accumulatedMs + delta }
              : st,
          ),
        );
      } else if (visible) {
        setInteractionTick((n) => n + 1);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [taskIdx]);

  // Aktif (henüz çözülmemiş) görev için süre ölçümü başlangıcı
  useEffect(() => {
    if (showSummary || isCurrentSolved || !isTabVisible) {
      taskStartedAtRef.current = null;
      return;
    }
    taskStartedAtRef.current = Date.now();
    return () => {
      if (taskStartedAtRef.current !== null) {
        const delta = Math.max(0, Date.now() - taskStartedAtRef.current);
        taskStartedAtRef.current = null;
        setTaskStates((prev) =>
          prev.map((st, idx) =>
            idx === taskIdx && st.result === null
              ? { ...st, accumulatedMs: st.accumulatedMs + delta }
              : st,
          ),
        );
      }
    };
  }, [isCurrentSolved, isTabVisible, showSummary, taskIdx]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const filterMap = useMemo(() => {
    const map = new Map<string, V3FilterSandboxFilter>();
    for (const f of currentTask.filters) map.set(f.id, f);
    return map;
  }, [currentTask.filters]);

  const selectedSet = useMemo(() => new Set(currentState.selectedIds), [currentState.selectedIds]);
  const goalSet = useMemo(() => new Set(currentTask.goalFilterIds), [currentTask.goalFilterIds]);

  const goalFilters = useMemo(
    () =>
      currentTask.goalFilterIds
        .map((id) => filterMap.get(id))
        .filter((f): f is V3FilterSandboxFilter => Boolean(f)),
    [currentTask.goalFilterIds, filterMap],
  );

  const activeFilters = useMemo(
    () =>
      currentState.selectedIds
        .map((id) => filterMap.get(id))
        .filter((f): f is V3FilterSandboxFilter => Boolean(f)),
    [currentState.selectedIds, filterMap],
  );

  const searchedFilters = useMemo(
    () =>
      currentState.searchedIds
        .map((id) => filterMap.get(id))
        .filter((f): f is V3FilterSandboxFilter => Boolean(f)),
    [currentState.searchedIds, filterMap],
  );

  // Kademeli ipucu: 15 saniye hareketsizlikte henüz eklenmemiş doğru operatör çipini hafifçe parlat ve kayda al.
  useEffect(() => {
    if (showSummary || isCurrentSolved || !isTabVisible) return;

    const missingGoal = currentState.orderedFilters.find(
      (f) => goalSet.has(f.id) && !selectedSet.has(f.id),
    );
    if (!missingGoal) return;

    const timerId = setTimeout(() => {
      setActiveHintFilterId(missingGoal.id);
      setTaskStates((prev) =>
        prev.map((st, idx) => (idx === taskIdx ? { ...st, hintUsed: true } : st)),
      );
    }, IDLE_HINT_MS);

    return () => clearTimeout(timerId);
  }, [
    currentState.orderedFilters,
    goalSet,
    interactionTick,
    isCurrentSolved,
    isTabVisible,
    selectedSet,
    showSummary,
    taskIdx,
  ]);

  const isDirty = useMemo(() => {
    if (currentState.searchedIds.length !== currentState.selectedIds.length) return true;
    const a = new Set(currentState.searchedIds);
    return currentState.selectedIds.some((id) => !a.has(id));
  }, [currentState.searchedIds, currentState.selectedIds]);

  const matchingItems = useMemo(
    () => filterItemsByOperators(currentTask.items, searchedFilters),
    [currentTask.items, searchedFilters],
  );

  const isGoalReached = useMemo(() => {
    if (!currentState.hasSearchedOnce || goalSet.size === 0) return false;
    const searchedSet = new Set(currentState.searchedIds);
    return (
      searchedSet.size === goalSet.size &&
      currentTask.goalFilterIds.every((gid) => searchedSet.has(gid))
    );
  }, [currentState.hasSearchedOnce, currentState.searchedIds, currentTask.goalFilterIds, goalSet.size]);

  const solvedClean = isGoalReached && !isDirty;
  const allTasksSolved = useMemo(() => taskStates.every((st) => st.result !== null), [taskStates]);

  const activityResults = useMemo<V3FilterSandboxActivityResults | null>(() => {
    if (!allTasksSolved) return null;
    const results = taskStates
      .map((st) => st.result)
      .filter((r): r is V3FilterSandboxTaskResult => r !== null);
    const totalStars = results.reduce((acc, r) => acc + r.stars, 0);
    const totalAttempts = results.reduce((acc, r) => acc + r.attempts, 0);
    const totalHintsUsed = results.filter((r) => r.hintUsed).length;
    const totalDurationMs = results.reduce((acc, r) => acc + r.durationMs, 0);
    return {
      tasks: results,
      totalStars,
      maxStars: tasks.length * 3,
      totalAttempts,
      totalHintsUsed,
      totalDurationMs,
      completedAt: new Date().toISOString(),
    };
  }, [allTasksSolved, taskStates, tasks.length]);

  const addFilter = useCallback(
    (id: string) => {
      bumpInteraction();
      lessonSound().unlock();
      if (soundOn) lessonSound().sfx('tap');
      setTaskStates((prev) =>
        prev.map((st, idx) =>
          idx === taskIdx && !st.selectedIds.includes(id)
            ? { ...st, selectedIds: [...st.selectedIds, id] }
            : st,
        ),
      );
    },
    [bumpInteraction, soundOn, taskIdx],
  );

  const removeFilter = useCallback(
    (id: string, focusPoolAfter = false) => {
      bumpInteraction();
      lessonSound().unlock();
      if (soundOn) lessonSound().sfx('tap');
      setTaskStates((prev) =>
        prev.map((st, idx) =>
          idx === taskIdx ? { ...st, selectedIds: st.selectedIds.filter((x) => x !== id) } : st,
        ),
      );
      if (focusPoolAfter) {
        requestAnimationFrame(() => {
          poolChipRefs.current.get(id)?.focus();
        });
      }
    },
    [bumpInteraction, soundOn, taskIdx],
  );

  const isPointNearSearchBar = (clientX: number, clientY: number) => {
    const rect = searchBarRef.current?.getBoundingClientRect();
    if (!rect) return false;
    const padX = 20;
    const padY = 24;
    return (
      clientX >= rect.left - padX &&
      clientX <= rect.right + padX &&
      clientY >= rect.top - padY &&
      clientY <= rect.bottom + padY
    );
  };

  const isPointOutsideSearchBar = (clientX: number, clientY: number) => {
    const rect = searchBarRef.current?.getBoundingClientRect();
    if (!rect) return false;
    const margin = 12;
    return (
      clientX < rect.left - margin ||
      clientX > rect.right + margin ||
      clientY < rect.top - margin ||
      clientY > rect.bottom + margin
    );
  };

  const isDraggingFromPool = drag !== null && drag.moved && drag.source === 'pool';
  const isDropOverSearch = isDraggingFromPool && drag.overDropZone;
  const isDropOverPool =
    drag !== null && drag.moved && drag.source === 'search' && drag.overDropZone;

  const startChipPointer = (
    e: React.PointerEvent<HTMLButtonElement>,
    filter: V3FilterSandboxFilter,
    source: 'pool' | 'search',
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    bumpInteraction();
    if (source === 'pool' && selectedSet.has(filter.id)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({
      filterId: filter.id,
      label: source === 'search' ? filter.queryToken || filter.label : filter.label,
      source,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      moved: false,
      overDropZone: false,
    });
  };

  const moveChipPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    const overSearch = isPointNearSearchBar(e.clientX, e.clientY);
    const outsideSearch = isPointOutsideSearchBar(e.clientX, e.clientY);
    setDrag((prev) => {
      if (!prev || prev.pointerId !== e.pointerId) return prev;
      const dist = Math.hypot(e.clientX - prev.startX, e.clientY - prev.startY);
      const moved = prev.moved || dist > 7;
      const overDropZone =
        moved && (prev.source === 'pool' ? overSearch : outsideSearch);
      return {
        ...prev,
        x: e.clientX,
        y: e.clientY,
        moved,
        overDropZone,
      };
    });
  };

  const endChipPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
    const wasDrag = drag.moved || dist > 7;

    if (!wasDrag) {
      if (drag.source === 'pool') addFilter(drag.filterId);
      else removeFilter(drag.filterId, false);
    } else if (drag.source === 'pool') {
      if (isPointNearSearchBar(e.clientX, e.clientY)) {
        addFilter(drag.filterId);
      }
    } else if (drag.source === 'search') {
      if (isPointOutsideSearchBar(e.clientX, e.clientY)) {
        removeFilter(drag.filterId, false);
      }
    }

    setDrag(null);
  };

  const cancelChipPointer = () => {
    setDrag(null);
  };

  const handlePoolChipKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    filterId: string,
    isUsed: boolean,
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (isUsed) removeFilter(filterId, false);
      else addFilter(filterId);
    } else if ((e.key === 'Backspace' || e.key === 'Delete') && isUsed) {
      e.preventDefault();
      removeFilter(filterId, false);
    }
  };

  const handleSearchChipKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    filterId: string,
  ) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      removeFilter(filterId, true);
    }
  };

  const emitCompletionOnce = useCallback(
    (finalResults: V3FilterSandboxActivityResults) => {
      if (activityCompletedRef.current) return;
      activityCompletedRef.current = true;
      // Not: Kalıcı analitik/ilerleme tablosu eklendiğinde bu sonuç nesnesi
      // `app/src/lib/interactiveLesson/progressV3.ts` içindeki `saveRemoteProgressV3`
      // (`user_interactive_lesson_progress`) katmanına doğrudan yazılabilir.
      if (onComplete) {
        onComplete(finalResults);
      } else {
        console.log('[FilterSandboxLab] Etkinlik tamamlandı:', finalResults);
      }
    },
    [onComplete],
  );

  const runSearch = () => {
    bumpInteraction();
    lessonSound().unlock();

    const snapshot = [...currentState.selectedIds];
    const snapSet = new Set(snapshot);
    const reached =
      goalSet.size > 0 &&
      snapSet.size === goalSet.size &&
      currentTask.goalFilterIds.every((gid) => snapSet.has(gid));

    const nextAttempts = currentState.result ? currentState.attempts : currentState.attempts + 1;
    const now = Date.now();
    const activeElapsed =
      taskStartedAtRef.current !== null ? Math.max(0, now - taskStartedAtRef.current) : 0;
    const totalDurationMs = Math.max(500, currentState.accumulatedMs + activeElapsed);

    let newTaskResult: V3FilterSandboxTaskResult | null = currentState.result;
    if (reached && !currentState.result) {
      taskStartedAtRef.current = null;
      newTaskResult = {
        taskId: currentTask.id,
        taskIndex: taskIdx,
        attempts: nextAttempts,
        hintUsed: currentState.hintUsed,
        durationMs: totalDurationMs,
        durationSeconds: Math.max(1, Math.round(totalDurationMs / 1000)),
        stars: computeTaskStars(nextAttempts, currentState.hintUsed),
      };
    }

    const updatedStates = taskStates.map((st, idx) =>
      idx === taskIdx
        ? {
            ...st,
            searchedIds: snapshot,
            hasSearchedOnce: true,
            attempts: nextAttempts,
            accumulatedMs: reached && !st.result ? totalDurationMs : st.accumulatedMs,
            searchAnimSeq: st.searchAnimSeq + 1,
            result: newTaskResult,
          }
        : st,
    );

    setTaskStates(updatedStates);

    if (reached) {
      setConfettiBurstKey(Date.now());
      const nowAllDone = updatedStates.every((st) => st.result !== null);
      if (nowAllDone && !activityCompletedRef.current) {
        const resultsList = updatedStates
          .map((st) => st.result)
          .filter((r): r is V3FilterSandboxTaskResult => r !== null);
        const finalSummary: V3FilterSandboxActivityResults = {
          tasks: resultsList,
          totalStars: resultsList.reduce((acc, r) => acc + r.stars, 0),
          maxStars: tasks.length * 3,
          totalAttempts: resultsList.reduce((acc, r) => acc + r.attempts, 0),
          totalHintsUsed: resultsList.filter((r) => r.hintUsed).length,
          totalDurationMs: resultsList.reduce((acc, r) => acc + r.durationMs, 0),
          completedAt: new Date().toISOString(),
        };
        // onComplete bağlıysa PlayerV3 kendi 'ok' sesini çalar; bağlı değilse burada çal.
        if (!onComplete && soundOn) {
          lessonSound().sfx('ok');
        }
        emitCompletionOnce(finalSummary);
      } else if (soundOn) {
        lessonSound().sfx('ok');
      }
    } else if (soundOn) {
      const hasWrong = snapshot.some((id) => !goalSet.has(id)) || snapshot.length === 0;
      lessonSound().sfx(hasWrong ? 'retry' : 'tap');
    }
  };

  const resetCurrentSearch = () => {
    bumpInteraction();
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    setTaskStates((prev) =>
      prev.map((st, idx) =>
        idx === taskIdx
          ? {
              ...st,
              selectedIds: [],
              searchedIds: [],
              hasSearchedOnce: false,
              searchAnimSeq: st.searchAnimSeq + 1,
            }
          : st,
      ),
    );
  };

  const goToTask = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(nextIdx, tasks.length - 1));
      bumpInteraction();
      setDrag(null);
      setConfettiBurstKey(null);
      lessonSound().unlock();
      if (soundOn) lessonSound().sfx('tap');
      setShowSummary(false);
      setTaskIdx(clamped);
    },
    [bumpInteraction, soundOn, tasks.length],
  );

  const openSummaryView = () => {
    bumpInteraction();
    setDrag(null);
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    setShowSummary(true);
  };

  const handleCopyExampleQuery = async (query: string) => {
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    try {
      await navigator.clipboard?.writeText(query);
      setCopiedQuery(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedQuery(false), 2000);
    } catch {
      setCopiedQuery(false);
    }
  };

  const searchFeedback = useMemo(() => {
    if (!currentState.hasSearchedOnce || isGoalReached) return null;
    return buildSearchFeedback({
      task: currentTask,
      searchedFilters,
      goalFilters,
      goalSet,
      remainingCount: matchingItems.length,
    });
  }, [
    currentState.hasSearchedOnce,
    currentTask,
    goalFilters,
    goalSet,
    isGoalReached,
    matchingItems.length,
    searchedFilters,
  ]);

  const progressDots = useMemo(
    () =>
      tasks.map((_, i) => {
        const done = taskStates[i]?.result !== null;
        const unlocked = i === 0 || done || taskStates[i - 1]?.result !== null;
        return {
          label: `Görev ${i + 1} / ${tasks.length}${done ? ' (tamamlandı)' : ''}`,
          done,
          active: !showSummary && i === taskIdx,
          locked: !unlocked,
        };
      }),
    [showSummary, taskIdx, taskStates, tasks],
  );

  const takeawayText =
    visual.summaryTakeaway ||
    'Bugün öğrendin: site: belirli bir siteyle sınırlar, filetype: dosya türünü seçer.';
  const realWorldChallenge = visual.realWorldChallenge ?? {
    prompt:
      'Bir arama motoru sekmesi aç ve merak ettiğin bir ders konusu için iki operatörü birlikte yazarak gerçek sonuçları incele:',
    exampleQuery: 'iklim değişikliği site:meb.gov.tr filetype:pdf',
  };

  if (showSummary && activityResults) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3.5 px-1.5 py-1.5 sm:px-3">
        {/* Üst Başlık + Toplam Yıldız */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 via-teal-50/70 to-sky-50/70 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="text-left">
              <p className="m-0 font-black text-emerald-950" style={{ fontSize: 'var(--fs-choice)' }}>
                Tüm Arama Görevleri Tamamlandı!
              </p>
              <p className="m-0 font-semibold text-emerald-800" style={{ fontSize: 'var(--fs-sm)' }}>
                Toplam Puan: {activityResults.totalStars} / {activityResults.maxStars} Yıldız
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => goToTask(taskIdx)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-3 py-1.5 font-bold text-emerald-900 shadow-sm transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            style={{ fontSize: 'var(--fs-sm)' }}
          >
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Görevlere Göz At</span>
          </button>
        </div>

        {/* Mini Özet Kartı */}
        <div
          className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-left"
          style={{ fontSize: 'var(--fs-label)' }}
        >
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <p className="m-0 font-bold leading-relaxed text-slate-800">
            {renderTakeawayWithCodeChips(takeawayText)}
          </p>
        </div>

        {/* Görev Bazlı Puanlama Özeti */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {tasks.map((t, i) => {
            const r = taskStates[i]?.result;
            if (!r) return null;
            return (
              <div
                key={t.id}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-extrabold text-slate-700"
                    style={{ fontSize: 'var(--fs-sm)' }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>Görev {i + 1}</span>
                  </span>
                  <StarRow stars={r.stars} />
                </div>

                <p
                  className="m-0 line-clamp-2 font-bold leading-snug text-slate-800"
                  style={{ fontSize: 'var(--fs-sm)' }}
                >
                  {t.baseQuery ? `"${t.baseQuery}" araması` : t.task}
                </p>

                <div
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-100 pt-1.5 font-semibold text-slate-600"
                  style={{ fontSize: 'var(--fs-sm)' }}
                >
                  <span>{r.attempts}. deneme</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    {r.durationSeconds} sn
                  </span>
                  {r.hintUsed && (
                    <>
                      <span>•</span>
                      <span className="text-amber-700">İpucu açık</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Şimdi Gerçek Bir Aramada Dene Kartı */}
        <div className="flex flex-col gap-2 rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50/90 to-indigo-50/70 px-4 py-3 text-left">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
            <span className="font-black text-sky-950" style={{ fontSize: 'var(--fs-label)' }}>
              Şimdi gerçek bir aramada dene!
            </span>
          </div>
          <p className="m-0 font-medium leading-snug text-slate-700" style={{ fontSize: 'var(--fs-sm)' }}>
            {realWorldChallenge.prompt}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200/90 bg-white px-3 py-2">
            <code
              className="font-mono font-bold text-slate-900"
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              {realWorldChallenge.exampleQuery}
            </code>
            <button
              type="button"
              onClick={() => void handleCopyExampleQuery(realWorldChallenge.exampleQuery)}
              aria-label={`Örnek arama sorgusunu kopyala: ${realWorldChallenge.exampleQuery}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-bold text-sky-800 transition hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              {copiedQuery ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-800">Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Sorguyu Kopyala</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-2.5 px-1 py-1 sm:gap-3 sm:px-2">
      {/* Doğru Sonuçta Hafif Saf CSS Konfeti */}
      {solvedClean && confettiBurstKey !== null && (
        <div key={confettiBurstKey} className={s.filterConfettiLayer} aria-hidden="true">
          {CONFETTI_PIECES.map((piece, idx) => (
            <i
              key={idx}
              className={s.filterConfettiPiece}
              style={
                {
                  left: `${piece.leftPct}%`,
                  background: piece.color,
                  '--confetti-dx': `${piece.dxPx}px`,
                  '--confetti-dy': `${piece.dyPx}px`,
                  '--confetti-rot': `${piece.rotDeg}deg`,
                  '--confetti-dur': `${piece.durSec}s`,
                  animationDelay: `${piece.delaySec}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* 1) Üst Görev Şeridi: Görev X/3 Göstergesi + Yönerge + İlerleme Noktaları */}
      <div className="flex flex-col gap-1.5">
        {isMultiTask && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-extrabold shadow-sm"
              style={{
                fontSize: 'var(--fs-sm)',
                borderColor: palette.cardBorder,
                background: palette.headerBg,
                color: palette.titleText,
              }}
            >
              {isCurrentSolved && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              )}
              <span>
                Görev {taskIdx + 1}/{tasks.length}
              </span>
            </span>

            <div className="flex items-center gap-2">
              <LabProgressDots
                items={progressDots}
                ariaLabel={`Görev ilerlemesi: ${taskIdx + 1} / ${tasks.length}`}
                onSelect={goToTask}
              />
              {allTasksSolved && (
                <button
                  type="button"
                  onClick={openSummaryView}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 font-extrabold text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                  style={{ fontSize: 'var(--fs-sm)' }}
                >
                  <Trophy className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>Özet</span>
                </button>
              )}
            </div>
          </div>
        )}

        <p
          className="m-0 text-left font-extrabold leading-snug text-slate-900 sm:text-center"
          style={{ fontSize: 'var(--fs-label)' }}
        >
          {currentTask.task}
        </p>
      </div>

      {/* 2) Arama Kutusu (min-height ile 2. satıra geçince sayfa aşağı kaymaz; sürüklerken belirgin bırakma vurgusu) */}
      <div
        ref={searchBarRef}
        role="region"
        aria-label="Arama sorgusu kutusu"
        className={`relative flex min-h-[86px] flex-wrap items-center gap-2 rounded-2xl border-2 bg-white py-2 pl-3.5 pr-2 transition-all sm:min-h-[76px] ${
          isDropOverSearch
            ? 'border-sky-500 bg-sky-50/85 ring-4 ring-sky-200/80'
            : isDraggingFromPool
              ? 'border-dashed border-sky-400 bg-sky-50/40 ring-2 ring-sky-100'
              : solvedClean
                ? 'border-emerald-500 bg-emerald-50/20 ring-2 ring-emerald-100'
                : 'border-slate-300 shadow-sm'
        }`}
      >
        <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />

        <div
          className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
          style={{ fontSize: 'var(--fs-label)' }}
        >
          {currentTask.baseQuery && (
            <span className="mr-0.5 font-bold text-slate-900">{currentTask.baseQuery}</span>
          )}

          {activeFilters.map((f) => {
            const isBeingDragged =
              drag?.moved && drag.source === 'search' && drag.filterId === f.id;
            const chipText = f.queryToken || f.label;
            return (
              <button
                key={f.id}
                type="button"
                aria-label={`Arama kutusundaki ${chipText} operatörünü çıkar`}
                onPointerDown={(e) => startChipPointer(e, f, 'search')}
                onPointerMove={moveChipPointer}
                onPointerUp={endChipPointer}
                onPointerCancel={cancelChipPointer}
                onKeyDown={(e) => handleSearchChipKeyDown(e, f.id)}
                title="Çıkarmak için dokun, Backspace'e bas veya dışarı sürükle"
                className={`inline-flex touch-none select-none cursor-grab items-center gap-1 rounded-full border px-2.5 py-1 font-mono font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 active:cursor-grabbing ${
                  isBeingDragged ? 'scale-95 opacity-30' : ''
                } ${
                  solvedClean
                    ? 'border-emerald-300 bg-emerald-100/90 text-emerald-950'
                    : 'border-sky-300 bg-sky-50 text-sky-950 hover:bg-sky-100'
                }`}
                style={{ fontSize: 'var(--fs-sm)' }}
              >
                <span>{chipText}</span>
                <X className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
              </button>
            );
          })}

          {isDraggingFromPool ? (
            <span
              className={`inline-flex items-center gap-1 rounded-full border border-dashed px-3 py-1 font-bold transition-all ${
                isDropOverSearch
                  ? 'scale-105 border-sky-500 bg-sky-100 text-sky-900 shadow-sm'
                  : 'border-sky-400 bg-white/90 text-sky-700'
              }`}
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              <span>+ Buraya bırak</span>
            </span>
          ) : (
            activeFilters.length === 0 && (
              <span className="font-medium text-slate-400" style={{ fontSize: 'var(--fs-sm)' }}>
                Operatör çipini buraya sürükle veya dokun
              </span>
            )
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 self-center">
          {(currentState.selectedIds.length > 0 || currentState.hasSearchedOnce) && (
            <button
              type="button"
              onClick={resetCurrentSearch}
              title="Aramayı sıfırla"
              aria-label="Seçili operatörleri temizle ve aramayı sıfırla"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={runSearch}
            aria-label="Seçili operatörlerle arama yap"
            className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 font-extrabold text-white shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 active:scale-95 ${
              solvedClean
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : isDirty
                  ? 'bg-[#1a73e8] ring-2 ring-sky-300 hover:bg-[#1557b0]'
                  : 'bg-[#1a73e8] hover:bg-[#1557b0]'
            }`}
            style={{ fontSize: 'var(--fs-btn)' }}
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ara</span>
          </button>
        </div>
      </div>

      {/* 3) Operatör Çip Havuzu (Kullanılan çipler listeden kaybolmaz, soluk ve "Kullanıldı" durumunda kalır) */}
      <div
        role="group"
        aria-label="Kullanılabilir arama operatörleri"
        className={`flex min-h-[42px] flex-wrap items-center justify-center gap-2 rounded-xl px-2 py-1 transition-colors ${
          isDropOverPool ? 'bg-slate-100 ring-2 ring-slate-300' : ''
        }`}
      >
        {currentState.orderedFilters.map((filter) => {
          const isUsed = selectedSet.has(filter.id);
          const isHinted = !isUsed && activeHintFilterId === filter.id;
          const isBeingDragged =
            drag?.moved && drag.source === 'pool' && drag.filterId === filter.id;

          return (
            <button
              key={filter.id}
              ref={(el) => {
                if (el) poolChipRefs.current.set(filter.id, el);
                else poolChipRefs.current.delete(filter.id);
              }}
              type="button"
              aria-pressed={isUsed}
              aria-label={
                isUsed
                  ? `${filter.label} operatörü kullanıldı. Çıkarmak için Enter veya Backspace tuşuna bas.`
                  : `${filter.label} operatörünü arama kutusuna ekle${isHinted ? ' (ipucu önerisi)' : ''}`
              }
              onPointerDown={(e) => startChipPointer(e, filter, 'pool')}
              onPointerMove={moveChipPointer}
              onPointerUp={endChipPointer}
              onPointerCancel={cancelChipPointer}
              onKeyDown={(e) => handlePoolChipKeyDown(e, filter.id, isUsed)}
              className={`inline-flex min-h-[38px] touch-none select-none items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${
                isBeingDragged ? 'scale-95 opacity-30' : ''
              } ${
                isUsed
                  ? 'cursor-default border-dashed border-slate-300 bg-slate-100/85 text-slate-400 opacity-75'
                  : isHinted
                    ? `${s.filterHintChip} cursor-grab border-amber-400 bg-amber-50 text-amber-950 active:cursor-grabbing`
                    : 'cursor-grab border-slate-300 bg-white text-slate-800 shadow-sm hover:border-sky-400 hover:bg-sky-50/40 hover:text-slate-950 active:cursor-grabbing'
              }`}
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              {isUsed ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
              ) : isHinted ? (
                <Lightbulb className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              ) : (
                <GripVertical className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              )}

              <span className={isUsed ? 'line-through decoration-slate-400/70' : ''}>
                {filter.label}
              </span>

              {isUsed && (
                <span className="ml-0.5 rounded-full bg-slate-200/90 px-2 py-0.5 font-sans text-xs font-extrabold text-slate-600">
                  Kullanıldı
                </span>
              )}

              {isHinted && (
                <span className="ml-0.5 rounded-full bg-amber-200/90 px-2 py-0.5 font-sans text-xs font-extrabold text-amber-950">
                  İpucu
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 4) Sonuç Daralma Başlığı + Geri Bildirim + Arama Sonuçları Listesi */}
      <div className="flex flex-col gap-2 border-t border-slate-200/90 pt-2.5">
        {/* Sonuç Sayısı Durum Çubuğu */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1" aria-live="polite">
          <div className="flex items-center gap-2">
            <span
              key={`count-${taskIdx}-${currentState.searchAnimSeq}`}
              className={`${s.filterCountBadge} inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-extrabold ${
                solvedClean
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : matchingItems.length === 0 && !isDirty
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-slate-200 bg-slate-100 text-slate-800'
              }`}
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              {solvedClean ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : matchingItems.length === 0 && !isDirty ? (
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
              ) : null}
              <span>
                {currentState.hasSearchedOnce
                  ? `${matchingItems.length} / ${currentTask.items.length} sonuç kaldı`
                  : `Başlangıç: ${matchingItems.length} sonuç listelendi`}
              </span>
            </span>
          </div>

          {isDirty && (
            <span
              className="inline-flex items-center gap-1 font-bold text-[#1a73e8]"
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              <span>Operatörler değişti — güncellemek için</span>
              <strong>Ara</strong>
              <span>düğmesine bas.</span>
            </span>
          )}
        </div>

        {/* Doğru / Yanlış / Kısmi Daraltma Açıklayıcı Dönüt Kutu + Sonraki Görev Aksiyonu */}
        {!isDirty && (solvedClean || searchFeedback) && (
          <div
            role="status"
            aria-live="polite"
            className={`flex flex-col gap-2.5 rounded-2xl border px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between ${
              solvedClean
                ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                : searchFeedback?.tone === 'error'
                  ? 'border-amber-300 bg-amber-50/90 text-amber-950'
                  : 'border-sky-200 bg-sky-50/80 text-slate-800'
            }`}
            style={{ fontSize: 'var(--fs-sm)' }}
          >
            <div className="flex items-start gap-2 text-left">
              {solvedClean ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : searchFeedback?.tone === 'error' ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
              ) : (
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
              )}

              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-black">
                    {solvedClean ? 'Doğru Sonuç!' : `${searchFeedback?.prefix}:`}
                  </span>
                  {solvedClean && currentState.result && (
                    <StarRow stars={currentState.result.stars} />
                  )}
                </div>
                <span className="font-semibold leading-snug">
                  {solvedClean ? currentTask.successNote : searchFeedback?.text}
                </span>
              </div>
            </div>

            {solvedClean && isMultiTask && (
              <button
                type="button"
                onClick={() => {
                  if (taskIdx + 1 < tasks.length) {
                    goToTask(taskIdx + 1);
                  } else {
                    openSummaryView();
                  }
                }}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-end rounded-full bg-emerald-600 px-4 py-2 font-extrabold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 active:scale-95 sm:self-center"
                style={{ fontSize: 'var(--fs-sm)' }}
              >
                <span>{taskIdx + 1 < tasks.length ? 'Sonraki görev' : 'Özeti ve Puanı Gör'}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Arama Motoru Sonuç Satırları */}
        {matchingItems.length > 0 ? (
          <div
            key={`list-${taskIdx}-${currentState.searchAnimSeq}`}
            className={`flex flex-col divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-1 transition-opacity sm:px-4 ${
              isDirty ? 'opacity-50' : 'opacity-100'
            }`}
          >
            {matchingItems.map((item, idx) => {
              const badgeUpper = item.badge?.trim().toUpperCase() || 'WEB';
              const isFileDoc = badgeUpper !== 'WEB';
              const { domain, path } = extractDomainAndPath(item.meta);
              const highlightSuccessRow = solvedClean && matchingItems.length === 1;

              return (
                <div
                  key={item.id}
                  style={{ animationDelay: `${idx * 30}ms` }}
                  className={`${s.filterResultItem} flex flex-col gap-0.5 py-2 text-left transition-colors ${
                    highlightSuccessRow
                      ? 'my-1 rounded-xl border-2 border-emerald-400 bg-emerald-50/75 px-3 py-2.5 shadow-sm'
                      : ''
                  }`}
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    {highlightSuccessRow && (
                      <span
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 font-sans font-extrabold text-white"
                        style={{ fontSize: 'var(--fs-sm)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Hedef Sonuç</span>
                      </span>
                    )}

                    <span
                      className={`min-w-0 flex-1 truncate font-bold leading-snug ${
                        highlightSuccessRow ? 'text-emerald-950' : 'text-[#1a0dab]'
                      }`}
                      style={{ fontSize: 'var(--fs-label)' }}
                    >
                      {item.title}
                    </span>

                    <span
                      aria-label={`Dosya türü: ${badgeUpper}`}
                      className={`shrink-0 rounded-md border px-2 py-0.5 font-mono font-extrabold tracking-tight ${
                        isFileDoc
                          ? 'border-slate-300 bg-slate-100 text-slate-800'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                      }`}
                      style={{ fontSize: 'var(--fs-sm)' }}
                    >
                      {badgeUpper}
                    </span>
                  </div>

                  {item.meta && (
                    <div
                      className="truncate font-mono leading-snug"
                      style={{ fontSize: 'var(--fs-sm)' }}
                    >
                      {domain ? (
                        <>
                          <strong className="font-extrabold text-[#137333]">{domain}</strong>
                          <span className="text-[#188038]">{path}</span>
                        </>
                      ) : (
                        <span className="text-[#188038]">{item.meta}</span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className={`flex items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-4 py-5 text-center font-semibold text-slate-600 transition-opacity ${
              isDirty ? 'opacity-50' : 'opacity-100'
            }`}
            style={{ fontSize: 'var(--fs-sm)' }}
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>Bu operatör kombinasyonuyla eşleşen sonuç kalmadı (0 sonuç).</span>
          </div>
        )}
      </div>

      {/* 5) Sürükleme Hayalet Çipi */}
      {typeof document !== 'undefined' &&
        drag?.moved &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-sky-500 bg-white px-3.5 py-1.5 font-mono text-sm font-extrabold text-slate-900 shadow-lg ring-2 ring-sky-100"
            style={{ left: drag.x, top: drag.y }}
          >
            {drag.label}
          </div>,
          document.body,
        )}
    </div>
  );
}
