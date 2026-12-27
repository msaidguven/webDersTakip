'use client';

import React from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  MAT_COLORS,
  MatematikStage,
  ThinkTimerBar,
  useMatSfx,
} from './shared';

// =====================================================================
// KONTROL 1 – Veri türü
// =====================================================================
export function Scene31QuizDataType(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.60);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.60);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 1: Veri Türü" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Kontrol 1: Okunan Sayfa Sayısı</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 1: Veri Türü"
      title="Kontrol 1: Veri Türü"
      rightTag="Düşün ve Cevapla"
      caption={showAnswer ? 'Nicel (Kesikli) Veri' : 'Sayılarak mı elde edilir, özellik mi belirtir?'}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white/95 border-2 border-blue-300 p-6 flex items-center gap-4 shadow-sm">
          <HelpCircle className="w-10 h-10 text-blue-600 shrink-0" />
          <div className="text-[24px] font-black text-slate-900">
            “Öğrencilerin bir haftada okudukları sayfa sayısı hangi veri türüdür?”
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
          <div
            className="rounded-2xl border-2 p-6 flex flex-col justify-center items-center gap-3 transition-all duration-400"
            style={{
              borderColor: showAnswer ? '#CBD5E1' : '#94A3B8',
              backgroundColor: '#FFFFFF',
              opacity: showAnswer ? 0.45 : 1,
            }}
          >
            <div className="text-[22px] font-black text-slate-800">Kategorik Veri</div>
            <div className="text-[16px] font-semibold text-slate-600">Sözel özellik / sınıf</div>
          </div>

          <div
            className="rounded-2xl border-2 p-6 flex flex-col justify-center items-center gap-3 transition-all duration-400"
            style={{
              borderColor: showAnswer ? MAT_COLORS.teal : '#94A3B8',
              backgroundColor: showAnswer ? MAT_COLORS.tealSoft : '#FFFFFF',
            }}
          >
            <div className="flex items-center gap-2">
              <div className="text-[24px] font-black text-teal-900">Nicel (Kesikli) Veri</div>
              {showAnswer && <CheckCircle2 className="w-7 h-7 text-teal-600" />}
            </div>
            <svg viewBox="0 0 260 44" className="w-[260px] h-[44px]">
              <rect x="8" y="4" width="244" height="36" rx="10" fill={showAnswer ? '#0D9488' : '#E2E8F0'} />
              <text x="130" y="28" textAnchor="middle" fill={showAnswer ? '#FFFFFF' : '#475569'} fontSize="15" fontWeight="800">
                {showAnswer ? 'Sayılarak elde edilir ✓' : 'Sayısal değer taşır mı?'}
              </text>
            </svg>
          </div>
        </div>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={3} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KONTROL 2 – Araştırma sorusu
// =====================================================================
export function Scene32QuizResearchQuestion(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.58);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.58);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 2: Araştırma Sorusu" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Kontrol 2: En Sevilen Ders</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 2: Araştırma Sorusu"
      title="Kontrol 2: Araştırma Sorusu"
      rightTag="Düşün ve Cevapla"
      caption={showAnswer ? 'Evet · Kategorik Veri' : 'Cevaplar öğrenciden öğrenciye değişir mi?'}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white/95 border-2 border-blue-300 p-6 flex items-center gap-4 shadow-sm">
          <HelpCircle className="w-10 h-10 text-blue-600 shrink-0" />
          <div className="text-[24px] font-black text-slate-900">
            “Bir sınıftaki öğrencilerin en sevdiği ders hangisidir? Bu istatistiksel araştırma sorusu mudur?”
          </div>
        </div>

        <CueReveal visible={showAnswer} className="flex-1 min-h-0 flex">
          <div className="w-full rounded-2xl bg-teal-50 border-2 border-teal-500 p-6 flex items-center justify-between gap-6 shadow-sm">
            <div>
              <div className="text-[26px] font-black text-teal-900">Evet, Araştırma Sorusudur ✓</div>
              <div className="text-[18px] font-bold text-slate-700 mt-1">
                Öğrencilerin cevapları farklı olabilir ve elde edilen veri kategorik veridir.
              </div>
            </div>
            <svg viewBox="0 0 360 120" className="w-[360px] h-[120px] shrink-0">
              {[
                { label: 'Matematik', x: 10, color: '#2563EB' },
                { label: 'Fen', x: 130, color: '#0D9488' },
                { label: 'Türkçe', x: 250, color: '#4F46E5' },
              ].map((d) => (
                <g key={d.label}>
                  <rect x={d.x} y="25" width="105" height="68" rx="14" fill={d.color} />
                  <text x={d.x + 52.5} y="66" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
                    {d.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </CueReveal>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={3} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KONTROL 3 – Kök-yaprak gösterimi
// =====================================================================
export function Scene33QuizStemLeaf(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.44);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.44);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 3: Kök-Yaprak" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center font-mono text-3xl font-black text-slate-900">
            1 | 2 5 5 · 2 | 3
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 3: Kök-Yaprak Gösterimi"
      title="Kontrol 3: Kök-Yaprak Gösterimi"
      rightTag="12, 15, 15, 23"
      caption={showAnswer ? '1 | 2 5 5   ve   2 | 3' : 'Onlar basamağı kök, birler basamağı yaprak'}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <span className="text-[22px] font-black text-slate-900">Kök-yaprak gösterimi nasıldır?</span>
          <div className="flex gap-3">
            {[12, 15, 15, 23].map((n, i) => (
              <span key={i} className="px-4 py-1.5 rounded-xl bg-blue-100 text-blue-900 font-black text-[22px]">
                {n}
              </span>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 1168 260" className="w-full flex-1 min-h-0">
          <rect x="264" y="6" width="640" height="248" rx="22" fill="#FFFFFF" stroke={showAnswer ? '#0D9488' : '#CBD5E1'} strokeWidth="3" />
          <line x1="480" y1="22" x2="480" y2="238" stroke="#334155" strokeWidth="5" />
          <text x="372" y="54" textAnchor="middle" fill="#1E40AF" fontSize="24" fontWeight="900">
            Kök
          </text>
          <text x="680" y="54" textAnchor="middle" fill="#0F766E" fontSize="24" fontWeight="900">
            Yaprak
          </text>

          <text x="372" y="130" textAnchor="middle" fill="#1E3A8A" fontSize="34" fontWeight="900">
            1
          </text>
          <text x="372" y="205" textAnchor="middle" fill="#1E3A8A" fontSize="34" fontWeight="900">
            2
          </text>

          {showAnswer ? (
            <g>
              <text x="580" y="130" fill="#0F766E" fontSize="34" fontWeight="900">
                2   5   5
              </text>
              <text x="580" y="205" fill="#0F766E" fontSize="34" fontWeight="900">
                3
              </text>
            </g>
          ) : (
            <g>
              <text x="600" y="130" fill="#94A3B8" fontSize="28" fontWeight="800">
                ?
              </text>
              <text x="600" y="205" fill="#94A3B8" fontSize="28" fontWeight="800">
                ?
              </text>
            </g>
          )}
        </svg>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={4} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KONTROL 4 – Aritmetik ortalama
// =====================================================================
export function Scene34QuizMean(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.46);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.46);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 4: Aritmetik Ortalama" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">18 ÷ 3 = 6</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 4: Aritmetik Ortalama"
      title="Kontrol 4: Aritmetik Ortalama"
      rightTag="4, 6, 8"
      caption={showAnswer ? '18 ÷ 3 = 6' : 'Toplam ÷ Veri Sayısı'}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white/95 border-2 border-blue-300 p-6 flex items-center justify-between shadow-sm">
          <div className="text-[26px] font-black text-slate-900">
            4, 6 ve 8 sayılarının aritmetik ortalaması kaçtır?
          </div>
          <div className="flex gap-3">
            {[4, 6, 8].map((n) => (
              <span key={n} className="w-14 h-14 rounded-xl bg-blue-600 text-white font-black text-[26px] flex items-center justify-center">
                {n}
              </span>
            ))}
          </div>
        </div>

        <CueReveal visible={showAnswer} className="flex-1 min-h-0 flex">
          <svg viewBox="0 0 1168 220" className="w-full h-full">
            <rect x="120" y="16" width="928" height="188" rx="24" fill="#ECFDF5" stroke="#0D9488" strokeWidth="3" />
            <text x="340" y="118" textAnchor="middle" fill="#1E40AF" fontSize="36" fontWeight="900">
              4 + 6 + 8 = 18
            </text>
            <line x1="510" y1="106" x2="600" y2="106" stroke="#0D9488" strokeWidth="5" />
            <polygon points="596,98 616,106 596,114" fill="#0D9488" />
            <text x="820" y="118" textAnchor="middle" fill="#0F766E" fontSize="40" fontWeight="900">
              18 ÷ 3 = 6 ✓
            </text>
          </svg>
        </CueReveal>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={3} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KONTROL 5 – Ortanca ve tepe değer
// =====================================================================
export function Scene35QuizMedianMode(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.54);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.54);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 5: Ortanca ve Tepe Değer" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Ortanca: 7 · Tepe Değer: 7</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 5: Ortanca ve Tepe Değer"
      title="Kontrol 5: Ortanca ve Tepe Değer"
      rightTag="5, 7, 7, 9, 12"
      caption={showAnswer ? 'Ortanca: 7 · Tepe Değer: 7' : 'Ortadaki sayı ve en çok tekrar eden sayı'}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 flex items-center justify-center gap-5 shadow-sm">
          {[5, 7, 7, 9, 12].map((n, idx) => {
            const isSeven = n === 7 && showAnswer;
            return (
              <div
                key={idx}
                className="w-24 h-24 rounded-2xl border-2 flex flex-col items-center justify-center font-black text-[34px] transition-all duration-400"
                style={{
                  borderColor: isSeven ? '#0D9488' : '#CBD5E1',
                  backgroundColor: isSeven ? '#CCFBF1' : '#F8FAFC',
                  color: isSeven ? '#0F766E' : '#0F172A',
                }}
              >
                {n}
                {idx === 2 && showAnswer && (
                  <span className="text-[12px] font-extrabold text-teal-800">3. sayı</span>
                )}
              </div>
            );
          })}
        </div>

        <CueReveal visible={showAnswer}>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-2xl bg-teal-600 text-white p-6 text-center shadow-sm">
              <div className="text-[15px] font-bold uppercase opacity-90">Ortadaki 3. Sayı</div>
              <div className="text-[32px] font-black">Ortanca = 7 ✓</div>
            </div>
            <div className="rounded-2xl bg-blue-600 text-white p-6 text-center shadow-sm">
              <div className="text-[15px] font-bold uppercase opacity-90">2 Kez Tekrar Eden</div>
              <div className="text-[32px] font-black">Tepe Değer = 7 ✓</div>
            </div>
          </div>
        </CueReveal>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={4} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KONTROL 6 – Açıklık
// =====================================================================
export function Scene36QuizRange(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.54);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.54);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 6: Açıklık" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-amber-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">15 − 3 = 12</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 6: Açıklık"
      title="Kontrol 6: Açıklık"
      rightTag="3, 8, 10, 15"
      caption={showAnswer ? '15 − 3 = 12' : 'En Büyük − En Küçük'}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 flex items-center justify-between shadow-sm">
          <div className="text-[25px] font-black text-slate-900">
            3, 8, 10 ve 15 veri grubunun açıklığı kaçtır?
          </div>
          <div className="flex gap-3">
            {[3, 8, 10, 15].map((n) => (
              <span key={n} className="w-14 h-14 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-black text-[24px] flex items-center justify-center">
                {n}
              </span>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 1168 220" className="w-full flex-1 min-h-0">
          <line x1="160" y1="150" x2="1008" y2="150" stroke="#94A3B8" strokeWidth="4" />
          {[
            { v: 3, x: 200 },
            { v: 8, x: 480 },
            { v: 10, x: 600 },
            { v: 15, x: 960 },
          ].map((pt) => (
            <g key={pt.v}>
              <circle cx={pt.x} cy="150" r="12" fill={pt.v === 3 || pt.v === 15 ? '#D97706' : '#64748B'} />
              <text x={pt.x} y="192" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="900">
                {pt.v}
              </text>
            </g>
          ))}
          {showAnswer && (
            <g>
              <line x1="200" y1="75" x2="960" y2="75" stroke="#0D9488" strokeWidth="5" />
              <rect x="440" y="34" width="288" height="44" rx="12" fill="#0D9488" />
              <text x="584" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">
                15 − 3 = 12 ✓
              </text>
            </g>
          )}
        </svg>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={3} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KONTROL 7 – Grafik hatası
// =====================================================================
export function Scene37QuizChartError(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.54);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.54);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kontrol 7: Grafik Hatası" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-rose-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Eksen 0&apos;dan Başlamıyor</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kontrol 7: Grafik Hatası"
      title="Kontrol 7: Grafik Hatası"
      rightTag="Eksen Kontrolü"
      caption={showAnswer ? "Eksen 0'dan Başlamıyor" : "Düşey eksen 50'den başlarsa ne olur?"}
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] grid grid-cols-12 gap-7 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">
            Düşey ekseni 50&apos;den başlayan grafikte nelere dikkat etmeliyiz?
          </div>
          <svg viewBox="0 0 460 220" className="w-full h-[220px] my-auto">
            <line x1="65" y1="20" x2="65" y2="185" stroke="#E11D48" strokeWidth="3" />
            <line x1="65" y1="185" x2="410" y2="185" stroke="#334155" strokeWidth="3" />
            {[50, 55, 60, 65].map((v) => {
              const y = 185 - (v - 50) * 10;
              return (
                <text key={v} x="52" y={y + 5} textAnchor="end" fill="#9F1239" fontSize="14" fontWeight="800">
                  {v}
                </text>
              );
            })}
            <rect x="140" y={185 - 50} width="70" height="50" rx="8" fill="#FB7185" />
            <text x="175" y="126" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">55</text>
            <rect x="275" y={185 - 120} width="70" height="120" rx="8" fill="#E11D48" />
            <text x="310" y="56" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">62</text>
          </svg>
        </div>

        <CueReveal visible={showAnswer} className="col-span-6 flex min-h-0">
          <div className="w-full rounded-2xl bg-teal-50 border-2 border-teal-500 p-7 flex flex-col justify-center gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-teal-600 shrink-0" />
              <div className="text-[24px] font-black text-teal-900">Doğru Yorumlama İlkesi</div>
            </div>
            <div className="text-[20px] font-bold text-slate-800 leading-relaxed">
              Düşey eksenin sıfırdan başlamadığını dikkate almalıyız. Bu durum sütunlar arasındaki farkı olduğundan büyük gösterebilir.
            </div>
          </div>
        </CueReveal>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={4} />
      )}
    </MatematikStage>
  );
}

// =====================================================================
// KAPANIŞ ETKİNLİĞİ – Düşün ve Yorumla
// =====================================================================
export function Scene38FinalReflection(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const pullP = easeOutCubic(cueProgress(props, 'çok yüksekse aritmetik ortalama yükselir', 0.25, 0.50, 1.4));
  const showMedian = hasReachedCue(props, 'ortanca, çalışanların genel gelir durumunu', 0.52);
  const showQuestion = hasReachedCue(props, 'her durumda aynı ölçüyü kullanmak doğru mudur', 0.68);
  const showConclusion = hasReachedCue(props, 'verilerin dağılımını inceleyerek', 0.85);
  const remainingSec = cueRemainingSec(props, 'verilerin dağılımını inceleyerek', 0.85);

  useMatSfx(showConclusion, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Düşün ve Yorumla" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Doğru Veri, Doğru Ölçü, Doğru Yorum</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const meanX = lerp(280, 620, pullP);

  return (
    <MatematikStage
      ariaLabel="Düşün ve Yorumla"
      title="Düşün ve Yorumla"
      rightTag="Maaş Dağılımı"
      caption="Doğru Veri, Doğru Ölçü, Doğru Yorum"
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-5 shadow-sm flex-1 min-h-0 flex flex-col justify-between">
          <div className="text-[20px] font-black text-slate-900">
            Şirket maaşlarını duyururken Ortalama mı, Ortanca mı daha adil gösterir?
          </div>

          <svg viewBox="0 0 1120 220" className="w-full h-[220px]">
            <line x1="60" y1="165" x2="1060" y2="165" stroke="#94A3B8" strokeWidth="4" />
            {/* Çoğunluk çalışan maaşları */}
            {[210, 240, 260, 280, 295, 315, 330].map((x, idx) => (
              <circle key={idx} cx={x} cy="140" r="11" fill="#2563EB" />
            ))}
            {/* Çok yüksek yönetici maaşları */}
            {[860, 980].map((x, idx) => (
              <g key={idx}>
                <circle cx={x} cy="140" r="13" fill="#E11D48" />
                <text x={x} y="114" textAnchor="middle" fill="#BE123C" fontSize="14" fontWeight="900">
                  Yüksek Maaş
                </text>
              </g>
            ))}

            {/* Ortanca Çizgisi */}
            <line x1="280" y1="45" x2="280" y2="165" stroke="#0D9488" strokeWidth="4" strokeDasharray="6 4" />
            <rect x="200" y="14" width="160" height="34" rx="10" fill={showMedian ? '#0D9488' : '#CCFBF1'} />
            <text x="280" y="37" textAnchor="middle" fill={showMedian ? '#FFFFFF' : '#0F766E'} fontSize="16" fontWeight="900">
              Ortanca (Temsilci)
            </text>

            {/* Ortalama Çizgisi */}
            <line x1={meanX.toFixed(1)} y1="75" x2={meanX.toFixed(1)} y2="165" stroke="#E11D48" strokeWidth="4" />
            <rect x={(meanX - 92).toFixed(1)} y="46" width="184" height="34" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
            <text x={meanX.toFixed(1)} y="69" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">
              Ortalama Sağa Kayar
            </text>
          </svg>
        </div>

        <CueReveal visible={showConclusion}>
          <div className="rounded-2xl bg-blue-600 text-white px-6 py-3.5 text-center font-black text-[20px] shadow-sm">
            Verilerin dağılımını inceleyerek doğru ölçüyü seçmeliyiz ✓
          </div>
        </CueReveal>
      </div>

      {showQuestion && !showConclusion && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Yorumla" remainingSec={remainingSec} totalSec={3} />
      )}
    </MatematikStage>
  );
}
