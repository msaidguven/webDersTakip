'use client';

import React from 'react';
import type { EnrichedInteractiveActivity } from '@/app/src/lib/adminInteractiveActivity';
import { formatDateTime, memberLabel, relativeTime } from './memberActivityFormat';

type Props = {
  items: EnrichedInteractiveActivity[];
  title: string;
  subtitle?: string;
  emptyText: string;
  loading?: boolean;
  /** Verilirse her satırda üye adı gösterilir ve tıklandığında o üyenin detayı açılır (genel görünüm). */
  onSelectUser?: (userId: string) => void;
};

export default function MemberInteractiveLessonsSection({
  items,
  title,
  subtitle,
  emptyText,
  loading = false,
  onSelectUser,
}: Props) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {!loading && items.length > 0 && (
          <span className="text-xs tabular-nums text-muted-foreground">{items.length} kayıt</span>
        )}
      </header>

      {loading && items.length === 0 ? (
        <p className="p-6 text-center text-sm text-muted-foreground">Yükleniyor...</p>
      ) : items.length === 0 ? (
        <p className="p-6 text-center text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <div className="max-h-[420px] overflow-y-auto divide-y divide-border">
          {items.map((row) => {
            const pct = row.progress_percent;
            const barWidth = pct !== null ? Math.max(0, Math.min(100, pct)) : 0;
            const barColor = row.is_completed
              ? 'bg-emerald-500'
              : pct !== null && pct > 0
                ? 'bg-indigo-500'
                : 'bg-muted-foreground/30';

            return (
              <div
                key={`${row.user_id ?? 'u'}-${row.topic_id}`}
                className="flex flex-col gap-2 px-4 py-3 text-sm sm:flex-row sm:items-center sm:gap-4"
              >
                {onSelectUser && row.user_id && (
                  <button
                    type="button"
                    onClick={() => onSelectUser(row.user_id!)}
                    className="w-full sm:w-36 shrink-0 truncate text-left font-medium text-foreground hover:text-indigo-600 dark:hover:text-indigo-400"
                    title="Bu üyenin detayını göster"
                  >
                    {memberLabel({ full_name: row.full_name ?? null, username: row.username ?? null })}
                  </button>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground" title={row.topic_title}>
                    {row.topic_title}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {row.grade_name} · {row.lesson_name}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                  <span
                    className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium tabular-nums text-secondary-foreground"
                    title="Etkileşimli ders açılış sayısı"
                  >
                    {row.open_count > 0 ? `${row.open_count} açılış` : 'Açılış kaydı yok'}
                  </span>

                  <div className="flex items-center gap-2 min-w-[165px]">
                    {pct !== null ? (
                      <div
                        className="h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-secondary"
                        aria-hidden="true"
                      >
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${barWidth}%` }} />
                      </div>
                    ) : null}
                    <span
                      className={`text-xs tabular-nums ${
                        row.is_completed
                          ? 'font-medium text-emerald-700 dark:text-emerald-300'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {pct !== null ? `%${pct} · ` : ''}
                      {row.progress_label}
                      {row.completion_count > 1 ? ` (${row.completion_count}×)` : ''}
                    </span>
                  </div>

                  <time
                    dateTime={row.last_activity_at}
                    title={formatDateTime(row.last_activity_at)}
                    className="w-20 shrink-0 text-right text-xs tabular-nums text-muted-foreground"
                  >
                    {relativeTime(row.last_activity_at)}
                  </time>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
