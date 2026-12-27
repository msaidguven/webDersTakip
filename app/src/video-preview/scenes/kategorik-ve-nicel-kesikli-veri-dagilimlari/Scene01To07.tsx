'use client';

import React from 'react';
import {
  BookOpen,
  Car,
  CheckCircle2,
  Eye,
  FileText,
  Hash,
  Layers,
  Tag,
  Users,
  XCircle,
  Bus,
} from 'lucide-react';
import {
  cueProgress,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, MAT_COLORS, MatematikStage, useMatSfx } from './shared';

// =====================================================================
// SAHNE 01 – Aynı sınıfta farklı cevaplar
// =====================================================================
export function Scene01DataOpening(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showGenres = hasReachedCue(props, 'en sevdiği kitap türü', 0.08);
  const showCounts = hasReachedCue(props, 'okudukları kitap sayısı', 0.38);
  const gatherP = easeOutCubic(cueProgress(props, 'verileri toplar', 0.62, 0.80, 1.1));
  const showTitle = hasReachedCue(props, 'istatistiksel araştırma böyle başlar', 0.84);

  useMatSfx(showCounts, isPlaying, 'soft-pop', 0.16);
  useMatSfx(showTitle, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="İstatistiksel Araştırma Açılış" thumbnail>
        <div className="w-full h-full flex items-center justify-center gap-8 px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-6 shadow-md text-center w-64">
            <BookOpen className="w-10 h-10 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-black text-slate-900">Kitap Türü</div>
          </div>
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-6 shadow-md text-center w-64">
            <Hash className="w-10 h-10 text-teal-600 mx-auto mb-2" />
            <div className="text-2xl font-black text-slate-900">Kitap Sayısı</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const genreCards = [
    { student: 'Elif', val: 'Roman', color: '#2563EB' },
    { student: 'Mert', val: 'Macera', color: '#0D9488' },
    { student: 'Zeynep', val: 'Bilim Kurgu', color: '#4F46E5' },
  ];
  const countCards = [
    { student: 'Elif', val: '2 kitap' },
    { student: 'Mert', val: '4 kitap' },
    { student: 'Zeynep', val: '1 kitap' },
  ];

  return (
    <MatematikStage
      ariaLabel="Herkes aynı cevabı mı verir?"
      title="Herkes Aynı Cevabı mı Verir?"
      rightTag="6-A Sınıfı Araştırması"
      caption={showTitle ? 'İstatistiksel Araştırma' : 'Farklı öğrenci cevapları iki veri türü oluşturur'}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Sol Panel: En Sevilen Kitap Türü */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden"
          style={{ borderColor: showGenres ? MAT_COLORS.blue : MAT_COLORS.border }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-700">
                  Araştırma 1
                </div>
                <div className="text-[22px] font-black text-slate-900">En Sevilen Kitap Türü</div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[14px] font-bold">
              Sözel
            </span>
          </div>

          <div className="space-y-3 my-auto">
            {genreCards.map((item, idx) => (
              <div
                key={item.student}
                className="flex items-center justify-between rounded-xl px-4 py-3 border bg-slate-50 transition-transform duration-500"
                style={{
                  borderColor: MAT_COLORS.border,
                  transform: `translateX(${lerp(0, idx === 1 ? 6 : 0, gatherP).toFixed(1)}px)`,
                }}
              >
                <span className="font-bold text-slate-700 text-[18px]">{item.student}</span>
                <span
                  className="px-3.5 py-1 rounded-lg text-white font-extrabold text-[17px]"
                  style={{ backgroundColor: item.color }}
                >
                  {item.val}
                </span>
              </div>
            ))}
          </div>

          <svg viewBox="0 0 480 42" className="w-full h-[42px] shrink-0">
            <rect x="0" y="6" width="480" height="30" rx="15" fill="#EFF6FF" stroke="#BFDBFE" />
            <circle cx={lerp(70, 240, gatherP).toFixed(1)} cy="21" r="6" fill="#2563EB" />
            <text x="240" y="26" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="800">
              {gatherP > 0.4 ? 'Kategorik Gruplar Oluştu' : 'Sınıf Cevapları Toplanıyor'}
            </text>
          </svg>
        </div>

        {/* Sağ Panel: Bir Haftada Okunan Kitap Sayısı */}
        <CueReveal visible={showCounts} className="min-h-0 flex">
          <div
            className="w-full rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden"
            style={{ borderColor: MAT_COLORS.teal }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-teal-100 flex items-center justify-center">
                  <Hash className="w-6 h-6 text-teal-700" />
                </div>
                <div>
                  <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-700">
                    Araştırma 2
                  </div>
                  <div className="text-[22px] font-black text-slate-900">Haftalık Kitap Sayısı</div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[14px] font-bold">
                Sayısal
              </span>
            </div>

            <div className="space-y-3 my-auto">
              {countCards.map((item) => (
                <div
                  key={item.student}
                  className="flex items-center justify-between rounded-xl px-4 py-3 border bg-slate-50"
                  style={{ borderColor: MAT_COLORS.border }}
                >
                  <span className="font-bold text-slate-700 text-[18px]">{item.student}</span>
                  <span className="px-3.5 py-1 rounded-lg bg-teal-600 text-white font-black text-[18px]">
                    {item.val}
                  </span>
                </div>
              ))}
            </div>

            <svg viewBox="0 0 480 42" className="w-full h-[42px] shrink-0">
              <line x1="28" y1="22" x2="452" y2="22" stroke="#99F6E4" strokeWidth="4" strokeLinecap="round" />
              {[1, 2, 3, 4].map((n) => {
                const cx = 64 + (n - 1) * 116;
                const active = n === 1 || n === 2 || n === 4;
                return (
                  <g key={n}>
                    <circle cx={cx} cy="22" r={active ? 11 : 6} fill={active ? '#0D9488' : '#CBD5E1'} />
                    <text x={cx} y="27" textAnchor="middle" fill={active ? '#FFFFFF' : '#475569'} fontSize="13" fontWeight="900">
                      {n}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 02 – Kategorik veri
// =====================================================================
export function Scene02CategoricalData(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showEye = hasReachedCue(props, 'kahverengi, mavi ve yeşil', 0.25);
  const showBooks = hasReachedCue(props, 'roman, macera veya bilim kurgu', 0.56);
  const showConcept = hasReachedCue(props, 'kategorik veri denir', 0.82);

  useMatSfx(showEye, isPlaying, 'soft-pop', 0.14);
  useMatSfx(showConcept, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kategorik Veri" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Kategorik Veri = Özellik ve Sınıf</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kategorik Veri"
      title="Kategorik Veri"
      rightTag="Niteliksel Sınıflandırma"
      caption="Kategorik Veri = Özellik ve Sınıf"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Göz Renkleri Grubu */}
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
              <Eye className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-700">
                Örnek 1 · Fiziksel Özellik
              </div>
              <div className="text-[22px] font-black text-slate-900">Göz Renkleri</div>
            </div>
          </div>

          <svg viewBox="0 0 460 190" className="w-full h-[190px] my-auto">
            {[
              { label: 'Kahverengi', color: '#78350F', bg: '#FEF3C7', x: 75 },
              { label: 'Mavi', color: '#1D4ED8', bg: '#DBEAFE', x: 230 },
              { label: 'Yeşil', color: '#047857', bg: '#D1FAE5', x: 385 },
            ].map((item) => (
              <g
                key={item.label}
                style={{
                  opacity: showEye ? 1 : 0.25,
                  transition: 'opacity 400ms ease',
                }}
              >
                <rect x={item.x - 62} y="22" width="124" height="145" rx="18" fill={item.bg} stroke={item.color} strokeWidth="2.5" />
                <circle cx={item.x} cy="78" r="28" fill="#FFFFFF" stroke={item.color} strokeWidth="3" />
                <circle cx={item.x} cy="78" r="14" fill={item.color} />
                <circle cx={item.x} cy="78" r="5" fill="#0F172A" />
                <text x={item.x} y="142" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
                  {item.label}
                </text>
              </g>
            ))}
          </svg>

          <div className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-[16px] text-center">
            Sayı değil, nitelik bildirir
          </div>
        </div>

        {/* Kitap Türleri Grubu */}
        <CueReveal visible={showBooks} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center">
                <Tag className="w-6 h-6 text-indigo-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-indigo-700">
                  Örnek 2 · Tercih Grupları
                </div>
                <div className="text-[22px] font-black text-slate-900">Kitap Türleri</div>
              </div>
            </div>

            <div className="space-y-3 my-auto">
              {[
                { title: 'Roman', desc: 'Duygusal ve kurgusal anlatım', bg: '#EFF6FF', border: '#93C5FD', text: '#1E3A8A' },
                { title: 'Macera', desc: 'Hareketli olay örgüsü', bg: '#ECFDF5', border: '#6EE7B7', text: '#065F46' },
                { title: 'Bilim Kurgu', desc: 'Gelecek ve teknoloji teması', bg: '#EEF2FF', border: '#A5B4FC', text: '#3730A3' },
              ].map((b) => (
                <div
                  key={b.title}
                  className="rounded-xl px-4 py-3 border flex items-center justify-between"
                  style={{ backgroundColor: b.bg, borderColor: b.border }}
                >
                  <span className="font-black text-[19px]" style={{ color: b.text }}>
                    {b.title}
                  </span>
                  <span className="text-[15px] font-semibold text-slate-700">{b.desc}</span>
                </div>
              ))}
            </div>

            <div
              className="px-4 py-2.5 rounded-xl font-extrabold text-[17px] text-center transition-colors duration-300"
              style={{
                backgroundColor: showConcept ? MAT_COLORS.blue : '#E2E8F0',
                color: showConcept ? '#FFFFFF' : MAT_COLORS.text,
              }}
            >
              Sınıflandırma = Kategorik Veri
            </div>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 03 – Nicel (kesikli) veri
// =====================================================================
export function Scene03DiscreteData(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const carP = cueProgress(props, 'ulaşım araçlarının sayısı', 0.2, 0.44, 1.5);
  const childP = cueProgress(props, 'ailedeki çocuk sayısı', 0.44, 0.66, 1.5);
  const tripP = cueProgress(props, 'bir haftadaki sefer sayısı', 0.66, 0.85, 1.5);
  const showConcept = hasReachedCue(props, 'nicel, yani kesikli veri', 0.85);

  useMatSfx(showConcept, isPlaying, 'correct', 0.16);

  const carCount = carP > 0.6 ? 2 : carP > 0.15 ? 1 : 0;
  const childCount = childP > 0.7 ? 3 : childP > 0.4 ? 2 : childP > 0.1 ? 1 : 0;
  const tripCount = Math.min(5, Math.max(0, Math.round(tripP * 5)));

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Nicel (Kesikli) Veri" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-600 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Nicel (Kesikli) Veri = Sayılabilen Değer</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Nicel (Kesikli) Veri"
      title="Nicel (Kesikli) Veri"
      rightTag="Sayma ile Elde Edilir"
      caption="Nicel (Kesikli) Veri = Sayılabilen Değer"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 gap-6 items-stretch">
        {/* Kart 1: Ulaşım Araçları */}
        <div className="rounded-2xl bg-white/95 border-2 border-blue-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
          <div className="text-[19px] font-black text-slate-900">Evdeki Ulaşım Araçları</div>
          <div className="flex items-center justify-center gap-4 my-auto">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-300"
                style={{
                  borderColor: carCount >= i ? MAT_COLORS.blue : MAT_COLORS.border,
                  backgroundColor: carCount >= i ? MAT_COLORS.blueSoft : '#F8FAFC',
                  opacity: carCount >= i ? 1 : 0.35,
                }}
              >
                <Car className="w-10 h-10 text-blue-700" />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 280 76" className="w-full h-[76px] shrink-0">
            <rect x="40" y="10" width="200" height="56" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
            <text x="140" y="47" textAnchor="middle" fill="#1E40AF" fontSize="28" fontWeight="900">
              {carCount} araç
            </text>
          </svg>
        </div>

        {/* Kart 2: Ailedeki Çocuk Sayısı */}
        <CueReveal visible={childP > 0.02} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-teal-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
            <div className="text-[19px] font-black text-slate-900">Ailedeki Çocuk Sayısı</div>
            <div className="flex items-center justify-center gap-3 my-auto">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-300"
                  style={{
                    borderColor: childCount >= i ? MAT_COLORS.teal : MAT_COLORS.border,
                    backgroundColor: childCount >= i ? MAT_COLORS.tealSoft : '#F8FAFC',
                    opacity: childCount >= i ? 1 : 0.35,
                  }}
                >
                  <Users className="w-8 h-8 text-teal-700" />
                </div>
              ))}
            </div>
            <svg viewBox="0 0 280 76" className="w-full h-[76px] shrink-0">
              <rect x="40" y="10" width="200" height="56" rx="14" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
              <text x="140" y="47" textAnchor="middle" fill="#0F766E" fontSize="28" fontWeight="900">
                {childCount} çocuk
              </text>
            </svg>
          </div>
        </CueReveal>

        {/* Kart 3: Haftalık Sefer Sayısı */}
        <CueReveal visible={tripP > 0.02} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-indigo-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
            <div className="text-[19px] font-black text-slate-900">Haftalık Sefer Sayısı</div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 my-auto">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-300"
                  style={{
                    borderColor: tripCount >= i ? MAT_COLORS.indigo : MAT_COLORS.border,
                    backgroundColor: tripCount >= i ? MAT_COLORS.indigoSoft : '#F8FAFC',
                    opacity: tripCount >= i ? 1 : 0.35,
                  }}
                >
                  <Bus className="w-6 h-6 text-indigo-700" />
                </div>
              ))}
            </div>
            <svg viewBox="0 0 280 76" className="w-full h-[76px] shrink-0">
              <rect x="40" y="10" width="200" height="56" rx="14" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2.5" />
              <text x="140" y="47" textAnchor="middle" fill="#3730A3" fontSize="28" fontWeight="900">
                {tripCount} sefer
              </text>
            </svg>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 04 – İki veri türünü karşılaştır
// =====================================================================
export function Scene04DataTypeComparison(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showBlood = hasReachedCue(props, 'kan grupları A, B, AB ve 0', 0.14);
  const doneCat = hasReachedCue(props, 'kategorik veridir', 0.38);
  const showPages = hasReachedCue(props, 'okudukları sayfa sayısı', 0.52);
  const doneQuant = hasReachedCue(props, 'nicel kesikli veridir', 0.72);
  const highlightDiff = hasReachedCue(props, 'bir özelliği mi yoksa sayılabilen bir miktarı mı', 0.85);

  useMatSfx(doneCat, isPlaying, 'tick', 0.15);
  useMatSfx(doneQuant, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Veri Türlerini Karşılaştır" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Kategorik: Sınıf | Nicel: Sayı</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Sözel mi, Sayısal mı?"
      title="Sözel mi, Sayısal mı?"
      rightTag="Karşılaştırma"
      caption="Kategorik: Sınıf | Nicel: Sayı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Sol: Kan Grupları (Kategorik) */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden"
          style={{ borderColor: doneCat ? MAT_COLORS.blue : MAT_COLORS.border }}
        >
          <div className="flex items-center justify-between">
            <div className="text-[22px] font-black text-slate-900">Öğrencilerin Kan Grupları</div>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-extrabold text-[14px]">
              Özellik / Sınıf
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 my-auto">
            {['A', 'B', 'AB', '0'].map((grp) => (
              <div
                key={grp}
                className="rounded-xl border-2 py-4 text-center font-black text-[28px] transition-all duration-400"
                style={{
                  borderColor: showBlood ? '#2563EB' : '#E2E8F0',
                  backgroundColor: showBlood ? '#EFF6FF' : '#F8FAFC',
                  color: '#1E3A8A',
                  opacity: showBlood ? 1 : 0.3,
                }}
              >
                {grp}
              </div>
            ))}
          </div>

          <div
            className="px-4 py-3 rounded-xl font-black text-[18px] text-center"
            style={{
              backgroundColor: doneCat ? '#2563EB' : '#E2E8F0',
              color: doneCat ? '#FFFFFF' : '#334155',
            }}
          >
            Kategorik Veri
          </div>
        </div>

        {/* Sağ: Okunan Sayfa Sayısı (Nicel Kesikli) */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden transition-opacity duration-500"
          style={{
            borderColor: doneQuant ? MAT_COLORS.teal : MAT_COLORS.border,
            opacity: showPages ? 1 : 0.3,
          }}
        >
          <div className="flex items-center justify-between">
            <div className="text-[22px] font-black text-slate-900">Günde Okunan Sayfa Sayısı</div>
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 font-extrabold text-[14px]">
              Sayılabilen Miktar
            </span>
          </div>

          <svg viewBox="0 0 480 180" className="w-full h-[180px] my-auto">
            <line x1="30" y1="120" x2="450" y2="120" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            {[
              { val: 12, x: 85 },
              { val: 18, x: 185 },
              { val: 25, x: 295 },
              { val: 34, x: 405 },
            ].map((pt) => (
              <g key={pt.val}>
                <line x1={pt.x} y1="110" x2={pt.x} y2="130" stroke="#0F766E" strokeWidth="3" />
                <circle cx={pt.x} cy="75" r="24" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3" />
                <text x={pt.x} y="83" textAnchor="middle" fill="#0F766E" fontSize="20" fontWeight="900">
                  {pt.val}
                </text>
                <text x={pt.x} y="154" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
                  sayfa
                </text>
              </g>
            ))}
          </svg>

          <div
            className="px-4 py-3 rounded-xl font-black text-[18px] text-center"
            style={{
              backgroundColor: highlightDiff || doneQuant ? '#0D9488' : '#E2E8F0',
              color: highlightDiff || doneQuant ? '#FFFFFF' : '#334155',
            }}
          >
            Nicel (Kesikli) Veri
          </div>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 05 – Araştırma sorusu nasıl oluşturulur?
// =====================================================================
export function Scene05ResearchQuestion(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showPurpose = hasReachedCue(props, 'amacı açık olmalı', 0.25);
  const showVariable = hasReachedCue(props, 'hangi değişkeni inceleyeceğimizi', 0.45);
  const showVariability = hasReachedCue(props, 'cevaplar farklı değerler alabilmelidir', 0.65);
  const showCounterEx = hasReachedCue(props, 'veri değişebilirliği oluşmaz', 0.85);

  useMatSfx(showVariability, isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="İyi Bir Araştırma Sorusu" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Amaç + Değişken + Değişebilirlik</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="İyi Bir Araştırma Sorusu"
      title="İyi Bir Araştırma Sorusu"
      rightTag="3 Temel Ölçüt"
      caption="Amaç + Değişken + Değişebilirlik"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        {/* Üst: Canlı Araştırma Formu */}
        <div className="rounded-2xl bg-white/95 border-2 border-blue-300 p-5 shadow-sm flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-700">
                Örnek Araştırma Sorusu
              </div>
              <div className="text-[22px] font-black text-slate-900">
                “6-A sınıfındaki öğrencilerin bir haftada okuduğu kitap sayısı kaçtır?”
              </div>
            </div>
          </div>
          <svg viewBox="0 0 180 48" className="w-[180px] h-[48px] shrink-0">
            <rect x="4" y="4" width="172" height="40" rx="12" fill={showVariable ? '#DBEAFE' : '#F1F5F9'} stroke="#2563EB" strokeWidth="2" />
            <text x="90" y="30" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="900">
              Değişken: Kitap Sayısı
            </text>
          </svg>
        </div>

        {/* Alt: 3 Ölçüt ve Değişebilirlik Karşılaştırması */}
        <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
          <CueReveal visible={showPurpose} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-white/95 border border-slate-200 p-5 flex flex-col justify-center gap-2 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-blue-700">1. Amaç</div>
              <div className="text-[20px] font-black text-slate-900">Hedef Grup Belli</div>
              <div className="text-[16px] font-medium text-slate-600">
                6-A sınıfı öğrencileri hedeflenir.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showVariability} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 flex flex-col justify-center gap-2 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-emerald-700">
                2. Farklı Cevaplar
              </div>
              <div className="flex items-center gap-2">
                {['1', '3', '2', '5'].map((n, i) => (
                  <span
                    key={i}
                    className="w-10 h-10 rounded-lg bg-emerald-600 text-white font-black text-[19px] flex items-center justify-center"
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="text-[15px] font-bold text-emerald-900">Veri değişebilirliği var ✓</div>
            </div>
          </CueReveal>

          <CueReveal visible={showCounterEx} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 flex flex-col justify-center gap-2 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-rose-700">
                3. Sabit Cevap Olursa
              </div>
              <div className="flex items-center gap-2">
                {['2', '2', '2', '2'].map((n, i) => (
                  <span
                    key={i}
                    className="w-10 h-10 rounded-lg bg-rose-500 text-white font-black text-[19px] flex items-center justify-center"
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="text-[15px] font-bold text-rose-900">Değişebilirlik oluşmaz ✕</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 06 – Araştırma sorusu örneği
// =====================================================================
export function Scene06ResearchQuestionExample(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showSingleAns = hasReachedCue(props, 'belirli bir cevabı vardır', 0.25);
  const rejectQ1 = hasReachedCue(props, 'araştırma sorusu değildir', 0.40);
  const showQ2 = hasReachedCue(props, 'bir haftada okuduğu kitap sayısı', 0.56);
  const acceptQ2 = hasReachedCue(props, 'istatistiksel araştırma sorusudur', 0.74);
  const showDiscreteTag = hasReachedCue(props, 'nicel kesikli veridir', 0.88);

  useMatSfx(rejectQ1, isPlaying, 'wrong', 0.14);
  useMatSfx(acceptQ2, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Hangisi Araştırma Sorusu?" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-600 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Değişebilir Cevap = Araştırma Verisi</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Hangisi Araştırma Sorusu?"
      title="Hangisi Araştırma Sorusu?"
      rightTag="Karşılaştırma"
      caption="Değişebilir Cevap = Araştırma Verisi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Soru 1 */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden"
          style={{ borderColor: rejectQ1 ? MAT_COLORS.rose : MAT_COLORS.border }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold uppercase text-slate-500">1. İfade</span>
            {rejectQ1 && <XCircle className="w-7 h-7 text-rose-600" />}
          </div>
          <div className="text-[24px] font-black text-slate-900 leading-snug">
            “Ankara’nın yüz ölçümü en büyük ilçesi hangisidir?”
          </div>
          <svg viewBox="0 0 460 110" className="w-full h-[110px] my-auto">
            <rect x="30" y="20" width="400" height="70" rx="16" fill={showSingleAns ? '#FFE4E6' : '#F1F5F9'} stroke={rejectQ1 ? '#E11D48' : '#CBD5E1'} strokeWidth="2.5" />
            <text x="230" y="52" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="700">
              Tek Sabit Cevap:
            </text>
            <text x="230" y="76" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">
              {showSingleAns ? 'Polatlı (Değişmez)' : 'Cevap Aranıyor...'}
            </text>
          </svg>
          <div
            className="px-4 py-3 rounded-xl font-black text-[17px] text-center"
            style={{
              backgroundColor: rejectQ1 ? MAT_COLORS.rose : '#E2E8F0',
              color: rejectQ1 ? '#FFFFFF' : '#334155',
            }}
          >
            {rejectQ1 ? 'Araştırma Sorusu Değildir ✕' : 'Sabit Cevap'}
          </div>
        </div>

        {/* Soru 2 */}
        <CueReveal visible={showQ2} className="min-h-0 flex">
          <div
            className="w-full rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden"
            style={{ borderColor: acceptQ2 ? MAT_COLORS.teal : MAT_COLORS.border }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-extrabold uppercase text-teal-700">2. İfade</span>
              {acceptQ2 && <CheckCircle2 className="w-7 h-7 text-teal-600" />}
            </div>
            <div className="text-[24px] font-black text-slate-900 leading-snug">
              “6-A sınıfındaki öğrencilerin bir haftada okuduğu kitap sayısı kaçtır?”
            </div>
            <div className="flex items-center justify-center gap-3 my-auto">
              {[
                { name: 'Ali', v: 1 },
                { name: 'Ece', v: 3 },
                { name: 'Can', v: 0 },
                { name: 'Ela', v: 4 },
              ].map((s) => (
                <div key={s.name} className="rounded-xl bg-teal-50 border border-teal-300 px-4 py-3 text-center">
                  <div className="text-[13px] font-bold text-slate-600">{s.name}</div>
                  <div className="text-[24px] font-black text-teal-800">{s.v}</div>
                </div>
              ))}
            </div>
            <div
              className="px-4 py-3 rounded-xl font-black text-[17px] text-center"
              style={{
                backgroundColor: acceptQ2 ? MAT_COLORS.teal : '#E2E8F0',
                color: acceptQ2 ? '#FFFFFF' : '#334155',
              }}
            >
              {showDiscreteTag
                ? 'Araştırma Sorusu ✓ · Nicel Kesikli Veri'
                : 'İstatistiksel Araştırma Sorusu ✓'}
            </div>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 07 – Karşılaştırma gerektiren araştırmalar
// =====================================================================
export function Scene07ComparativeResearch(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const projectP = easeOutCubic(cueProgress(props, 'proje sayılarını', 0.32, 0.58, 1.3));
  const touristP = easeOutCubic(cueProgress(props, 'yıllara göre turist', 0.60, 0.84, 1.3));
  const showLabel = hasReachedCue(props, 'karşılaştırma gerektiren araştırma', 0.85);

  useMatSfx(showLabel, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Grupları Karşılaştırmak" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Tek Grup veya Birden Fazla Grup</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Grupları Karşılaştırmak"
      title="Grupları Karşılaştırmak"
      rightTag="Çoklu Grup Analizi"
      caption="Tek Grup veya Birden Fazla Grup"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Sol: Sınıfların Proje Sayıları */}
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
          <div className="flex items-center gap-3">
            <Layers className="w-6 h-6 text-blue-600" />
            <div className="text-[20px] font-black text-slate-900">Sınıfların Haftalık Proje Sayısı</div>
          </div>
          <svg viewBox="0 0 460 240" className="w-full h-[240px] my-auto">
            <line x1="50" y1="200" x2="420" y2="200" stroke="#94A3B8" strokeWidth="3" />
            {[
              { label: '6-A', val: 12, x: 100, color: '#2563EB' },
              { label: '6-B', val: 18, x: 220, color: '#0D9488' },
              { label: '6-C', val: 15, x: 340, color: '#4F46E5' },
            ].map((b) => {
              const h = b.val * 8 * projectP;
              return (
                <g key={b.label}>
                  <rect
                    x={b.x - 32}
                    y={(200 - h).toFixed(1)}
                    width="64"
                    height={Math.max(4, h).toFixed(1)}
                    rx="10"
                    fill={b.color}
                  />
                  <text x={b.x} y={(190 - h).toFixed(1)} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
                    {Math.round(b.val * projectP)}
                  </text>
                  <text x={b.x} y="226" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="text-center text-[15px] font-bold text-slate-600">
            Üç farklı sınıf aynı ölçekte karşılaştırılıyor
          </div>
        </div>

        {/* Sağ: Yıllara Göre Turist Sayıları */}
        <CueReveal visible={touristP > 0.02} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
            <div className="text-[20px] font-black text-slate-900">Yıllara Göre Turist Sayısı (Bin)</div>
            <svg viewBox="0 0 460 240" className="w-full h-[240px] my-auto">
              <line x1="50" y1="200" x2="420" y2="200" stroke="#94A3B8" strokeWidth="3" />
              {[
                { label: '2024', val: 45, x: 120, color: '#0284C7' },
                { label: '2025', val: 62, x: 235, color: '#0D9488' },
                { label: '2026', val: 78, x: 350, color: '#2563EB' },
              ].map((b) => {
                const h = b.val * 1.9 * touristP;
                return (
                  <g key={b.label}>
                    <rect
                      x={b.x - 32}
                      y={(200 - h).toFixed(1)}
                      width="64"
                      height={Math.max(4, h).toFixed(1)}
                      rx="10"
                      fill={b.color}
                    />
                    <text x={b.x} y={(190 - h).toFixed(1)} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
                      {Math.round(b.val * touristP)}B
                    </text>
                    <text x={b.x} y="226" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
                      {b.label}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div
              className="px-4 py-2.5 rounded-xl font-black text-[16px] text-center"
              style={{
                backgroundColor: showLabel ? MAT_COLORS.blue : '#E2E8F0',
                color: showLabel ? '#FFFFFF' : '#334155',
              }}
            >
              Karşılaştırma Gerektiren Araştırma
            </div>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}
