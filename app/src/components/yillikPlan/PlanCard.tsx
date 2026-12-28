// Yıllık plan: ders kartı (sınıf altında) → üniteler → konular. Her seviye açılır (details); varsayılan
// kapalı, böylece sayfa tek seferde uzamaz. Metin HTML'de durur, arama motorları görür.
// Tüm ders kartları tek tip robotik tema görünümündedir (NeonSubjectIcon + robotic.module.css).
import Link from "@/app/src/components/AppLink";
import { ArrowRight, ChevronDown } from 'lucide-react';
import { NeonSubjectIcon } from '@/app/src/components/robotic/NeonSubjectIcon';
import r from '@/app/src/components/robotic/robotic.module.css';
import type { PlanItem, PlanLesson, PlanUnit } from '@/app/src/lib/yillikPlanPage';

type Current = number | null;

function weekRange(first: number, last: number): string {
  return first === last ? `${first}. hafta` : `${first}–${last}. hafta`;
}

function inWeek(item: PlanItem, current: Current): boolean {
  return current !== null && item.ranges.some((range) => current >= range.start && current <= range.end);
}

function UnitBlock({ unit, currentWeek }: { unit: PlanUnit; currentWeek: Current }) {
  const currentCount = unit.items.filter((i) => inWeek(i, currentWeek)).length;
  return (
    <details className="group/unit overflow-hidden rounded-xl border border-[var(--edge)] bg-[var(--bg)]/55 transition-colors open:border-[color-mix(in_srgb,var(--neon)_38%,var(--edge))]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={`text-sm font-semibold leading-snug ${r.ink}`}>{unit.title}</span>
          <span className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs ${r.muted}`}>
            <span>{unit.items.length} konu</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{weekRange(unit.firstWeek, unit.lastWeek)}</span>
            {currentCount > 0 && (
              <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${r.tint}`}>Bu hafta {currentCount}</span>
            )}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 ${r.muted} transition-transform duration-200 group-open/unit:rotate-180 group-open/unit:text-[var(--neon)]`}
          aria-hidden="true"
        />
      </summary>
      <ol className={`flex flex-col gap-1 border-t px-3 pb-3 pt-2 ${r.divider}`}>
        {unit.items.map((item) => {
          const isCurrent = inWeek(item, currentWeek);
          const label = item.week === item.endWeek ? `${item.week}. hafta` : `${item.week}–${item.endWeek}. hafta`;
          return (
            <li
              key={item.id}
              className={`flex items-start gap-3 rounded-lg px-3 py-2 transition-colors sm:items-center ${
                isCurrent
                  ? 'bg-[color-mix(in_srgb,var(--neon)_10%,var(--panel-solid))] ring-1 ring-[color-mix(in_srgb,var(--neon)_45%,transparent)]'
                  : 'hover:bg-[color-mix(in_srgb,var(--neon)_5%,transparent)]'
              }`}
              aria-current={isCurrent ? 'true' : undefined}
            >
              <span className={`w-24 shrink-0 text-xs font-semibold tabular-nums ${r.accent}`}>{label}</span>
              <Link href={item.href} className={`min-w-0 flex-1 text-sm font-medium leading-snug ${r.ink} hover:underline`}>
                {item.title}
              </Link>
              {isCurrent && (
                <span className={`hidden shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold sm:inline ${r.tint}`}>
                  Bu hafta
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </details>
  );
}

export function PlanCard({ id, lesson, currentWeek }: { id?: string; lesson: PlanLesson; currentWeek: Current }) {
  const currentCount = lesson.units.reduce((n, u) => n + u.items.filter((i) => inWeek(i, currentWeek)).length, 0);

  return (
    <details
      id={id}
      className={`group/card flex scroll-mt-24 flex-col rounded-2xl ${r.item} ${r.itemHover} open:col-span-full open:border-[color-mix(in_srgb,var(--neon)_55%,var(--edge))]`}
    >
      <summary className="flex cursor-pointer list-none items-center gap-3.5 p-4">
        <NeonSubjectIcon lessonName={lesson.name} className="h-10 w-10" iconClassName="h-5 w-5" />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className={`text-base font-bold leading-snug ${r.display} ${r.ink}`}>{lesson.name}</span>
            {currentCount > 0 && (
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${r.tint}`}>
                Bu hafta {currentCount} konu
              </span>
            )}
          </span>
          <span className={`text-xs tabular-nums ${r.muted}`}>
            {lesson.topicCount} konu · {lesson.units.length} ünite · {weekRange(lesson.firstWeek, lesson.lastWeek)}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 ${r.muted} transition-transform duration-200 group-open/card:rotate-180 group-open/card:text-[var(--neon)]`}
          aria-hidden="true"
        />
      </summary>

      <div className={`flex flex-col gap-2 border-t px-4 pb-4 pt-3 ${r.divider}`}>
        {lesson.units.map((unit) => (
          <UnitBlock key={unit.id} unit={unit} currentWeek={currentWeek} />
        ))}
        <Link
          href={lesson.href}
          className={`mt-1.5 inline-flex items-center gap-1.5 self-start text-sm font-semibold ${r.display} ${r.accent} hover:underline`}
        >
          <span>Derse git</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </details>
  );
}
