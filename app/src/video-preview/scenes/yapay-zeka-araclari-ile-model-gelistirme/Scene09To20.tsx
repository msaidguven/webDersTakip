'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  RefreshCw,
  ShieldAlert,
  Tag,
  XCircle,
} from 'lucide-react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSETS, CueReveal, ModelStage, PhotoCard, r2 } from './shared';

/** SAHNE 09 – Model geliştirme döngüsü */
export function Scene09DevelopmentOverview(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'önce veri toplanır', 0.24);
  const s2 = hasReachedCue(props, 'etiketlenir', 0.38);
  const s3 = hasReachedCue(props, 'model eğitilir', 0.5);
  const s4 = hasReachedCue(props, 'test yapılır', 0.65);
  const s5 = hasReachedCue(props, 'iyileştirilir', 0.82);

  const steps = [
    { id: 'collect', label: '1. Veri Toplama', active: s1, color: '#0284C7', bg: '#E0F2FE' },
    { id: 'label', label: '2. Etiketleme', active: s2, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'train', label: '3. Model Eğitimi', active: s3, color: '#0D9488', bg: '#CCFBF1' },
    { id: 'test', label: '4. Model Testi', active: s4, color: '#059669', bg: '#ECFDF5' },
    { id: 'improve', label: '5. İyileştirme', active: s5, color: '#D97706', bg: '#FEF3C7' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Model Geliştirme Süreci" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Model Geliştirme Döngüsü</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Model Geliştirme Süreci"
      title="Model Geliştirme Süreci"
      rightTag="5 Temel Aşama"
      caption="Topla → Etiketle → Eğit → Test Et → İyileştir"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-5 gap-4">
          {steps.map((st, idx) => (
            <div
              key={st.id}
              className="rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col items-center text-center gap-3"
              style={{
                borderColor: st.active ? st.color : '#CBD5E1',
                opacity: idx === 0 || st.active ? 1 : 0.35,
                transform: `translateY(${st.active ? 0 : 8}px)`,
                transition: 'all 320ms ease',
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-[20px] font-black"
                style={{ backgroundColor: st.bg, color: st.color }}
              >
                {idx + 1}
              </div>
              <div className="text-[18px] font-black text-slate-900 leading-tight">{st.label}</div>
            </div>
          ))}
        </div>

        {/* Return loop arrow */}
        <CueReveal visible={s5}>
          <div className="mx-auto px-6 py-3 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center gap-3 text-amber-950 font-extrabold text-[17px]">
            <RefreshCw className="w-5 h-5 text-amber-700" />
            <span>5. Aşamadan sonra gerekirse 1. Aşamaya dönülerek döngü sürdürülür</span>
          </div>
        </CueReveal>
      </div>
    </ModelStage>
  );
}

/** SAHNE 10 – Veri toplama */
export function Scene10DataCollection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const p1 = hasReachedCue(props, 'plastik şişe', 0.34);
  const p2 = hasReachedCue(props, 'cam şişe', 0.48);
  const p3 = hasReachedCue(props, 'kâğıt', 0.6);
  const p4 = hasReachedCue(props, 'organik atık', 0.72);
  const poolHit = hasReachedCue(props, 'veri seti oluşur', 0.84);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="İlk Adım: Veri Toplama" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">İlk Adım: Veri Toplama</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="İlk Adım: Veri Toplama"
      title="İlk Adım: Veri Toplama"
      rightTag="1. Aşama"
      caption="Veri toplama = Örnekleri bir araya getirme"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 flex-1 min-h-0">
          <PhotoCard
            src={ASSETS.petSise}
            alt="Plastik şişe"
            title="Plastik Şişe"
            badgeText={p1 ? 'Eklendi' : 'Örnek'}
            imgHeightClass="h-[200px]"
          />
          <CueReveal visible={p2} className="h-full min-h-0">
            <PhotoCard
              src={ASSETS.camSise}
              alt="Cam şişe"
              title="Cam Şişe"
              badgeText="Eklendi"
              badgeTone="emerald"
              imgHeightClass="h-[200px]"
              className="h-full"
            />
          </CueReveal>
          <CueReveal visible={p3} className="h-full min-h-0">
            <PhotoCard
              src={ASSETS.kagitAtigi}
              alt="Kâğıt atık"
              title="Kâğıt Atık"
              badgeText="Eklendi"
              badgeTone="amber"
              imgHeightClass="h-[200px]"
              className="h-full"
            />
          </CueReveal>
          <CueReveal visible={p4} className="h-full min-h-0">
            <PhotoCard
              src={ASSETS.organikAtik}
              alt="Organik atık"
              title="Organik Atık"
              badgeText="Eklendi"
              badgeTone="slate"
              imgHeightClass="h-[200px]"
              className="h-full"
            />
          </CueReveal>
        </div>

        <CueReveal visible={poolHit} className="shrink-0">
          <div className="px-6 py-3 rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center gap-3 text-sky-950 font-black text-[18px]">
            <Database className="w-6 h-6 text-sky-700" />
            <span>Toplanan Tüm Örnekler → Eğitim Veri Seti</span>
          </div>
        </CueReveal>
      </div>
    </ModelStage>
  );
}

/** SAHNE 11 – Veri çeşitliliği */
export function Scene11DataDiversity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const angleHit = hasReachedCue(props, 'farklı açılardan', 0.48);
  const lightHit = hasReachedCue(props, 'farklı ışıklarda', 0.62);
  const sizeHit = hasReachedCue(props, 'farklı boyutlarda', 0.76);

  const views = [
    { id: 'front', label: 'Önden Açı', active: true, transform: 'scale(1)', filter: 'none' },
    { id: 'side', label: 'Yandan Perspektif', active: angleHit, transform: 'rotate(12deg) scale(0.95)', filter: 'none' },
    { id: 'light', label: 'Farklı Işık Koşulu', active: lightHit, transform: 'scale(1)', filter: 'brightness(1.18) contrast(1.08)' },
    { id: 'zoom', label: 'Farklı Uzaklık / Boyut', active: sizeHit, transform: 'scale(0.76)', filter: 'none' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Veri Çeşitliliği" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Veri Çeşitliliği</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Çeşitli Veriler Neden Önemlidir?"
      title="Çeşitli Veriler Neden Önemlidir?"
      rightTag="Veri Kalitesi"
      caption="Farklı açı + Işık + Boyut"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 items-stretch min-h-0 overflow-hidden">
        {views.map((v, idx) => (
          <div
            key={v.id}
            className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-4 flex flex-col"
            style={{
              opacity: idx === 0 || v.active ? 1 : 0.3,
              transition: 'opacity 300ms ease',
            }}
          >
            <div className="text-[16px] font-black text-slate-900 mb-2 shrink-0">{v.label}</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-2">
              <img
                src={ASSETS.petSise}
                alt={v.label}
                className="w-full h-full object-contain rounded-lg transition-transform duration-500"
                style={{ transform: v.transform, filter: v.filter }}
              />
            </div>
          </div>
        ))}
      </div>
    </ModelStage>
  );
}

/** SAHNE 12 – Dengeli veri seti */
export function Scene12BalancedDataset(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const imbalancedHit = hasReachedCue(props, 'yüz plastik şişe', 0.25);
  const fixHit = hasReachedCue(props, 'dengesizlik', 0.62);
  const balanceT = easeOutCubic(cueProgress(props, 'dengesizlik', 0.6, 0.92, 1.4));
  const camCount = Math.round(lerp(2, 95, balanceT));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Dengeli Veri Seti" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Veriler Dengeli Olmalı</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Veriler Dengeli Olmalı"
      title="Veriler Dengeli Olmalı"
      rightTag="Sınıf Dengesi"
      caption="Çeşitlilik kadar denge de önemlidir."
    >
      <div className="absolute top-[134px] left-[64px] right-[64px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Plastic bar */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-6 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-200 p-1 shrink-0">
              <img src={ASSETS.petSise} alt="Plastik" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Plastik Sınıfı</div>
              <div className="text-[16px] font-bold text-sky-700">100 Fotoğraf</div>
            </div>
          </div>
          <div className="w-full h-8 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
            <div className="h-full bg-sky-500 rounded-full" style={{ width: '96%' }} />
          </div>
        </div>

        {/* Glass bar (grows from 2 to 95) */}
        <div
          className="col-span-6 rounded-2xl bg-white border-2 shadow-sm p-6 flex flex-col gap-4"
          style={{ borderColor: fixHit ? '#059669' : '#E11D48' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-200 p-1 shrink-0">
              <img src={ASSETS.camSise} alt="Cam" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Cam Sınıfı</div>
              <div
                className="text-[16px] font-bold"
                style={{ color: fixHit ? '#047857' : '#BE123C' }}
              >
                {imbalancedHit ? `${camCount} Fotoğraf` : '2 Fotoğraf'}
              </div>
            </div>
          </div>
          <div className="w-full h-8 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
            <div
              className="h-full rounded-full transition-colors"
              style={{
                width: `${r2(Math.max(4, camCount))}%`,
                backgroundColor: fixHit ? '#059669' : '#E11D48',
              }}
            />
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 13 – Veri etiketleme */
export function Scene13DataLabeling(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const catHit = hasReachedCue(props, 'kedi fotoğrafını kedi', 0.34);
  const dogHit = hasReachedCue(props, 'köpek fotoğrafını köpek', 0.52);
  const defHit = hasReachedCue(props, 'veri etiketleme denir', 0.72);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Veri Etiketleme" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Verilere Doğru İsimleri Ver</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Verilere Doğru İsimleri Ver"
      title="Verilere Doğru İsimleri Ver"
      rightTag="2. Aşama: Etiketleme"
      caption="Her veri doğru sınıfa atanmalı."
    >
      <div className="absolute top-[134px] left-[72px] right-[72px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-8 items-stretch min-h-0 overflow-hidden">
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[20px] font-black text-slate-900">Örnek 1</span>
            <CueReveal visible={catHit}>
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-sky-600 text-white text-[16px] font-black">
                <Tag className="w-4 h-4" /> KEDİ
              </span>
            </CueReveal>
          </div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.kedi} alt="Kedi fotoğrafı" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-[15px] font-bold text-slate-600 text-center shrink-0">
            {defHit ? 'Sınıf: KEDİ olarak etiketlendi' : 'Fotoğraf sınıfa atanıyor'}
          </div>
        </div>

        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[20px] font-black text-slate-900">Örnek 2</span>
            <CueReveal visible={dogHit}>
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-emerald-600 text-white text-[16px] font-black">
                <Tag className="w-4 h-4" /> KÖPEK
              </span>
            </CueReveal>
          </div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.kopek} alt="Köpek fotoğrafı" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-[15px] font-bold text-slate-600 text-center shrink-0">
            {defHit ? 'Sınıf: KÖPEK olarak etiketlendi' : 'Fotoğraf sınıfa atanıyor'}
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 14 – Yanlış etiketin etkisi (before-after) */
export function Scene14IncorrectLabel(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const wrongHit = hasReachedCue(props, 'yanlışlıkla kedi etiketi', 0.34);
  const failHit = hasReachedCue(props, 'kedi olarak sınıflandırabilir', 0.68);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Yanlış Etiket, Yanlış Öğrenme" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-rose-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Yanlış Etiket = Yanlış Öğrenme</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Yanlış Etiket, Yanlış Öğrenme"
      title="Yanlış Etiket, Yanlış Öğrenme"
      rightTag="Hata Analizi"
      caption="Yanlış etiket = Yanlış öğrenme"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-rose-300 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[19px] font-black text-slate-900">Eğitimde Hatalı Etiket</span>
            <span
              className="px-3 py-1 rounded-full text-[14px] font-black"
              style={{
                backgroundColor: wrongHit ? '#FFE4E6' : '#F1F5F9',
                color: wrongHit ? '#9F1239' : '#334155',
              }}
            >
              {wrongHit ? 'Etiket: KEDİ (Yanlış!)' : 'Köpek Fotoğrafı'}
            </span>
          </div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.kopek} alt="Köpek" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-[15px] font-bold text-rose-800 text-center shrink-0">
            Köpek fotoğrafına yanlışlıkla KEDİ etiketi verildi
          </div>
        </div>

        <div
          className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-center gap-4"
          style={{
            borderColor: failHit ? '#E11D48' : '#CBD5E1',
            opacity: failHit ? 1 : 0.35,
            transition: 'opacity 300ms ease',
          }}
        >
          <div className="flex items-center gap-3 text-rose-800">
            <AlertTriangle className="w-8 h-8 shrink-0" />
            <span className="text-[22px] font-black">Test Sonucu: Yanlış Tahmin!</span>
          </div>
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-[17px] font-bold text-rose-950">
            Model yeni bir köpek gördüğünde onu <span className="underline">KEDİ</span> olarak tahmin eder.
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[16px] font-bold text-emerald-950 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>Çözüm: Etiketi “KÖPEK” olarak düzelt!</span>
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 15 – Model eğitimi */
export function Scene15ModelTraining(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const algHit = hasReachedCue(props, 'algoritması', 0.32);
  const sepHit = hasReachedCue(props, 'ayırmayı öğrenir', 0.7);
  const barT = easeOutCubic(cueProgress(props, 'algoritması', 0.28, 0.9, 2.0));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Model Nasıl Eğitilir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Model Eğitimi</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Model Nasıl Eğitilir?"
      title="Model Nasıl Eğitilir?"
      rightTag="3. Aşama: Eğitim"
      caption="Etiketli verilerle öğrenme"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-center min-h-0 overflow-hidden">
        <div className="col-span-4 flex flex-col gap-3 min-h-0">
          <PhotoCard src={ASSETS.kedi} alt="Kedi" title="Etiket: KEDİ" badgeText="Hazır" imgHeightClass="h-[115px]" />
          <PhotoCard src={ASSETS.kopek} alt="Köpek" title="Etiket: KÖPEK" badgeText="Hazır" badgeTone="emerald" imgHeightClass="h-[115px]" />
        </div>

        <div className="col-span-4 rounded-2xl bg-white border-2 border-sky-300 shadow-md p-6 text-center flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-sky-100 flex items-center justify-center">
            <Cpu className="w-9 h-9 text-sky-700" />
          </div>
          <div className="text-[21px] font-black text-slate-900">Yapay Zekâ Algoritması</div>
          <div className="text-[15px] font-semibold text-slate-600">
            {algHit ? 'Özellikler ve örüntüler keşfediliyor...' : 'Eğitim başlatılıyor'}
          </div>
          <div className="w-full h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden mt-1">
            <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(lerp(12, 100, barT))}%` }} />
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-3">
          <CueReveal visible={sepHit}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm">
              <div className="text-[20px] font-black text-emerald-950">Eğitim Tamamlandı</div>
              <div className="mt-1 text-[15px] font-semibold text-emerald-900">
                Model kedi ve köpek sınıflarını birbirinden ayırmayı öğrendi.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 16 – Model testi */
export function Scene16ModelTesting(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const newImgHit = hasReachedCue(props, 'yeni fotoğrafları', 0.34);
  const predHit = hasReachedCue(props, 'doğru sınıflandırabiliyorsa', 0.66);
  const scanT = easeInOutCubic(cueProgress(props, 'yeni fotoğrafları', 0.3, 0.72, 1.2));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Öğrendiğini Test Et" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Model Testi</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Öğrendiğini Test Et"
      title="Öğrendiğini Test Et"
      rightTag="4. Aşama: Test"
      caption="Test = Daha önce görülmemiş veri"
    >
      <div className="absolute top-[134px] left-[64px] right-[64px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 h-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[18px] font-black text-slate-900">Yeni Test Fotoğrafı</span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[12px] font-extrabold">
              İlk Kez Görüyor
            </span>
          </div>
          <div className="relative flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden p-2 flex items-center justify-center">
            <img src={ASSETS.kedi} alt="Yeni kedi fotoğrafı" className="w-full h-full object-contain rounded-lg" />
            {newImgHit && (
              <div
                className="absolute left-2 right-2 h-1 bg-emerald-500 shadow"
                style={{ top: `${r2(lerp(15, 85, scanT))}%` }}
              />
            )}
          </div>
        </div>

        <div className="col-span-2 flex justify-center">
          <ArrowRight className="w-10 h-10 text-sky-600" />
        </div>

        <div className="col-span-5 flex flex-col gap-4">
          <CueReveal visible={predHit}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-md text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <div className="mt-2 text-[26px] font-black text-slate-900">Tahmin: KEDİ</div>
              <div className="mt-1 text-[16px] font-bold text-emerald-900">
                Model daha önce görmediği örnekte de başarılı!
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 17 – Eğitim ve test verisi farkı */
export function Scene17TrainingTestComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const testHit = hasReachedCue(props, 'test verisi ise', 0.34);
  const warnHit = hasReachedCue(props, 'doğru değildir', 0.65);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Eğitim Verisi ve Test Verisi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Eğitim = Öğrenme • Test = Ölçme</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Eğitim Verisi ve Test Verisi"
      title="Eğitim Verisi ve Test Verisi"
      rightTag="Karşılaştırma"
      caption="Eğitim = Öğrenme  |  Test = Ölçme"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-4 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="text-[22px] font-black text-sky-900">Eğitim Verisi</div>
            <div className="text-[15px] font-semibold text-slate-600 mt-1">
              Modelin öğrenmesi için başlangıçta gösterilen örnekler
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 my-2">
            <div className="h-[140px] rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
              <img src={ASSETS.petSise} alt="Eğitim 1" className="w-full h-full object-contain" />
            </div>
            <div className="h-[140px] rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
              <img src={ASSETS.camSise} alt="Eğitim 2" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="px-3 py-2 rounded-xl bg-sky-50 text-sky-900 text-[15px] font-black text-center">
            Amaç: Öğrenme
          </div>
        </div>

        <div className="col-span-1 flex flex-col items-center justify-center">
          <div className="w-1.5 flex-1 bg-rose-300 rounded-full" />
          <div className="my-2 px-2 py-1 rounded-lg bg-rose-100 text-rose-900 text-[12px] font-black text-center">
            AYIR
          </div>
          <div className="w-1.5 flex-1 bg-rose-300 rounded-full" />
        </div>

        <div
          className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 shadow-sm p-5 flex flex-col justify-between"
          style={{ opacity: testHit ? 1 : 0.35, transition: 'opacity 300ms ease' }}
        >
          <div>
            <div className="text-[22px] font-black text-emerald-900">Test Verisi</div>
            <div className="text-[15px] font-semibold text-slate-600 mt-1">
              Başarıyı ölçmek için kullanılan daha önce görülmemiş örnekler
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 my-2">
            <div className="h-[140px] rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
              <img src={ASSETS.kagitAtigi} alt="Test 1" className="w-full h-full object-contain" />
            </div>
            <div className="h-[140px] rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
              <img src={ASSETS.organikAtik} alt="Test 2" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="px-3 py-2 rounded-xl bg-emerald-50 text-emerald-900 text-[15px] font-black text-center">
            {warnHit ? 'Aynı fotoğrafı kullanma!' : 'Amaç: Ölçme'}
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 18 – Gürültü etkisi */
export function Scene18DataNoise(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const noiseHit = hasReachedCue(props, 'eksik, bozuk', 0.34);
  const termHit = hasReachedCue(props, 'gürültü denir', 0.72);
  const zoomT = easeOutCubic(cueProgress(props, 'gürültü denir', 0.65, 0.95, 1.0));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Hatalı Verilerin Etkisi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-rose-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Gürültü = Hatalı Veri</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Hatalı Verilerin Etkisi"
      title="Hatalı Verilerin Etkisi"
      rightTag="Veri Kalitesi"
      caption="Gürültü = Hatalı veya bozuk veri"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 h-full min-h-0">
          <PhotoCard
            src={ASSETS.kedi}
            alt="Doğru etiketli kedi"
            title="Doğru Veri: KEDİ"
            badgeText="Temiz"
            badgeTone="emerald"
            imgHeightClass="h-[220px]"
          />
          <div
            className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-rose-400 shadow-md p-3 flex flex-col"
            style={{ transform: `scale(${r2(lerp(1, 1.04, zoomT))})` }}
          >
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="text-[16px] font-black text-rose-900">Hatalı Veri</span>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[12px] font-black">
                Etiket: KEDİ!
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-rose-50/50 border border-rose-200 p-1.5 flex items-center justify-center">
              <img src={ASSETS.kopek} alt="Yanlış etiketli köpek" className="w-full h-full object-contain rounded-lg" />
            </div>
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-4">
          <CueReveal visible={noiseHit}>
            <div className="rounded-2xl bg-white border-2 border-rose-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-rose-700 font-black text-[19px]">
                <ShieldAlert className="w-6 h-6" />
                <span>Eksik, Bozuk veya Yanlış Veri</span>
              </div>
              <p className="mt-2 text-[16px] font-semibold text-slate-700">
                Modele yanlış bilgiler öğreterek kararlarını olumsuz etkiler.
              </p>
            </div>
          </CueReveal>
          <CueReveal visible={termHit}>
            <div className="rounded-2xl bg-rose-600 text-white p-5 shadow-md text-center">
              <div className="text-[24px] font-black">Kavram: GÜRÜLTÜ</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 19 – Doğruluk oranı */
export function Scene19AccuracyCalculation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'doğru tahmin sayısının', fallbackProgress: 0.25 },
    { phrase: 'yirmi tahminden on altısı', fallbackProgress: 0.62 },
  ]);
  const fillT = easeOutCubic(cueProgress(props, 'yirmi tahminden on altısı', 0.58, 0.92, 1.3));
  const litCount = Math.round(lerp(0, 16, fillT));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Doğruluk Oranı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">16 ÷ 20 × 100 = %80</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Modelin Başarısını Hesapla"
      title="Modelin Başarısını Hesapla"
      rightTag="Doğruluk Oranı"
      caption="Doğru tahmin / Toplam tahmin × 100"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* 20 prediction tiles */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-slate-200 shadow-sm p-5">
          <div className="text-[18px] font-black text-slate-900 mb-3">20 Test Tahmini</div>
          <div className="grid grid-cols-5 gap-2.5">
            {Array.from({ length: 20 }).map((_, idx) => {
              const isCorrect = idx < 16;
              const active = idx < litCount || (!isCorrect && stage >= 2);
              return (
                <div
                  key={idx}
                  className="h-12 rounded-xl border-2 flex items-center justify-center font-black text-[14px]"
                  style={{
                    backgroundColor: !active ? '#F8FAFC' : isCorrect ? '#ECFDF5' : '#FFF1F2',
                    borderColor: !active ? '#CBD5E1' : isCorrect ? '#059669' : '#E11D48',
                    color: !active ? '#64748B' : isCorrect ? '#047857' : '#BE123C',
                  }}
                >
                  {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step-by-step calculation */}
        <div className="col-span-6 flex flex-col gap-4">
          <CueReveal visible={stage >= 1}>
            <div className="rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm">
              <div className="text-[17px] font-bold text-slate-600">Formül</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                (Doğru Tahmin ÷ Toplam Tahmin) × 100
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={stage >= 2}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-md text-center">
              <div className="text-[24px] font-black text-slate-900">16 ÷ 20 × 100</div>
              <div className="mt-2 text-[42px] font-black text-emerald-700">= %80</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 20 – İyileştirme döngüsü */
export function Scene20ModelImprovement(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'hatanın nedenini', fallbackProgress: 0.28 },
    { phrase: 'yeniden eğitiriz', fallbackProgress: 0.56 },
    { phrase: 'tekrar test yaparız', fallbackProgress: 0.78 },
  ]);

  const nodes = [
    { id: 'err', label: '1. Hatayı Bul', sub: 'Yanlış tahmini incele', active: stage >= 0, color: '#E11D48', bg: '#FFF1F2' },
    { id: 'fix', label: '2. Veriyi Düzelt', sub: 'Eksik ekle, etiket düzelt', active: stage >= 1, color: '#D97706', bg: '#FEF3C7' },
    { id: 'retrain', label: '3. Yeniden Eğit', sub: 'Modeli güncelle', active: stage >= 2, color: '#0284C7', bg: '#E0F2FE' },
    { id: 'retest', label: '4. Tekrar Test Et', sub: 'Doğru tahmini gör', active: stage >= 3, color: '#059669', bg: '#ECFDF5' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Hataları Bul ve İyileştir" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Test → Düzelt → Yeniden Eğit</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Hataları Bul ve İyileştir"
      title="Hataları Bul ve İyileştir"
      rightTag="5. Aşama: İyileştirme"
      caption="Test et → Hataları düzelt → Yeniden eğit"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-4 gap-4 items-center">
        {nodes.map((n, idx) => (
          <div
            key={n.id}
            className="rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col gap-3"
            style={{
              borderColor: n.active ? n.color : '#CBD5E1',
              opacity: idx === 0 || n.active ? 1 : 0.3,
              transition: 'all 300ms ease',
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-[18px]"
              style={{ backgroundColor: n.bg, color: n.color }}
            >
              {idx + 1}
            </div>
            <div className="text-[20px] font-black text-slate-900">{n.label}</div>
            <div className="text-[15px] font-semibold text-slate-600">{n.sub}</div>
          </div>
        ))}
      </div>
    </ModelStage>
  );
}
