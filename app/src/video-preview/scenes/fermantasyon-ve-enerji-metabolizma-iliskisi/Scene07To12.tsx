'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CarbonChain,
  CinematicCameraLayer,
  DeterministicReveal,
  FEM_COLORS,
  FemPhotoCard,
  FemStage,
  FlowArrow,
  MoleculePill,
  QuizOptionCard,
  r2,
  ThinkTimerPill,
} from './shared';

/** SAHNE 07 — SICAKLIK VE FERMANTASYON HIZI */
export function FemScene07SicaklikEtkisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const curveT = easeInOutCubic(cueProgress(props, 'On santigrat derecede', 0.16, 0.88, 3.2));
  const optT = cueProgress(props, 'Otuz beş derece', 0.46, 0.68, 0.7);
  const denatT = cueProgress(props, 'Yetmiş derece', 0.72, 0.94, 0.7);

  const pathLen = 1000;
  const dashOffset = r2(pathLen * (1 - curveT));

  return (
    <FemStage
      ariaLabel="Sıcaklık ve fermantasyon hızı grafiği"
      title="Sıcaklık ve Fermantasyon Hızı"
      rightTag="Enzim Aktivitesi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5 flex flex-col gap-3 overflow-hidden">
        <svg viewBox="0 0 1120 390" className="w-full flex-1 min-h-0">
          {/* Grid lines */}
          {[90, 170, 250].map((gy) => (
            <line key={gy} x1="100" y1={gy} x2="1040" y2={gy} stroke="#E2E8F0" strokeWidth="2" />
          ))}
          {/* Axes */}
          <line x1="100" y1="330" x2="1060" y2="330" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="100" y1="330" x2="100" y2="40" stroke="#0F172A" strokeWidth="3.5" />
          <text x="580" y="376" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="900">
            Sıcaklık (°C)
          </text>
          <text x="48" y="190" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900" transform="rotate(-90 48 190)">
            CO₂ Çıkış Hızı
          </text>

          {/* Animated curve */}
          <path
            d="M 140 315 C 240 295, 340 215, 490 92 C 610 42, 710 185, 920 322"
            fill="none"
            stroke="#0D9488"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={pathLen}
            strokeDashoffset={dashOffset}
          />

          {/* 10 C marker */}
          <g transform="translate(215, 290)" opacity={r2(Math.max(0.35, curveT))}>
            <circle cx={0} cy={0} r={10} fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
            <text x="0" y="32" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="900">
              10°C · Yavaş
            </text>
          </g>

          {/* 35 C Optimum */}
          <g transform="translate(525, 80)" opacity={r2(Math.max(0.25, optT))}>
            <circle cx={0} cy={0} r={12} fill="#059669" stroke="#FFFFFF" strokeWidth="3" />
            <MoleculePill cx={0} cy={-38} text="35°C · Optimum Hız" bg="#D1FAE5" border="#059669" width={230} height={38} fontSize={18} />
          </g>

          {/* 70 C Denaturation */}
          <g transform="translate(895, 315)" opacity={r2(Math.max(0.2, denatT))}>
            <circle cx={0} cy={0} r={11} fill="#E11D48" stroke="#FFFFFF" strokeWidth="3" />
            <MoleculePill cx={-25} cy={-58} text="70°C · Enzim Denatüre" bg="#FFE4E6" border="#E11D48" width={245} height={40} fontSize={18} />
          </g>
        </svg>
      </div>
    </FemStage>
  );
}

/** SAHNE 08 — GAZ ÖLÇÜMÜ VE DENEY VERİSİ ANALİZİ */
export function FemScene08GazOlcumuAnalizi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const growT = easeOutCubic(cueProgress(props, 'veriler tabloda hızla büyür', 0.14, 0.65, 1.8));
  const insightT = cueProgress(props, 'somut kanıtıdır', 0.65, 0.94, 0.8);

  const bars = [
    { label: '0 dk', cm: 4, maxCm: 20, color: '#94A3B8' },
    { label: '10 dk', cm: 9, maxCm: 20, color: '#0284C7' },
    { label: '20 dk', cm: 14, maxCm: 20, color: '#0D9488' },
    { label: '30 dk', cm: 17, maxCm: 20, color: '#059669' },
  ];

  return (
    <FemStage
      ariaLabel="Deney verileri analizi"
      title="Deney Verilerini Analiz Edelim"
      rightTag="Balon Çevresi Ölçümü"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-8 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5 flex flex-col">
          <div className="text-[20px] font-black text-slate-900 mb-3 shrink-0">
            Zaman — Balon Çevresi (cm)
          </div>
          <svg viewBox="0 0 700 320" className="w-full flex-1 min-h-0">
            <line x1="60" y1="265" x2="660" y2="265" stroke="#0F172A" strokeWidth="3" />
            {bars.map((b, i) => {
              const x = 115 + i * 140;
              const t = clamp01(growT * (1.15 - i * 0.1));
              const h = r2((b.cm / b.maxCm) * 200 * Math.max(0.18, t));
              const y = r2(265 - h);
              return (
                <g key={b.label}>
                  <rect x={x - 36} y={y} width={72} height={h} rx={12} fill={b.color} />
                  <text x={x} y={y - 12} textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">
                    {b.cm} cm
                  </text>
                  <text x={x} y={298} textAnchor="middle" fill="#475569" fontSize="19" fontWeight="800">
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5">
            <div className="text-[18px] font-extrabold text-teal-800 mb-1">Gözlenen Artış</div>
            <div className="text-[36px] font-black text-slate-900">4 → 17 cm</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">
              30 dakikada +13 cm çevre genişlemesi
            </div>
          </div>

          <DeterministicReveal t={insightT}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950 mb-1">Bilimsel Kanıt</div>
              <div className="text-[19px] font-bold text-slate-800 leading-snug">
                Biriken CO₂ gazı, mayaların etil alkol fermantasyonu yaptığını doğrular.
              </div>
            </div>
          </DeterministicReveal>
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 09 — LAKTİK ASİT FERMANTASYONU MEKANİZMASI */
export function FemScene09LaktikAsitMekanizma(props: PreviewSceneProps) {
  const { thumbnail, progress } = props;
  const convT = easeInOutCubic(cueProgress(props, 'doğrudan üç karbonlu laktik aside', 0.3, 0.72, 1.3));
  const noCo2T = cueProgress(props, 'asla karbondioksit çıkışı', 0.68, 0.94, 0.8);

  return (
    <FemStage
      ariaLabel="Laktik asit fermantasyonu mekanizması"
      title="Laktik Asit Fermantasyonu"
      rightTag="CO₂ Çıkışı Yok"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 overflow-hidden">
          <CinematicCameraLayer progress={progress} preset="zoom-out" zoomFrom={1.04} zoomTo={1.0}>
            <svg viewBox="0 0 1120 310" className="w-full h-full">
              <CarbonChain cx={230} cy={160} count={3} color={FEM_COLORS.sky} label="3C Piruvat" spacing={38} radius={17} />

              <FlowArrow x1={335} y1={160} x2={755} y2={160} t={Math.max(0.35, convT)} color={FEM_COLORS.sky} strokeWidth={5} />
              <MoleculePill
                cx={545}
                cy={92}
                text="NADH → NAD⁺ (H⁺ aktarılır)"
                bg="#E0F2FE"
                border="#0284C7"
                width={325}
                height={44}
                fontSize={19}
                opacity={Math.max(0.35, convT)}
              />

              <g opacity={r2(Math.max(0.28, convT))}>
                <CarbonChain
                  cx={890}
                  cy={160}
                  count={3}
                  color={FEM_COLORS.teal}
                  label="3C Laktik Asit"
                  sublabel="Karbon sayısı 3 olarak korunur"
                  spacing={38}
                  radius={17}
                />
              </g>
            </svg>
          </CinematicCameraLayer>
        </div>

        <DeterministicReveal t={noCo2T}>
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 px-6 py-4 flex items-center justify-center gap-6 shrink-0">
            <span className="text-[22px] font-black text-sky-950">3C PİRUVAT → 3C LAKTİK ASİT</span>
            <span className="px-4 py-1.5 rounded-full bg-rose-600 text-white text-[18px] font-black">
              CO₂ ÇIKIŞI YOK
            </span>
          </div>
        </DeterministicReveal>
      </div>
    </FemStage>
  );
}

/** SAHNE 10 — LAKTİK ASİT FERMANTASYONU ÖRNEKLER */
export function FemScene10LaktikAsitOrnekler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rbcT = cueProgress(props, 'olgun alyuvarları', 0.34, 0.56, 0.7);
  const muscleT = cueProgress(props, 'çizgili kasları', 0.66, 0.88, 0.7);

  return (
    <FemStage
      ariaLabel="Laktik asit fermantasyonu örnekleri"
      title="Laktik Asit Fermantasyonu: Nerede?"
      rightTag="Canlı ve Hücre Örnekleri"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <div className="min-h-0 h-full">
          <FemPhotoCard
            src="yogurt.jpg"
            alt="Yoğurt"
            label="Yoğurt Bakterileri"
            sublabel="Sütü fermantasyonla yoğurda dönüştürür."
            accentColor={FEM_COLORS.sky}
            imgHeightClass="h-[250px]"
            className="h-full"
          />
        </div>

        <DeterministicReveal t={rbcT} className="min-h-0 h-full">
          <FemPhotoCard
            src="red-blood-cells.jpg"
            alt="Memeli olgun alyuvarları SEM görüntüsü"
            label="Olgun Alyuvarlar"
            sublabel="Mitokondrisiz oldukları için bu yolu kullanır."
            accentColor={FEM_COLORS.rose}
            imgHeightClass="h-[250px]"
            className="h-full"
          />
        </DeterministicReveal>

        <DeterministicReveal t={muscleT} className="min-h-0 h-full">
          <FemPhotoCard
            src="skeletal-muscle.jpg"
            alt="Çizgili kas dokusu mikroskop görüntüsü"
            label="Çizgili Kaslar"
            sublabel="Yoğun egzersizde O₂ yetersizliğinde devreye girer."
            accentColor={FEM_COLORS.amber}
            imgHeightClass="h-[250px]"
            className="h-full"
          />
        </DeterministicReveal>
      </div>
    </FemStage>
  );
}

/** SAHNE 11 — İKİ FERMANTASYONUN KARŞILAŞTIRILMASI */
export function FemScene11IkiYolKarsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const common = hasReachedCue(props, 'NAD artı yenilenir', 0.22);
  const eth = hasReachedCue(props, 'etil alkol fermantasyonunda', 0.48);
  const lac = hasReachedCue(props, 'laktik asit fermantasyonunda', 0.68);

  const rows = [
    { feature: 'Gerçekleştiği Yer', a: 'Sitoplazma', b: 'Sitoplazma', vis: true },
    { feature: 'NAD⁺ Yenilenmesi', a: 'Var', b: 'Var', vis: common },
    { feature: 'Net ATP Kazancı', a: '2 ATP', b: '2 ATP', vis: common },
    { feature: 'Son Ürün', a: 'Etil Alkol (2C)', b: 'Laktik Asit (3C)', vis: eth },
    { feature: 'CO₂ Çıkışı', a: 'Var ✓', b: 'Yok ✗', vis: lac },
  ];

  return (
    <FemStage
      ariaLabel="İki fermantasyonun karşılaştırılması"
      title="İki Fermantasyonun Karşılaştırması"
      rightTag="Ortak ve Ayırt Edici"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center">
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 bg-teal-800 text-white px-6 py-4 text-[20px] font-black">
            <div>Özellik</div>
            <div className="text-amber-300">Etil Alkol Fermantasyonu</div>
            <div className="text-sky-300">Laktik Asit Fermantasyonu</div>
          </div>
          {rows.map((r) => (
            <div
              key={r.feature}
              className="grid grid-cols-3 px-6 py-4 border-b border-slate-200 text-[20px] font-bold"
              style={{ opacity: r.vis ? 1 : 0.25 }}
            >
              <div className="text-slate-900 font-extrabold">{r.feature}</div>
              <div className="text-amber-900">{r.a}</div>
              <div className="text-sky-900">{r.b}</div>
            </div>
          ))}
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 12 — HIZLI KONTROL SORU 1 (BİY.10.1.9) */
export function FemScene12SoruDeney(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerFallback = 0.70;
  const revealed = hasReachedCue(props, 'Doğru cevap B', answerFallback);
  const remSec = cueRemainingSec(props, 'Doğru cevap B', answerFallback);
  const timerActive = !revealed && hasReachedCue(props, 'şekersiz soğuk su', 0.45);
  const timerVal = Math.max(1, Math.min(4, Math.ceil(remSec)));

  return (
    <FemStage
      ariaLabel="Hızlı kontrol deney sorusu"
      title="Hızlı Kontrol: Deney Yorumu"
      rightTag="Soru 1 · BİY.10.1.9"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm px-6 py-4">
          <div className="text-[24px] font-black text-slate-900">
            Aşağıdaki kaplardan hangisinde balon en hızlı şişer?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <QuizOptionCard letter="A" text="Yoğurt bakterisi + süt" isCorrect={false} revealed={revealed} />
          <QuizOptionCard letter="B" text="Ilık şekerli su + maya" isCorrect={true} revealed={revealed} />
          <QuizOptionCard letter="C" text="80°C şekerli su + maya" isCorrect={false} revealed={revealed} />
          <QuizOptionCard letter="D" text="Şekersiz soğuk su + maya" isCorrect={false} revealed={revealed} />
        </div>

        <div className="flex items-center justify-center min-h-[60px]">
          {!revealed && timerActive && (
            <ThinkTimerPill value={timerVal} progress={1 - clamp01(remSec / 4)} />
          )}
          {revealed && (
            <div className="w-full rounded-2xl bg-emerald-50 border-2 border-emerald-500 px-6 py-3.5 text-center text-[20px] font-black text-emerald-950">
              Doğru Cevap B: Maya optimum sıcaklıkta etil alkol fermantasyonu yaparak CO₂ üretir.
            </div>
          )}
        </div>
      </div>
    </FemStage>
  );
}
