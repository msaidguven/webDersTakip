'use client';

import React from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Heart,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ORUC_COLORS, r2, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 11 — SIHHAT HADİSİ (before-after) */
export function OrucScene11SihhatHadisi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'sıhhat bulunacağını bildiren', fallbackProgress: 0.3 },
    { phrase: 'beden sağlığıyla ilişkilendirilen', fallbackProgress: 0.7 },
  ]);

  const openT = easeInOutCubic(cueProgress(props, 'sıhhat bulunacağını bildiren', 0.12, 0.54, 0.9));
  const linkT = easeOutCubic(cueProgress(props, 'beden sağlığıyla ilişkilendirilen', 0.56, 0.92, 0.85));

  useSceneSfx(stage >= 1, props.isPlaying, 'whoosh', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sıhhat Hadisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Sıhhat Hadisi</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sıhhat Hadisi"
      eyebrow="Konu Anlatımı • Hadis Bilgisi"
      title="Sıhhat Hadisi"
      rightTag="DKAB.6.2.3.a"
      caption="Oruç ibadetinin beden sağlığıyla ilişkilendirilen yönü"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] flex items-center justify-center">
        {/* Clean Open Book Visual (visible at t=0, opens smoothly) */}
        <div
          className="w-[980px] h-[350px] rounded-3xl bg-white border-2 border-amber-600/80 shadow-xl grid grid-cols-2 overflow-hidden min-h-0"
          style={{
            transform: `scale(${r2(lerp(0.94, 1.0, openT))})`,
          }}
        >
          {/* Left Page */}
          <div className="p-8 bg-amber-50/70 border-r border-amber-200 flex flex-col justify-between">
            <div className="flex items-center gap-3 text-amber-900 font-black text-[22px]">
              <BookOpen className="w-7 h-7 text-amber-700" />
              <span>Konu Anlatımı Kaynağı</span>
            </div>
            <div className="text-[28px] font-black text-slate-900 leading-snug">
              Hz. Peygamber’in Sıhhat Hadisi
            </div>
            <div className="text-[19px] font-semibold text-slate-700 leading-relaxed">
              Oruç tutulmasıyla sıhhat bulunacağını bildiren hadis-i şerif, konu anlatımımızda yer almaktadır.
            </div>
          </div>

          {/* Right Page */}
          <div className="p-8 bg-white flex flex-col justify-between">
            <div className="flex items-center gap-2 text-teal-800 font-extrabold text-[18px] uppercase tracking-wider">
              <ShieldCheck className="w-6 h-6 text-teal-700" />
              <span>Sağlık ve Denge İlişkisi</span>
            </div>

            <div
              className="p-5 rounded-2xl bg-teal-50 border-2 border-teal-700/70"
              style={{
                transform: `translateY(${r2(lerp(12, 0, openT))}px)`,
                opacity: clamp01(0.75 + openT * 0.25),
              }}
            >
              <div className="text-[24px] font-black text-teal-950 leading-snug">
                Oruç ve Beden Sağlığı
              </div>
              <div className="text-[19px] font-semibold text-slate-700 mt-2">
                İbadetin beden sağlığıyla ilişkilendirilen yönünü anlamamıza yardımcı olur.
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-600"
                  style={{ width: `${Math.round(lerp(25, 100, linkT))}%` }}
                />
              </div>
              <span className="text-[18px] font-bold text-amber-900">Sıhhat &amp; Denge</span>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — MANEVİ ARINMA (timeline-map) */
export function OrucScene12ManeviArinma(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Manevi açıdan da önemli', fallbackProgress: 0.22 },
    { phrase: 'samimiyetle ve sevabını', fallbackProgress: 0.52 },
    { phrase: 'bağışlanmasına vesile olur', fallbackProgress: 0.8 },
  ]);

  const flowT = easeInOutCubic(cueProgress(props, 'Manevi açıdan da önemli', 0.1, 0.55, 0.9));
  const glowT = easeInOutCubic(cueProgress(props, 'samimiyetle ve sevabını', 0.45, 0.78, 0.9));
  const finalT = easeOutCubic(cueProgress(props, 'bağışlanmasına vesile olur', 0.74, 0.95, 0.85));

  useSceneSfx(stage >= 2, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Manevi Arınma" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Manevi Arınma</div>
        </div>
      </VideoStageFrame>
    );
  }

  const activeDay = Math.min(30, Math.max(1, Math.round(lerp(1, 30, flowT * 0.7 + glowT * 0.3))));

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Manevi Arınma"
      eyebrow="Manevi Boyut"
      title="Manevi Arınma"
      rightTag="DKAB.6.2.3.a"
      caption="Samimiyetle ve sevabı Allah’tan bekleyerek tutulan oruç manevi hayatı destekler"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 gap-6 items-center min-h-0 overflow-hidden">
        {/* Left: Ramadan Calendar Timeline */}
        <div className="col-span-6 h-[355px] rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-teal-950 font-black text-[22px]">
              <Calendar className="w-6 h-6 text-teal-700" />
              <span>Ramazan Zaman Akışı</span>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-black">
              {activeDay}. Gün
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2.5 my-2">
            {Array.from({ length: 18 }, (_, i) => {
              const dayNum = Math.round(((i + 1) / 18) * 30);
              const passed = dayNum <= activeDay;
              return (
                <div
                  key={i}
                  className="h-11 rounded-xl flex items-center justify-center text-[18px] font-extrabold border"
                  style={{
                    backgroundColor: passed ? ORUC_COLORS.tealSoft : '#F8FAFC',
                    borderColor: passed ? ORUC_COLORS.teal : '#CBD5E1',
                    color: passed ? '#134E4A' : '#64748B',
                  }}
                >
                  {dayNum}
                </div>
              );
            })}
          </div>

          <div className="text-[18px] font-bold text-slate-700">
            İnanç, niyet ve samimiyetle süren bir ay
          </div>
        </div>

        {/* Right: Peaceful Luminous Horizon & Spiritual Renewal */}
        <div
          className="col-span-6 h-[355px] rounded-2xl border-2 border-amber-500 shadow-lg p-7 flex flex-col justify-between overflow-hidden relative"
          style={{
            background: `linear-gradient(160deg, #FFFBEB 0%, #FEF3C7 ${Math.round(lerp(40, 85, glowT))}%, #ECFDF5 100%)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-white/95 border border-amber-300 text-amber-950 text-[18px] font-extrabold flex items-center gap-2">
              <Moon className="w-5 h-5 text-amber-700" />
              <span>İnanç ve Samimiyet</span>
            </span>
            <Sun
              className="w-10 h-10 text-amber-600"
              style={{ transform: `scale(${r2(lerp(0.9, 1.15, finalT))})` }}
            />
          </div>

          <div className="bg-white/95 rounded-2xl p-6 border border-amber-200 shadow-sm">
            <div className="text-[28px] font-black text-slate-900">Manevi Arınma</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-2 leading-relaxed">
              Sevabını Allah’tan bekleyerek tutulan Ramazan oruçları, kişinin geçmiş günahlarının bağışlanmasına vesile olur.
            </div>
          </div>

          <div className="flex items-center gap-2 text-teal-900 text-[19px] font-black">
            <Sparkles className="w-5 h-5 text-teal-700" />
            <span>Manevi hayatı güçlendiren derin bir yolculuk</span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — BÜYÜK ÖZET: ORUÇ İNSANA NELER KAZANDIRIR? (process-flow) */
export function OrucScene13BuyukOzet(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'sabır ve öz denetim', fallbackProgress: 0.16 },
    { phrase: 'şükretmesine yardımcı olur', fallbackProgress: 0.36 },
    { phrase: 'empati geliştirir', fallbackProgress: 0.54 },
    { phrase: 'toplumsal dayanışmayı güçlendirir', fallbackProgress: 0.72 },
    { phrase: 'beden sağlığı ve manevi arınma', fallbackProgress: 0.88 },
  ]);

  const b12T = easeOutCubic(cueProgress(props, 'sabır ve öz denetim', 0.08, 0.3, 0.8));
  const b3T = easeOutCubic(cueProgress(props, 'şükretmesine yardımcı olur', 0.28, 0.48, 0.8));
  const b4T = easeOutCubic(cueProgress(props, 'empati geliştirir', 0.46, 0.64, 0.8));
  const b5T = easeOutCubic(cueProgress(props, 'toplumsal dayanışmayı güçlendirir', 0.64, 0.82, 0.8));
  const b67T = easeOutCubic(cueProgress(props, 'beden sağlığı ve manevi arınma', 0.8, 0.96, 0.8));

  useSceneSfx(stage >= 4, props.isPlaying, 'victory', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Orucun 7 Önemli Kazanımı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Orucun 7 Önemli Kazanımı</div>
        </div>
      </VideoStageFrame>
    );
  }

  const gains = [
    { label: '1. Öz denetim', x: 165, y: 78, t: b12T, color: ORUC_COLORS.teal },
    { label: '2. Sabır', x: 140, y: 195, t: b12T, color: ORUC_COLORS.teal },
    { label: '3. Şükür', x: 165, y: 312, t: b3T, color: ORUC_COLORS.gold },
    { label: '4. Empati', x: 584, y: 356, t: b4T, color: ORUC_COLORS.navy },
    { label: '5. Cömertlik ve dayanışma', x: 995, y: 78, t: b5T, color: ORUC_COLORS.gold },
    { label: '6. Beden sağlığı', x: 1020, y: 195, t: b67T, color: ORUC_COLORS.teal },
    { label: '7. Manevi arınma', x: 995, y: 312, t: b67T, color: ORUC_COLORS.navy },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Büyük Özet: Oruç İnsana Neler Kazandırır?"
      eyebrow="Bütünsel Öğrenme Haritası"
      title="Büyük Özet: Oruç İnsana Neler Kazandırır?"
      rightTag="Orucun 7 önemli kazanımı"
      caption="Bireysel, toplumsal, bedensel ve manevi kazanımlar bir bütün oluşturur"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[154px]">
        <svg viewBox="0 0 1168 420" className="w-full h-full">
          {/* Connection lines from center (584, 175) to 7 nodes */}
          {gains.map((g, idx) => (
            <line
              key={idx}
              x1="584"
              y1="175"
              x2={r2(lerp(584, g.x, g.t))}
              y2={r2(lerp(175, g.y, g.t))}
              stroke={g.color}
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}

          {/* Center Core Node (visible at t=0) */}
          <rect
            x="454"
            y="130"
            width="260"
            height="90"
            rx="24"
            fill={ORUC_COLORS.teal}
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <text x="584" y="182" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">
            ORUÇ İBADETİ
          </text>

          {/* 7 Gain Pills */}
          {gains.map((g, idx) => {
            const pillW = g.label.length > 20 ? 290 : 220;
            return (
              <g key={idx} opacity={r2(clamp01(0.75 + g.t * 0.25))}>
                <rect
                  x={g.x - pillW / 2}
                  y={g.y - 28}
                  width={pillW}
                  height="56"
                  rx="16"
                  fill="#FFFFFF"
                  stroke={g.color}
                  strokeWidth="3"
                />
                <text
                  x={g.x}
                  y={g.y + 7}
                  textAnchor="middle"
                  fill={ORUC_COLORS.text}
                  fontSize="19"
                  fontWeight="900"
                >
                  {g.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — KAPANIŞ ETKİNLİĞİ: GÜNLÜK HAYATINA NASIL YANSIR? (knowledge-challenge, 5s pause) */
export function OrucScene14Kapanis(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  cueStage(props, [
    { phrase: 'dikkatini dağıtan şeyleri ertelemek', fallbackProgress: 0.34 },
    { phrase: 'sorumluluklarını zamanında yerine getirmek', fallbackProgress: 0.5 },
    { phrase: 'nasıl kullanabilirsin', fallbackProgress: 0.62 },
    { phrase: 'günlük hayatımıza yansıdığında anlam kazanır', fallbackProgress: 0.88 },
  ]);

  const distractAwayT = easeInOutCubic(cueProgress(props, 'dikkatini dağıtan şeyleri ertelemek', 0.28, 0.48, 0.8));
  const planDoneT = easeOutCubic(cueProgress(props, 'sorumluluklarını zamanında yerine getirmek', 0.46, 0.62, 0.8));
  const thinkActive = hasReachedCue(props, 'nasıl kullanabilirsin', 0.62);
  const closingBrand = hasReachedCue(props, 'günlük hayatımıza yansıdığında anlam kazanır', 0.88);
  const brandT = easeOutBack(cueProgress(props, 'günlük hayatımıza yansıdığında anlam kazanır', 0.88, 0.98, 0.8));

  // 5-second pause between 0.62 and 0.75
  const thinkP = segment(progress, 0.62, 0.75);
  const secondsLeft = Math.max(1, Math.ceil(5 * (1 - thinkP)));

  useSceneSfx(closingBrand, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Öğrendiklerini hayatına taşı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Öğrendiklerini hayatına taşı!</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapanış Etkinliği: Günlük Hayatına Nasıl Yansır?"
      eyebrow="Kapanış Etkinliği"
      title="Öğrendiklerini hayatına taşı!"
      rightTag="DKAB.6.2.3.b"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col gap-4">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-[370px] min-h-0 overflow-hidden">
          {/* Left: Student Study Desk & Focus Simulation */}
          <div className="col-span-7 rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[22px] font-black text-slate-900">Öğrencinin Çalışma Masası</span>
              <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[18px] font-bold">
                Sabır &amp; Öz Denetim
              </span>
            </div>

            {/* Study plan items */}
            <div className="space-y-3 my-2">
              {[
                { text: 'Dikkat dağıtan şeyleri ertelemek', done: distractAwayT > 0.3 },
                { text: 'Zor soruda hemen vazgeçmemek', done: planDoneT > 0.25 },
                { text: 'Sorumlulukları zamanında yerine getirmek', done: planDoneT > 0.6 },
              ].map((step, i) => (
                <div
                  key={i}
                  className="px-4 py-3 rounded-xl border-2 flex items-center gap-3"
                  style={{
                    borderColor: step.done ? ORUC_COLORS.teal : '#CBD5E1',
                    backgroundColor: step.done ? '#F0FDFA' : '#F8FAFC',
                  }}
                >
                  <CheckCircle2
                    className="w-6 h-6 shrink-0"
                    style={{ color: step.done ? ORUC_COLORS.teal : '#94A3B8' }}
                  />
                  <span className="text-[19px] font-extrabold text-slate-900">{step.text}</span>
                </div>
              ))}
            </div>

            {/* Distraction chips sliding away */}
            <div
              className="flex items-center gap-3"
              style={{
                transform: `translateX(${r2(lerp(0, 320, distractAwayT))}px)`,
                opacity: clamp01(1 - distractAwayT * 0.85),
              }}
            >
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[18px] font-bold">
                Oyun Bildirimi
              </span>
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[18px] font-bold">
                Gereksiz Ekran
              </span>
            </div>
          </div>

          {/* Right: Reflection & Ders Takip Brand Card */}
          <div className="col-span-5 rounded-2xl bg-white border-2 border-amber-600 shadow-lg p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-amber-900 font-black text-[22px]">
              <Compass className="w-6 h-6 text-amber-700" />
              <span>Günlük Hayata Yansıma</span>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-[20px] font-bold text-slate-900 leading-relaxed">
              Oruç; kendini kontrol etmeyi, şükretmeyi ve başkalarını anlamayı öğretir.
            </div>

            <div
              className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between"
              style={{
                transform: `scale(${r2(lerp(0.95, 1.0, brandT))})`,
              }}
            >
              <div>
                <div className="text-[14px] font-bold text-amber-300 uppercase tracking-wider">Ders Takip</div>
                <div className="text-[18px] font-black">Oruç İbadetinin İnsana Kazandırdıkları</div>
              </div>
              <Award className="w-8 h-8 text-amber-400 shrink-0" />
            </div>
          </div>
        </div>

        {/* ThinkTimer / Status Row */}
        <div className="h-[60px] flex items-center justify-center">
          {thinkActive && !closingBrand && thinkP < 1 ? (
            <ThinkTimerPill label="Sen nasıl kullanabilirsin?" secondsLeft={secondsLeft} progress={thinkP} />
          ) : (
            <div className="px-5 py-2 rounded-full bg-white/95 border border-slate-200 text-[18px] font-bold text-slate-700 shadow-sm flex items-center gap-2">
              <Heart className="w-5 h-5 text-teal-700" />
              <span>Öğrendiğimiz değerler günlük hayatımıza yansıdığında anlam kazanır</span>
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
