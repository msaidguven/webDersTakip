'use client';

import React from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Database,
  Lock,
  ShieldCheck,
  Store,
  XCircle,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import {
  cueProgress,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, MAT_COLORS, MatematikStage, useMatSfx } from './shared';

// =====================================================================
// SAHNE 08 – Araştırma planı
// =====================================================================
export function Scene08ResearchPlanning(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const s1 = hasReachedCue(props, 'hangi verilere ihtiyacımız var', 0.22);
  const s2 = hasReachedCue(props, 'nereden elde edeceğiz', 0.42);
  const s3 = hasReachedCue(props, 'nasıl toplayacağız', 0.60);
  const s4 = hasReachedCue(props, 'nasıl inceleyeceğiz', 0.78);

  useMatSfx(s2, isPlaying, 'tick', 0.14);
  useMatSfx(s4, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Araştırma Planı" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Planla → Topla → İncele</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const steps = [
    { num: '1', title: 'Veri İhtiyacı', desc: 'Hangi verilere gerek var?', active: true, color: '#2563EB', visible: s1 || true },
    { num: '2', title: 'Veri Kaynağı', desc: 'Nereden elde edeceğiz?', active: s2, color: '#0D9488', visible: s2 },
    { num: '3', title: 'Toplama Yöntemi', desc: 'Anket mi, kayıt mı?', active: s3, color: '#4F46E5', visible: s3 },
    { num: '4', title: 'Analiz Yöntemi', desc: 'Nasıl inceleyeceğiz?', active: s4, color: '#D97706', visible: s4 },
  ];

  const activeCount = [true, s2, s3, s4].filter(Boolean).length;

  return (
    <MatematikStage
      ariaLabel="Araştırmaya Hazırlan"
      title="Araştırmaya Hazırlan"
      rightTag="4 Adımlı Plan"
      caption="Planla → Topla → İncele"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-6">
        {/* Bağlantı Akış Çizgisi SVG */}
        <svg viewBox="0 0 1168 90" className="w-full h-[90px] shrink-0">
          <line x1="140" y1="45" x2="1028" y2="45" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="140"
            y1="45"
            x2={lerp(140, 1028, (activeCount - 1) / 3).toFixed(1)}
            y2="45"
            stroke="#2563EB"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {[140, 436, 732, 1028].map((cx, i) => {
            const reached = i < activeCount;
            return (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="45"
                  r={reached ? 24 : 18}
                  fill={reached ? steps[i].color : '#FFFFFF'}
                  stroke={reached ? steps[i].color : '#94A3B8'}
                  strokeWidth="3"
                />
                <text
                  x={cx}
                  y="52"
                  textAnchor="middle"
                  fill={reached ? '#FFFFFF' : '#475569'}
                  fontSize="20"
                  fontWeight="900"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="grid grid-cols-4 gap-5">
          {steps.map((st, idx) => (
            <CueReveal key={st.num} visible={idx === 0 ? true : st.visible}>
              <div
                className="rounded-2xl bg-white/95 border-2 p-6 shadow-sm h-[230px] flex flex-col justify-between"
                style={{ borderColor: st.color }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-[20px]"
                  style={{ backgroundColor: st.color }}
                >
                  {st.num}
                </div>
                <div>
                  <div className="text-[21px] font-black text-slate-900">{st.title}</div>
                  <div className="text-[16px] font-semibold text-slate-600 mt-1">{st.desc}</div>
                </div>
                <div className="h-1.5 w-full rounded-full" style={{ backgroundColor: st.color }} />
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 09 – Hazır veri ve resmî kaynaklar
// =====================================================================
export function Scene09OfficialDataSources(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const cursorP = easeOutCubic(cueProgress(props, 'Millî Eğitim Bakanlığı', 0.30, 0.56, 1.4));
  const showTuik = hasReachedCue(props, 'Türkiye İstatistik Kurumu', 0.58);
  const showTable = hasReachedCue(props, 'hazır veriler', 0.78);

  useMatSfx(showTuik, isPlaying, 'tick', 0.14);
  useMatSfx(showTable, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Hazır Veriye Ulaşmak" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Hazır Veri = Resmî Kaynak</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Hazır Veriye Ulaşmak"
      title="Hazır Veriye Ulaşmak"
      rightTag="MEB · TÜİK"
      caption="Hazır Veri = Resmî Kaynak"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] rounded-2xl bg-white/95 border-2 border-slate-300 shadow-md overflow-hidden flex flex-col">
        {/* Tarayıcı Üst Çubuğu */}
        <div className="h-11 bg-slate-100 border-b border-slate-200 px-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="ml-3 px-3 py-1 rounded-md bg-white border border-slate-200 text-[13px] font-bold text-slate-600">
              istatistik.resmi-veri.gov.tr
            </span>
          </div>
          <span className="text-[13px] font-extrabold text-blue-700">Resmî Veri Portalı</span>
        </div>

        <div className="relative flex-1 grid grid-cols-12 gap-6 p-6 min-h-0">
          {/* Sol Menü */}
          <div className="col-span-5 flex flex-col justify-center gap-4">
            <div className="rounded-xl border-2 border-blue-500 bg-blue-50 p-4 flex items-center gap-3">
              <Database className="w-7 h-7 text-blue-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-blue-950">Millî Eğitim Bakanlığı (MEB)</div>
                <div className="text-[14px] font-semibold text-blue-800">Ortaokul öğrenci sayıları</div>
              </div>
            </div>

            <div
              className="rounded-xl border-2 p-4 flex items-center gap-3 transition-all duration-400"
              style={{
                borderColor: showTuik ? MAT_COLORS.teal : MAT_COLORS.border,
                backgroundColor: showTuik ? MAT_COLORS.tealSoft : '#F8FAFC',
                opacity: showTuik ? 1 : 0.45,
              }}
            >
              <BarChart3 className="w-7 h-7 text-teal-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">Türkiye İstatistik Kurumu (TÜİK)</div>
                <div className="text-[14px] font-semibold text-slate-600">Ulusal eğitim istatistikleri</div>
              </div>
            </div>
          </div>

          {/* Sağ: Hazır Veri Tablosu */}
          <div className="col-span-7 flex flex-col justify-center">
            <svg viewBox="0 0 600 280" className="w-full h-[280px]">
              <rect x="6" y="6" width="588" height="268" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="6" y="6" width="588" height="48" rx="16" fill="#1E40AF" />
              <text x="28" y="36" fill="#FFFFFF" fontSize="18" fontWeight="800">
                Türkiye Ortaokul Öğrenci Sayısı (Hazır Veri)
              </text>
              {[
                { label: '5. Sınıf', val: '1.32 milyon', y: 95 },
                { label: '6. Sınıf', val: '1.35 milyon', y: 150 },
                { label: '7. Sınıf', val: '1.31 milyon', y: 205 },
              ].map((row, idx) => (
                <g key={row.label} style={{ opacity: showTable ? 1 : idx === 0 ? 0.45 : 0.15, transition: 'opacity 400ms ease' }}>
                  <rect x="24" y={row.y - 26} width="552" height="42" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
                  <text x="44" y={row.y} fill="#0F172A" fontSize="18" fontWeight="800">
                    {row.label}
                  </text>
                  <text x="550" y={row.y} textAnchor="end" fill="#0D9488" fontSize="19" fontWeight="900">
                    {row.val}
                  </text>
                </g>
              ))}
              <text x="300" y="256" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
                Geniş kitleler için tek tek sayım yerine resmî hazır veri kullanılır
              </text>
            </svg>
          </div>

          <StagePointerCursor
            x={lerp(140, 260, cursorP)}
            y={lerp(80, showTuik ? 225 : 135, cursorP)}
            clicking={cursorP > 0.85}
          />
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 10 – Anket hazırlama
// =====================================================================
export function Scene10SurveyDesign(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const simplify = hasReachedCue(props, 'açık ve anlaşılır olmalı', 0.30);
  const purpose = hasReachedCue(props, 'araştırmanın amacına uygun', 0.52);
  const level = hasReachedCue(props, 'yaşına ve eğitim düzeyine uygun', 0.72);
  const done = hasReachedCue(props, 'doğru anlayabilir', 0.88);

  useMatSfx(done, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Güvenilir Anket Soruları" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Açık • Amaca Uygun • Seviyeye Uygun</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Güvenilir Anket Soruları"
      title="Güvenilir Anket Soruları"
      rightTag="Anket Tasarımı"
      caption="Açık • Anlaşılır • Amaca Uygun"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
        {/* Önce / Sonra Dönüşüm */}
        <div className="col-span-7 flex flex-col gap-5">
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] font-extrabold uppercase text-rose-700">Karmaşık Soru</span>
              <XCircle className="w-6 h-6 text-rose-600" />
            </div>
            <div className="text-[20px] font-bold text-slate-800 line-through decoration-rose-500/70">
              “Okul dışı periyodik zaman dilimlerinde edebi eser mütalaa etme sıklığınız nedir?”
            </div>
          </div>

          <svg viewBox="0 0 560 44" className="w-full h-[44px]">
            <line x1="280" y1="4" x2="280" y2="34" stroke="#0D9488" strokeWidth="4" />
            <polygon points="270,30 290,30 280,42" fill="#0D9488" />
          </svg>

          <div
            className="rounded-2xl bg-white border-2 p-6 shadow-sm transition-all duration-400"
            style={{
              borderColor: simplify ? MAT_COLORS.teal : MAT_COLORS.border,
              opacity: simplify ? 1 : 0.35,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] font-extrabold uppercase text-teal-700">Anlaşılır 6. Sınıf Sorusu</span>
              <CheckCircle2 className="w-6 h-6 text-teal-600" />
            </div>
            <div className="text-[24px] font-black text-slate-900">
              “Bir haftada kaç gün kitap okuyorsun?”
            </div>
          </div>
        </div>

        {/* Sağ: 3 Anket Kuralı */}
        <div className="col-span-5 flex flex-col gap-4">
          <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[18px] font-black text-blue-800">1. Açık ve Anlaşılır</div>
            <div className="text-[15px] font-medium text-slate-600">Yabancı ve karmaşık kelimelerden kaçınılır.</div>
          </div>
          <CueReveal visible={purpose}>
            <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[18px] font-black text-teal-800">2. Amaca Uygun</div>
              <div className="text-[15px] font-medium text-slate-600">Araştırma sorusuyla doğrudan ilgilidir.</div>
            </div>
          </CueReveal>
          <CueReveal visible={level}>
            <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[18px] font-black text-indigo-800">3. Yaşa ve Düzeye Uygun</div>
              <div className="text-[15px] font-medium text-slate-600">6. sınıf öğrencisi soruyu tek seferde anlar.</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 11 – Yanlı ve yönlendirici sorular
// =====================================================================
export function Scene11BiasedSurvey(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const zoomBias = hasReachedCue(props, 'çok başarılı kantinini', 0.30);
  const showNeutral = hasReachedCue(props, 'daha tarafsızdır', 0.62);
  const showWarning = hasReachedCue(props, 'yanlılık oluşturur', 0.85);

  useMatSfx(zoomBias, isPlaying, 'wrong', 0.14);
  useMatSfx(showNeutral, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Yönlendirici Soru Hatası" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-amber-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Tarafsız Soru = Daha Güvenilir Veri</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Yönlendirici Soru Hatası"
      title="Yönlendirici Soru Hatası"
      rightTag="Yanlılıktan Kaçın"
      caption="Tarafsız Soru = Daha Güvenilir Veri"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Sol: Yanlı Soru */}
        <div className="rounded-2xl bg-white/95 border-2 border-rose-300 p-6 flex flex-col justify-between shadow-sm min-h-0">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 font-extrabold text-[14px]">
              Yanlı / Yönlendirici
            </span>
            <AlertTriangle className="w-7 h-7 text-rose-600" />
          </div>

          <div className="text-[24px] font-black text-slate-900 leading-relaxed my-auto">
            “Okulumuzun{' '}
            <span
              className="px-2 py-0.5 rounded-lg transition-all duration-300"
              style={{
                backgroundColor: zoomBias ? '#FECDD3' : '#F1F5F9',
                color: zoomBias ? '#9F1239' : '#0F172A',
                textDecoration: showNeutral ? 'line-through' : 'none',
              }}
            >
              çok başarılı
            </span>{' '}
            kantinini beğeniyor musunuz?”
          </div>

          <svg viewBox="0 0 460 76" className="w-full h-[76px] shrink-0">
            <rect x="8" y="8" width="444" height="60" rx="12" fill="#FFF1F2" stroke="#FDA4AF" />
            <text x="230" y="44" textAnchor="middle" fill="#9F1239" fontSize="17" fontWeight="800">
              {showWarning ? 'Övgü ifadesi cevabı olumluya zorlar (Yanlılık)' : 'Cevap yönlendiriliyor'}
            </text>
          </svg>
        </div>

        {/* Sağ: Tarafsız Soru */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm min-h-0 transition-opacity duration-500"
          style={{
            borderColor: showNeutral ? MAT_COLORS.teal : MAT_COLORS.border,
            opacity: showNeutral ? 1 : 0.3,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 font-extrabold text-[14px]">
              Tarafsız ve Güvenilir
            </span>
            <CheckCircle2 className="w-7 h-7 text-teal-600" />
          </div>

          <div className="text-[26px] font-black text-slate-900 leading-relaxed my-auto">
            “Okul kantinini nasıl değerlendiriyorsunuz?”
          </div>

          <svg viewBox="0 0 460 76" className="w-full h-[76px] shrink-0">
            <rect x="8" y="8" width="444" height="60" rx="12" fill="#ECFDF5" stroke="#6EE7B7" />
            <text x="230" y="44" textAnchor="middle" fill="#065F46" fontSize="17" fontWeight="800">
              Katılımcı özgürce düşüncesini seçebilir ✓
            </text>
          </svg>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 12 – Gizlilik ve kişisel veriler
// =====================================================================
export function Scene12DataPrivacy(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const markPrivate = hasReachedCue(props, 'özel hayatını ilgilendiren bilgileri', 0.30);
  const showShield = hasReachedCue(props, 'gizlilik kurallarına uymalıyız', 0.58);
  const done = hasReachedCue(props, 'katılımcıların haklarına saygı', 0.84);

  useMatSfx(showShield, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Verileri Güvenli Toplamak" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Gizlilik ve Veri Güvenliği</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const fields = [
    { label: 'Sınıf Düzeyi (6. Sınıf)', needed: true },
    { label: 'Haftalık Kitap Sayısı', needed: true },
    { label: 'Ev Adresi ve Telefon', needed: false },
    { label: 'T.C. Kimlik Numarası', needed: false },
  ];

  return (
    <MatematikStage
      ariaLabel="Verileri Güvenli Toplamak"
      title="Verileri Güvenli Toplamak"
      rightTag="Kişisel Verilerin Korunması"
      caption="Gizlilik ve Veri Güvenliği"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-slate-200 p-6 shadow-sm space-y-3">
          <div className="text-[19px] font-black text-slate-900 mb-2">Anket Bilgi Alanları</div>
          {fields.map((f) => {
            const removed = !f.needed && markPrivate;
            return (
              <div
                key={f.label}
                className="rounded-xl border-2 px-4 py-3.5 flex items-center justify-between transition-all duration-400"
                style={{
                  borderColor: f.needed ? '#0D9488' : removed ? '#E11D48' : '#CBD5E1',
                  backgroundColor: f.needed ? '#ECFDF5' : removed ? '#FFF1F2' : '#F8FAFC',
                  opacity: removed && showShield ? 0.45 : 1,
                }}
              >
                <span className={`font-bold text-[18px] ${removed ? 'line-through text-rose-900' : 'text-slate-900'}`}>
                  {f.label}
                </span>
                {f.needed ? (
                  <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-[13px] font-extrabold">
                    Gerekli ✓
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-lg bg-rose-600 text-white text-[13px] font-extrabold flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" />
                    {removed ? 'Kaldırıldı' : 'Özel Veri'}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl bg-white/95 border-2 border-blue-200 p-6 shadow-sm h-full">
          <svg viewBox="0 0 260 220" className="w-full h-[220px]">
            <circle cx="130" cy="100" r="76" fill={showShield ? '#DBEAFE' : '#F1F5F9'} stroke="#2563EB" strokeWidth="3" />
            <foreignObject x="82" y="52" width="96" height="96">
              <div className="w-full h-full flex items-center justify-center">
                <ShieldCheck className="w-20 h-20 text-blue-700" />
              </div>
            </foreignObject>
            <text x="130" y="204" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              {done ? 'Haklara Saygılı Araştırma ✓' : 'İzinsiz Özel Bilgi Toplanmaz'}
            </text>
          </svg>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 13 – Veri toplama yöntemi örneği
// =====================================================================
export function Scene13DataCollectionExample(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const r1 = hasReachedCue(props, 'resmî kaynaklardaki hazır verileri', 0.34);
  const s2 = hasReachedCue(props, 'kendi okulundaki öğrencilerin beslenme', 0.56);
  const r2 = hasReachedCue(props, 'tarafsız bir anket', 0.74);

  useMatSfx(r1, isPlaying, 'tick', 0.14);
  useMatSfx(r2, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Hangi Yöntemi Seçmeliyiz?" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Araştırma Amacı → Veri Toplama Yöntemi</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Hangi Yöntemi Seçmeliyiz?"
      title="Hangi Yöntemi Seçmeliyiz?"
      rightTag="Yöntem Eşleştirme"
      caption="Araştırma Amacı → Veri Toplama Yöntemi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-6">
        {/* Rota 1 */}
        <div className="rounded-2xl bg-white/95 border-2 border-blue-200 p-6 grid grid-cols-12 items-center gap-4 shadow-sm">
          <div className="col-span-5">
            <div className="text-[13px] font-extrabold uppercase text-blue-700">1. Araştırma İhtiyacı</div>
            <div className="text-[22px] font-black text-slate-900">
              Türkiye Geneli Ortaokul Öğrenci Sayısı
            </div>
          </div>
          <svg viewBox="0 0 180 40" className="col-span-2 w-full h-[40px]">
            <line x1="10" y1="20" x2={r1 ? 156 : 50} y2="20" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
            {r1 && <polygon points="152,12 170,20 152,28" fill="#2563EB" />}
          </svg>
          <div
            className="col-span-5 rounded-xl border-2 p-4 flex items-center gap-3 transition-opacity duration-400"
            style={{
              borderColor: r1 ? '#2563EB' : '#CBD5E1',
              backgroundColor: r1 ? '#EFF6FF' : '#F8FAFC',
              opacity: r1 ? 1 : 0.35,
            }}
          >
            <Database className="w-8 h-8 text-blue-700 shrink-0" />
            <div>
              <div className="text-[19px] font-black text-blue-950">MEB / TÜİK Hazır Verileri</div>
              <div className="text-[14px] font-semibold text-blue-800">Ulusal ölçek için en uygun yöntem</div>
            </div>
          </div>
        </div>

        {/* Rota 2 */}
        <CueReveal visible={s2}>
          <div className="rounded-2xl bg-white/95 border-2 border-teal-200 p-6 grid grid-cols-12 items-center gap-4 shadow-sm">
            <div className="col-span-5">
              <div className="text-[13px] font-extrabold uppercase text-teal-700">2. Araştırma İhtiyacı</div>
              <div className="text-[22px] font-black text-slate-900">
                Okulumuzdaki Öğrencilerin Beslenme Alışkanlığı
              </div>
            </div>
            <svg viewBox="0 0 180 40" className="col-span-2 w-full h-[40px]">
              <line x1="10" y1="20" x2={r2 ? 156 : 50} y2="20" stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />
              {r2 && <polygon points="152,12 170,20 152,28" fill="#0D9488" />}
            </svg>
            <div
              className="col-span-5 rounded-xl border-2 p-4 flex items-center gap-3 transition-opacity duration-400"
              style={{
                borderColor: r2 ? '#0D9488' : '#CBD5E1',
                backgroundColor: r2 ? '#CCFBF1' : '#F8FAFC',
                opacity: r2 ? 1 : 0.35,
              }}
            >
              <ClipboardList className="w-8 h-8 text-teal-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-teal-950">Tarafsız Okul Anketi</div>
                <div className="text-[14px] font-semibold text-teal-800">Yerel öğrenci verisi doğrudan toplanır</div>
              </div>
            </div>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 14 – Kantin araştırması
// =====================================================================
export function Scene14CanteenResearch(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const rejectGeneral = hasReachedCue(props, 'hazır verilere bakmak yeterli değildir', 0.25);
  const showSurvey = hasReachedCue(props, 'öğrencilere anket yapabilir', 0.56);
  const showSales = hasReachedCue(props, 'satış kayıtlarını inceleyebiliriz', 0.78);

  useMatSfx(showSales, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kantinde En Çok Ne Satılıyor?" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Anket veya Satış Kayıtları</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Kantinde En Çok Ne Satılıyor?"
      title="Kantinde En Çok Ne Satılıyor?"
      rightTag="Okul Kapsamı"
      caption="Anket veya Satış Kayıtları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-7 items-stretch">
        {/* Sol: Kantin İçecekleri ve Kapsam */}
        <div className="col-span-5 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm min-h-0">
          <div className="flex items-center gap-3">
            <Store className="w-7 h-7 text-amber-600" />
            <div className="text-[21px] font-black text-slate-900">Okul Kantini İçecekleri</div>
          </div>

          <svg viewBox="0 0 380 185" className="w-full h-[185px] my-auto">
            {[
              { name: 'Su', count: 64, x: 48, color: '#0284C7' },
              { name: 'Ayran', count: 52, x: 142, color: '#0D9488' },
              { name: 'Süt', count: 38, x: 236, color: '#2563EB' },
              { name: 'Meyve S.', count: 29, x: 330, color: '#D97706' },
            ].map((d) => (
              <g key={d.name}>
                <rect x={d.x - 28} y={145 - d.count * 1.6} width="56" height={d.count * 1.6} rx="8" fill={d.color} />
                <text x={d.x} y={136 - d.count * 1.6} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">
                  {d.count}
                </text>
                <text x={d.x} y="168" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">
                  {d.name}
                </text>
              </g>
            ))}
          </svg>

          <div
            className="px-4 py-2.5 rounded-xl font-bold text-[15px] text-center"
            style={{
              backgroundColor: rejectGeneral ? '#FFF1F2' : '#F1F5F9',
              color: rejectGeneral ? '#9F1239' : '#334155',
            }}
          >
            {rejectGeneral ? 'Türkiye geneli hazır veri yetersizdir ✕' : 'Belirli bir okula ait araştırma'}
          </div>
        </div>

        {/* Sağ: İki Uygun Yerel Yöntem */}
        <div className="col-span-7 flex flex-col justify-center gap-5">
          <CueReveal visible={showSurvey}>
            <div className="rounded-2xl bg-white/95 border-2 border-blue-400 p-6 flex items-center gap-5 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0">
                <ClipboardList className="w-8 h-8 text-blue-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase text-blue-700">Yöntem 1</div>
                <div className="text-[22px] font-black text-slate-900">Öğrencilere Anket Uygulamak</div>
                <div className="text-[16px] font-medium text-slate-600">
                  En çok tercih edilen içecekleri doğrudan öğrencilerden sorarak öğreniriz.
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showSales}>
            <div className="rounded-2xl bg-white/95 border-2 border-teal-500 p-6 flex items-center gap-5 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center shrink-0">
                <BarChart3 className="w-8 h-8 text-teal-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase text-teal-700">Yöntem 2</div>
                <div className="text-[22px] font-black text-slate-900">Kantin Satış Kayıtlarını İncelemek</div>
                <div className="text-[16px] font-medium text-slate-600">
                  Günlük fiş ve satış adetlerini sayarak kesin sayısal verilere ulaşırız.
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}
