'use client';

import React from 'react';
import {
  BookOpen,
  Clock,
  Globe,
  HandHeart,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { CinematicCameraLayer, SceneRevealMask, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, HumanFigureSvg, r2 } from './shared';

/** SAHNE 08: DİNİN DÖRT TEMEL KONUSU */
export function Scene08ReligionDomains(props: PreviewSceneProps) {
  const d1 = hasReachedCue(props, 'inanç esasları', 0.14);
  const d2 = hasReachedCue(props, 'ibadetlerdir', 0.36);
  const d3 = hasReachedCue(props, 'ahlak ilkeleridir', 0.56);
  const d4 = hasReachedCue(props, 'toplumsal ilişkiler', 0.72);
  const all = hasReachedCue(props, 'rehberlik eder', 0.86);

  const cards = [
    { key: 'inanc', title: 'İnanç Esasları', desc: 'İnsanın neye inandığıyla ilgilidir.', icon: Sparkles, border: 'border-amber-500', bg: 'bg-amber-50', iconColor: 'text-amber-700', show: d1 || props.progress >= 0, p: Math.max(0.5, cueProgress(props, 'inanç esasları', 0.14, 0.30, 0.6)) },
    { key: 'ibadet', title: 'İbadetler', desc: 'Yaratıcıyla ilişkiyi güçlendirir.', icon: Heart, border: 'border-teal-600', bg: 'bg-teal-50', iconColor: 'text-teal-700', show: d2, p: cueProgress(props, 'ibadetlerdir', 0.36, 0.52, 0.6) },
    { key: 'ahlak', title: 'Ahlak İlkeleri', desc: 'Güzel davranışlara yöneltir.', icon: ShieldCheck, border: 'border-sky-600', bg: 'bg-sky-50', iconColor: 'text-sky-700', show: d3, p: cueProgress(props, 'ahlak ilkeleridir', 0.56, 0.70, 0.6) },
    { key: 'toplum', title: 'Toplumsal İlişkiler', desc: 'İnsanlar arası ilişkileri düzenler.', icon: Users, border: 'border-[#1E3A5F]', bg: 'bg-indigo-50', iconColor: 'text-[#1E3A5F]', show: d4, p: cueProgress(props, 'toplumsal ilişkiler', 0.72, 0.86, 0.6) },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Dinin dört temel konusu"
      eyebrow="Kapsam"
      title="Dinin dört temel konusu"
      rightTag="4 Ana Alan"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="flex justify-center">
          <div className="px-10 py-3.5 rounded-full bg-[#1E3A5F] text-white text-[26px] font-black shadow-md">
            DİN
          </div>
        </div>
        <div className="grid grid-cols-4 gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <CueReveal key={c.key} visible={c.show} progress={c.p}>
                <div className={`h-full rounded-3xl bg-white border-2 ${c.border} p-6 shadow-sm flex flex-col items-center text-center gap-4`}>
                  <div className={`w-16 h-16 rounded-2xl ${c.bg} ${c.iconColor} flex items-center justify-center`}>
                    <Icon className="w-9 h-9" />
                  </div>
                  <div className="text-[23px] font-black text-slate-900">{c.title}</div>
                  <p className="text-[19px] font-semibold text-slate-600 leading-snug">{c.desc}</p>
                </div>
              </CueReveal>
            );
          })}
        </div>
        <CueReveal visible={all} progress={cueProgress(props, 'rehberlik eder', 0.86, 0.98, 0.5)} className="flex justify-center">
          <div className="px-7 py-2.5 rounded-full bg-teal-600 text-white text-[20px] font-extrabold shadow-sm">
            İnanç • İbadet • Ahlak • Toplumsal ilişkiler
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09: TEVHİT (Soyut geometrik birlik kompozisyonu — hiçbir fiziksel tasvir yok) */
export function Scene09Tawhid(props: PreviewSceneProps) {
  const zShow = hasReachedCue(props, 'zatında', 0.24);
  const sShow = hasReachedCue(props, 'sıfatlarında', 0.42);
  const fShow = hasReachedCue(props, 'fiillerinde', 0.54);
  const starP = cueProgress(props, 'tek olduğuna', 0.66, 0.88, 0.8);
  const wShow = hasReachedCue(props, 'yalnızca O’na', 0.82);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tevhit kavramı"
      eyebrow="İslam İnancının Temeli"
      title="Tevhit ne demektir?"
      rightTag="Birlik İlkesi"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Abstract Geometric 8-Pointed Unity Star */}
        <div className="col-span-6 h-full rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm flex items-center justify-center relative overflow-hidden">
          <CinematicCameraLayer progress={starP} preset="zoom-in" zoomFrom={0.98} zoomTo={1.05}>
            <svg viewBox="0 0 460 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              <circle cx="230" cy="230" r="185" fill="#F8F5EE" stroke="#D6CCB8" strokeWidth="2.5" strokeDasharray="8 8" />
              <circle cx="230" cy="230" r="142" fill="none" stroke="#0F766E" strokeWidth="3" opacity={fShow ? 1 : 0.3} />
              <circle cx="230" cy="230" r="110" fill="none" stroke="#B45309" strokeWidth="3" opacity={sShow ? 1 : 0.3} />
              {/* Rotating abstract geometric squares (Rub el Hizb unity geometry) */}
              <g transform={`rotate(${r2(lerp(0, 45, starP * 0.0 + 0.0))} 230 230)`}>
                <rect x="135" y="135" width="190" height="190" rx="12" fill="none" stroke="#1E3A5F" strokeWidth="5" />
                <rect x="135" y="135" width="190" height="190" rx="12" fill="none" stroke="#0F766E" strokeWidth="5" transform="rotate(45 230 230)" />
              </g>
              <circle cx="230" cy="230" r="64" fill="#0F766E" />
              <text x="230" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
                Tevhit
              </text>
            </svg>
          </CinematicCameraLayer>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-5 shadow-sm">
            <div className="text-[24px] font-black text-slate-900">Allah’ın bir ve eşsiz olması</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1">
              İslam inancının merkezindeki en temel ilkedir.
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <CueReveal visible={zShow || props.progress >= 0} progress={Math.max(0.4, cueProgress(props, 'zatında', 0.24, 0.42, 0.5))}>
              <div className="rounded-2xl bg-white border-2 border-[#1E3A5F] px-4 py-4 text-center shadow-sm">
                <div className="text-[21px] font-black text-[#1E3A5F]">Zatında</div>
                <div className="text-[18px] font-semibold text-slate-600">Bir ve tek</div>
              </div>
            </CueReveal>
            <CueReveal visible={sShow} progress={cueProgress(props, 'sıfatlarında', 0.42, 0.58, 0.5)}>
              <div className="rounded-2xl bg-white border-2 border-amber-500 px-4 py-4 text-center shadow-sm">
                <div className="text-[21px] font-black text-amber-800">Sıfatlarında</div>
                <div className="text-[18px] font-semibold text-slate-600">Eşsiz</div>
              </div>
            </CueReveal>
            <CueReveal visible={fShow} progress={cueProgress(props, 'fiillerinde', 0.54, 0.70, 0.5)}>
              <div className="rounded-2xl bg-white border-2 border-teal-600 px-4 py-4 text-center shadow-sm">
                <div className="text-[21px] font-black text-teal-800">Fiillerinde</div>
                <div className="text-[18px] font-semibold text-slate-600">Tek yaratıcı</div>
              </div>
            </CueReveal>
          </div>

          <CueReveal visible={wShow} progress={cueProgress(props, 'yalnızca O’na', 0.82, 0.96, 0.6)}>
            <div className="rounded-2xl bg-teal-600 text-white px-6 py-4 text-[21px] font-black text-center shadow-md">
              Kulluğu yalnızca O’na sunmak
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10: TEVHİT VE ŞİRK KARŞILAŞTIRMASI */
export function Scene10ShirkComparison(props: PreviewSceneProps) {
  const shirkShow = hasReachedCue(props, 'Şirk ise', 0.42);
  const shirkP = cueProgress(props, 'Şirk ise', 0.42, 0.68, 0.7);
  const backToTawhid = hasReachedCue(props, 'tevhit esasına dayanır', 0.78);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tevhit ve şirk arasındaki fark"
      eyebrow="Kavram Karşılaştırması"
      title="Tevhit ve şirk arasındaki fark"
      rightTag="Karşıt İki Anlayış"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-5 items-center">
        {/* Left: Tevhit */}
        <div
          className={`col-span-5 h-full rounded-3xl bg-white p-7 shadow-sm flex flex-col justify-center items-center text-center gap-5 border-4 ${
            backToTawhid ? 'border-emerald-600' : 'border-teal-600'
          }`}
        >
          <div className="w-24 h-24 rounded-full bg-teal-600 text-white flex items-center justify-center text-[36px] font-black shadow-md">
            1
          </div>
          <div className="text-[32px] font-black text-teal-950">Tevhit</div>
          <div className="text-[22px] font-bold text-slate-800 leading-snug">
            Allah’ın tek ve eşsiz olduğuna inanmak ve O’na hiçbir şeyi ortak koşmamaktır.
          </div>
          <div className="px-5 py-2 rounded-full bg-emerald-100 text-emerald-900 text-[19px] font-black">
            İslam’ın temel esası
          </div>
        </div>

        <div className="col-span-1 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white border-2 border-[#D6CCB8] flex items-center justify-center text-[24px] font-black text-slate-700 shadow-sm">
            ≠
          </div>
        </div>

        {/* Right: Şirk */}
        <SceneRevealMask progress={shirkShow ? Math.max(0.32, shirkP) : 0.3} mode="wipe-right" className="col-span-5 h-full">
          <div
            className="h-full rounded-3xl bg-white border-4 border-red-500 p-7 shadow-sm flex flex-col justify-center items-center text-center gap-5"
            style={{ opacity: shirkShow ? 1 : 0.3 }}
          >
            <div className="w-24 h-24 rounded-full bg-red-100 border-4 border-red-500 text-red-700 flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-14 h-14">
                <circle cx="24" cy="40" r="10" fill="#DC2626" />
                <circle cx="56" cy="24" r="10" fill="#DC2626" opacity="0.6" />
                <circle cx="56" cy="56" r="10" fill="#DC2626" opacity="0.6" />
                <line x1="34" y1="36" x2="46" y2="28" stroke="#DC2626" strokeWidth="3" strokeDasharray="4 4" />
                <line x1="34" y1="44" x2="46" y2="52" stroke="#DC2626" strokeWidth="3" strokeDasharray="4 4" />
              </svg>
            </div>
            <div className="text-[32px] font-black text-red-900">Şirk</div>
            <div className="text-[22px] font-bold text-slate-800 leading-snug">
              Allah’a ortak koşmak, başka varlıkları tanrı kabul etmek veya O’na denk tutmaktır.
            </div>
            <div className="px-5 py-2 rounded-full bg-red-100 text-red-900 text-[19px] font-black">
              Tevhidin karşıtı
            </div>
          </div>
        </SceneRevealMask>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 11: NAMAZIN BİREYSEL ETKİSİ */
export function Scene11Prayer(props: PreviewSceneProps) {
  const timesP = cueProgress(props, 'günde beş defa', 0.08, 0.34, 0.9);
  const evalShow = hasReachedCue(props, 'kendini değerlendirme', 0.44);
  const shieldShow = hasReachedCue(props, 'kötülüklerden uzaklaştırmaya', 0.72);
  const vakitler = ['Sabah', 'Öğle', 'İkindi', 'Akşam', 'Yatsı'];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Namazın bireysel etkisi"
      eyebrow="İbadet ve Birey"
      title="Namazın bireysel etkisi"
      rightTag="5 Vakit Bilinci"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-7">
        {/* 5 daily timeline markers */}
        <div className="rounded-3xl bg-white border-2 border-[#D6CCB8] px-8 py-7 shadow-sm">
          <div className="flex items-center gap-2 text-[19px] font-extrabold text-teal-800 mb-5">
            <Clock className="w-6 h-6" />
            Günde beş vakit zaman çizgisi
          </div>
          <div className="relative">
            <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-teal-600 rounded-full" style={{ width: `${Math.round(clamp01(0.2 + timesP * 0.8) * 100)}%` }} />
            </div>
            <div className="grid grid-cols-5 gap-3 mt-5">
              {vakitler.map((v, i) => {
                const active = i === 0 || timesP >= i * 0.2;
                return (
                  <div
                    key={v}
                    className={`rounded-2xl border-2 px-4 py-3 text-center ${
                      active ? 'bg-teal-50 border-teal-600 text-teal-950' : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <div className="text-[20px] font-black">{v}</div>
                    <div className="text-[18px] font-bold">{i + 1}. vakit</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <CueReveal visible={evalShow} progress={cueProgress(props, 'kendini değerlendirme', 0.44, 0.64, 0.6)}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-6 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-8 h-8" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Öz Değerlendirme</div>
                <div className="text-[19px] font-semibold text-slate-700">Davranışları gözden geçirme fırsatı verir.</div>
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={shieldShow} progress={cueProgress(props, 'kötülüklerden uzaklaştırmaya', 0.72, 0.90, 0.6)}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-6 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Sorumluluk Bilinci</div>
                <div className="text-[19px] font-semibold text-slate-700">Kötülüklerden uzaklaşmaya yardımcı olur.</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12: ORUÇ VE EMPATİ */
export function Scene12Fasting(props: PreviewSceneProps) {
  const ctrlShow = hasReachedCue(props, 'isteklerini kontrol etmeyi', 0.22);
  const discShow = hasReachedCue(props, 'nefis terbiyesine', 0.38);
  const otherShow = hasReachedCue(props, 'açlık yaşayan kişi', 0.56);
  const empShow = hasReachedCue(props, 'empati', 0.74);
  const shareP = cueProgress(props, 'yardımlaşma', 0.78, 0.96, 0.9);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Oruç, nefis terbiyesi ve empati"
      eyebrow="İbadet ve Empati"
      title="Oruç ve empati"
      rightTag="Sabır • Paylaşma"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        <div className="col-span-7 h-full rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm overflow-hidden">
          <svg viewBox="0 0 680 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Desk / Bench */}
            <rect x="70" y="310" width="540" height="20" rx="8" fill="#D6CCB8" />
            {/* Left Student */}
            <HumanFigureSvg x={210} y={248} scale={1.15} color="#0F766E" accent="#1E3A5F" />
            {/* Right Student appears when empathy arrives */}
            <g opacity={otherShow ? 1 : 0.22}>
              <HumanFigureSvg x={470} y={248} scale={1.15} color="#0284C7" accent="#1E3A5F" />
            </g>
            {/* Lunch box sliding from left student toward right student when sharing */}
            <g transform={`translate(${r2(lerp(275, 340, shareP))}, 270)`}>
              <rect x="-30" y="0" width="60" height="40" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="3.5" />
              <line x1="-30" y1="14" x2="30" y2="14" stroke="#B45309" strokeWidth="2.5" />
            </g>
            {/* Connection arc */}
            <path
              d="M 240 165 Q 340 95 440 165"
              fill="none"
              stroke="#059669"
              strokeWidth="4"
              strokeDasharray="8 6"
              opacity={empShow ? 1 : 0}
            />
            {empShow && (
              <g transform="translate(340, 108)">
                <rect x="-76" y="-22" width="152" height="40" rx="20" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
                <text x="0" y="5" textAnchor="middle" fill="#065F46" fontSize="20" fontWeight="900">
                  Empati Bağı
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-amber-500 p-5 shadow-sm">
            <div className="text-[22px] font-black text-slate-900">1. Sabır ve Öz Denetim</div>
            <div className="text-[19px] font-semibold text-slate-600 mt-1" style={{ opacity: ctrlShow ? 1 : 0.7 }}>
              İstekleri kontrol etmeyi öğretir.
            </div>
          </div>
          <CueReveal visible={discShow} progress={cueProgress(props, 'nefis terbiyesine', 0.38, 0.56, 0.6)}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-600 p-5 shadow-sm">
              <div className="text-[22px] font-black text-teal-950">2. Nefis Terbiyesi</div>
              <div className="text-[19px] font-semibold text-slate-700 mt-1">
                Kişinin kendi iradesini güçlendirir.
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={empShow} progress={cueProgress(props, 'empati', 0.74, 0.90, 0.6)}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-5 shadow-sm">
              <div className="text-[22px] font-black text-emerald-950">3. Empati ve Yardımlaşma</div>
              <div className="text-[19px] font-semibold text-slate-700 mt-1">
                İhtiyaç sahiplerinin durumunu anlamayı sağlar.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13: ZEKÂT VE YARDIMLAŞMA */
export function Scene13Zakat(props: PreviewSceneProps) {
  const arrowP = cueProgress(props, 'paylaşmaya', 0.38, 0.68, 1.0);
  const doneShow = hasReachedCue(props, 'yardımlaşmaya', 0.55);
  const balP = cueProgress(props, 'olumsuzlukların azaltılmasına', 0.68, 0.92, 0.9);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Zekâtın toplumsal etkisi"
      eyebrow="İbadet ve Dayanışma"
      title="Zekâtın toplumsal etkisi"
      rightTag="Paylaşma • Hak"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-[#D6CCB8] px-10 py-8 shadow-sm">
          <div className="grid grid-cols-3 items-center gap-6">
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-6 text-center">
              <div className="text-[22px] font-black text-amber-950">Mal Sahibi</div>
              <div className="text-[19px] font-semibold text-slate-700 mt-1">Paylaşılabilir imkân</div>
              <div className="mt-4 h-6 rounded-full bg-amber-200 overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: `${Math.round(lerp(100, 78, balP))}%` }} />
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <HandHeart className="w-12 h-12 text-teal-700" />
              <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-teal-600 rounded-full" style={{ width: `${Math.round(clamp01(arrowP) * 100)}%` }} />
              </div>
              <span className="text-[20px] font-black text-teal-900">Zekât (Hak)</span>
            </div>

            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-6 text-center">
              <div className="text-[22px] font-black text-emerald-950">İhtiyaç Sahibi</div>
              <div className="text-[19px] font-semibold text-slate-700 mt-1">Maldaki hakkı korunur</div>
              <div className="mt-4 h-6 rounded-full bg-emerald-200 overflow-hidden">
                <div className="h-full bg-emerald-600" style={{ width: `${Math.round(lerp(28, 62, balP))}%` }} />
              </div>
            </div>
          </div>
        </div>

        <CueReveal visible={doneShow} progress={cueProgress(props, 'yardımlaşmaya', 0.55, 0.78, 0.7)} className="flex justify-center">
          <div className="px-8 py-4 rounded-2xl bg-[#1E3A5F] text-white text-[22px] font-extrabold shadow-md">
            Ekonomik farklılıkların oluşturabileceği olumsuzlukları azaltmaya katkı sağlar.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14: HAC VE EŞİTLİK BİLİNCİ (Soyut ibadet alanı — Kâbe çizimi yok) */
export function Scene14Hajj(props: PreviewSceneProps) {
  const areaP = cueProgress(props, 'kutsal mekânları', 0.16, 0.40, 0.8);
  const peopleShow = hasReachedCue(props, 'farklı ülkelerden', 0.36);
  const gatherP = cueProgress(props, 'bir araya gelir', 0.52, 0.78, 1.0);
  const eqShow = hasReachedCue(props, 'eşitlik ve kardeşlik', 0.74);

  const colors = ['#0F766E', '#0284C7', '#B45309', '#1E3A5F', '#059669', '#6D28D9'];
  const count = 8;

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hac ve eşitlik bilinci"
      eyebrow="Ortak İbadet"
      title="Hac ve eşitlik bilinci"
      rightTag="Eşitlik • Kardeşlik"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        <div className="col-span-7 h-full rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm overflow-hidden">
          <CinematicCameraLayer progress={gatherP} preset="zoom-out" zoomFrom={1.06} zoomTo={1.0}>
            <svg viewBox="0 0 680 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              <circle cx="340" cy="230" r="190" fill="#F8F5EE" stroke="#D6CCB8" strokeWidth="2.5" strokeDasharray="8 8" opacity={Math.max(0.5, areaP)} />
              <circle cx="340" cy="230" r="138" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" opacity={Math.max(0.6, areaP)} />
              <circle cx="340" cy="230" r="76" fill="#CCFBF1" stroke="#0F766E" strokeWidth="4" />
              <text x="340" y="236" textAnchor="middle" fill="#115E59" fontSize="21" fontWeight="900">
                Ortak Alan
              </text>
              {/* Diverse figures gathering equally around the center */}
              {Array.from({ length: count }).map((_, i) => {
                const angle = (i / count) * Math.PI * 2;
                const radius = lerp(195, 118, gatherP);
                const x = Number((340 + Math.cos(angle) * radius).toFixed(2));
                const y = Number((230 + Math.sin(angle) * radius).toFixed(2));
                return (
                  <g key={i} opacity={peopleShow ? 1 : 0.85}>
                    <circle cx={x} cy={y} r="15" fill={colors[i % colors.length]} stroke="#FFFFFF" strokeWidth="3" />
                  </g>
                );
              })}
            </svg>
          </CinematicCameraLayer>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-[#0F766E] p-5 shadow-sm flex items-center gap-4">
            <Globe className="w-10 h-10 text-teal-700 shrink-0" />
            <div>
              <div className="text-[22px] font-black text-slate-900">Farklı Ülkelerden</div>
              <div className="text-[19px] font-semibold text-slate-600">Farklı sosyal çevrelerden insanlar bir araya gelir.</div>
            </div>
          </div>
          <CueReveal visible={eqShow} progress={cueProgress(props, 'eşitlik ve kardeşlik', 0.74, 0.94, 0.7)}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-6 shadow-sm">
              <div className="text-[24px] font-black text-emerald-950">Eşitlik ve Kardeşlik</div>
              <p className="text-[20px] font-semibold text-slate-700 mt-2 leading-snug">
                Benzer ibadetleri birlikte yerine getirmek eşitlik ve kardeşlik bilincini güçlendirir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15: İBADETLERİN TOPLUMSAL ETKİSİ */
export function Scene15WorshipEffects(props: PreviewSceneProps) {
  const careShow = hasReachedCue(props, 'davranışlarına daha fazla dikkat', 0.25);
  const famShow = hasReachedCue(props, 'ailesine', 0.56);
  const friShow = hasReachedCue(props, 'arkadaşlarına', 0.68);
  const goodShow = hasReachedCue(props, 'daha yararlı bir insan', 0.80);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İbadetlerin davranışlara ve topluma etkisi"
      eyebrow="Ahlaki Yansıma"
      title="İbadetler davranışlarımızı nasıl etkiler?"
      rightTag="Neden → Sonuç"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-5 items-center gap-3">
          <div className="rounded-3xl bg-white border-2 border-teal-600 p-6 text-center shadow-sm">
            <Heart className="w-11 h-11 text-teal-700 mx-auto mb-2" />
            <div className="text-[22px] font-black text-slate-900">İçten İbadet</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">Bilinçli yaklaşım</div>
          </div>

          <div className="text-center text-[34px] font-black text-teal-700">→</div>

          <CueReveal visible={careShow} progress={cueProgress(props, 'davranışlarına daha fazla dikkat', 0.25, 0.45, 0.6)}>
            <div className="rounded-3xl bg-amber-50 border-2 border-amber-500 p-6 text-center shadow-sm">
              <ShieldCheck className="w-11 h-11 text-amber-700 mx-auto mb-2" />
              <div className="text-[22px] font-black text-slate-900">Güzel Davranış</div>
              <div className="text-[18px] font-semibold text-slate-700 mt-1">Kötülükten uzak durur</div>
            </div>
          </CueReveal>

          <div className="text-center text-[34px] font-black text-teal-700">→</div>

          <CueReveal visible={goodShow} progress={cueProgress(props, 'daha yararlı bir insan', 0.80, 0.96, 0.6)}>
            <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-600 p-6 text-center shadow-sm">
              <HeartHandshake className="w-11 h-11 text-emerald-700 mx-auto mb-2" />
              <div className="text-[22px] font-black text-slate-900">Toplumsal Fayda</div>
              <div className="text-[18px] font-semibold text-slate-700 mt-1">Sorumlu birey</div>
            </div>
          </CueReveal>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <CueReveal visible={famShow} progress={cueProgress(props, 'ailesine', 0.56, 0.70, 0.5)}>
            <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] px-6 py-4 text-center text-[21px] font-black text-slate-900 shadow-sm">
              Ailesine karşı saygılı
            </div>
          </CueReveal>
          <CueReveal visible={friShow} progress={cueProgress(props, 'arkadaşlarına', 0.68, 0.80, 0.5)}>
            <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] px-6 py-4 text-center text-[21px] font-black text-slate-900 shadow-sm">
              Arkadaşlarına yardımcı
            </div>
          </CueReveal>
          <CueReveal visible={goodShow} progress={cueProgress(props, 'daha yararlı bir insan', 0.80, 0.96, 0.5)}>
            <div className="rounded-2xl bg-white border-2 border-emerald-500 px-6 py-4 text-center text-[21px] font-black text-emerald-900 shadow-sm">
              Çevresine yararlı
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
