'use client';

// Öğrenci gelişim karnesi (soru bankası konu & ünite sayfaları, yalnız girişli öğrenci görünümü):
// Tek kaynaklı, tekrarsız ve kompakt tasarım:
//   - Sol: SVG kapsam halkası (%kapsam ve çözülen/toplam).
//   - Sağ: Doğruluk oranı + varsa ustalığa ulaşan / tekrar zamanı gelen soru rozeti.
//   - Birincil aksiyon: Net ve belirgin "Teste başla" / "Tekrar çöz" düğmesi.
//   - Alt şerit (yalnız çözülen soru varsa): 3 ince filtre sekmesi (Yanlışlarım · Doğrularım · Tümü).
import { useState } from 'react';
import { Award, CheckCircle2, Clock, Layers, Play, XCircle } from 'lucide-react';
import type { QuestionStat } from '@/app/src/hooks/useQuestionBankViewer';
import { START_TOPIC_TEST_EVENT } from '@/app/src/lib/soruBankasiEvents';
import r from '@/app/src/components/robotic/robotic.module.css';

export type StudentQuestionView = 'none' | 'wrong' | 'correct' | 'all';

interface StudentTopicScorecardProps {
  totalQuestions: number;
  stats: Map<number, QuestionStat>;
  activeView: StudentQuestionView;
  onSelectView: (view: StudentQuestionView) => void;
  /** Özel test başlatma aksiyonu (ör. ünite sayfası). Verilmezse START_TOPIC_TEST_EVENT tetiklenir. */
  onLaunchTest?: () => void;
  /** "Teste başla" butonunun metni (varsayılan: "Teste başla"). */
  testActionLabel?: string;
}

const RING_R = 44;
const RING_C = 2 * Math.PI * RING_R;

export function StudentTopicScorecard({
  totalQuestions,
  stats,
  activeView,
  onSelectView,
  onLaunchTest,
  testActionLabel = 'Teste başla',
}: StudentTopicScorecardProps) {
  const values = [...stats.values()];
  const solvedCount = values.length;
  const unsolvedCount = Math.max(0, totalQuestions - solvedCount);

  // Son cevaba göre soru bazlı dağılım (her soru tek dilime girer → toplam = solvedCount).
  let correctCount = 0;
  let wrongCount = 0;
  let masteredCount = 0;
  let dueReviewCount = 0;
  const [now] = useState(() => Date.now());

  for (const st of values) {
    if (st.last_answer_correct === false) wrongCount++;
    else correctCount++;
    if (st.is_mastered) masteredCount++;
    else if (st.next_review_at && new Date(st.next_review_at).getTime() <= now) dueReviewCount++;
  }

  const coveragePct = totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;
  const accuracyPct = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : null;

  // Çok dilimli SVG halka (yeşil: doğru, kırmızı: yanlış, taban: çözülmemiş).
  const correctLen = totalQuestions > 0 ? (correctCount / totalQuestions) * RING_C : 0;
  const wrongLen = totalQuestions > 0 ? (wrongCount / totalQuestions) * RING_C : 0;

  const toggle = (view: Exclude<StudentQuestionView, 'none'>) => {
    onSelectView(activeView === view ? 'none' : view);
  };

  const launchTest = () => {
    if (onLaunchTest) {
      onLaunchTest();
      return;
    }
    window.dispatchEvent(new Event(START_TOPIC_TEST_EVENT));
  };

  const filters: Array<{
    key: Exclude<StudentQuestionView, 'none'>;
    label: string;
    fullLabel: string;
    count: number;
    icon: typeof XCircle;
    iconCls: string;
    countCls: string;
    activeCls: string;
    idleCls: string;
  }> = [
    {
      key: 'wrong',
      label: 'Yanlış',
      fullLabel: 'Yanlışlarım',
      count: wrongCount,
      icon: XCircle,
      iconCls: 'text-rose-500',
      countCls: 'text-rose-600 dark:text-rose-400',
      activeCls: 'border-rose-500/50 bg-rose-500/12 text-rose-700 dark:text-rose-300 shadow-sm',
      idleCls: 'border-transparent bg-rose-500/[0.06] text-default hover:bg-rose-500/10',
    },
    {
      key: 'correct',
      label: 'Doğru',
      fullLabel: 'Doğrularım',
      count: correctCount,
      icon: CheckCircle2,
      iconCls: 'text-emerald-500',
      countCls: 'text-emerald-600 dark:text-emerald-400',
      activeCls: 'border-emerald-500/50 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 shadow-sm',
      idleCls: 'border-transparent bg-emerald-500/[0.06] text-default hover:bg-emerald-500/10',
    },
    {
      key: 'all',
      label: 'Tümü',
      fullLabel: 'Tümü',
      count: solvedCount,
      icon: Layers,
      iconCls: 'text-sky-500',
      countCls: 'text-sky-700 dark:text-sky-300',
      activeCls: `${r.neonBorder} ${r.tint} shadow-sm`,
      idleCls: 'border-transparent bg-sky-500/[0.06] text-default hover:bg-sky-500/10',
    },
  ];

  return (
    <div className={`relative mb-4 overflow-hidden rounded-[22px] p-4 sm:mb-5 sm:p-5 ${r.panel}`}>
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-500/60 via-indigo-500/50 to-emerald-500/60"
        aria-hidden="true"
      />

      {/* Üst bölüm: Tek halka + Doğruluk + Birincil CTA (sıfır tekrar) */}
      <div className="flex items-center gap-4 sm:gap-5">
        {/* SVG Dağılım Halkası */}
        <div
          className="relative h-[78px] w-[78px] shrink-0 sm:h-[88px] sm:w-[88px]"
          role="img"
          aria-label={`Kapsam: ${totalQuestions} soruda ${solvedCount} çözüldü (%${coveragePct}). ${correctCount} doğru, ${wrongCount} yanlış.`}
        >
          <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="56" cy="56" r={RING_R} fill="none" stroke="var(--track)" strokeWidth="9" />
            {correctLen > 0 && (
              <circle
                cx="56"
                cy="56"
                r={RING_R}
                fill="none"
                stroke="#10b981"
                strokeWidth="9"
                strokeLinecap={wrongLen === 0 && correctCount < totalQuestions ? 'round' : 'butt'}
                strokeDasharray={`${correctLen} ${RING_C}`}
                strokeDashoffset="0"
                className="transition-all duration-500"
              />
            )}
            {wrongLen > 0 && (
              <circle
                cx="56"
                cy="56"
                r={RING_R}
                fill="none"
                stroke="#f43f5e"
                strokeWidth="9"
                strokeLinecap="butt"
                strokeDasharray={`${wrongLen} ${RING_C}`}
                strokeDashoffset={-correctLen}
                className="transition-all duration-500"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className={`text-lg leading-none sm:text-xl ${r.statValue}`}>%{coveragePct}</span>
            <span className="mt-1 text-[10px] font-semibold tabular-nums text-muted-foreground">
              {solvedCount}/{totalQuestions}
            </span>
          </div>
        </div>

        {/* Sağ alan: Doğruluk & Masaüstü CTA */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className={`text-[10px] ${r.label}`}>
              {solvedCount > 0 ? 'Doğruluk' : 'İlerleme'}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              {accuracyPct != null ? (
                <span className={`text-2xl leading-none tracking-tight sm:text-3xl ${r.statValue}`}>
                  %{accuracyPct}
                </span>
              ) : (
                <span className="text-base font-bold text-default sm:text-lg">
                  İlk testine başla
                </span>
              )}

              {(masteredCount > 0 || dueReviewCount > 0) && (
                <div className="flex items-center gap-1.5">
                  {masteredCount > 0 && (
                    <span
                      title={`${masteredCount} soruda ustalaştın`}
                      className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300"
                    >
                      <Award className="h-3 w-3" aria-hidden="true" /> {masteredCount}
                    </span>
                  )}
                  {dueReviewCount > 0 && (
                    <span
                      title={`${dueReviewCount} soru tekrar zamanı geldi`}
                      className="inline-flex items-center gap-1 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-bold text-cyan-700 dark:text-cyan-300"
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" /> {dueReviewCount}
                    </span>
                  )}
                </div>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {unsolvedCount > 0 ? `${unsolvedCount} soru bekliyor` : 'Tüm soruları çözdün 🎉'}
            </p>
          </div>

          {/* Masaüstünde yan yana birincil buton */}
          <button
            type="button"
            onClick={launchTest}
            className={`hidden sm:inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white shadow-sm shadow-sky-500/20 transition-all hover:brightness-105 active:scale-[0.98] ${
              unsolvedCount > 0 ? r.btnNeon : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{unsolvedCount > 0 ? testActionLabel : 'Tekrar çöz'}</span>
          </button>
        </div>
      </div>

      {/* Mobilde tek net, başparmak dostu birincil CTA */}
      <button
        type="button"
        onClick={launchTest}
        className={`mt-4 flex sm:hidden min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white shadow-sm shadow-sky-500/20 transition-all active:scale-[0.98] ${
          unsolvedCount > 0 ? r.btnNeon : 'bg-emerald-600 hover:bg-emerald-700'
        }`}
      >
        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        <span>{unsolvedCount > 0 ? testActionLabel : 'Tekrar çöz'}</span>
      </button>

      {/* Alt şerit: Yalnız çözülen soru varsa 3 sade filtre sekmesi (sayılar burada tek kez görünür) */}
      {solvedCount > 0 && (
        <div
          className="mt-3.5 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-3.5 dark:border-slate-700/60"
          role="group"
          aria-label="Soruları duruma göre incele"
        >
          {filters.map(({ key, label, fullLabel, count, icon: Icon, iconCls, countCls, activeCls, idleCls }) => {
            const isActive = activeView === key;
            return (
              <button
                key={key}
                type="button"
                disabled={count === 0}
                aria-pressed={isActive}
                aria-label={`${fullLabel} (${count})`}
                onClick={() => toggle(key)}
                className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 text-xs font-bold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-10 sm:flex-row sm:gap-2 sm:px-3 ${
                  isActive ? activeCls : idleCls
                }`}
              >
                <span className="flex items-center gap-1.5 sm:contents">
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${iconCls}`} aria-hidden="true" />
                  <span className={`tabular-nums sm:order-last ${isActive ? '' : countCls}`}>{count}</span>
                </span>
                <span className="text-[11px] font-semibold leading-tight sm:text-xs sm:font-bold">
                  <span className="sm:hidden">{label}</span>
                  <span className="hidden sm:inline">{fullLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
