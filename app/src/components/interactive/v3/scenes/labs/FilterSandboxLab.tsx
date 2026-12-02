'use client';

// Motor 1: Sade Arama Motoru Simülasyonu (filter_sandbox).
// Ortaokul öğrencisi için bilişsel yükü sıfırlanmış, yalın arama motoru deneyimi:
// 1) Operatör çipleri tek tip nötr görünümdedir; sürükle-bırak veya dokunma ile arama çubuğuna taşınır.
// 2) Sonuçlar fazladan çerçeve, sekme veya metin kalabalığı olmadan yalnızca "Mavi Başlık + Dosya Türü + Yeşil Adres"
//    olarak klasik ve tertemiz arama motoru satırları halinde listelenir.
import { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  GripVertical,
  Lightbulb,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import type {
  V3FilterSandboxFilter,
  V3FilterSandboxVisual,
} from '@/app/src/lib/interactiveLesson/typesV3';
import type { AccentKey } from './labTheme';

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

export function FilterSandboxLab(props: {
  visual: V3FilterSandboxVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: () => void;
}) {
  const visualKey = `${props.visual.task}::${props.visual.filters.map((f) => f.id).join(',')}`;
  return <FilterSandboxLabInner key={visualKey} {...props} />;
}

function FilterSandboxLabInner({
  visual,
  soundOn = true,
  onComplete,
}: {
  visual: V3FilterSandboxVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: () => void;
}) {
  const [orderedFilters] = useState<V3FilterSandboxFilter[]>(() =>
    shuffleFilters(visual.filters, visual.goalFilterIds),
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchedIds, setSearchedIds] = useState<string[] | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);

  const searchBarRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  const filterMap = useMemo(() => {
    const map = new Map<string, V3FilterSandboxFilter>();
    for (const f of visual.filters) map.set(f.id, f);
    return map;
  }, [visual.filters]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const goalSet = useMemo(() => new Set(visual.goalFilterIds), [visual.goalFilterIds]);

  const activeFilters = useMemo(
    () =>
      selectedIds
        .map((id) => filterMap.get(id))
        .filter((f): f is V3FilterSandboxFilter => Boolean(f)),
    [filterMap, selectedIds],
  );

  const availableFilters = useMemo(
    () => orderedFilters.filter((f) => !selectedSet.has(f.id)),
    [orderedFilters, selectedSet],
  );

  const isDirty = useMemo(() => {
    if (searchedIds === null) return false;
    if (searchedIds.length !== selectedIds.length) return true;
    const a = new Set(searchedIds);
    return selectedIds.some((id) => !a.has(id));
  }, [searchedIds, selectedIds]);

  const matchingItems = useMemo(() => {
    if (searchedIds === null) return [];
    return visual.items.filter((item) => searchedIds.every((fid) => item.matches.includes(fid)));
  }, [searchedIds, visual.items]);

  const isGoalReached = useMemo(() => {
    if (searchedIds === null || goalSet.size === 0) return false;
    const searchedSet = new Set(searchedIds);
    return (
      searchedSet.size === goalSet.size &&
      visual.goalFilterIds.every((gid) => searchedSet.has(gid))
    );
  }, [goalSet.size, searchedIds, visual.goalFilterIds]);

  const addFilter = (id: string) => {
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const removeFilter = (id: string) => {
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const isPointNearSearchBar = (clientX: number, clientY: number) => {
    const rect = searchBarRef.current?.getBoundingClientRect();
    if (!rect) return false;
    const padX = 18;
    const padY = 22;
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

  const isDropOverSearch =
    drag !== null && drag.moved && drag.source === 'pool' && drag.overDropZone;

  const isDropOverPool =
    drag !== null && drag.moved && drag.source === 'search' && drag.overDropZone;

  const startChipPointer = (
    e: React.PointerEvent<HTMLButtonElement>,
    filter: V3FilterSandboxFilter,
    source: 'pool' | 'search',
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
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
      else removeFilter(drag.filterId);
    } else if (drag.source === 'pool') {
      if (isPointNearSearchBar(e.clientX, e.clientY)) {
        addFilter(drag.filterId);
      }
    } else if (drag.source === 'search') {
      if (isPointOutsideSearchBar(e.clientX, e.clientY)) {
        removeFilter(drag.filterId);
      }
    }

    setDrag(null);
  };

  const cancelChipPointer = () => {
    setDrag(null);
  };

  const handleChipKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    filterId: string,
    source: 'pool' | 'search',
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (source === 'pool') addFilter(filterId);
      else removeFilter(filterId);
    }
  };

  const runSearch = () => {
    lessonSound().unlock();
    const snapshot = [...selectedIds];
    setSearchedIds(snapshot);

    const snapSet = new Set(snapshot);
    const reached =
      goalSet.size > 0 &&
      snapSet.size === goalSet.size &&
      visual.goalFilterIds.every((gid) => snapSet.has(gid));

    if (reached) {
      if (!completedRef.current) {
        completedRef.current = true;
        if (onComplete) onComplete();
        else if (soundOn) lessonSound().sfx('ok');
      } else if (soundOn) {
        lessonSound().sfx('ok');
      }
    } else if (soundOn) {
      lessonSound().sfx('tap');
    }
  };

  const resetAll = () => {
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    setSelectedIds([]);
    setSearchedIds(null);
  };

  const retryHint = useMemo(() => {
    if (searchedIds === null || isGoalReached) return null;
    if (matchingItems.length === 0) {
      return 'Hiç sonuç bulunamadı. Çakışan operatörü çıkarıp tekrar Ara.';
    }
    if (searchedIds.length === 0) {
      return `${matchingItems.length} sonuç çıktı. Aradığın belgeyi süzmek için operatör ekleyip tekrar Ara.`;
    }
    const hasWrongFilter = searchedIds.some((id) => !goalSet.has(id));
    if (hasWrongFilter) {
      return 'Görevle uyuşmayan bir operatör var. Fazla operatörü çıkarıp tekrar Ara.';
    }
    return `${matchingItems.length} sonuç kaldı. Tek belgeye inmek için bir operatör daha ekleyip tekrar Ara.`;
  }, [goalSet, isGoalReached, matchingItems.length, searchedIds]);

  const solvedClean = isGoalReached && !isDirty;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-1 py-1 sm:px-2">
      {/* 1) Görev Başlığı */}
      <p
        className="m-0 text-center font-bold leading-snug text-slate-800"
        style={{ fontSize: 'var(--fs-label)' }}
      >
        {visual.task}
      </p>

      {/* 2) Arama Çubuğu (Sürükle-Bırak Alanı) */}
      <div
        ref={searchBarRef}
        className={`flex min-h-[50px] flex-wrap items-center gap-2 rounded-2xl border bg-white py-1.5 pl-3.5 pr-1.5 transition-all sm:rounded-full ${
          isDropOverSearch
            ? 'border-sky-500 bg-sky-50/40 ring-2 ring-sky-100'
            : solvedClean
              ? 'border-emerald-400 ring-2 ring-emerald-100'
              : 'border-slate-300 shadow-2xs'
        }`}
      >
        <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />

        <div
          className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
          style={{ fontSize: 'var(--fs-label)' }}
        >
          {visual.baseQuery && (
            <span className="font-semibold text-slate-900">{visual.baseQuery}</span>
          )}

          {activeFilters.map((f) => {
            const isBeingDragged =
              drag?.moved && drag.source === 'search' && drag.filterId === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onPointerDown={(e) => startChipPointer(e, f, 'search')}
                onPointerMove={moveChipPointer}
                onPointerUp={endChipPointer}
                onPointerCancel={cancelChipPointer}
                onKeyDown={(e) => handleChipKeyDown(e, f.id, 'search')}
                title="Çıkarmak için dokun veya aşağı sürükle"
                className={`inline-flex touch-none select-none cursor-grab items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold transition active:cursor-grabbing sm:text-sm ${
                  isBeingDragged ? 'scale-95 opacity-30' : ''
                } ${
                  solvedClean
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
                }`}
              >
                <span>{f.queryToken || f.label}</span>
                <X className="h-3 w-3 opacity-60" aria-hidden="true" />
              </button>
            );
          })}

          {activeFilters.length === 0 && (
            <span
              className={`text-xs transition-colors sm:text-sm ${
                isDropOverSearch ? 'font-semibold text-sky-600' : 'text-slate-400'
              }`}
            >
              {isDropOverSearch ? 'Buraya bırak' : 'Operatörü buraya sürükle veya dokun'}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {(selectedIds.length > 0 || searchedIds !== null) && (
            <button
              type="button"
              onClick={resetAll}
              title="Aramayı sıfırla"
              aria-label="Aramayı sıfırla"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={runSearch}
            className={`inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-sm font-semibold text-white transition active:scale-95 ${
              solvedClean
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-[#1a73e8] hover:bg-[#1557b0]'
            }`}
          >
            Ara
          </button>
        </div>
      </div>

      {/* 3) Tek Tip Nötr Operatör Havuzu */}
      <div
        className={`flex min-h-[36px] flex-wrap items-center justify-center gap-2 rounded-xl px-2 py-0.5 transition-colors ${
          isDropOverPool ? 'bg-slate-100 ring-1 ring-slate-300' : ''
        }`}
      >
        {availableFilters.length > 0 ? (
          availableFilters.map((filter) => {
            const isBeingDragged =
              drag?.moved && drag.source === 'pool' && drag.filterId === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onPointerDown={(e) => startChipPointer(e, filter, 'pool')}
                onPointerMove={moveChipPointer}
                onPointerUp={endChipPointer}
                onPointerCancel={cancelChipPointer}
                onKeyDown={(e) => handleChipKeyDown(e, filter.id, 'pool')}
                className={`inline-flex min-h-[36px] touch-none select-none cursor-grab items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono font-semibold text-slate-700 shadow-2xs transition hover:border-slate-300 hover:text-slate-900 active:cursor-grabbing ${
                  isBeingDragged ? 'scale-95 opacity-30' : ''
                }`}
                style={{ fontSize: 'var(--fs-sm)' }}
              >
                <GripVertical className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{filter.label}</span>
              </button>
            );
          })
        ) : (
          <span className="text-xs text-slate-400">
            {isDropOverPool
              ? 'Çıkarmak için bırak'
              : 'Çıkarmak için operatöre dokun veya aşağı sürükle'}
          </span>
        )}
      </div>

      {/* 4) Yalın Arama Motoru Sonuçları (Mavi Başlık + Yeşil Adres) */}
      {searchedIds !== null && (
        <div className="flex flex-col gap-2.5 border-t border-slate-200/80 pt-3">
          {isDirty && (
            <p className="m-0 text-center text-xs font-semibold text-[#1a73e8]">
              Operatörler değişti — güncel sonuçlar için <strong>Ara</strong>&apos;ya bas.
            </p>
          )}

          {matchingItems.length > 0 && (
            <div
              className={`flex flex-col divide-y divide-slate-100 rounded-xl bg-white px-4 py-1 transition-opacity ${
                isDirty ? 'opacity-45' : 'opacity-100'
              }`}
            >
              {matchingItems.map((item) => {
                const fileTag =
                  item.badge && item.badge.trim().toUpperCase() !== 'WEB'
                    ? item.badge.trim().toUpperCase()
                    : null;

                return (
                  <div key={item.id} className="flex flex-col gap-0.5 py-2.5 text-left">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="truncate font-semibold leading-snug text-[#1a0dab]"
                        style={{ fontSize: 'var(--fs-label)' }}
                      >
                        {item.title}
                      </span>
                      {fileTag && (
                        <span className="shrink-0 rounded border border-slate-200 bg-slate-100 px-1.5 py-px font-mono text-[10px] font-bold text-slate-600">
                          {fileTag}
                        </span>
                      )}
                    </div>

                    {item.meta && (
                      <span
                        className="truncate font-mono text-[#188038]"
                        style={{ fontSize: 'var(--fs-sm)' }}
                      >
                        {item.meta}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {!isDirty && (solvedClean || retryHint) && (
            <div
              className={`flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-center ${
                solvedClean
                  ? 'bg-emerald-50 font-semibold text-emerald-900'
                  : 'bg-slate-100/80 font-medium text-slate-700'
              }`}
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              {solvedClean ? (
                <>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{visual.successNote}</span>
                </>
              ) : (
                <>
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>{retryHint}</span>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* 5) Sürükleme Hayalet Çipi */}
      {typeof document !== 'undefined' &&
        drag?.moved &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-slate-900 shadow-lg ring-2 ring-sky-100 sm:text-sm"
            style={{ left: drag.x, top: drag.y }}
          >
            {drag.label}
          </div>,
          document.body,
        )}
    </div>
  );
}
