'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, OPTIC_WINDOW, r2, STAGE_BOX, ThinkTimerPill, WaveBadge } from './shared';

/* ==================== SAHNE 42 — Beş Temel Bilgi ==================== */
export function Scene42SummaryFive(props: PreviewSceneProps) {
  const items = [
    { num: '1', title: 'Kırınım', desc: 'Dar aralıktan geçen dalgaların bükülmesi', phrase: 'kırınım', fb: 0.14, tone: 'teal' as const },
    { num: '2', title: 'Girişim', desc: 'Dalgaların birbirini güçlendirmesi veya söndürmesi', phrase: 'girişim', fb: 0.30, tone: 'sky' as const },
    { num: '3', title: 'Çift Yarık', desc: 'Aydınlık ve karanlık, eşit genişlikte saçaklar', phrase: 'çift yarıkta', fb: 0.48, tone: 'indigo' as const },
    { num: '4', title: 'Tek Yarık', desc: 'Merkezî saçak diğerlerinin iki katı genişlikte', phrase: 'tek yarıkta', fb: 0.66, tone: 'amber' as const },
    { num: '5', title: 'Doppler', desc: 'Bağıl hareketin algılanan frekansı değiştirmesi', phrase: 'doppler olayında', fb: 0.82, tone: 'rose' as const },
  ];

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Dalga mekaniğinin beş temel kavramının özeti"
      eyebrow="Genel Özet"
      title="Dalga Mekaniğinin Özeti"
      rightTag="5 TEMEL KAVRAM"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col justify-center gap-3.5`}>
        {items.map((item, idx) => {
          const vis = idx === 0 ? true : hasReachedCue(props, item.phrase, item.fb);
          return (
            <CueReveal key={item.num} visible={vis} progress={1}>
              <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-teal-700 text-white text-[22px] font-black flex items-center justify-center shrink-0">
                    {item.num}
                  </div>
                  <div className="text-[24px] font-black text-slate-900">{item.title}</div>
                </div>
                <WaveBadge text={item.desc} tone={item.tone} />
              </div>
            </CueReveal>
          );
        })}
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 43 — Öğrenme Kontrolü (3 Soru) ==================== */
export function Scene43LearningCheck(props: PreviewSceneProps) {
  const a1 = hasReachedCue(props, 'kırınım belirgin biçimde artar', 0.22);
  const q2 = hasReachedCue(props, 'çift yarık deneyinde merkezî', 0.34);
  const a2 = hasReachedCue(props, 'hayır', 0.56);
  const q3 = hasReachedCue(props, 'ambulans bizden uzaklaşırken', 0.67);
  const a3 = hasReachedCue(props, 'dalga boyu büyür', 0.87);

  const qs = [
    {
      idx: 'Soru 1',
      q: 'Su dalgalarının λ değeri w’den belirgin biçimde büyükse kırınım nasıl değişir?',
      a: 'Kırınım artar; dalgalar dairesel yayılır.',
      showQ: true,
      showA: a1,
    },
    {
      idx: 'Soru 2',
      q: 'Çift yarık deneyinde merkezî aydınlık saçak diğerlerinden daha geniş midir?',
      a: 'Hayır; bütün aydınlık saçaklar eşit genişliktedir.',
      showQ: q2,
      showA: a2,
    },
    {
      idx: 'Soru 3',
      q: 'Bir ambulans bizden uzaklaşırken siren sesi neden kalınlaşır?',
      a: 'Dalga boyu büyür, algılanan frekans azalır.',
      showQ: q3,
      showA: a3,
    },
  ];

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Dalga mekaniği üç soruluk öğrenme kontrolü"
      eyebrow="Öğrenme Kontrolü"
      title="Şimdi Sıra Sende"
      rightTag="DÜŞÜN – CEVAPLA"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch`}>
        {qs.map((item) => (
          <CueReveal
            key={item.idx}
            visible={item.showQ}
            dimWhenHidden
            progress={1}
            className="min-h-0 flex flex-col justify-between rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm overflow-hidden"
          >
            <div>
              <WaveBadge text={item.idx} tone="amber" />
              <div className="text-[22px] font-black text-slate-900 leading-snug mt-4">
                {item.q}
              </div>
            </div>

            <CueReveal visible={item.showA} progress={1}>
              <div className="rounded-xl bg-teal-50 border-2 border-teal-500 p-4 mt-4">
                <div className="text-[18px] font-extrabold text-teal-800 uppercase">Cevap</div>
                <div className="text-[19px] font-bold text-teal-950 leading-snug mt-1">{item.a}</div>
              </div>
            </CueReveal>
          </CueReveal>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 44 — Kapanış Etkinliği ==================== */
export function Scene44ClosingGalaxy(props: PreviewSceneProps) {
  const answerP = hasReachedCue(props, 'birbirine yaklaşan galaksilerden', 0.68);
  const shiftP = answerP ? cueProgress(props, 'birbirine yaklaşan galaksilerden', 0.68, 0.92, 1.3) : 0;
  const gx = answerP ? lerp(240, 410, shiftP) : 280;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kapanış etkinliği: yaklaşan galaksilerde maviye kayma"
      eyebrow="Kapanış Etkinliği"
      title="Evren Bize Ne Anlatıyor?"
      rightTag="YAKLAŞMA = MAVİYE KAYMA"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-4`}>
        <div className={`flex-1 min-h-0 p-4 flex flex-col gap-3 ${OPTIC_WINDOW}`}>
          <svg viewBox="0 0 1040 165" className="w-full h-[155px] shrink-0 block" aria-hidden="true">
            <ellipse cx={r2(gx)} cy="80" rx="52" ry="22" fill={answerP ? '#60A5FA' : '#F87171'} opacity="0.55" />
            <ellipse cx={r2(gx)} cy="80" rx="22" ry="10" fill="#FFFFFF" />
            <ellipse cx={r2(1040 - gx)} cy="80" rx="52" ry="22" fill={answerP ? '#60A5FA' : '#F87171'} opacity="0.55" />
            <ellipse cx={r2(1040 - gx)} cy="80" rx="22" ry="10" fill="#FFFFFF" />
            <text x="520" y="144" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="800">
              {answerP ? 'Galaksiler Birbirine Yaklaşırsa → Maviye Kayma' : 'Uzaklaşan Galaksilerde Kırmızıya Kayma'}
            </text>
          </svg>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            {!answerP ? (
              <div className="text-center space-y-4">
                <div className="text-[24px] font-black text-white px-8">
                  Gelecekte bazı galaksiler birbirine yaklaşsaydı tayf hangi uca kayardı?
                </div>
                <ThinkTimerPill
                  props={props}
                  answerPhrase="birbirine yaklaşan galaksilerden"
                  fallbackProgress={0.68}
                  pauseSec={5}
                />
              </div>
            ) : (
              <div className="px-8 py-5 rounded-2xl bg-sky-950/90 border-2 border-sky-400 text-center">
                <div className="text-[26px] font-black text-sky-200">Maviye Kayma Gözlenir</div>
                <div className="text-[20px] font-bold text-white mt-1.5">
                  Yaklaşma durumunda algılanan dalga boyu küçülür ve frekans artar.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
