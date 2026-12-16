'use client';

// Ders raporları (2026-10-12, Sınav Hazırlık tasarımından). Her ders bir kart: ders ikonu, başarı oranı,
// çözülen soru ve çubuk; dokununca /ilerlemem/[ders] raporu açılır (ünite grafiği, konular). İsabet en az
// MASTERY_RULES.minSolvedToJudge soruda gösterilir.
import Link from "@/app/src/components/AppLink";
import { ArrowRight, BookOpen } from 'lucide-react';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import { useTopicContentProgress } from '@/app/src/hooks/useTopicContentProgress';
import { accuracyTone, lessonHref, totalsOf } from '@/app/src/lib/lessonReports';
import { MASTERY_RULES } from '@/app/src/lib/topicMastery';
import { SubjectIcon } from '@/app/src/components/home/SubjectIcon';
import r from '../robotic/robotic.module.css';

export const TONE_TEXT = {
  good: 'text-emerald-600 dark:text-emerald-400',
  mid: 'text-amber-600 dark:text-amber-400',
  bad: 'text-rose-600 dark:text-rose-400',
  none: 'text-muted-foreground',
} as const;

const TONE_STROKE = {
  good: '#10B981',
  mid: '#F59E0B',
  bad: '#E11D48',
  none: 'transparent',
} as const;

function AccuracyRing({ accuracy, tone }: { accuracy: number | null; tone: keyof typeof TONE_TEXT }) {
  const radius = 20;
  const circ = 2 * Math.PI * radius;
  const pct = accuracy ?? 0;
  const dash = (pct / 100) * circ;

  return (
    <div className="relative h-[52px] w-[52px] shrink-0" aria-hidden="true">
      <svg viewBox="0 0 52 52" className="h-full w-full">
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          className="text-zinc-200 dark:text-white/10"
        />
        {accuracy != null && pct > 0 && (
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke={TONE_STROKE[tone]}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            transform="rotate(-90 26 26)"
          />
        )}
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums ${r.statValue} ${TONE_TEXT[tone]}`}>
        {accuracy == null ? '—' : `%${accuracy}`}
      </span>
    </div>
  );
}

const CARD = `group flex flex-col gap-3 rounded-2xl p-4 ${r.panel}`;

export function LessonList() {
  const { data: mastery, error, isLoading } = useTopicMastery();
  const { data: contentMap } = useTopicContentProgress();

  return (
    <section aria-labelledby="ders-raporlari" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="ders-raporlari" className={`text-lg font-bold tracking-tight text-default uppercase sm:text-xl ${r.display}`}>
          Ders raporların
        </h2>
        <span className="text-xs font-medium text-muted-foreground">derse dokun, konuları gör</span>
      </div>

      {error ? (
        <p role="alert" className="text-sm text-muted-foreground">Ders raporların şu an yüklenemedi. Sayfayı yenilemeyi dene.</p>
      ) : isLoading || mastery === undefined ? (
        <div aria-busy="true" aria-label="Ders raporları yükleniyor" className="h-72 animate-pulse rounded-2xl bg-surface-elevated" />
      ) : mastery === null ? (
        <p className="text-sm text-muted-foreground">
          Ders raporlarını görmek için{' '}
          <Link href="/profil" className={`font-semibold hover:underline ${r.accent}`}>
            profilinden sınıfını seç
          </Link>
          .
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {mastery.lessons.map((l) => {
            const t = totalsOf(l.topics);
            const tone = accuracyTone(t.accuracy);
            if (t.total === 0 || !l.slug) {
              return (
                <li key={l.id} className={`${CARD} opacity-60`}>
                  <div className="flex items-center gap-3">
                    <SubjectIcon lessonName={l.name} variant="solid" />
                    <span className="font-semibold text-default">{l.name}</span>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">Sorular hazırlanıyor</span>
                </li>
              );
            }
            const allTopics = l.units.flatMap((u) => u.topics);
            const totalTopics = allTopics.length;
            const studiedTopics = allTopics.filter((tp) => {
              const cp = contentMap?.[tp.id];
              return Boolean(cp?.isCompleted || cp?.lastViewedAt || tp.solved > 0);
            }).length;
            const readCompletedTopics = allTopics.filter((tp) => Boolean(contentMap?.[tp.id]?.isCompleted)).length;
            return (
              <li key={l.id}>
                <Link href={lessonHref(l.slug)} className={`${CARD} ${r.itemHover} transition-transform hover:-translate-y-0.5`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <SubjectIcon lessonName={l.name} variant="solid" />
                      <span className="min-w-0 truncate font-semibold text-default">{l.name}</span>
                    </div>
                    <ArrowRight className={`h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 ${r.accent}`} aria-hidden="true" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-col gap-0.5 text-xs text-muted-foreground">
                      <span className="font-medium text-default/80">{t.solved}/{t.total} soru çözüldü</span>
                      <span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">{t.correct} doğru</span>
                        {' · '}
                        <span className="font-semibold text-rose-600 dark:text-rose-400">{t.solved - t.correct} yanlış</span>
                      </span>
                      {t.accuracy == null && t.solved > 0 && (
                        <span className="text-[11px]">en az {MASTERY_RULES.minSolvedToJudge} soru gerekli</span>
                      )}
                    </div>
                    <AccuracyRing accuracy={t.accuracy} tone={tone} />
                  </div>
                  {/* Anasayfadaki ders çubuğuyla aynı: doğru / yanlış / çözülmedi (kalan iz). */}
                  <span
                    className={`flex h-2 ${r.track}`}
                    role="img"
                    aria-label={`${t.total} sorunun ${t.correct} doğru, ${t.solved - t.correct} yanlış, ${t.total - t.solved} çözülmedi${t.accuracy != null ? `, başarı oranı yüzde ${t.accuracy}` : ''}`}
                  >
                    <span className="h-full bg-emerald-500" style={{ width: `${(t.correct / t.total) * 100}%` }} />
                    <span className="h-full bg-rose-500" style={{ width: `${((t.solved - t.correct) / t.total) * 100}%` }} />
                  </span>
                  {/* Ünite & konu okuma özeti */}
                  {totalTopics > 0 && (
                    <div className="flex items-center justify-between gap-2 border-t border-[var(--edge)] pt-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <BookOpen className="h-3 w-3 opacity-75" aria-hidden="true" />
                        {studiedTopics}/{totalTopics} konu
                        {readCompletedTopics > 0 ? ` · ${readCompletedTopics} okundu` : ''}
                      </span>
                      {l.units.length > 0 && (
                        <span className="inline-flex items-center gap-1" title={`${l.units.length} ünite durumu`}>
                          {l.units.slice(0, 8).map((u) => {
                            const hasWeak = u.topics.some((tp) => tp.state === 'weak');
                            const allDone = u.topics.length > 0 && u.topics.every((tp) => tp.state === 'learned' || Boolean(contentMap?.[tp.id]?.isCompleted));
                            const anyTouched = u.topics.some((tp) => tp.solved > 0 || Boolean(contentMap?.[tp.id]?.lastViewedAt));
                            const dotCls = hasWeak
                              ? 'bg-rose-500'
                              : allDone
                                ? 'bg-emerald-500'
                                : anyTouched
                                  ? 'bg-cyan-500'
                                  : 'bg-zinc-300 dark:bg-white/15';
                            return <i key={u.key} className={`h-1.5 w-3 rounded-full ${dotCls}`} aria-hidden="true" />;
                          })}
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
