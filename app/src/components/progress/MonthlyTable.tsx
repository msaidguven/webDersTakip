'use client';

// Aylık çizelge tablosu: gün × ders, doğru/yanlış, günlük toplam. Kağıt "soru çözüm çizelgesi"nin
// karşılığı; net hesabı yok (kullanıcı kararı).
// Masaüstünde (md+) tam gün × ders tablosu; mobilde yatay kaydırmasız günlük kart listesi.
import { useMemo, useState } from 'react';
import { buildMonthDays, type MonthlyActivityRow, type MonthlyDay } from '@/app/src/lib/monthlyActivity';

interface Lesson {
  id: number;
  name: string;
}

const EMPTY = '–';

const dayLabelFmt = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

function formatDayLabel(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayLabelFmt.format(new Date(Date.UTC(y, m - 1, d)));
}

function Count({ value, tone }: { value: number; tone?: 'good' | 'bad' }) {
  if (value === 0) return <span className="text-muted-foreground">{EMPTY}</span>;
  const color = tone === 'good' ? 'text-emerald-600 dark:text-emerald-400' : tone === 'bad' ? 'text-rose-600 dark:text-rose-400' : 'text-default';
  return <span className={`font-bold ${color}`}>{value}</span>;
}

export function MonthlyTable({ month, lessons, rows }: { month: string; lessons: Lesson[]; rows: MonthlyActivityRow[] }) {
  const [showEmptyDays, setShowEmptyDays] = useState(false);
  const days = useMemo(() => buildMonthDays(rows, month), [rows, month]);

  const monthTotals = useMemo(() => {
    const subjects: Record<number, { correct: number; wrong: number }> = {};
    for (const l of lessons) subjects[l.id] = { correct: 0, wrong: 0 };
    let total = 0;
    for (const d of days) {
      total += d.total;
      for (const [id, c] of Object.entries(d.subjects)) {
        const s = subjects[Number(id)];
        if (!s) continue;
        s.correct += c.correct;
        s.wrong += c.wrong;
      }
    }
    return { subjects, total };
  }, [days, lessons]);

  const activeDays = useMemo(() => days.filter((d) => d.total > 0), [days]);
  const visibleMobileDays = showEmptyDays ? days : activeDays;

  const cellClass = 'border border-default px-2 py-1.5 text-center tabular-nums';

  return (
    <>
      {/* Mobil görünüm: yatay kaydırmasız özet + günlük kart listesi */}
      <div className="flex flex-col gap-3 md:hidden">
        {monthTotals.total > 0 && (
          <div className="rounded-2xl border border-default bg-surface p-3.5">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                Ay toplamı
              </span>
              <span className="text-sm font-extrabold tabular-nums text-default">
                {monthTotals.total} soru
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {lessons.map((l) => {
                const t = monthTotals.subjects[l.id];
                const total = (t?.correct ?? 0) + (t?.wrong ?? 0);
                return (
                  <li
                    key={l.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-default bg-background px-3 py-2 text-xs"
                  >
                    <span className="truncate font-semibold text-default">{l.name}</span>
                    {total === 0 ? (
                      <span className="tabular-nums text-muted-foreground">{EMPTY}</span>
                    ) : (
                      <span className="flex shrink-0 items-center gap-1.5 font-bold tabular-nums">
                        <span className="text-emerald-600 dark:text-emerald-400">
                          {t.correct}D<span className="sr-only"> doğru</span>
                        </span>
                        <span className="text-muted-foreground" aria-hidden="true">·</span>
                        <span className="text-rose-600 dark:text-rose-400">
                          {t.wrong}Y<span className="sr-only"> yanlış</span>
                        </span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-xs font-semibold text-muted-foreground">
            {showEmptyDays ? `${days.length} gün` : `${activeDays.length} aktif gün`}
          </span>
          <button
            type="button"
            aria-pressed={showEmptyDays}
            onClick={() => setShowEmptyDays((prev) => !prev)}
            className="rounded-lg border border-default bg-surface px-2.5 py-1 text-xs font-semibold text-default transition-colors hover:bg-surface-elevated"
          >
            {showEmptyDays ? 'Boş günleri gizle' : 'Tüm günleri göster'}
          </button>
        </div>

        {visibleMobileDays.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-default bg-background px-4 py-8 text-center text-sm text-muted-foreground">
            Bu ay henüz soru çözülmemiş.
          </div>
        ) : (
          <ul className="flex flex-col gap-2" aria-label={`${month} ayı günlük soru çözüm listesi`}>
            {visibleMobileDays.map((d) => (
              <MobileDayCard key={d.day} day={d} lessons={lessons} />
            ))}
          </ul>
        )}
      </div>

      {/* Masaüstü / tablet görünüm: tam gün × ders tablosu (Tarih sütunu sabit) */}
      <div className="hidden overflow-x-auto rounded-2xl border border-default bg-background md:block">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <caption className="sr-only">{month} ayı günlük soru çözüm tablosu</caption>
          <thead className="bg-surface text-default">
            <tr>
              <th scope="col" rowSpan={2} className={`${cellClass} sticky left-0 z-10 bg-surface font-extrabold`}>
                Tarih
              </th>
              {lessons.map((l) => (
                <th key={l.id} scope="colgroup" colSpan={2} className={`${cellClass} font-extrabold`}>
                  {l.name}
                </th>
              ))}
              <th scope="col" rowSpan={2} className={`${cellClass} font-extrabold`}>
                Toplam
              </th>
            </tr>
            <tr>
              {lessons.map((l) => (
                <LessonSubHeaders key={l.id} lessonName={l.name} />
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.day}>
                <th scope="row" className={`${cellClass} sticky left-0 z-10 bg-background font-bold text-muted-foreground`}>
                  {Number(d.day.slice(8, 10))}
                </th>
                {lessons.map((l) => {
                  const c = d.subjects[l.id];
                  return (
                    <CountPair key={l.id} correct={c?.correct ?? 0} wrong={c?.wrong ?? 0} className={cellClass} />
                  );
                })}
                <td className={cellClass}>
                  <Count value={d.total} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-surface font-extrabold text-default">
            <tr>
              <th scope="row" className={`${cellClass} sticky left-0 z-10 bg-surface`}>
                Ay toplamı
              </th>
              {lessons.map((l) => {
                const t = monthTotals.subjects[l.id];
                return (
                  <CountPair key={l.id} correct={t.correct} wrong={t.wrong} className={cellClass} />
                );
              })}
              <td className={cellClass}>{monthTotals.total}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}

function MobileDayCard({ day, lessons }: { day: MonthlyDay; lessons: Lesson[] }) {
  const solvedLessons = lessons
    .map((l) => {
      const c = day.subjects[l.id];
      const correct = c?.correct ?? 0;
      const wrong = c?.wrong ?? 0;
      return { id: l.id, name: l.name, correct, wrong, total: correct + wrong };
    })
    .filter((l) => l.total > 0);

  return (
    <li className="rounded-2xl border border-default bg-background px-3.5 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-default">{formatDayLabel(day.day)}</span>
        <span className="text-xs font-bold tabular-nums text-default">
          {day.total === 0 ? <span className="font-normal text-muted-foreground">{EMPTY}</span> : `${day.total} soru`}
        </span>
      </div>
      {solvedLessons.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {solvedLessons.map((l) => (
            <li
              key={l.id}
              className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-default bg-surface px-2.5 py-1 text-xs"
            >
              <span className="truncate font-medium text-default">{l.name}</span>
              <span className="flex shrink-0 items-center gap-1 font-bold tabular-nums">
                <span className="text-emerald-600 dark:text-emerald-400">
                  {l.correct}D<span className="sr-only"> doğru</span>
                </span>
                <span className="text-muted-foreground" aria-hidden="true">·</span>
                <span className="text-rose-600 dark:text-rose-400">
                  {l.wrong}Y<span className="sr-only"> yanlış</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function LessonSubHeaders({ lessonName }: { lessonName: string }) {
  return (
    <>
      <th scope="col" className="border border-default px-2 py-1 text-xs font-bold text-muted-foreground">
        <span className="sr-only">{lessonName} </span>Doğru
      </th>
      <th scope="col" className="border border-default px-2 py-1 text-xs font-bold text-muted-foreground">
        <span className="sr-only">{lessonName} </span>Yanlış
      </th>
    </>
  );
}

function CountPair({ correct, wrong, className }: { correct: number; wrong: number; className: string }) {
  return (
    <>
      <td className={className}>
        <Count value={correct} tone="good" />
      </td>
      <td className={className}>
        <Count value={wrong} tone="bad" />
      </td>
    </>
  );
}
