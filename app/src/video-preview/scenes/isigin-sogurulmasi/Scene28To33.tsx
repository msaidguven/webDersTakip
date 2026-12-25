'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedRay,
  FenStage,
  QuizChallengeShell,
  r2,
  SPECTRUM_COLORS,
  ThermometerGauge,
} from './shared';

/** SAHNE 28 — Öğrendiklerimizi Hatırlayalım (Özet) */
export function Scene28LightAbsorptionSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'soğurulma denir', fallbackProgress: 0.2 },
    { phrase: 'bütün ışık renklerinin birleşimidir', fallbackProgress: 0.48 },
    { phrase: 'yansıttıkları ışığın renginde', fallbackProgress: 0.72 },
    { phrase: 'elektrik enerjisine dönüştürür', fallbackProgress: 0.88 },
  ]);

  return (
    <FenStage
      ariaLabel="Işığın soğurulması konu özeti"
      title="Işığın Soğurulması: Genel Bakış"
      rightTag="FB.6.4.4 – FB.6.4.7"
      caption="Soğurulma – Beyaz Işık – Renk – Güneş Enerjisi"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 grid-rows-2 gap-5">
        {/* 1. Soğurulma */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-4 flex items-center gap-4 shadow-sm"
          style={{ borderColor: stage === 1 ? '#D97706' : '#CBD5E1' }}
        >
          <svg viewBox="0 0 180 140" className="w-[170px] h-[130px] shrink-0">
            <AnimatedRay x1={18} y1={25} x2={75} y2={85} t={1} color="#F59E0B" strokeWidth={4} />
            <rect x="35" y="85" width="90" height="36" rx="8" fill="#0F172A" />
            <ThermometerGauge x={150} y={108} height={90} ratio={stage >= 1 ? 0.88 : 0.4} />
          </svg>
          <div>
            <div className="text-[19px] font-black text-slate-900">1. Soğurulma ve Isı</div>
            <div className="text-[15px] font-semibold text-slate-700 mt-1">
              Koyu yüzeyler ışığı soğurur; ışık enerjisi ısıya dönüşür.
            </div>
          </div>
        </div>

        {/* 2. Beyaz Işık */}
        <div
          className="rounded-2xl bg-slate-900 border-2 p-4 flex items-center gap-4 shadow-sm"
          style={{ borderColor: stage === 2 ? '#38BDF8' : '#334155' }}
        >
          <svg viewBox="0 0 180 140" className="w-[170px] h-[130px] shrink-0">
            <AnimatedRay x1={10} y1={75} x2={65} y2={70} t={1} color="#FFFFFF" strokeWidth={5} />
            <polygon points="55,112 82,36 110,112" fill="#BAE6FD" fillOpacity="0.3" stroke="#7DD3FC" strokeWidth="2.5" />
            {SPECTRUM_COLORS.slice(0, 5).map((c, i) => (
              <AnimatedRay key={c.name} x1={96} y1={66 + i * 5} x2={168} y2={35 + i * 20} t={1} color={c.hex} strokeWidth={3} />
            ))}
          </svg>
          <div>
            <div className="text-[19px] font-black text-white">2. Beyaz Işık Tayfı</div>
            <div className="text-[15px] font-semibold text-slate-200 mt-1">
              Beyaz ışık, yedi farklı rengin birleşiminden oluşur.
            </div>
          </div>
        </div>

        {/* 3. Renkli Görünüm */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-4 flex items-center gap-4 shadow-sm"
          style={{ borderColor: stage === 3 ? '#DC2626' : '#CBD5E1' }}
        >
          <svg viewBox="0 0 180 140" className="w-[170px] h-[130px] shrink-0">
            <AnimatedRay x1={15} y1={35} x2={75} y2={78} t={1} color="#F59E0B" strokeWidth={4} />
            <circle cx="95" cy="85" r="30" fill="#DC2626" />
            <AnimatedRay x1={115} y1={68} x2={165} y2={32} t={1} color="#EF4444" strokeWidth={4.5} />
          </svg>
          <div>
            <div className="text-[19px] font-black text-slate-900">3. Cisimlerin Rengi</div>
            <div className="text-[15px] font-semibold text-slate-700 mt-1">
              Cisimler yalnızca yansıttıkları ışığın renginde görünür.
            </div>
          </div>
        </div>

        {/* 4. Güneş Enerjisi */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-4 flex items-center gap-4 shadow-sm"
          style={{ borderColor: stage === 4 ? '#0D9488' : '#CBD5E1' }}
        >
          <svg viewBox="0 0 180 140" className="w-[170px] h-[130px] shrink-0">
            <AnimatedRay x1={22} y1={22} x2={70} y2={70} t={1} color="#F59E0B" strokeWidth={4} />
            <g transform="translate(82, 85) skewX(-16)">
              <rect x="-38" y="-22" width="76" height="44" rx="5" fill="#0F172A" stroke="#0284C7" strokeWidth="2.5" />
            </g>
            <AnimatedRay x1={122} y1={85} x2={168} y2={85} t={1} color="#0284C7" strokeWidth={4.5} dashed />
          </svg>
          <div>
            <div className="text-[19px] font-black text-slate-900">4. Güneş Enerjisi</div>
            <div className="text-[15px] font-semibold text-slate-700 mt-1">
              Güneş panelleri ışığı doğrudan elektrik enerjisine çevirir.
            </div>
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 29 — Kontrol Sorusu 1 */
export function Scene29Quiz01(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;
  const thinkingActive = hasReachedCue(props, 'Biraz düşünün', 0.36);
  const answerRevealed = hasReachedCue(props, 'Doğru cevap siyah', 0.62);
  const proofT = answerRevealed ? easeOutCubic(cueProgress(props, 'büyük kısmını soğurur', 0.64, 0.94, 1.2)) : 0;
  const remainingSec = Math.max(0, durationSec * 0.62 - sceneTime);

  return (
    <QuizChallengeShell
      questionNumber={1}
      questionText="Güneş altında bekletilen siyah ve beyaz kumaşlardan hangisi daha fazla ısınır?"
      options={[
        { key: 'A', text: 'Beyaz kumaş' },
        { key: 'B', text: 'Siyah kumaş' },
        { key: 'C', text: 'İkisi eşit ısınır' },
      ]}
      correctKey="B"
      answerRevealed={answerRevealed}
      thinkingActive={thinkingActive}
      remainingSec={remainingSec}
      explanation="Siyah kumaş ışığın büyük kısmını soğurur ve ısı enerjisine dönüştürür."
      thumbnail={thumbnail}
      visualSlot={
        <svg viewBox="0 0 460 320" className="w-full h-full">
          <AnimatedRay x1={80} y1={25} x2={130} y2={150} t={1} color="#F59E0B" strokeWidth={5} />
          <AnimatedRay x1={280} y1={25} x2={330} y2={150} t={1} color="#F59E0B" strokeWidth={5} />
          <rect x="65" y="150" width="130" height="75" rx="12" fill="#0F172A" />
          <text x="130" y="255" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">
            Siyah Kumaş
          </text>
          <rect x="265" y="150" width="130" height="75" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
          <text x="330" y="255" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">
            Beyaz Kumaş
          </text>
          {answerRevealed && (
            <>
              <AnimatedRay x1={330} y1={150} x2={395} y2={40} t={proofT} color="#0D9488" strokeWidth={4.5} />
              <ThermometerGauge x={36} y={205} height={120} ratio={lerp(0.25, 0.92, proofT)} />
              <ThermometerGauge x={425} y={205} height={120} ratio={lerp(0.25, 0.42, proofT)} />
            </>
          )}
        </svg>
      }
    />
  );
}

/** SAHNE 30 — Kontrol Sorusu 2 */
export function Scene30Quiz02(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;
  const thinkingActive = hasReachedCue(props, 'Düşünün', 0.36);
  const answerRevealed = hasReachedCue(props, 'Doğru cevap, beyaz ışığın', 0.62);
  const proofT = answerRevealed ? easeOutCubic(cueProgress(props, 'renklerine ayırır', 0.64, 0.94, 1.2)) : 0;
  const remainingSec = Math.max(0, durationSec * 0.62 - sceneTime);

  return (
    <QuizChallengeShell
      questionNumber={2}
      questionText="Prizmadan geçen beyaz ışık hangi durumu gösterir?"
      options={[
        { key: 'A', text: 'Beyaz ışık tek renktir.' },
        { key: 'B', text: 'Beyaz ışık farklı renklerin birleşimidir.' },
        { key: 'C', text: 'Beyaz ışık yalnızca kırmızıdan oluşur.' },
      ]}
      correctKey="B"
      answerRevealed={answerRevealed}
      thinkingActive={thinkingActive}
      remainingSec={remainingSec}
      explanation="Prizma, beyaz ışığı oluşturan farklı renk bileşenlerini kırarak ayırır."
      thumbnail={thumbnail}
      visualSlot={
        <div className="w-full h-full rounded-xl bg-slate-900 p-3 flex items-center justify-center">
          <svg viewBox="0 0 460 300" className="w-full h-full">
            <AnimatedRay x1={25} y1={165} x2={155} y2={145} t={1} color="#FFFFFF" strokeWidth={7} />
            <polygon points="120,245 215,65 310,245" fill="#BAE6FD" fillOpacity="0.26" stroke="#7DD3FC" strokeWidth="3.5" />
            {answerRevealed &&
              SPECTRUM_COLORS.map((c, idx) => (
                <AnimatedRay
                  key={c.name}
                  x1={255}
                  y1={135 + idx * 8}
                  x2={425}
                  y2={65 + idx * 30}
                  t={Math.max(0.25, proofT)}
                  color={c.hex}
                  strokeWidth={4.5}
                />
              ))}
          </svg>
        </div>
      }
    />
  );
}

/** SAHNE 31 — Kontrol Sorusu 3 */
export function Scene31Quiz03(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;
  const thinkingActive = hasReachedCue(props, 'Biraz düşünün', 0.36);
  const answerRevealed = hasReachedCue(props, 'Doğru cevap siyahtır', 0.62);
  const proofT = answerRevealed ? easeOutCubic(cueProgress(props, 'yeşil ışığı soğurur', 0.64, 0.94, 1.2)) : 0;
  const remainingSec = Math.max(0, durationSec * 0.62 - sceneTime);

  return (
    <QuizChallengeShell
      questionNumber={3}
      questionText="Kırmızı bir kaleme yalnızca yeşil ışık gönderildiğinde kalem nasıl görünür?"
      options={[
        { key: 'A', text: 'Kırmızı' },
        { key: 'B', text: 'Yeşil' },
        { key: 'C', text: 'Siyah' },
      ]}
      correctKey="C"
      answerRevealed={answerRevealed}
      thinkingActive={thinkingActive}
      remainingSec={remainingSec}
      explanation="Kırmızı kalem yeşil ışığı soğurur; gözümüze yansıyan ışık ulaşmadığından siyah görünür."
      thumbnail={thumbnail}
      visualSlot={
        <div className="w-full h-full rounded-xl bg-slate-900 p-3 flex items-center justify-center">
          <svg viewBox="0 0 460 300" className="w-full h-full">
            <AnimatedRay x1={75} y1={35} x2={220} y2={165} t={1} color="#22C55E" strokeWidth={6} />
            <g transform="translate(230, 185) rotate(-12)">
              <rect
                x="-85"
                y="-16"
                width="145"
                height="32"
                rx="6"
                fill={answerRevealed && proofT > 0.2 ? '#111827' : '#DC2626'}
                stroke="#94A3B8"
                strokeWidth="2.5"
              />
              <polygon points="60,-16 96,0 60,16" fill={answerRevealed && proofT > 0.2 ? '#334155' : '#FDE68A'} />
            </g>
            <text x="230" y="265" textAnchor="middle" fill="#E2E8F0" fontSize="17" fontWeight="800">
              {answerRevealed ? 'Yeşil ışık soğuruldu → Siyah görünür' : 'Yeşil ışık gönderiliyor...'}
            </text>
          </svg>
        </div>
      }
    />
  );
}

/** SAHNE 32 — Kontrol Sorusu 4 */
export function Scene32Quiz04(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;
  const thinkingActive = hasReachedCue(props, 'Biraz düşünün', 0.36);
  const answerRevealed = hasReachedCue(props, 'Doğru cevap, daha fazla', 0.62);
  const proofT = answerRevealed ? easeOutCubic(cueProgress(props, 'elektrik enerjisi üretir', 0.64, 0.94, 1.2)) : 0;
  const remainingSec = Math.max(0, durationSec * 0.62 - sceneTime);

  return (
    <QuizChallengeShell
      questionNumber={4}
      questionText="Güneş panellerinin koyu renkli tasarlanmasının temel nedeni nedir?"
      options={[
        { key: 'A', text: 'Daha fazla ışık soğurabilmeleri.' },
        { key: 'B', text: 'Daha fazla ışık yansıtmaları.' },
        { key: 'C', text: 'Beyaz ışığı renklere ayırmaları.' },
      ]}
      correctKey="A"
      answerRevealed={answerRevealed}
      thinkingActive={thinkingActive}
      remainingSec={remainingSec}
      explanation="Koyu renkler ışığı daha fazla soğurur; böylece panel daha fazla elektrik üretebilir."
      thumbnail={thumbnail}
      visualSlot={
        <svg viewBox="0 0 460 300" className="w-full h-full">
          <AnimatedRay x1={55} y1={35} x2={155} y2={155} t={1} color="#F59E0B" strokeWidth={5} />
          <AnimatedRay x1={105} y1={25} x2={200} y2={145} t={1} color="#F59E0B" strokeWidth={5} />
          <g transform="translate(185, 175) skewX(-18)">
            <rect x="-75" y="-40" width="150" height="80" rx="8" fill="#0F172A" stroke="#0284C7" strokeWidth="3.5" />
          </g>
          {answerRevealed && (
            <>
              <AnimatedRay x1={265} y1={175} x2={385} y2={175} t={Math.max(0.3, proofT)} color="#0284C7" strokeWidth={6} dashed />
              <circle cx="408" cy="175" r="24" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
            </>
          )}
        </svg>
      }
    />
  );
}

/** SAHNE 33 — Kapanış Etkinliği: Güneş Panelleri Her Çatıda Olsaydı? */
export function Scene33SolarCriticalThinking(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const roofsIn = easeOutCubic(cueProgress(props, 'bütün binaların çatılarında', 0.15, 0.45, 1.2));
  const energyFlow = easeInOutCubic(cueProgress(props, 'şehir yaşamını ve çevreyi', 0.45, 0.78, 1.3));
  const mottoReveal = easeOutCubic(segment(progress, 0.78, 0.94));

  const buildings = [
    { x: 110, w: 145, h: 175 },
    { x: 295, w: 170, h: 230 },
    { x: 505, w: 155, h: 195 },
    { x: 700, w: 185, h: 255 },
    { x: 925, w: 145, h: 185 },
  ];

  return (
    <FenStage
      ariaLabel="Geleceğin güneş enerjili şehirleri"
      eyebrow="Eleştirel Düşünme · Kapanış"
      title="Geleceğin Şehirleri"
      rightTag="FB.6.4.7"
      caption="Geleceğin şehri nasıl olmalı?"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-50 border-2 border-slate-300 overflow-hidden shadow-sm">
        <svg viewBox="0 0 1168 470" className="w-full h-full">
          {/* Zemin */}
          <rect x="0" y="395" width="1168" height="75" fill="#94A3B8" fillOpacity="0.35" />

          {buildings.map((b, i) => {
            const topY = 395 - b.h;
            return (
              <g key={i}>
                {/* Bina */}
                <rect x={b.x} y={topY} width={b.w} height={b.h} rx="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
                {/* Pencereler */}
                {[0, 1, 2].map((row) => (
                  <rect
                    key={row}
                    x={b.x + 22}
                    y={topY + 26 + row * 42}
                    width={b.w - 44}
                    height="22"
                    rx="4"
                    fill={energyFlow > 0.35 ? '#FEF08A' : '#CBD5E1'}
                  />
                ))}
                {/* Çatı Güneş Paneli */}
                <g opacity={r2(Math.max(0.35, roofsIn))} transform={`translate(${b.x + b.w / 2}, ${topY - 10})`}>
                  <polygon points="-48,10 -34,-12 48,-12 34,10" fill="#0F172A" stroke="#0284C7" strokeWidth="2.5" />
                </g>
                {/* Enerji akışı */}
                {energyFlow > 0.2 && (
                  <AnimatedRay
                    x1={b.x + b.w / 2}
                    y1={topY - 22}
                    x2={b.x + b.w / 2}
                    y2={topY - 72}
                    t={energyFlow}
                    color="#059669"
                    strokeWidth={3.5}
                    dashed
                  />
                )}
              </g>
            );
          })}

          {/* Son Kapanış Mesajı */}
          {mottoReveal > 0.08 && (
            <g opacity={r2(mottoReveal)} transform="translate(584, 118)">
              <rect x="-255" y="-36" width="510" height="72" rx="18" fill="#0F172A" fillOpacity="0.94" />
              <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
                Düşün, gözlemle, keşfet!
              </text>
            </g>
          )}
        </svg>
      </div>
    </FenStage>
  );
}
