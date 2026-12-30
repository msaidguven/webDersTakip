'use client';

import React from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  Coins,
  HandCoins,
  Handshake,
  Scale,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { CinematicCameraLayer, SceneRevealMask, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, r2 } from './shared';

/** SAHNE 23: HELAL KAZANÇ */
export function Scene23HalalEarnings(props: PreviewSceneProps) {
  const formulaShow = hasReachedCue(props, 'emek ve dürüstlük', 0.24);
  const tradeP = cueProgress(props, 'dürüst bir ticaret', 0.44, 0.72, 0.9);
  const halalShow = hasReachedCue(props, 'helal kazanca', 0.62);
  const checkShow = hasReachedCue(props, 'hile yapmadan', 0.78);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Helal kazanç nedir?"
      eyebrow="Ekonomik Hayat"
      title="Helal kazanç nedir?"
      rightTag="Emek + Dürüstlük"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-[#D6CCB8] px-10 py-8 shadow-sm">
          <div className="grid grid-cols-3 items-center gap-6">
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-6 text-center">
              <Store className="w-12 h-12 text-sky-700 mx-auto mb-2" />
              <div className="text-[22px] font-black text-slate-900">Satıcı</div>
              <div className="text-[19px] font-semibold text-slate-600">Ürünü eksiksiz sunar</div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${Math.round(clamp01(0.25 + tradeP * 0.75) * 100)}%` }} />
              </div>
              <div className="text-[20px] font-black text-emerald-800">Dürüst Alışveriş</div>
              <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.round(clamp01(0.25 + tradeP * 0.75) * 100)}%` }} />
              </div>
            </div>

            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-6 text-center">
              <Coins className="w-12 h-12 text-teal-700 mx-auto mb-2" />
              <div className="text-[22px] font-black text-slate-900">Alıcı</div>
              <div className="text-[19px] font-semibold text-slate-600">Karşılığını tam öder</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <CueReveal visible={formulaShow} progress={cueProgress(props, 'emek ve dürüstlük', 0.24, 0.44, 0.6)}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-4 text-center text-[23px] font-black text-amber-950">
              Helal Kazanç = Emek + Dürüstlük
            </div>
          </CueReveal>
          <CueReveal visible={halalShow || checkShow} progress={cueProgress(props, 'helal kazanca', 0.62, 0.85, 0.6)}>
            <div className="rounded-2xl bg-emerald-600 text-white px-6 py-4 text-center text-[21px] font-black flex items-center justify-center gap-2">
              <CheckCircle2 className="w-6 h-6" />
              Kul hakkına girmeden, hile yapmadan
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 24: EMEK VE DÜRÜST TİCARET */
export function Scene24Work(props: PreviewSceneProps) {
  const workShow = hasReachedCue(props, 'Çalışmak', 0.28);
  const prodShow = hasReachedCue(props, 'üretmek', 0.44);
  const promShow = hasReachedCue(props, 'sözleri tutmak', 0.66);
  const handShow = hasReachedCue(props, 'aldatmamak', 0.80);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Emeğin ve dürüst ticaretin değeri"
      eyebrow="Alın Teri"
      title="Emeğin değeri"
      rightTag="Emek • Üretim"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white border-2 border-sky-600 p-7 text-center shadow-sm flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <Briefcase className="w-9 h-9" />
            </div>
            <div className="text-[26px] font-black text-slate-900">Çalışmak</div>
            <p className="text-[20px] font-semibold text-slate-600" style={{ opacity: workShow ? 1 : 0.85 }}>
              Kişinin geçimini kendi çabasıyla sağlaması teşvik edilir.
            </p>
          </div>

          <CueReveal visible={prodShow} progress={cueProgress(props, 'üretmek', 0.44, 0.64, 0.6)}>
            <div className="h-full rounded-3xl bg-white border-2 border-teal-600 p-7 text-center shadow-sm flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <Store className="w-9 h-9" />
              </div>
              <div className="text-[26px] font-black text-slate-900">Üretmek</div>
              <p className="text-[20px] font-semibold text-slate-600">
                Topluma faydalı ürün ve hizmet ortaya koyar.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={promShow} progress={cueProgress(props, 'sözleri tutmak', 0.66, 0.86, 0.6)}>
            <div className="h-full rounded-3xl bg-white border-2 border-amber-500 p-7 text-center shadow-sm flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Handshake className="w-9 h-9" />
              </div>
              <div className="text-[26px] font-black text-slate-900">Sözde Durmak</div>
              <p className="text-[20px] font-semibold text-slate-600">
                Verilen sözü tutmak ve karşı tarafı aldatmamaktır.
              </p>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={handShow} progress={cueProgress(props, 'aldatmamak', 0.80, 0.96, 0.5)} className="flex justify-center">
          <div className="px-8 py-3 rounded-full bg-emerald-600 text-white text-[21px] font-black shadow-sm">
            Emek • Üretim • Dürüstlük
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 25: ÇALIŞANIN HAKKI */
export function Scene25WorkerRights(props: PreviewSceneProps) {
  const payP = cueProgress(props, 'zamanında alması', 0.42, 0.68, 0.9);
  const respShow = hasReachedCue(props, 'emeğe saygı', 0.74);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Çalışanın hakkı ve zamanında ödeme"
      eyebrow="İşçi Hakkı"
      title="Emeğin karşılığı zamanında ödenmeli"
      rightTag="Ücret Adaleti"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-[#D6CCB8] px-10 py-9 shadow-sm">
          <div className="grid grid-cols-5 items-center gap-4">
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-5 text-center">
              <Briefcase className="w-10 h-10 text-sky-700 mx-auto mb-2" />
              <div className="text-[21px] font-black text-slate-900">1. Emek</div>
              <div className="text-[18px] font-semibold text-slate-600">İş tamamlanır</div>
            </div>

            <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-teal-600" style={{ width: `${Math.round(clamp01(0.2 + payP * 0.8) * 100)}%` }} />
            </div>

            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-5 text-center">
              <Clock className="w-10 h-10 text-amber-700 mx-auto mb-2" />
              <div className="text-[21px] font-black text-slate-900">2. Zamanında</div>
              <div className="text-[18px] font-semibold text-slate-600">Geciktirilmeden</div>
            </div>

            <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-emerald-600" style={{ width: `${Math.round(clamp01(payP) * 100)}%` }} />
            </div>

            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-5 text-center">
              <HandCoins className="w-10 h-10 text-emerald-700 mx-auto mb-2" />
              <div className="text-[21px] font-black text-emerald-950">3. Ödeme</div>
              <div className="text-[18px] font-semibold text-emerald-900">Hak teslim edilir</div>
            </div>
          </div>
        </div>

        <CueReveal visible={respShow} progress={cueProgress(props, 'emeğe saygı', 0.74, 0.94, 0.6)} className="flex justify-center">
          <div className="px-8 py-4 rounded-2xl bg-[#1E3A5F] text-white text-[22px] font-black shadow-md">
            Çalışanın hakkını geciktirmemek, emeğe saygı ve adaletin gereğidir.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 26: BORÇLUYA KOLAYLIK (before-after) */
export function Scene26DebtorKindness(props: PreviewSceneProps) {
  const kindShow = hasReachedCue(props, 'anlayışlı davranmak', 0.42);
  const mercyShow = hasReachedCue(props, 'merhamet duygularını', 0.76);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Borçluya kolaylık gösterme"
      eyebrow="Merhamet ve Dayanışma"
      title="Zor durumda olana kolaylık göster"
      rightTag="Borçlu Hakkı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-5 items-center">
        <div className="col-span-5 h-full rounded-3xl bg-white border-4 border-red-400 p-7 shadow-sm flex flex-col justify-center gap-4">
          <div className="px-4 py-1.5 rounded-full bg-red-100 text-red-900 text-[18px] font-black self-start">
            Kaçınılması Gereken
          </div>
          <div className="text-[28px] font-black text-slate-900">Baskı ve Zorlama</div>
          <p className="text-[20px] font-semibold text-slate-700 leading-snug">
            Ödeme güçlüğü çeken kişiyi daha da sıkıştırmak güveni ve kardeşliği zedeler.
          </p>
        </div>

        <div className="col-span-1 text-center text-[36px] font-black text-teal-700">→</div>

        <SceneRevealMask progress={kindShow ? Math.max(0.35, cueProgress(props, 'anlayışlı davranmak', 0.42, 0.72, 0.7)) : 0.3} mode="wipe-right" className="col-span-5 h-full">
          <div
            className="h-full rounded-3xl bg-white border-4 border-emerald-600 p-7 shadow-sm flex flex-col justify-center gap-4"
            style={{ opacity: kindShow ? 1 : 0.3 }}
          >
            <div className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-black self-start">
              Tavsiye Edilen
            </div>
            <div className="text-[28px] font-black text-emerald-950">Anlayış ve Kolaylık</div>
            <p className="text-[20px] font-semibold text-slate-700 leading-snug">
              Darda kalan borçluya süre tanımak ve kolaylık göstermek merhameti güçlendirir.
            </p>
            {mercyShow && (
              <div className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-[19px] font-black text-center">
                Yardımlaşma ve merhamet artar.
              </div>
            )}
          </div>
        </SceneRevealMask>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 27: ÖLÇÜ VE TARTIDA DÜRÜSTLÜK (Gerçek terazi dönme animasyonu) */
export function Scene27HonestMeasurement(props: PreviewSceneProps) {
  const tiltP = cueProgress(props, 'eksik ürün', 0.14, 0.34, 0.8);
  const balP = cueProgress(props, 'gerçek miktarını verir', 0.50, 0.76, 1.0);
  const trustShow = hasReachedCue(props, 'güven oluşur', 0.70);

  const angleDeg = lerp(-14 * tiltP, 0, balP);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ölçü ve tartıda dürüstlük"
      eyebrow="Doğru Ölçü"
      title="Alışverişte dürüstlük"
      rightTag="Dengeli Terazi"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        <div className="col-span-7 h-full rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm overflow-hidden">
          <CinematicCameraLayer progress={balP} preset="zoom-in" zoomFrom={1.0} zoomTo={1.04}>
            <svg viewBox="0 0 680 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Base & Pillar */}
              <rect x="260" y="370" width="160" height="24" rx="8" fill="#1E3A5F" />
              <rect x="328" y="130" width="24" height="245" rx="6" fill="#475569" />
              {/* Rotating Balance Beam */}
              <g transform={`rotate(${r2(angleDeg)} 340 150)`}>
                <rect x="130" y="142" width="420" height="16" rx="8" fill={balP > 0.5 ? '#059669' : '#B45309'} />
                {/* Left Pan */}
                <line x1="165" y1="158" x2="135" y2="250" stroke="#64748B" strokeWidth="3" />
                <line x1="165" y1="158" x2="195" y2="250" stroke="#64748B" strokeWidth="3" />
                <path d="M 110 250 L 220 250 L 200 280 L 130 280 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
                <rect x="140" y="218" width="50" height="32" rx="6" fill="#0F766E" />
                {/* Right Pan */}
                <line x1="515" y1="158" x2="485" y2="250" stroke="#64748B" strokeWidth="3" />
                <line x1="515" y1="158" x2="545" y2="250" stroke="#64748B" strokeWidth="3" />
                <path d="M 460 250 L 570 250 L 550 280 L 480 280 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
                <rect
                  x="490"
                  y={r2(lerp(232, 218, balP))}
                  width="50"
                  height={r2(lerp(18, 32, balP))}
                  rx="6"
                  fill={balP > 0.5 ? '#0F766E' : '#DC2626'}
                />
              </g>
              <circle cx="340" cy="150" r="14" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="4" />
            </svg>
          </CinematicCameraLayer>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className={`rounded-2xl border-2 p-5 shadow-sm ${balP > 0.5 ? 'bg-slate-50 border-slate-300' : 'bg-red-50 border-red-400'}`}>
            <div className="text-[22px] font-black text-red-900">Eksik Tartı</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1">
              Karşı tarafın hakkını yemek demektir.
            </div>
          </div>

          <CueReveal visible={balP > 0.1 || trustShow} progress={Math.max(balP, trustShow ? 1 : 0)}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-5 shadow-sm">
              <div className="text-[22px] font-black text-emerald-950">Doğru Ölçü</div>
              <div className="text-[19px] font-semibold text-slate-700 mt-1">
                Alıcı ve satıcı arasında güven ve adalet oluşturur.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 28: HAKSIZ KAZANÇ YOLLARI (Ders notu sınırları içinde) */
export function Scene28UnlawfulEarnings(props: PreviewSceneProps) {
  const list = [
    { name: 'Hırsızlık', desc: 'Malı izinsiz almak', phrase: 'Hırsızlık', fb: 0.14 },
    { name: 'Gasp', desc: 'Malı zorla ele geçirmek', phrase: 'Gasp', fb: 0.26 },
    { name: 'Rüşvet', desc: 'Haksız çıkar vermek', phrase: 'Rüşvet', fb: 0.38 },
    { name: 'Kumar', desc: 'Şansa dayalı kazanç', phrase: 'Kumar', fb: 0.50 },
    { name: 'Faiz', desc: 'Dinen yasaklanan fazlalık uygulaması', phrase: 'Faiz', fb: 0.62 },
    { name: 'Karaborsacılık', desc: 'Yapay kıtlık oluşturmak', phrase: 'Karaborsacılık', fb: 0.74 },
    { name: 'Ölçü-Tartı Hilesi', desc: 'Eksik ürün vermek', phrase: 'Ölçü ve tartıda hile', fb: 0.86 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yasaklanan haksız kazanç yolları"
      eyebrow="Yasaklanan Kazançlar"
      title="Hangi kazanç yolları yasaktır?"
      rightTag="7 Yasaklı Yol"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-4">
        <div className="grid grid-cols-4 gap-3.5">
          {list.slice(0, 4).map((it, i) => {
            const show = i === 0 || hasReachedCue(props, it.phrase, it.fb);
            return (
              <CueReveal key={it.name} visible={show} progress={i === 0 ? 1 : cueProgress(props, it.phrase, it.fb, it.fb + 0.1, 0.45)}>
                <div className="h-full rounded-2xl bg-white border-2 border-red-400 p-4 shadow-sm flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[20px] font-black text-red-700">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    {it.name}
                  </div>
                  <div className="text-[18px] font-semibold text-slate-700">{it.desc}</div>
                </div>
              </CueReveal>
            );
          })}
        </div>
        <div className="grid grid-cols-3 gap-3.5">
          {list.slice(4).map((it) => {
            const show = hasReachedCue(props, it.phrase, it.fb);
            return (
              <CueReveal key={it.name} visible={show} progress={cueProgress(props, it.phrase, it.fb, it.fb + 0.1, 0.45)}>
                <div className="h-full rounded-2xl bg-white border-2 border-red-400 p-4 shadow-sm flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[20px] font-black text-red-700">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    {it.name}
                  </div>
                  <div className="text-[18px] font-semibold text-slate-700">{it.desc}</div>
                </div>
              </CueReveal>
            );
          })}
        </div>
        <div className="flex justify-center mt-1">
          <div className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#1E3A5F] text-white text-[19px] font-extrabold">
            <Scale className="w-5 h-5" />
            Ortak nokta: Başkasının hakkını ihlal etmek
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 29: KUL HAKKI VE MÜFLİS (Hadis bağlamı sınırları içinde) */
export function Scene29BankruptcyAfterlife(props: PreviewSceneProps) {
  const warnShow = hasReachedCue(props, 'başka insanların hakkını', 0.24);
  const muflisShow = hasReachedCue(props, 'müflis olarak tanımlanır', 0.62);
  const endShow = hasReachedCue(props, 'haklarına da saygı', 0.80);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Müflis kavramı ve kul hakkı"
      eyebrow="Kul Hakkı Sorumluluğu"
      title="Müflis kimdir?"
      rightTag="Hadis Bağlamı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white border-2 border-teal-600 p-7 shadow-sm flex flex-col gap-3">
            <div className="text-[22px] font-black text-teal-900">İbadet Sevapları</div>
            <p className="text-[20px] font-semibold text-slate-700">
              İnsanın yerine getirdiği namaz, oruç ve diğer ibadetler bulunabilir.
            </p>
          </div>
          <CueReveal visible={warnShow} progress={cueProgress(props, 'başka insanların hakkını', 0.24, 0.48, 0.6)}>
            <div className="h-full rounded-3xl bg-red-50 border-2 border-red-500 p-7 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-red-900">Kul Hakkı İhlali</div>
              <p className="text-[20px] font-semibold text-slate-700">
                Başkasının hakkını yemek ahirette ciddi bir sorumluluk doğurur.
              </p>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={muflisShow} progress={cueProgress(props, 'müflis olarak tanımlanır', 0.62, 0.82, 0.6)}>
          <div className="rounded-3xl bg-amber-50 border-2 border-amber-500 px-8 py-6 shadow-sm text-center">
            <div className="text-[28px] font-black text-amber-950">Müflis</div>
            <p className="text-[21px] font-bold text-slate-800 mt-1">
              Hadis-i şerifte, ibadet sevapları olmasına rağmen kul hakları nedeniyle ahirette hüsrana uğrayan kişi olarak tanımlanır.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={endShow} progress={cueProgress(props, 'haklarına da saygı', 0.80, 0.96, 0.6)} className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-teal-600 text-white text-[20px] font-black">
            <ShieldCheck className="w-6 h-6" />
            İbadetle birlikte kul hakkına saygı göstermek gerekir.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 30: ADALET VE TOPLUMSAL GÜVEN */
export function Scene30SocialTrust(props: PreviewSceneProps) {
  const p1 = hasReachedCue(props, 'Alışverişte dürüstlük', 0.22);
  const p2 = hasReachedCue(props, 'iş hayatında adalet', 0.36);
  const p3 = hasReachedCue(props, 'sosyal ilişkilerde güven', 0.48);
  const bridgeShow = hasReachedCue(props, 'haklarının korunacağını', 0.64);
  const peaceShow = hasReachedCue(props, 'toplumsal huzur artar', 0.82);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Adalet ve toplumsal güven"
      eyebrow="Toplumsal Sonuç"
      title="Dürüstlük topluma ne kazandırır?"
      rightTag="Güven Köprüsü"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        <CueReveal visible={bridgeShow || peaceShow} progress={cueProgress(props, 'haklarının korunacağını', 0.64, 0.86, 0.7)}>
          <div className="rounded-2xl bg-[#1E3A5F] text-white px-8 py-5 text-center text-[26px] font-black shadow-md">
            Adalet + Dürüstlük = Toplumsal Güven ve Huzur
          </div>
        </CueReveal>

        <div className="grid grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white border-4 border-sky-500 p-6 text-center shadow-sm" style={{ opacity: p1 ? 1 : 0.9 }}>
            <Store className="w-12 h-12 text-sky-700 mx-auto mb-2" />
            <div className="text-[22px] font-black text-slate-900">Alışverişte Dürüstlük</div>
            <div className="text-[19px] font-semibold text-slate-600 mt-1">Alıcı ve satıcı birbirine güvenir.</div>
          </div>

          <CueReveal visible={p2} progress={cueProgress(props, 'iş hayatında adalet', 0.36, 0.56, 0.6)}>
            <div className="h-full rounded-3xl bg-white border-4 border-amber-500 p-6 text-center shadow-sm">
              <Scale className="w-12 h-12 text-amber-700 mx-auto mb-2" />
              <div className="text-[22px] font-black text-slate-900">İş Hayatında Adalet</div>
              <div className="text-[19px] font-semibold text-slate-600 mt-1">Emeğin karşılığı korunur.</div>
            </div>
          </CueReveal>

          <CueReveal visible={p3} progress={cueProgress(props, 'sosyal ilişkilerde güven', 0.48, 0.68, 0.6)}>
            <div className="h-full rounded-3xl bg-white border-4 border-emerald-600 p-6 text-center shadow-sm">
              <ShieldCheck className="w-12 h-12 text-emerald-700 mx-auto mb-2" />
              <div className="text-[22px] font-black text-slate-900">İlişkilerde Güven</div>
              <div className="text-[19px] font-semibold text-slate-600 mt-1">Günlük yaşam kolaylaşır.</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
