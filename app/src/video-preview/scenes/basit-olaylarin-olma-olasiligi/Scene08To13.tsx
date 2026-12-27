'use client';

import React from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Equal, TrendingDown, TrendingUp } from 'lucide-react';
import { cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, MathStage, PhotoCard, useSceneSfx } from './shared';

function MarbleDot({ color, size = 32 }: { color: 'blue' | 'yellow' | 'red' | 'black' | 'orange'; size?: number }) {
  const palette = {
    blue: 'radial-gradient(circle at 32% 30%, #60A5FA, #2563EB 65%, #1E40AF)',
    yellow: 'radial-gradient(circle at 32% 30%, #FDE047, #EAB308 65%, #A16207)',
    red: 'radial-gradient(circle at 32% 30%, #FB7185, #E11D48 65%, #9F1239)',
    black: 'radial-gradient(circle at 32% 30%, #64748B, #1E293B 65%, #0F172A)',
    orange: 'radial-gradient(circle at 32% 30%, #FDBA74, #EA580C 65%, #9A3412)',
  };
  return (
    <span
      className="inline-block rounded-full shadow-sm border border-white/60 shrink-0"
      style={{ width: size, height: size, background: palette[color] }}
    />
  );
}

/** SAHNE 08 — BİLYE ÖRNEĞİ: TOPLAM DURUM (macro-focus) */
export function Scene08MarbleTotalCount(props: PreviewSceneProps) {
  const showSum = hasReachedCue(props, 'toplam on iki bilye elde ederiz.', 0.52);
  useSceneSfx(showSum, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Torbadaki Bütün Bilyeler" title="Torbadaki Bütün Bilyeler" tag="Bilye Örneği · Adım 1">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/glass-marbles.jpg`}
          alt="Mavi, sarı ve kırmızı cam bilyeler"
          label="Cam Bilye Torbası"
          sublabel="Eş büyüklükte 3 farklı renk"
          className="col-span-5"
          imgClassName="object-cover"
        />

        <div className="col-span-7 flex flex-col justify-center gap-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border-2 border-blue-200 p-4 flex flex-col items-center gap-3 shadow-sm">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => <MarbleDot key={i} color="blue" />)}
              </div>
              <div className="text-[22px] font-black text-blue-900">3 Mavi</div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-amber-300 p-4 flex flex-col items-center gap-3 shadow-sm">
              <div className="flex gap-1.5 flex-wrap justify-center">
                {[0, 1, 2, 3].map((i) => <MarbleDot key={i} color="yellow" />)}
              </div>
              <div className="text-[22px] font-black text-amber-900">4 Sarı</div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-rose-200 p-4 flex flex-col items-center gap-3 shadow-sm">
              <div className="flex gap-1.5 flex-wrap justify-center">
                {[0, 1, 2, 3, 4].map((i) => <MarbleDot key={i} color="red" />)}
              </div>
              <div className="text-[22px] font-black text-rose-900">5 Kırmızı</div>
            </div>
          </div>

          <CueReveal visible={showSum}>
            <div className="rounded-2xl bg-blue-600 text-white p-6 shadow-md flex items-center justify-between">
              <div className="text-[28px] font-black tracking-tight">3 + 4 + 5 = 12</div>
              <div className="text-[22px] font-extrabold bg-white/15 px-5 py-2 rounded-xl">
                Toplam 12 Bilye
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 09 — SARI OLMAMA OLAYI (process-flow) */
export function Scene09MarbleNotYellow(props: PreviewSceneProps) {
  const showBlue = hasReachedCue(props, 'Üç mavi bilyemiz bulunuyor.', 0.28);
  const showRed = hasReachedCue(props, 'Beş kırmızı bilyemiz var.', 0.56);
  const showTotal = hasReachedCue(props, 'sarı olmayan toplam sekiz bilye elde ederiz.', 0.8);

  useSceneSfx(showBlue, props.isPlaying, 'pop', 0.16);
  useSceneSfx(showRed, props.isPlaying, 'pop', 0.16, 1.08);
  useSceneSfx(showTotal, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Sarı Olmama Olayı" title="Sarı Olmama Olayı" tag="Bilye Örneği · Adım 2">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-12 gap-5 items-center">
          <div
            className="col-span-4 rounded-2xl bg-white border-2 p-5 transition-all duration-500 shadow-sm"
            style={{ borderColor: showBlue ? '#2563EB' : '#CBD5E1' }}
          >
            <div className="text-[15px] font-extrabold text-blue-700 uppercase">Sarı Değil</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">3 Mavi Bilye</div>
            <div className="flex gap-2 mt-4">
              {[0, 1, 2].map((i) => <MarbleDot key={i} color="blue" size={34} />)}
            </div>
          </div>

          <div
            className="col-span-4 rounded-2xl bg-white border-2 p-5 transition-all duration-500 shadow-sm"
            style={{ borderColor: showRed ? '#E11D48' : '#CBD5E1', opacity: showRed ? 1 : 0.45 }}
          >
            <div className="text-[15px] font-extrabold text-rose-700 uppercase">Sarı Değil</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">5 Kırmızı Bilye</div>
            <div className="flex gap-2 mt-4">
              {[0, 1, 2, 3, 4].map((i) => <MarbleDot key={i} color="red" size={34} />)}
            </div>
          </div>

          <div className="col-span-4 rounded-2xl bg-slate-100 border border-slate-300 p-5 opacity-45">
            <div className="text-[15px] font-extrabold text-slate-600 uppercase">Hariç Tutulan</div>
            <div className="text-[24px] font-black text-slate-700 mt-1">4 Sarı Bilye</div>
            <div className="flex gap-2 mt-4">
              {[0, 1, 2, 3].map((i) => <MarbleDot key={i} color="yellow" size={34} />)}
            </div>
          </div>
        </div>

        <CueReveal visible={showTotal}>
          <div className="rounded-2xl bg-emerald-600 text-white p-6 shadow-md flex items-center justify-between">
            <div className="text-[26px] font-black">3 + 5 = 8 Sarı Olmayan Bilye</div>
            <div className="px-5 py-2 rounded-xl bg-white/15 text-[20px] font-bold">
              İstenen Olayın Çıktı Sayısı: 8
            </div>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 10 — DİKKAT: OLAY VE OLASI DURUM (before-after) */
export function Scene10EventWarning(props: PreviewSceneProps) {
  const showRight = hasReachedCue(props, 'İstenen olay ise yalnızca aradığımız sonuçları kapsar.', 0.45);
  useSceneSfx(showRight, props.isPlaying, 'pop', 0.18);

  return (
    <MathStage ariaLabel="Önemli Ayrım" title="Önemli Ayrım" tag="Dikkat Notu">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5 rounded-3xl bg-white border-2 border-slate-300 p-6 shadow-sm">
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-slate-600">Bütün Sonuçlar</div>
            <div className="text-[28px] font-black text-slate-900 mt-1">Olası Durumlar = 12</div>
            <div className="flex flex-wrap gap-2 mt-5">
              {[0, 1, 2].map((i) => <MarbleDot key={`b-${i}`} color="blue" size={28} />)}
              {[0, 1, 2, 3].map((i) => <MarbleDot key={`y-${i}`} color="yellow" size={28} />)}
              {[0, 1, 2, 3, 4].map((i) => <MarbleDot key={`r-${i}`} color="red" size={28} />)}
            </div>
          </div>

          <div className="col-span-2 flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md">
              <ArrowRight className="w-8 h-8" />
            </div>
            <span className="text-[14px] font-extrabold text-blue-800 uppercase">Filtre</span>
          </div>

          <div
            className="col-span-5 rounded-3xl bg-white border-2 p-6 shadow-sm transition-opacity duration-500"
            style={{ borderColor: '#059669', opacity: showRight ? 1 : 0.3 }}
          >
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-emerald-700">Aranan Koşul</div>
            <div className="text-[28px] font-black text-emerald-950 mt-1">İstenen Olay = 8</div>
            <div className="flex flex-wrap gap-2 mt-5">
              {[0, 1, 2].map((i) => <MarbleDot key={`b2-${i}`} color="blue" size={28} />)}
              {[0, 1, 2, 3, 4].map((i) => <MarbleDot key={`r2-${i}`} color="red" size={28} />)}
            </div>
          </div>
        </div>

        <CueReveal visible={showRight}>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-6 py-4 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />
            <span className="text-[20px] font-bold text-amber-950">
              Olası durumlar bütün sonuçları (12), istenen olay yalnızca aranan sonuçları (8) kapsar.
            </span>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 11 — DAHA FAZLA VE DAHA AZ OLASILIK (data-visualization) */
export function Scene11ProbabilityComparison(props: PreviewSceneProps) {
  const showCounts = hasReachedCue(props, 'Mavi top çekilme olayının iki çıktısı vardır.', 0.25);
  const showRule = hasReachedCue(props, 'Çıktı sayısı daha fazla olan olay', 0.55);
  const showConclusion = hasReachedCue(props, 'daha az olasılıklıdır.', 0.78);

  useSceneSfx(showConclusion, props.isPlaying, 'pop', 0.18);

  const groups = [
    { label: 'Mavi Top', count: 2, color: 'blue' as const, barBg: 'bg-blue-600', h: 'h-[110px]' },
    { label: 'Siyah Top', count: 4, color: 'black' as const, barBg: 'bg-slate-800', h: 'h-[220px]' },
    { label: 'Turuncu Top', count: 4, color: 'orange' as const, barBg: 'bg-orange-500', h: 'h-[220px]' },
  ];

  return (
    <MathStage ariaLabel="Hangi Olay Daha Olası?" title="Hangi Olay Daha Olası?" tag="Aynı Torbadaki Toplar">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-between gap-5">
        <div className="flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 p-7 grid grid-cols-3 gap-8 items-end shadow-sm">
          {groups.map((g) => (
            <div key={g.label} className="flex flex-col items-center justify-end h-full gap-3">
              <div className="flex gap-2 flex-wrap justify-center">
                {Array.from({ length: g.count }).map((_, i) => (
                  <MarbleDot key={i} color={g.color} size={36} />
                ))}
              </div>
              <div
                className={`w-full max-w-[160px] rounded-t-2xl ${g.barBg} text-white flex items-center justify-center transition-all duration-700`}
                style={{ height: showCounts ? (g.count === 2 ? 105 : 200) : 70 }}
              >
                <span className="text-[28px] font-black">{g.count} Top</span>
              </div>
              <div className="text-[20px] font-black text-slate-900">{g.label}</div>
            </div>
          ))}
        </div>

        <CueReveal visible={showRule || showConclusion}>
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 px-6 py-4 flex items-center justify-between">
            <span className="text-[20px] font-bold text-blue-950">
              Aynı torbada çıktı sayısı büyük olan olay daha olasılıklıdır.
            </span>
            {showConclusion && (
              <span className="px-4 py-1.5 rounded-xl bg-blue-600 text-white text-[18px] font-black">
                Mavi: Daha Az Olası
              </span>
            )}
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 12 — EŞİT OLASILIKLI OLAYLAR (spatial-transformation) */
export function Scene12EqualProbability(props: PreviewSceneProps) {
  const showEqual = hasReachedCue(props, 'eşit olasılıklıdır.', 0.52);
  useSceneSfx(showEqual, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Eşit Olasılık" title="Eşit Olasılık" tag="Eşit Çıktı Sayıları">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5">
            <div className="text-[22px] font-black text-slate-900 w-44">Siyah Toplar</div>
            <div className="flex items-center gap-4 flex-1">
              {[0, 1, 2, 3].map((i) => <MarbleDot key={i} color="black" size={48} />)}
            </div>
            <div className="px-5 py-2 rounded-xl bg-slate-800 text-white text-[22px] font-black">4 Çıktı</div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-orange-50 border border-orange-200 p-5">
            <div className="text-[22px] font-black text-orange-950 w-44">Turuncu Toplar</div>
            <div className="flex items-center gap-4 flex-1">
              {[0, 1, 2, 3].map((i) => <MarbleDot key={i} color="orange" size={48} />)}
            </div>
            <div className="px-5 py-2 rounded-xl bg-orange-600 text-white text-[22px] font-black">4 Çıktı</div>
          </div>
        </div>

        <CueReveal visible={showEqual}>
          <div className="rounded-2xl bg-emerald-600 text-white px-7 py-5 flex items-center justify-center gap-4 shadow-md">
            <Equal className="w-8 h-8" />
            <span className="text-[24px] font-black">
              Çıktı sayıları eşit (4 = 4) → Siyah ve Turuncu Eşit Olasılıklıdır
            </span>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 13 — HAP BİLGİ: OLASILIK KARŞILAŞTIRMASI (interface-simulation) */
export function Scene13ComparisonSummary(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Birinci kural:', fallbackProgress: 0.05 },
    { phrase: 'İkinci kural:', fallbackProgress: 0.36 },
    { phrase: 'Üçüncü kural:', fallbackProgress: 0.68 },
  ]);

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.16);
  useSceneSfx(stage >= 3, props.isPlaying, 'correct', 0.18);

  const rules = [
    {
      num: '1. Kural',
      cond: 'Büyük çıktı sayısı',
      res: 'Daha fazla olasılık',
      icon: TrendingUp,
      bg: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      badge: 'bg-emerald-600 text-white',
    },
    {
      num: '2. Kural',
      cond: 'Küçük çıktı sayısı',
      res: 'Daha az olasılık',
      icon: TrendingDown,
      bg: 'bg-rose-50 border-rose-300 text-rose-950',
      badge: 'bg-rose-600 text-white',
    },
    {
      num: '3. Kural',
      cond: 'Eşit çıktı sayısı',
      res: 'Eşit olasılık',
      icon: Equal,
      bg: 'bg-blue-50 border-blue-300 text-blue-950',
      badge: 'bg-blue-600 text-white',
    },
  ];

  return (
    <MathStage ariaLabel="Üç Karşılaştırma Kuralı" title="Üç Karşılaştırma Kuralı" tag="Hap Bilgi">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-5">
        {rules.map((r, idx) => {
          const Icon = r.icon;
          const visible = idx === 0 || stage >= idx + 1;
          return (
            <CueReveal key={r.num} visible={visible}>
              <div className={`rounded-2xl border-2 px-7 py-5 flex items-center justify-between shadow-sm ${r.bg}`}>
                <div className="flex items-center gap-4">
                  <span className={`px-4 py-1.5 rounded-xl text-[17px] font-black ${r.badge}`}>{r.num}</span>
                  <span className="text-[24px] font-black">{r.cond}</span>
                </div>
                <div className="flex items-center gap-4">
                  <ArrowRight className="w-6 h-6" />
                  <div className="flex items-center gap-2.5 text-[24px] font-black">
                    <Icon className="w-7 h-7" />
                    <span>{r.res}</span>
                  </div>
                </div>
              </div>
            </CueReveal>
          );
        })}

        <div className="rounded-xl bg-white border border-slate-200 px-5 py-3 flex items-center gap-2.5 text-[17px] font-bold text-slate-700">
          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
          Not: Bu karşılaştırma aynı torba (aynı toplam çıktı sayısı) içindeki olaylar için geçerlidir.
        </div>
      </div>
    </MathStage>
  );
}
