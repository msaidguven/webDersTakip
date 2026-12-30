'use client';

import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  HeartHandshake,
  Home,
  MessageCircle,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { CinematicCameraLayer, SceneRevealMask, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, HumanFigureSvg, r2 } from './shared';

/** SAHNE 16: BİREY KAVRAMI */
export function Scene16Individual(props: PreviewSceneProps) {
  const traitsShow = hasReachedCue(props, 'özgü özellikleri', 0.24);
  const classP = cueProgress(props, 'Aynı sınıfta', 0.50, 0.78, 0.9);
  const uniqueShow = hasReachedCue(props, 'farklı özelliklere sahiptir', 0.76);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Birey kavramı"
      eyebrow="Birey ve Toplum"
      title="Birey nedir?"
      rightTag="Tekil İnsan"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        <div className="col-span-7 h-full rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm overflow-hidden">
          <CinematicCameraLayer progress={classP} preset="zoom-out" zoomFrom={1.08} zoomTo={1.0}>
            <svg viewBox="0 0 680 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Center highlighted student */}
              <circle cx="340" cy="225" r="78" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
              <HumanFigureSvg x={340} y={225} scale={1.15} color="#0284C7" accent="#1E3A5F" holdingItem="book" />
              {/* Neighboring classmates appear on zoom-out */}
              <g opacity={Number(clamp01(0.18 + classP * 0.82).toFixed(2))}>
                <HumanFigureSvg x={150} y={245} scale={0.95} color="#0F766E" accent="#1E3A5F" />
                <HumanFigureSvg x={530} y={245} scale={0.95} color="#B45309" accent="#1E3A5F" />
                <HumanFigureSvg x={235} y={355} scale={0.85} color="#059669" accent="#1E3A5F" />
                <HumanFigureSvg x={445} y={355} scale={0.85} color="#1E3A5F" accent="#0F766E" />
              </g>
            </svg>
          </CinematicCameraLayer>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-sky-600 p-5 shadow-sm">
            <div className="text-[24px] font-black text-slate-900">Birey</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1">
              Toplumu oluşturan insanlardan her biridir.
            </div>
          </div>

          <CueReveal visible={traitsShow} progress={cueProgress(props, 'özgü özellikleri', 0.24, 0.45, 0.6)}>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-teal-50 border-2 border-teal-500 px-4 py-3 text-center text-[19px] font-black text-teal-950">
                Özgün Düşünce
              </div>
              <div className="rounded-xl bg-amber-50 border-2 border-amber-500 px-4 py-3 text-center text-[19px] font-black text-amber-950">
                Farklı Yetenek
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={uniqueShow} progress={cueProgress(props, 'farklı özelliklere sahiptir', 0.76, 0.94, 0.6)}>
            <div className="rounded-2xl bg-[#1E3A5F] text-white px-5 py-4 text-[20px] font-extrabold text-center shadow-sm">
              Aynı sınıfın üyeleri, farklı bireyler.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17: TOPLUM KAVRAMI */
export function Scene17Society(props: PreviewSceneProps) {
  const gatherP = cueProgress(props, 'bir araya gelerek', 0.14, 0.40, 0.9);
  const linkP = cueProgress(props, 'sosyal ilişkiler', 0.28, 0.56, 0.9);
  const coreShow = hasReachedCue(props, 'Ortak kültür', 0.48);
  const socShow = hasReachedCue(props, 'toplum denir', 0.66);

  const pts = [
    { x: 340, y: 105, c: '#0F766E' },
    { x: 515, y: 190, c: '#0284C7' },
    { x: 475, y: 350, c: '#B45309' },
    { x: 205, y: 350, c: '#059669' },
    { x: 165, y: 190, c: '#1E3A5F' },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Toplum kavramı"
      eyebrow="Birey ve Toplum"
      title="Toplum nedir?"
      rightTag="Ortak Değer Ağı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        <div className="col-span-7 h-full rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm overflow-hidden">
          <svg viewBox="0 0 680 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Links connecting individuals */}
            {pts.map((p, i) => {
              const next = pts[(i + 1) % pts.length];
              return (
                <g key={`link-${i}`} opacity={Number(clamp01(linkP).toFixed(2))}>
                  <line x1={p.x} y1={p.y} x2={next.x} y2={next.y} stroke="#0F766E" strokeWidth="4" />
                  <line x1={p.x} y1={p.y} x2="340" y2="230" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 6" />
                </g>
              );
            })}
            {/* Center common culture circle */}
            <circle cx="340" cy="230" r={Number(lerp(56, 74, coreShow ? 1 : 0).toFixed(2))} fill="#CCFBF1" stroke="#0F766E" strokeWidth="4" opacity={coreShow ? 1 : 0.45} />
            <text x="340" y="226" textAnchor="middle" fill="#115E59" fontSize="19" fontWeight="900">
              Ortak
            </text>
            <text x="340" y="249" textAnchor="middle" fill="#115E59" fontSize="19" fontWeight="900">
              Değerler
            </text>
            {/* Individual nodes */}
            {pts.map((p, i) => (
              <g
                key={i}
                transform={`translate(${r2(lerp(p.x + (i % 2 === 0 ? -18 : 18), p.x, gatherP))}, ${r2(p.y)})`}
              >
                <circle cx="0" cy="0" r="26" fill={p.c} stroke="#FFFFFF" strokeWidth="4" />
                <circle cx="0" cy="-5" r="7" fill="#FFFFFF" />
                <path d="M -11 12 C -11 5 11 5 11 12" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
            ))}
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-teal-600 p-5 shadow-sm flex items-center gap-4">
            <Users className="w-10 h-10 text-teal-700 shrink-0" />
            <div>
              <div className="text-[22px] font-black text-slate-900">Sosyal İlişkiler</div>
              <div className="text-[19px] font-semibold text-slate-600">Bireyler birbirleriyle etkileşim kurar.</div>
            </div>
          </div>

          <CueReveal visible={coreShow} progress={cueProgress(props, 'Ortak kültür', 0.48, 0.68, 0.6)}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-5 shadow-sm">
              <div className="text-[22px] font-black text-amber-950">Ortak Kültür ve Değerler</div>
              <div className="text-[19px] font-semibold text-slate-700 mt-1">
                Yalnızca aynı yerde yaşamak değil, paylaşmaktır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={socShow} progress={cueProgress(props, 'toplum denir', 0.66, 0.86, 0.6)}>
            <div className="rounded-2xl bg-[#1E3A5F] text-white px-6 py-4 text-[21px] font-black text-center shadow-md">
              Bu bütünlüğe toplum denir.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18: BİREYİN TOPLUMA ETKİSİ */
export function Scene18IndividualSocialImpact(props: PreviewSceneProps) {
  const rippleP = cueProgress(props, 'diğer öğrencileri', 0.22, 0.48, 0.9);
  const trustShow = hasReachedCue(props, 'güven ortamı', 0.42);
  const negShow = hasReachedCue(props, 'yalan söylemek', 0.58);
  const endShow = hasReachedCue(props, 'çevresini de etkiler', 0.82);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bireysel davranışların toplumsal etkisi"
      eyebrow="Dalga Etkisi"
      title="Bir davranış herkesi etkileyebilir"
      rightTag="Sınıf Örneği"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        <div className="grid grid-cols-2 gap-6">
          {/* Positive ripple */}
          <div className="rounded-3xl bg-white border-4 border-emerald-500 p-6 shadow-sm flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-black">
              <CheckCircle2 className="w-5 h-5" />
              Olumlu Davranış
            </div>
            <div className="text-[24px] font-black text-slate-900">Arkadaşına kalem verir</div>
            <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.round(clamp01(0.35 + rippleP * 0.65) * 100)}%` }} />
            </div>
            <p className="text-[19px] font-semibold text-slate-700" style={{ opacity: trustShow ? 1 : 0.75 }}>
              Yardımlaşma sınıfa yayılır ve güçlü bir güven ortamı oluşur.
            </p>
          </div>

          {/* Negative ripple */}
          <CueReveal visible={negShow} progress={cueProgress(props, 'yalan söylemek', 0.58, 0.78, 0.6)}>
            <div className="h-full rounded-3xl bg-white border-4 border-red-500 p-6 shadow-sm flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-red-100 text-red-900 text-[18px] font-black">
                <AlertTriangle className="w-5 h-5" />
                Olumsuz Davranış
              </div>
              <div className="text-[24px] font-black text-slate-900">Yalan veya haksızlık</div>
              <div className="h-2 rounded-full bg-red-100 overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '72%' }} />
              </div>
              <p className="text-[19px] font-semibold text-slate-700">
                İnsanlar arasındaki güven bağlantısı zayıflar ve huzur bozulur.
              </p>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={endShow} progress={cueProgress(props, 'çevresini de etkiler', 0.82, 0.96, 0.6)} className="flex justify-center">
          <div className="px-9 py-3.5 rounded-full bg-[#1E3A5F] text-white text-[22px] font-black shadow-md">
            Bireyin davranışı yalnızca kendisini değil, çevresini de etkiler.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19: AİLENİN ÖNEMİ */
export function Scene19Family(props: PreviewSceneProps) {
  const vals = [
    { label: 'Sevgi', phrase: 'sevgiyi', fb: 0.22, color: 'border-rose-400 bg-rose-50 text-rose-900' },
    { label: 'Merhamet', phrase: 'merhameti', fb: 0.34, color: 'border-amber-400 bg-amber-50 text-amber-900' },
    { label: 'Saygı', phrase: 'saygıyı', fb: 0.44, color: 'border-sky-400 bg-sky-50 text-sky-900' },
    { label: 'Sorumluluk', phrase: 'sorumluluğu', fb: 0.56, color: 'border-teal-500 bg-teal-50 text-teal-900' },
  ];
  const unitShow = hasReachedCue(props, 'temel yapı birimi', 0.78);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Aile ilk eğitim yuvasıdır"
      eyebrow="İlk Eğitim Ortamı"
      title="Aile ilk eğitim yuvasıdır"
      rightTag="Temel Yapı Birimi"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-[#D6CCB8] p-8 shadow-sm flex items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <div className="w-24 h-24 rounded-3xl bg-amber-100 border-2 border-amber-500 flex items-center justify-center shrink-0">
              <Home className="w-12 h-12 text-amber-800" />
            </div>
            <div>
              <div className="text-[28px] font-black text-slate-900">Aile</div>
              <div className="text-[20px] font-semibold text-slate-600 mt-1">
                Çocuk ilk değerlerini ailesinde öğrenir.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-[480px]">
            {vals.map((v, i) => {
              const show = i === 0 || hasReachedCue(props, v.phrase, v.fb);
              return (
                <CueReveal key={v.label} visible={show} progress={i === 0 ? 1 : cueProgress(props, v.phrase, v.fb, v.fb + 0.16, 0.5)}>
                  <div className={`rounded-2xl border-2 px-5 py-3.5 text-center text-[21px] font-black ${v.color}`}>
                    {v.label}
                  </div>
                </CueReveal>
              );
            })}
          </div>
        </div>

        <CueReveal visible={unitShow} progress={cueProgress(props, 'temel yapı birimi', 0.78, 0.94, 0.6)} className="flex justify-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-teal-600 text-white text-[22px] font-black shadow-md">
            <Heart className="w-7 h-7" />
            Aile, toplumun en küçük ve temel yapı birimidir.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20: DEĞERLERİN NESİLLERE AKTARILMASI */
export function Scene20ValuesTransfer(props: PreviewSceneProps) {
  const steps = [
    { label: 'Anne babaya saygı', phrase: 'Anne babaya saygı', fb: 0.30 },
    { label: 'Büyüklere hürmet', phrase: 'büyüklere hürmet', fb: 0.44 },
    { label: 'Komşuları gözetme', phrase: 'komşuları gözetme', fb: 0.56 },
    { label: 'Akrabalarla iyi ilişkiler', phrase: 'akrabalarla iyi ilişkiler', fb: 0.68 },
  ];
  const transferShow = hasReachedCue(props, 'nesilden diğerine', 0.80);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Değerlerin nesillere aktarılması"
      eyebrow="Kültürel Süreklilik"
      title="Değerler nasıl aktarılır?"
      rightTag="Aileden Topluma"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-4 gap-4">
          {steps.map((st, idx) => {
            const show = idx === 0 || hasReachedCue(props, st.phrase, st.fb);
            return (
              <CueReveal key={st.label} visible={show} progress={idx === 0 ? 1 : cueProgress(props, st.phrase, st.fb, st.fb + 0.16, 0.5)}>
                <div className="h-full rounded-3xl bg-white border-2 border-[#0F766E] p-6 shadow-sm flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-teal-600 text-white text-[22px] font-black flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <div className="text-[22px] font-black text-slate-900 leading-snug">{st.label}</div>
                </div>
              </CueReveal>
            );
          })}
        </div>

        <CueReveal visible={transferShow} progress={cueProgress(props, 'nesilden diğerine', 0.80, 0.96, 0.6)} className="flex justify-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-amber-50 border-2 border-amber-500 text-amber-950 text-[22px] font-black shadow-sm">
            <HeartHandshake className="w-7 h-7 text-amber-700" />
            Aile → Toplum → Yeni Nesiller
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 21: AİLE İÇİ ANLAŞMAZLIKLARDA ÇÖZÜM (before-after) */
export function Scene21FamilyConflict(props: PreviewSceneProps) {
  const calmShow = hasReachedCue(props, 'sakinleşmeliyiz', 0.36);
  const listenShow = hasReachedCue(props, 'dikkatle dinlemeli', 0.48);
  const fairShow = hasReachedCue(props, 'adaletli davranmalı', 0.62);
  const istShow = hasReachedCue(props, 'istişare denir', 0.76);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Aile içi anlaşmazlıklarda çözüm"
      eyebrow="Sağlıklı İletişim"
      title="Anlaşmazlıkları nasıl çözeriz?"
      rightTag="İstişare Yöntemi"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-5 items-center">
        {/* Left: Conflict */}
        <div className="col-span-5 h-full rounded-3xl bg-white border-4 border-red-400 p-6 shadow-sm flex flex-col justify-center gap-4">
          <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-red-100 text-red-900 text-[18px] font-black">
            <ShieldAlert className="w-5 h-5" />
            Gergin Yaklaşım
          </div>
          <div className="text-[26px] font-black text-slate-900">Fikir ayrılıklarında</div>
          <ul className="space-y-2.5 text-[20px] font-bold text-slate-700">
            <li>• Öfkelenmek</li>
            <li>• Karşı tarafı dinlememek</li>
            <li>• Tek taraflı karar vermek</li>
          </ul>
          <div className="text-[18px] font-extrabold text-red-800">Anlaşmazlığı büyütür.</div>
        </div>

        <div className="col-span-1 flex items-center justify-center text-[36px] font-black text-teal-700">
          →
        </div>

        {/* Right: Istisare */}
        <SceneRevealMask progress={calmShow ? Math.max(0.35, cueProgress(props, 'sakinleşmeliyiz', 0.36, 0.62, 0.7)) : 0.3} mode="wipe-right" className="col-span-5 h-full">
          <div
            className="h-full rounded-3xl bg-white border-4 border-emerald-600 p-6 shadow-sm flex flex-col justify-center gap-4"
            style={{ opacity: calmShow ? 1 : 0.3 }}
          >
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-black">
              <MessageCircle className="w-5 h-5" />
              Sağlıklı Çözüm
            </div>
            <div className="text-[26px] font-black text-emerald-950">Dinle • Anla • Danış • Çöz</div>
            <ul className="space-y-2.5 text-[20px] font-bold text-slate-800">
              <li style={{ opacity: calmShow ? 1 : 0.4 }}>• Önce sakinleşmek</li>
              <li style={{ opacity: listenShow ? 1 : 0.4 }}>• Dikkatle dinlemek</li>
              <li style={{ opacity: fairShow ? 1 : 0.4 }}>• Adaletli davranıp ortak çözüm aramak</li>
            </ul>
            {istShow && (
              <div className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-[20px] font-black text-center">
                Bu yönteme istişare denir.
              </div>
            )}
          </div>
        </SceneRevealMask>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 22: TOPLUMSAL HUZURU BOZAN DAVRANIŞLAR */
export function Scene22HarmfulBehaviors(props: PreviewSceneProps) {
  const items = [
    { name: 'Yalan', desc: 'Gerçekleşmemiş olayı olmuş gibi anlatmak', phrase: 'Yalan söylemek', fb: 0.14 },
    { name: 'İftira', desc: 'Yapmadığı davranışı kişiye yüklemek', phrase: 'İftira', fb: 0.28 },
    { name: 'Gıybet', desc: 'Arkasından hoşlanmayacağı söz söylemek', phrase: 'Gıybet', fb: 0.42 },
    { name: 'Zan', desc: 'Bilgi olmadan olumsuz düşünmek', phrase: 'Zan', fb: 0.56 },
    { name: 'Haset', desc: 'Başkasının iyiliğini kıskanmak', phrase: 'Haset', fb: 0.68 },
    { name: 'Kin', desc: 'Birine karşı düşmanlık beslemek', phrase: 'Kin ise', fb: 0.80 },
  ];
  const crackShow = hasReachedCue(props, 'güveni zedeler', 0.88);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Toplumsal huzuru bozan davranışlar"
      eyebrow="Dikkat Edilmesi Gerekenler"
      title="Toplumsal huzuru neler bozar?"
      rightTag="6 Olumsuz Davranış"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-4">
        <div className="grid grid-cols-3 gap-4">
          {items.map((it, idx) => {
            const show = idx === 0 || hasReachedCue(props, it.phrase, it.fb);
            return (
              <CueReveal key={it.name} visible={show} progress={idx === 0 ? 1 : cueProgress(props, it.phrase, it.fb, it.fb + 0.14, 0.5)}>
                <div className="h-full rounded-2xl bg-white border-2 border-red-400 p-5 shadow-sm flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[22px] font-black text-red-700">
                    <AlertTriangle className="w-6 h-6 shrink-0" />
                    {it.name}
                  </div>
                  <p className="text-[19px] font-semibold text-slate-700 leading-snug">{it.desc}</p>
                </div>
              </CueReveal>
            );
          })}
        </div>

        <CueReveal visible={crackShow} progress={cueProgress(props, 'güveni zedeler', 0.88, 0.98, 0.5)} className="flex justify-center">
          <div className="px-8 py-3 rounded-full bg-red-600 text-white text-[21px] font-black shadow-md">
            Bu davranışlar insanlar arasındaki güveni zedeler.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}
