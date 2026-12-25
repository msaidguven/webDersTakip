'use client';

// Misafir (GuestHomeV1) ve Admin (AdminHome) anasayfalarının paylaştığı
// "Sınıfını seç" ve "Okulda bu hafta" panelleri (DRY UI).
import { useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Loader2, RefreshCw } from 'lucide-react';
import type { Grade } from '@/app/src/models/homeTypes';
import type { HomeGradeSection } from '@/app/src/lib/homeStats';
import type { ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';
import { GradeMetalCard } from '@/app/src/components/GradeMetalCard';
import { GradeTabs, TopicRow } from './HomeHighlightPrimitives';
import r from '../robotic/robotic.module.css';

export interface ThisWeekNavProps {
  currentWeek: number;
  selectedWeek: number;
  minWeek?: number;
  maxWeek?: number;
  loading?: boolean;
  error?: string | null;
  onSelectWeek: (week: number) => void;
  onRefreshWeek?: (week: number) => void;
}

// Her ders için ilk konu (liste sırası korunur).
function firstPerLesson(items: ThisWeekTopicItem[]): ThisWeekTopicItem[] {
  return items.filter(
    (t, i) => items.findIndex((x) => x.lessonName === t.lessonName) === i,
  );
}

export function GradeSelectSection({
  grades,
  gradeSections,
  className = 'flex',
}: {
  grades: Grade[];
  gradeSections: Record<string, HomeGradeSection>;
  className?: string;
}) {
  if (grades.length === 0) return null;
  return (
    <section
      id="dersler"
      aria-labelledby="sinif-baslik"
      className={`${r.panel} min-w-0 flex-col gap-5 p-5 sm:p-7 ${className}`}
    >
      <div>
        <h2
          id="sinif-baslik"
          className="text-lg font-black tracking-tight text-default sm:text-xl"
        >
          Sınıfını seç
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
          Derslerini ve konularını görmek için sınıfına gir.
        </p>
      </div>

      {[
        { label: 'Ortaokul', items: grades.filter((g) => g.level <= 8) },
        { label: 'Lise', items: grades.filter((g) => g.level > 8) },
      ].map(({ label, items }) =>
        items.length === 0 ? null : (
          <div key={label} className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <h3 className={`shrink-0 ${r.label}`}>{label}</h3>
              <span className={`h-px flex-1 border-t ${r.divider}`} aria-hidden="true" />
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {items.map((grade) => {
                const lessons = gradeSections[grade.id]?.lessons ?? [];
                const unitCount = lessons.reduce((sum, l) => sum + l.unitCount, 0);
                const questionCount = lessons.reduce((sum, l) => sum + l.questionCount, 0);
                return (
                  <li key={grade.id}>
                    <GradeMetalCard href={`/${grade.slug}`} level={grade.level} title={`${grade.level}. Sınıf`}>
                      {lessons.length} ders · {unitCount} ünite
                      {questionCount > 0 ? ` · ${questionCount.toLocaleString('tr-TR')} soru` : ''}
                    </GradeMetalCard>
                  </li>
                );
              })}
            </ul>
          </div>
        ),
      )}
    </section>
  );
}

export function ThisWeekByGradeSection({
  grades,
  thisWeek,
  activeGradeId,
  onSelectGrade,
  weekNav,
  renderTopicBadge,
  wide = false,
}: {
  grades: Grade[];
  thisWeek: { week: number; byGradeId: Record<string, ThisWeekTopicItem[]> };
  activeGradeId?: string | null;
  onSelectGrade?: (id: string) => void;
  weekNav?: ThisWeekNavProps;
  renderTopicBadge?: (topic: ThisWeekTopicItem) => ReactNode;
  wide?: boolean;
}) {
  const [internalGradeId, setInternalGradeId] = useState<string | null>(null);
  const weekGrades = weekNav
    ? grades
    : grades.filter((g) => (thisWeek.byGradeId[g.id] ?? []).length > 0);
  const selectedId = activeGradeId !== undefined ? activeGradeId : internalGradeId;
  const activeWeekGrade = weekGrades.find((g) => g.id === selectedId) ?? weekGrades[0] ?? null;
  if (!activeWeekGrade) return null;

  const weekTopics = firstPerLesson(thisWeek.byGradeId[activeWeekGrade.id] ?? []);
  const handleSelect = onSelectGrade ?? setInternalGradeId;
  const minWeek = weekNav?.minWeek ?? 1;
  const maxWeek = weekNav?.maxWeek ?? 38;
  const displayWeek = weekNav?.selectedWeek ?? thisWeek.week;
  const isCurrentWeek = !weekNav || weekNav.selectedWeek === weekNav.currentWeek;
  const weekDelta = weekNav ? weekNav.selectedWeek - weekNav.currentWeek : 0;

  return (
    <section
      aria-labelledby="okulda-bu-hafta"
      className={`${r.panel} flex flex-col gap-4 ${wide ? 'p-5 sm:p-6' : 'p-5'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 id="okulda-bu-hafta" className="text-base font-black text-default">
            {isCurrentWeek ? 'Okulda bu hafta' : `${displayWeek}. hafta konuları`}
          </h2>
          <p className="text-xs text-muted-foreground">
            {displayWeek}. hafta · müfredat takvimine göre
            {weekNav && weekDelta !== 0 && (
              <span className="ml-1 font-semibold text-default/80">
                ({weekDelta < 0 ? `${Math.abs(weekDelta)} hafta önce` : `${weekDelta} hafta sonra`})
              </span>
            )}
          </p>
        </div>
        {weekNav && (
          <div className="flex shrink-0 items-center gap-1" aria-label="Hafta değiştir">
            <button
              type="button"
              onClick={() => weekNav.onSelectWeek(displayWeek - 1)}
              disabled={displayWeek <= minWeek}
              aria-label="Önceki hafta"
              title="Önceki hafta"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 ${r.item}`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <select
              aria-label="Hafta seç"
              value={displayWeek}
              onChange={(e) => weekNav.onSelectWeek(Number(e.target.value))}
              className="h-8 rounded-lg border border-[var(--edge)] bg-surface-elevated px-1.5 text-center text-xs font-bold text-default focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            >
              {Array.from({ length: maxWeek - minWeek + 1 }, (_, i) => minWeek + i).map((w) => (
                <option key={w} value={w}>
                  {w}. hafta
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => weekNav.onSelectWeek(displayWeek + 1)}
              disabled={displayWeek >= maxWeek}
              aria-label="Sonraki hafta"
              title="Sonraki hafta"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 ${r.item}`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {weekNav.onRefreshWeek && (
              <button
                type="button"
                onClick={() => weekNav.onRefreshWeek?.(displayWeek)}
                disabled={weekNav.loading}
                aria-label="Bu haftayı yenile"
                title="Önbelleği yenile (Supabase'ten tekrar çek)"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 ${r.item}`}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${weekNav.loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {weekNav && (!isCurrentWeek || weekNav.loading || weekNav.error) && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {!isCurrentWeek ? (
            <button
              type="button"
              onClick={() => weekNav.onSelectWeek(weekNav.currentWeek)}
              className={`font-bold hover:underline ${r.accent}`}
            >
              ← Bu haftaya dön ({weekNav.currentWeek}. hafta)
            </button>
          ) : (
            <span />
          )}
          {weekNav.loading && (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              Yükleniyor…
            </span>
          )}
          {weekNav.error && !weekNav.loading && (
            <span role="alert" className="font-semibold text-red-500">
              {weekNav.error}
            </span>
          )}
        </div>
      )}

      <GradeTabs
        grades={weekGrades}
        activeId={activeWeekGrade.id}
        onSelect={handleSelect}
        label="Bu hafta için sınıf"
        compact={!wide}
      />
      {weekTopics.length > 0 ? (
        <ul
          className={`${
            wide ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-2'
          } transition-opacity ${weekNav?.loading ? 'opacity-60' : ''}`}
        >
          {weekTopics.map((t) => (
            <TopicRow
              key={t.id}
              title={t.title}
              subtitle={t.lessonName}
              href={t.href}
              imageUrl={t.imageUrl}
              lessonName={t.lessonName}
              trailing={renderTopicBadge?.(t)}
            />
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-[var(--edge)] p-4 text-center text-xs text-muted-foreground">
          {displayWeek}. hafta için {activeWeekGrade.level}. sınıfta yayında konu bulunamadı.
        </p>
      )}
    </section>
  );
}
