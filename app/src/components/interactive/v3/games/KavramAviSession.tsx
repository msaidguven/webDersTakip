'use client';

// Çok Turlu Kavram Avı Oturumu (v3 Modüler Oyun #1).
// Mevcut useKavramOyunu, HarfCemberi ve KavramKutulari altyapısını doğrudan kullanır.
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Sparkles } from 'lucide-react';
import { HarfCemberi } from '@/app/src/components/kavram-avi/HarfCemberi';
import { KavramKutulari } from '@/app/src/components/kavram-avi/KavramKutulari';
import { useKavramOyunu } from '@/app/src/hooks/useKavramOyunu';
import { GUIDE } from '@/app/src/lib/interactiveLesson/guide';
import { sapkaUyariNotu, type Kavram } from '@/app/src/lib/kavramAvi';
import type { V3KavramAviConfig, V3KavramAviRound } from '@/app/src/lib/interactiveLesson/typesV3';
import type { MiniGameProps } from './MiniGameRegistry';
import s from '../v3.module.css';

function KavramRoundPlay({
  round,
  roundIndex,
  totalRounds,
  alreadySolved,
  onSolved,
  onFeedback,
  onMistake,
  onPrev,
  onNext,
  onSkipGame,
  onSpeak,
}: {
  round: V3KavramAviRound;
  roundIndex: number;
  totalRounds: number;
  alreadySolved: boolean;
  onSolved: () => void;
  onFeedback: MiniGameProps<V3KavramAviConfig>['onFeedback'];
  onMistake: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSkipGame: () => void;
  onSpeak?: (text: string, force?: boolean) => void;
}) {
  const kavram = useMemo<Kavram>(
    () => ({
      id: `${roundIndex}-${round.highlightSlug ?? round.word}`,
      kavram: round.word,
      tanim: round.definition ?? '',
    }),
    [roundIndex, round.highlightSlug, round.word, round.definition],
  );

  const prevSecimLen = useRef(0);
  const prevAktif = useRef(0);

  const oyun = useKavramOyunu(kavram, (_id, bilgi) => {
    onSolved();
    const not = bilgi?.sapkaFarki ? ` ${sapkaUyariNotu(bilgi.kelime)}` : '';
    onFeedback({
      mood: 'happy',
      text: `${round.praise}${not}`,
      speechText: round.praise,
      tone: 'ok',
      sfx: 'ok',
    });
  });
  const isSolved = alreadySolved || oyun.tamamlandi;

  useEffect(() => {
    if (oyun.secim.length > prevSecimLen.current) {
      onFeedback({
        mood: 'normal',
        text: 'Harfleri birleştirerek kavramı oluştur. İstersen İpucu alabilirsin.',
        speechText: '',
        tone: 'normal',
        sfx: 'link',
        linkStep: oyun.secim.length,
      });
    }
    prevSecimLen.current = oyun.secim.length;
  }, [oyun.secim.length, onFeedback]);

  useEffect(() => {
    if (round.definition) onSpeak?.(round.definition);
  }, [round.definition, onSpeak]);

  useEffect(() => {
    if (oyun.aktif > prevAktif.current && !oyun.tamamlandi) {
      const not = oyun.sapkaUyarisi ? ` ${sapkaUyariNotu(oyun.sapkaUyarisi)}` : '';
      onFeedback({
        mood: 'happy',
        text: `${GUIDE.v3KavramNextWord}${not}`,
        speechText: GUIDE.v3KavramNextWord,
        tone: 'ok',
        sfx: 'ok',
      });
    }
    prevAktif.current = oyun.aktif;
  }, [oyun.aktif, oyun.tamamlandi, oyun.sapkaUyarisi, onFeedback]);

  useEffect(() => {
    if (!oyun.yanlis) return;
    onMistake();
    onFeedback({
      mood: 'oops',
      text: GUIDE.v3KavramWrong,
      tone: 'oops',
      sfx: 'retry',
    });
  }, [oyun.yanlis, onMistake, onFeedback]);

  return (
    <div className={s.kavramSplitBody}>
      <div className={s.kavramLeftCol}>
        {round.definition && (
          <div className={s.kavramDefCard}>
            <span className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
              Tanımı Oku ve Kavramı Bul ({roundIndex + 1}/{totalRounds})
            </span>
            “{round.definition}”
          </div>
        )}

        {!isSolved && (
          <KavramKutulari kelimeler={oyun.kelimeler} aktif={oyun.aktif} ipucu={oyun.ipucu} />
        )}

        {isSolved && (
          <div className={s.kavramSolvedCard}>
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span className="text-base font-extrabold tracking-wide">{round.word}</span>
            </div>
            <p className="m-0 text-sm font-semibold leading-relaxed text-emerald-900">{round.praise}</p>
            <button type="button" onClick={onNext} className={s.primaryBtn} style={{ width: '100%', maxWidth: 300 }}>
              {roundIndex + 1 < totalRounds ? (
                <>
                  Sıradaki Kavram ({roundIndex + 2}/{totalRounds})
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Kavram Avı’nı Tamamla
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}

        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={roundIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Önceki Kavram
          </button>
          <div className="flex flex-wrap items-center gap-2">
            {!isSolved && roundIndex + 1 < totalRounds && (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-extrabold text-sky-700 transition hover:border-sky-300 hover:bg-sky-100"
              >
                Sonraki Kavram ({roundIndex + 2}/{totalRounds})
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onSkipGame}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100"
            >
              Oyunu Geç
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {!isSolved && (
        <div className={s.kavramRightCol}>
          <HarfCemberi
            harfler={oyun.harfler}
            secim={oyun.secim}
            secilenKelime={oyun.secilenKelime}
            yanlis={oyun.yanlis}
            ipucuBitti={oyun.ipucuBitti}
            onHarfSec={oyun.harfSec}
            onGonder={oyun.gonder}
            onTemizle={oyun.temizle}
            onKaristir={oyun.karistir}
            onIpucu={oyun.ipucuAc}
          />
        </div>
      )}
    </div>
  );
}

export function KavramAviSession({
  config,
  onProgress,
  onFeedback,
  onComplete,
  onSpeak,
}: MiniGameProps<V3KavramAviConfig>) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const total = config.rounds.length;
  const activeRound = config.rounds[roundIdx];

  useEffect(() => {
    onProgress({
      current: roundIdx + 1,
      total,
      label: `Kavram ${roundIdx + 1} / ${total}`,
    });
  }, [roundIdx, total, onProgress]);

  const goToRound = (idx: number) => {
    if (idx < 0 || idx >= total || idx === roundIdx) return;
    setRoundIdx(idx);
    onFeedback({
      mood: 'normal',
      text: `${idx + 1}. kavram açık. İstersen harfleri birleştir veya diğer kavramlara geç.`,
      speechText: '',
      tone: 'normal',
      sfx: 'tap',
    });
  };

  const handleNext = () => {
    if (roundIdx + 1 < total) {
      goToRound(roundIdx + 1);
      return;
    }
    onComplete({
      score: Math.max(solved.length, 1),
      total,
      mistakes,
    });
  };

  if (!activeRound) return null;

  return (
    <div className={s.kavramHost}>
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">{config.title}</span>
        <div className="flex items-center gap-1.5" role="tablist" aria-label={`Kavramlar (${roundIdx + 1} / ${total})`}>
          {config.rounds.map((r, i) => {
            const isDone = solved.includes(i);
            const isActive = i === roundIdx;
            return (
              <button
                key={`${r.word}-${i}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToRound(i)}
                className={`inline-flex h-7 min-w-7 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-black transition ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm'
                    : isDone
                      ? 'border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isDone && <Check className="h-3 w-3" aria-hidden="true" />}
                <span>{i + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      <KavramRoundPlay
        key={`${config.title}-${roundIdx}`}
        round={activeRound}
        roundIndex={roundIdx}
        totalRounds={total}
        alreadySolved={solved.includes(roundIdx)}
        onSolved={() => setSolved((prev) => (prev.includes(roundIdx) ? prev : [...prev, roundIdx]))}
        onFeedback={onFeedback}
        onMistake={() => setMistakes((m) => m + 1)}
        onPrev={() => goToRound(roundIdx - 1)}
        onNext={handleNext}
        onSkipGame={() => onComplete({ score: solved.length, total, mistakes })}
        onSpeak={onSpeak}
      />
    </div>
  );
}
