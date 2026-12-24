'use client';

// Misafir (GuestHomeV1) ve Admin (AdminHome) anasayfalarının paylaştığı
// "Sınıfını seç" ve "Okulda bu hafta" panelleri (DRY UI).
import { useState } from 'react';
import type { Grade } from '@/app/src/models/homeTypes';
import type { HomeGradeSection } from '@/app/src/lib/homeStats';
import type { ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';
import { GradeMetalCard } from '@/app/src/components/GradeMetalCard';
import { GradeTabs, TopicRow } from './HomeHighlightPrimitives';
import r from '../robotic/robotic.module.css';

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
}: {
  grades: Grade[];
  thisWeek: { week: number; byGradeId: Record<string, ThisWeekTopicItem[]> };
  activeGradeId?: string | null;
  onSelectGrade?: (id: string) => void;
}) {
  const [internalGradeId, setInternalGradeId] = useState<string | null>(null);
  const weekGrades = grades.filter((g) => (thisWeek.byGradeId[g.id] ?? []).length > 0);
  const selectedId = activeGradeId !== undefined ? activeGradeId : internalGradeId;
  const activeWeekGrade = weekGrades.find((g) => g.id === selectedId) ?? weekGrades[0] ?? null;
  if (!activeWeekGrade) return null;

  const weekTopics = firstPerLesson(thisWeek.byGradeId[activeWeekGrade.id] ?? []);
  const handleSelect = onSelectGrade ?? setInternalGradeId;

  return (
    <section
      aria-labelledby="okulda-bu-hafta"
      className={`${r.panel} flex flex-col gap-4 p-5`}
    >
      <div>
        <h2 id="okulda-bu-hafta" className="text-base font-black text-default">
          Okulda bu hafta
        </h2>
        <p className="text-xs text-muted-foreground">
          {thisWeek.week}. hafta · müfredat takvimine göre
        </p>
      </div>
      <GradeTabs
        grades={weekGrades}
        activeId={activeWeekGrade.id}
        onSelect={handleSelect}
        label="Bu hafta için sınıf"
        compact
      />
      <ul className="flex flex-col gap-2">
        {weekTopics.map((t) => (
          <TopicRow
            key={t.id}
            title={t.title}
            subtitle={t.lessonName}
            href={t.href}
            imageUrl={t.imageUrl}
            lessonName={t.lessonName}
          />
        ))}
      </ul>
    </section>
  );
}
