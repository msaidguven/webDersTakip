'use client';

import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  PackageCheck,
  XCircle,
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
// SAHNE 27A – Ürün ambalajındaki iddia
// =====================================================================
export function Scene27AProductClaim(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const show6 = hasReachedCue(props, 'yalnızca altısının doğal', 0.28);
  const showFrac = hasReachedCue(props, 'Altıyı yirmi beşe böleriz', 0.44);
  const showExpand = hasReachedCue(props, 'pay ve paydayı dörder çarparız', 0.58);
  const showPct = hasReachedCue(props, 'yüzde yirmi dörttür', 0.72);
  const rejectClaim = hasReachedCue(props, 'iddiası doğru değildir', 0.86);

  useMatSfx(showPct, isPlaying, 'tick', 0.15);
  useMatSfx(rejectClaim, isPlaying, 'wrong', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Ürün Ambalajındaki İddia" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-rose-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">6 / 25 = 24 / 100 = %24</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Gerçekten Tamamen Doğal mı?"
      title="Gerçekten Tamamen Doğal mı?"
      rightTag="İddia Denetimi"
      caption="6 / 25 = 24 / 100 = %24"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-7 items-stretch">
        {/* Sol: 25 Ürün Izgarası */}
        <div className="col-span-6 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <PackageCheck className="w-6 h-6 text-emerald-700" />
              <span className="text-[20px] font-black text-slate-900">25 Ürün İnceleniyor</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[13px]">
              Etiket: “Tamamen Doğal”
            </span>
          </div>

          <svg viewBox="0 0 440 240" className="w-full h-[240px] my-auto">
            {Array.from({ length: 25 }).map((_, idx) => {
              const row = Math.floor(idx / 5);
              const col = idx % 5;
              const isNatural = idx < 6;
              const highlightNatural = isNatural && show6;
              return (
                <g key={idx}>
                  <rect
                    x={36 + col * 76}
                    y={12 + row * 44}
                    width="62"
                    height="34"
                    rx="8"
                    fill={highlightNatural ? '#059669' : show6 ? '#E2E8F0' : '#DBEAFE'}
                    stroke={highlightNatural ? '#065F46' : '#94A3B8'}
                    strokeWidth="2"
                  />
                  <text
                    x={67 + col * 76}
                    y={34 + row * 44}
                    textAnchor="middle"
                    fill={highlightNatural ? '#FFFFFF' : '#475569'}
                    fontSize="14"
                    fontWeight="900"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="text-center text-[16px] font-bold text-slate-700">
            25 üründen yalnızca <span className="text-emerald-700 font-black">6 tanesi</span> doğal
          </div>
        </div>

        {/* Sağ: Kesir -> Yüzde Dönüşümü */}
        <div className="col-span-6 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border-2 border-blue-200 p-5 shadow-sm flex items-center justify-between">
            <span className="text-[19px] font-bold text-slate-700">Doğal Ürün Oranı</span>
            <span className="text-[32px] font-black text-blue-800">{showFrac ? '6 / 25' : '? / 25'}</span>
          </div>

          <CueReveal visible={showExpand}>
            <div className="rounded-2xl bg-white/95 border-2 border-indigo-200 p-5 shadow-sm flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">Pay ve paydayı 4 ile çarp</span>
              <span className="text-[28px] font-black text-indigo-800">(6×4) / (25×4) = 24 / 100</span>
            </div>
          </CueReveal>

          <CueReveal visible={showPct}>
            <div
              className="rounded-2xl border-2 p-5 shadow-sm flex items-center justify-between"
              style={{
                borderColor: rejectClaim ? MAT_COLORS.rose : MAT_COLORS.amber,
                backgroundColor: rejectClaim ? MAT_COLORS.roseSoft : MAT_COLORS.amberSoft,
              }}
            >
              <div className="flex items-center gap-3">
                {rejectClaim ? (
                  <XCircle className="w-8 h-8 text-rose-600 shrink-0" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" />
                )}
                <div>
                  <div className="text-[26px] font-black text-slate-900">Sonuç: %24 Doğal</div>
                  <div className="text-[15px] font-bold text-rose-900">
                    {rejectClaim ? '“Tamamen Doğal” iddiası doğru değildir ✕' : 'İddia kontrol ediliyor'}
                  </div>
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 27B – Sütun grafiğinde eksen hatası
// =====================================================================
export function Scene27BMisleadingBarChart(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showMisleading = hasReachedCue(props, 'sıfırdan başlamazsa', 0.28);
  const showEqual = hasReachedCue(props, 'eksen aralıkları eşit olmalıdır', 0.56);
  const showCheck = hasReachedCue(props, 'eksenleri mutlaka kontrol etmeliyiz', 0.80);

  useMatSfx(showMisleading, isPlaying, 'wrong', 0.14);
  useMatSfx(showCheck, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Sütun Grafiğinde Eksen Hatası" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Düşey Eksen 0&apos;dan Başlamalı</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Grafik Bizi Yanıltabilir"
      title="Grafik Bizi Yanıltabilir"
      rightTag="Eksen Kontrolü"
      caption="Düşey Eksen 0'dan Başlamalı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Sol: Doğru Grafik (0'dan başlar) */}
        <div className="rounded-2xl bg-white/95 border-2 border-teal-400 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-teal-900">Doğru Grafik (0&apos;dan Başlar)</span>
            <CheckCircle2 className="w-7 h-7 text-teal-600" />
          </div>

          <svg viewBox="0 0 460 240" className="w-full h-[240px] my-auto">
            <line x1="70" y1="20" x2="70" y2="200" stroke="#334155" strokeWidth="3" />
            <line x1="70" y1="200" x2="420" y2="200" stroke="#334155" strokeWidth="3" />
            {[0, 25, 50, 75, 100].map((v) => {
              const y = 200 - v * 1.65;
              return (
                <g key={v}>
                  <line x1="64" y1={y} x2="410" y2={y} stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="56" y={y + 5} textAnchor="end" fill="#475569" fontSize="14" fontWeight="800">
                    {v}
                  </text>
                </g>
              );
            })}
            {/* A: 82, B: 88 */}
            <rect x="140" y={200 - 82 * 1.65} width="72" height={82 * 1.65} rx="8" fill="#0D9488" />
            <text x="176" y={190 - 82 * 1.65} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              82
            </text>
            <text x="176" y="224" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
              A
            </text>

            <rect x="275" y={200 - 88 * 1.65} width="72" height={88 * 1.65} rx="8" fill="#2563EB" />
            <text x="311" y={190 - 88 * 1.65} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              88
            </text>
            <text x="311" y="224" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
              B
            </text>
          </svg>

          <div className="px-4 py-2 rounded-xl bg-teal-50 text-teal-900 font-bold text-[15px] text-center">
            Eşit aralıklar ve 0 başlangıcı gerçek farkı gösterir
          </div>
        </div>

        {/* Sağ: Yanıltıcı Grafik (80'den başlar) */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm transition-opacity duration-400"
          style={{
            borderColor: showMisleading ? MAT_COLORS.rose : MAT_COLORS.border,
            opacity: showMisleading ? 1 : 0.35,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-rose-900">Yanıltıcı Grafik (80&apos;den Başlar)</span>
            <AlertTriangle className="w-7 h-7 text-rose-600" />
          </div>

          <svg viewBox="0 0 460 240" className="w-full h-[240px] my-auto">
            <line x1="70" y1="20" x2="70" y2="200" stroke="#E11D48" strokeWidth="3" />
            <line x1="70" y1="200" x2="420" y2="200" stroke="#334155" strokeWidth="3" />
            {[80, 82, 84, 86, 88, 90].map((v) => {
              const y = 200 - (v - 80) * 16;
              return (
                <g key={v}>
                  <line x1="64" y1={y} x2="410" y2={y} stroke="#FFE4E6" strokeWidth="1.5" />
                  <text x="56" y={y + 5} textAnchor="end" fill="#9F1239" fontSize="14" fontWeight="800">
                    {v}
                  </text>
                </g>
              );
            })}
            {/* A: 82 (yükseklik 32), B: 88 (yükseklik 128) -> 4 kat büyük görünür! */}
            <rect x="140" y={200 - 32} width="72" height="32" rx="8" fill="#FB7185" />
            <text x="176" y={190 - 32} textAnchor="middle" fill="#9F1239" fontSize="18" fontWeight="900">
              82
            </text>
            <text x="176" y="224" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
              A
            </text>

            <rect x="275" y={200 - 128} width="72" height="128" rx="8" fill="#E11D48" />
            <text x="311" y={190 - 128} textAnchor="middle" fill="#9F1239" fontSize="18" fontWeight="900">
              88
            </text>
            <text x="311" y="224" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
              B
            </text>
          </svg>

          <div className="px-4 py-2 rounded-xl bg-rose-50 text-rose-900 font-bold text-[15px] text-center">
            {showEqual ? '80’den başladığı için B, A’nın 4 katı gibi görünüyor!' : 'Küçük fark çok büyük görünüyor'}
          </div>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 27C – Daire grafiğinde toplam kontrolü
// =====================================================================
export function Scene27CPieChartValidation(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const sweepP = easeOutCubic(cueProgress(props, 'yüzdeleri toplamı yüzde yüz', 0.12, 0.45, 1.4));
  const show360 = hasReachedCue(props, 'üç yüz altmış derecedir', 0.52);
  const showCheck = hasReachedCue(props, 'yüzdeleri hem de merkez açıları', 0.80);

  useMatSfx(show360, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Daire Grafiğini Kontrol Et" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">%100 = 360°</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  // Dilimler: %50 (180°), %30 (108°), %20 (72°)
  const slices = [
    { label: 'Spor', pct: 50, deg: 180, start: 0, end: 180, color: '#2563EB' },
    { label: 'Müzik', pct: 30, deg: 108, start: 180, end: 288, color: '#0D9488' },
    { label: 'Resim', pct: 20, deg: 72, start: 288, end: 360, color: '#D97706' },
  ];

  const describeArc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    const a1 = ((startAngle - 90) * Math.PI) / 180;
    const a2 = ((endAngle - 90) * Math.PI) / 180;
    const x1 = Number((cx + r * Math.cos(a1)).toFixed(2));
    const y1 = Number((cy + r * Math.sin(a1)).toFixed(2));
    const x2 = Number((cx + r * Math.cos(a2)).toFixed(2));
    const y2 = Number((cy + r * Math.sin(a2)).toFixed(2));
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  const maxDeg = Math.max(10, 360 * Math.max(0.25, sweepP));

  return (
    <MatematikStage
      ariaLabel="Daire Grafiğini Kontrol Et"
      title="Daire Grafiğini Kontrol Et"
      rightTag="Toplam Tutarlılık"
      caption="%100 = 360°"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
        <div className="col-span-6 flex items-center justify-center">
          <svg viewBox="0 0 360 360" className="w-[330px] h-[330px]">
            <circle cx="180" cy="180" r="145" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" />
            {slices.map((sl) => {
              const s = sl.start;
              const e = Math.min(sl.end, maxDeg);
              if (e <= s) return null;
              return <path key={sl.label} d={describeArc(180, 180, 140, s, e)} fill={sl.color} stroke="#FFFFFF" strokeWidth="3" />;
            })}
            <circle cx="180" cy="180" r="46" fill="#FFFFFF" />
            <text x="180" y="176" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              {show360 ? '360°' : '%100'}
            </text>
            <text x="180" y="198" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">
              Tam Daire
            </text>
          </svg>
        </div>

        <div className="col-span-6 flex flex-col gap-4">
          <div className="rounded-2xl bg-white/95 border-2 border-blue-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase text-blue-700">Yüzdeler Toplamı</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">
              %50 + %30 + %20 = <span className="text-blue-700">%100</span>
            </div>
          </div>

          <CueReveal visible={show360}>
            <div className="rounded-2xl bg-white/95 border-2 border-teal-200 p-5 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-teal-700">Merkez Açılar Toplamı</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">
                180° + 108° + 72° = <span className="text-teal-700">360°</span>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showCheck}>
            <div className="rounded-2xl bg-teal-600 text-white p-4 font-black text-[18px] text-center shadow-sm">
              İki toplam tutmuyorsa grafikte hata vardır ✓
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 28 (Bölüm 5) – Neler Öğrendik? (Konu Özeti)
// =====================================================================
export function Scene28FinalSummary(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const s1 = hasReachedCue(props, 'kategorik ve nicel verileri', 0.12);
  const s2 = hasReachedCue(props, 'araştırma sorusu oluşturmayı', 0.30);
  const s3 = hasReachedCue(props, 'kök-yaprak gösterimiyle düzenlemeyi', 0.45);
  const s4 = hasReachedCue(props, 'aritmetik ortalama, ortanca, tepe değer ve açıklık', 0.62);
  const s5 = hasReachedCue(props, 'grafiklerdeki hataları', 0.78);

  useMatSfx(s5, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Neler Öğrendik?" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Veriyi Topla → Düzenle → Analiz Et → Yorumla</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const nodes = [
    { title: '1. Veri Türleri', sub: 'Kategorik & Nicel', visible: s1 || true, color: '#2563EB' },
    { title: '2. Soru & Plan', sub: 'Anket & Hazır Veri', visible: s2, color: '#0284C7' },
    { title: '3. Kök-Yaprak', sub: 'Sıralı Düzenleme', visible: s3, color: '#0D9488' },
    { title: '4. Analiz Ölçüleri', sub: 'Ort., Ortanca, Mod, Açıklık', visible: s4, color: '#4F46E5' },
    { title: '5. Grafik Denetimi', sub: 'Eksen, Açı & Oran', visible: s5, color: '#D97706' },
  ];

  const activeCount = [true, s2, s3, s4, s5].filter(Boolean).length;

  return (
    <MatematikStage
      ariaLabel="Neler Öğrendik?"
      title="Neler Öğrendik?"
      rightTag="Genel Sentez"
      caption="Veriyi Topla → Düzenle → Analiz Et → Yorumla"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-7">
        <svg viewBox="0 0 1168 80" className="w-full h-[80px] shrink-0">
          <line x1="115" y1="40" x2="1053" y2="40" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="115"
            y1="40"
            x2={lerp(115, 1053, (activeCount - 1) / 4).toFixed(1)}
            y2="40"
            stroke="#2563EB"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {[115, 349, 584, 818, 1053].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy="40"
              r={i < activeCount ? 20 : 14}
              fill={i < activeCount ? nodes[i].color : '#FFFFFF'}
              stroke={i < activeCount ? nodes[i].color : '#94A3B8'}
              strokeWidth="3"
            />
          ))}
        </svg>

        <div className="grid grid-cols-5 gap-4">
          {nodes.map((n, idx) => (
            <CueReveal key={n.title} visible={idx === 0 ? true : n.visible}>
              <div
                className="rounded-2xl bg-white/95 border-2 p-5 h-[210px] flex flex-col justify-between shadow-sm"
                style={{ borderColor: n.color }}
              >
                <div
                  className="w-9 h-9 rounded-lg text-white font-black text-[18px] flex items-center justify-center"
                  style={{ backgroundColor: n.color }}
                >
                  {idx + 1}
                </div>
                <div>
                  <div className="text-[19px] font-black text-slate-900">{n.title}</div>
                  <div className="text-[15px] font-bold text-slate-600 mt-1">{n.sub}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </MatematikStage>
  );
}
