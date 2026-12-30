'use client';

import React from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Scale,
  Scissors,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx } from './shared';

/** SAHNE 27 — Gördüğün Her Video Gerçek mi? (Deepfake) */
export function Scene27Deepfake(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'söylemediği sözleri', fallbackProgress: 0.1 },
    { phrase: 'yüzünü veya sesini', fallbackProgress: 0.35 },
    { phrase: 'deepfake denir', fallbackProgress: 0.62 },
    { phrase: 'insanları yanıltabilir', fallbackProgress: 0.82 },
  ]);

  const splitT = easeInOutCubic(cueProgress(props, 'yüzünü veya sesini', 0.2, 0.72));
  const mergeT = easeInOutCubic(cueProgress(props, 'deepfake denir', 0.55, 0.85));

  useSceneSfx(stage === 3, props.isPlaying, 'wrong', 0.14);

  return (
    <BilisimStage
      ariaLabel="Deepfake Kavramı"
      title="Gördüğün Her Video Gerçek mi?"
      rightTag="Deepfake"
      caption={stage >= 3 ? 'Deepfake, yapay zekâ ile gerçek kişilerin yüzünü veya sesini taklit eden sahte içeriktir.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={splitT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* SOL: Katmanlı Video Birleştirme Simülasyonu */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-violet-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900">Temsilî Video Katmanları</span>
            <span className="px-3 py-0.5 rounded-full bg-violet-100 border border-violet-300 text-violet-950 text-[13px] font-black">
              Temsilî
            </span>
          </div>

          <div className="flex-1 my-3 rounded-xl bg-slate-50 border-2 border-slate-200 p-4 flex items-center justify-center">
            <svg viewBox="0 0 560 260" className="w-full h-full">
              {/* Video Çerçevesi */}
              <rect x="20" y="18" width="240" height="224" rx="16" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
              <text x="140" y="44" textAnchor="middle" fontSize="13" fontWeight="800" fill="#475569">
                Orijinal Video Karesi
              </text>
              {/* Stilize Yüz Silueti (Primitifler) */}
              <circle cx="140" cy="120" r="46" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <circle cx="124" cy="112" r="5" fill="#0F172A" />
              <circle cx="156" cy="112" r="5" fill="#0F172A" />
              <path d="M 124 138 Q 140 148 156 138" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />

              {/* Üzerine Kayan Taklit Yüz Katmanı */}
              <g
                transform={`translate(${r2(lerp(180, 0, mergeT))}, 0)`}
                opacity={stage >= 2 ? 0.92 : 0.25}
              >
                <circle cx="140" cy="120" r="46" fill="#EDE9FE" fillOpacity="0.65" stroke="#7C3AED" strokeWidth="3" strokeDasharray="6 4" />
                <rect x="92" y="178" width="96" height="24" rx="12" fill="#7C3AED" />
                <text x="140" y="194" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFFFFF">
                  Taklit Yüz
                </text>
              </g>

              {/* Sağda Ses Dalga Formu Katmanı */}
              <rect x="300" y="34" width="240" height="192" rx="16" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2.5" />
              <text x="420" y="64" textAnchor="middle" fontSize="15" fontWeight="900" fill="#9A3412">
                Taklit Ses Dalga Formu
              </text>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((bar) => {
                const h = Number(r2(24 + Math.abs(Math.sin((bar + 1) * 1.1 + splitT * 5)) * 54));
                return (
                  <rect
                    key={bar}
                    x={328 + bar * 19}
                    y={r2(135 - h / 2)}
                    width="11"
                    height={r2(h)}
                    rx="5.5"
                    fill={stage >= 2 ? '#EA580C' : '#FDBA74'}
                  />
                );
              })}
              <text x="420" y="206" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9A3412">
                “Hiç söylenmemiş sözler”
              </text>
            </svg>
          </div>
        </div>

        {/* SAĞ: Kavram ve Risk */}
        <div className="col-span-5 flex flex-col justify-center gap-5">
          <div
            className="rounded-2xl bg-white border-2 p-6 shadow-sm transition-all duration-400"
            style={{
              opacity: stage >= 3 ? 1 : 0.35,
              borderColor: stage >= 3 ? '#F59E0B' : '#E2E8F0',
            }}
          >
            <div className="text-[22px] font-black text-amber-950">Deepfake Nedir?</div>
            <div className="text-[17px] font-bold text-slate-800 mt-2 leading-relaxed">
              Yapay zekâ ile kişinin yüzü veya sesi taklit edilerek hiç söylemediği sözler söylemiş gibi gösterilir.
            </div>
          </div>

          <div
            className="rounded-2xl bg-rose-50 border-2 p-6 flex items-start gap-3.5 shadow-sm transition-all duration-400"
            style={{
              opacity: stage >= 4 ? 1 : 0.35,
              borderColor: stage >= 4 ? '#F43F5E' : '#E2E8F0',
            }}
          >
            <ShieldAlert className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
            <div className="text-[18px] font-black text-rose-950 leading-snug">
              İnsanları yanıltabilir ve kişilerin itibarına zarar verebilir.
            </div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 28 — Bilgi Değişirse Düşünce de Değişebilir (Manipülasyon) */
export function Scene28Manipulation(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'bazı bölümlerinin', fallbackProgress: 0.1 },
    { phrase: 'bilerek değiştirilerek', fallbackProgress: 0.35 },
    { phrase: 'yanlış bir düşünceye', fallbackProgress: 0.62 },
    { phrase: 'manipülasyon denir', fallbackProgress: 0.84 },
  ]);

  const cutT = easeInOutCubic(cueProgress(props, 'bilerek değiştirilerek', 0.25, 0.72));
  useSceneSfx(stage === 3, props.isPlaying, 'wrong', 0.14);

  return (
    <BilisimStage
      ariaLabel="Manipülasyon Kavramı"
      title="Bilgi Değişirse Düşünce de Değişebilir"
      rightTag="Manipülasyon"
      caption={stage >= 4 ? 'Bilgilerin yanıltıcı biçimde sunulup düşünceleri etkilemeye çalışılmasına manipülasyon denir.' : undefined}
      cameraPreset="perspective-shift"
      cameraProgress={cutT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] flex flex-col justify-between gap-4">
        {/* ÜST: Tam Haber -> Makasla Kırpılma Dönüşümü */}
        <div className="flex-1 grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-6 rounded-2xl bg-white border-2 border-emerald-300 shadow-md p-6 flex flex-col justify-between">
            <span className="self-start px-3.5 py-1 rounded-full bg-emerald-600 text-white text-[14px] font-black">
              Tam ve Doğru Bilgi
            </span>
            <p className="text-[22px] font-extrabold text-slate-900 leading-relaxed">
              “Okul bahçesinde{' '}
              <span
                className="px-1.5 rounded transition-all duration-500"
                style={{
                  backgroundColor: stage >= 2 ? '#FFE4E6' : '#D1FAE5',
                  textDecoration: stage >= 2 ? 'line-through' : 'none',
                  color: stage >= 2 ? '#BE123C' : '#065F46',
                }}
              >
                50 yeni fidan dikildi; ancak kuruyan 3
              </span>{' '}
              <span className="bg-emerald-100 px-1.5 rounded text-emerald-950">fidan</span>{' '}
              <span
                className="px-1.5 rounded transition-all duration-500"
                style={{
                  backgroundColor: stage >= 2 ? '#FFE4E6' : '#D1FAE5',
                  textDecoration: stage >= 2 ? 'line-through' : 'none',
                  color: stage >= 2 ? '#BE123C' : '#065F46',
                }}
              >
                yenilendi
              </span>
              .”
            </p>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-[16px] font-black text-emerald-900">
              Gerçek Anlam: Ağaçlandırma çok başarılı!
            </div>
          </div>

          <div
            className="col-span-6 rounded-2xl bg-white border-2 border-rose-300 shadow-md p-6 flex flex-col justify-between transition-all duration-500"
            style={{ opacity: stage >= 2 ? 1 : 0.35 }}
          >
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-rose-600 text-white text-[14px] font-black">
                Kırpılmış / Değiştirilmiş Bilgi
              </span>
              <Scissors className="w-6 h-6 text-rose-600" />
            </div>
            <p className="text-[24px] font-black text-rose-950 leading-relaxed">
              “Okul bahçesinde fidanlar kurudu.”
            </p>
            <div
              className="rounded-xl bg-rose-100 border-2 border-rose-300 px-4 py-3 text-[17px] font-black text-rose-950 transition-opacity duration-300"
              style={{ opacity: stage >= 3 ? 1 : 0.3 }}
            >
              Bağlam koparıldı → Yanlış düşünceye yönlendirme (Manipülasyon)
            </div>
          </div>
        </div>

        {/* Alt Etki Göstergesi */}
        <div className="h-[74px] rounded-2xl bg-white border-2 border-slate-200 px-6 flex items-center justify-between">
          <span className="text-[17px] font-black text-slate-800">Bilginin Bütünlüğü:</span>
          <div className="w-[540px] h-4 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: stage >= 2 ? '24%' : '100%',
                backgroundColor: stage >= 2 ? '#E11D48' : '#10B981',
              }}
            />
          </div>
          <span className="text-[16px] font-black text-rose-700">
            {stage >= 2 ? 'Bağlam Eksik!' : 'Tam Bilgi'}
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 29 — Şüpheli İçeriği İncele (Deepfake Nasıl Fark Edilir?) */
export function Scene29DeepfakeDetection(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'dudak hareketleriyle sesi', fallbackProgress: 0.12 },
    { phrase: 'Göz kırpmaları', fallbackProgress: 0.32 },
    { phrase: 'gölgeler', fallbackProgress: 0.52 },
    { phrase: 'kesin kanıt değildir', fallbackProgress: 0.72 },
    { phrase: 'güvenilir kaynaklardan doğrula', fallbackProgress: 0.88 },
  ]);

  const scanT = easeInOutCubic(cueProgress(props, 'dudak hareketleriyle sesi', 0.1, 0.85));

  // Hedef tarama noktaları: 1: Dudak (y: 165), 2: Gözler (y: 112), 3: Yüz kenarı gölge (x: 202, y: 136)
  const targetY = stage >= 3 ? 136 : stage >= 2 ? 112 : 165;
  const targetX = stage >= 3 ? 202 : 150;

  return (
    <BilisimStage
      ariaLabel="Deepfake Belirtilerini İnceleme"
      title="Şüpheli İçeriği İncele"
      rightTag="Deepfake İpuçları"
      caption={stage >= 4 ? 'Bu işaretler tek başına kesin kanıt değildir; şüpheli videoyu paylaşma ve doğrula.' : undefined}
      cameraPreset="tracking"
      cameraProgress={scanT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* SOL: Video Karesi Üzerinde Hareketli Analiz Radarı */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-cyan-300 shadow-md p-5 flex flex-col justify-between">
          <div className="text-[18px] font-black text-slate-900">Video Kare Analizi</div>
          <div className="flex-1 my-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 300 260" className="w-full h-full">
              {/* Yüz Çerçevesi */}
              <circle cx="150" cy="130" r="68" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <circle cx="128" cy="112" r="7" fill="#0F172A" />
              <circle cx="172" cy="112" r="7" fill="#0F172A" />
              <rect x="130" y="156" width="40" height="14" rx="7" fill="#0369A1" opacity="0.35" />

              {/* Odaklanan Tarama Hedefi */}
              <g transform={`translate(${targetX}, ${targetY})`}>
                <circle cx="0" cy="0" r="28" fill="none" stroke="#E11D48" strokeWidth="3" strokeDasharray="6 4" />
                <line x1="-34" y1="0" x2="-18" y2="0" stroke="#E11D48" strokeWidth="2.5" />
                <line x1="18" y1="0" x2="34" y2="0" stroke="#E11D48" strokeWidth="2.5" />
              </g>
            </svg>
          </div>
          <div className="text-[14px] font-bold text-slate-600 text-center">
            İncelenen nokta: {stage >= 3 ? 'Gölgeler ve kenarlar' : stage >= 2 ? 'Göz kırpma doğallığı' : 'Dudak–ses uyumu'}
          </div>
        </div>

        {/* SAĞ: 3 Kontrol + Doğrulama */}
        <div className="col-span-7 flex flex-col justify-between gap-3">
          {[
            { label: '1. Dudak–Ses Senkronu', desc: 'Ağız hareketi ile konuşma sesi uyuşuyor mu?', minStage: 1 },
            { label: '2. Göz Kırpma Doğallığı', desc: 'Göz hareketleri doğal akışta mı?', minStage: 2 },
            { label: '3. Gölgeler ve Yüz Kenarları', desc: 'Yüz çevresinde bulanıklık veya kayma var mı?', minStage: 3 },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-xl bg-white border-2 px-5 py-3.5 flex items-center gap-4 transition-all duration-400"
              style={{
                opacity: stage >= c.minStage ? 1 : 0.35,
                borderColor: stage >= c.minStage ? '#0284C7' : '#E2E8F0',
              }}
            >
              <Search className="w-6 h-6 text-sky-600 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">{c.label}</div>
                <div className="text-[15px] font-bold text-slate-700">{c.desc}</div>
              </div>
            </div>
          ))}

          <div
            className="rounded-xl bg-emerald-600 text-white px-5 py-4 flex items-center gap-3.5 shadow-md transition-opacity duration-400"
            style={{ opacity: stage >= 5 ? 1 : 0.35 }}
          >
            <ShieldCheck className="w-7 h-7 shrink-0" />
            <div className="text-[17px] font-black">
              Kesin kanıt sayılmaz — şüpheli videoyu paylaşma, güvenilir kaynaklardan doğrula!
            </div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 30 — Sorumluluk Kimin? (Yapay Zekâ ve Hukuk) */
export function Scene30AiLaw(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'hukuki soruları', fallbackProgress: 0.1 },
    { phrase: 'yanlış bir öneri', fallbackProgress: 0.28 },
    { phrase: 'şirketin', fallbackProgress: 0.48 },
    { phrase: 'kullanıcının', fallbackProgress: 0.66 },
    { phrase: 'yasa ve adalet', fallbackProgress: 0.84 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'şirketin', 0.35, 0.9));

  return (
    <BilisimStage
      ariaLabel="Yapay Zekâ ve Hukuk"
      title="Sorumluluk Kimin?"
      rightTag="Hukuk ve Sorumluluk"
      caption={stage >= 5 ? 'Hukuki sorumluluk olayın koşullarına göre şirket ve kullanıcı rolleriyle değerlendirilir.' : undefined}
      cameraPreset="zoom-out"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] flex flex-col justify-between gap-4">
        {/* SVG Sorumluluk Bağlantı Şeması */}
        <div className="flex-1 rounded-2xl bg-white border-2 border-slate-200 shadow-md p-5">
          <svg viewBox="0 0 1080 300" className="w-full h-full">
            {/* Sol: Geliştirici Şirket */}
            <rect
              x="40"
              y="40"
              width="290"
              height="190"
              rx="18"
              fill={stage >= 3 ? '#EFF6FF' : '#F8FAFC'}
              stroke={stage >= 3 ? '#2563EB' : '#CBD5E1'}
              strokeWidth="3"
            />
            <text x="185" y="96" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1E3A8A">
              Geliştirici Şirket
            </text>
            <text x="185" y="136" textAnchor="middle" fontSize="16" fontWeight="700" fill="#334155">
              Güvenli ürün sunma ve
            </text>
            <text x="185" y="162" textAnchor="middle" fontSize="16" fontWeight="700" fill="#334155">
              riskleri azaltma sorumluluğu
            </text>

            {/* Bağlantı 1 */}
            <line x1="330" y1="135" x2="405" y2="135" stroke="#64748B" strokeWidth="3.5" strokeDasharray="7 5" />

            {/* Orta: Yasa ve Adalet */}
            <rect
              x="405"
              y="26"
              width="270"
              height="218"
              rx="20"
              fill={stage >= 5 ? '#F5F3FF' : '#F8FAFC'}
              stroke={stage >= 5 ? '#7C3AED' : '#CBD5E1'}
              strokeWidth="3.5"
            />
            <text x="540" y="90" textAnchor="middle" fontSize="24" fontWeight="900" fill="#4C1D95">
              Yasa ve Adalet
            </text>
            <text x="540" y="132" textAnchor="middle" fontSize="16" fontWeight="800" fill="#5B21B6">
              Olayın koşullarına göre
            </text>
            <text x="540" y="158" textAnchor="middle" fontSize="16" fontWeight="800" fill="#5B21B6">
              sorumluluğu değerlendirir
            </text>

            {/* Bağlantı 2 */}
            <line x1="675" y1="135" x2="750" y2="135" stroke="#64748B" strokeWidth="3.5" strokeDasharray="7 5" />

            {/* Sağ: Kullanıcı */}
            <rect
              x="750"
              y="40"
              width="290"
              height="190"
              rx="18"
              fill={stage >= 4 ? '#ECFEFF' : '#F8FAFC'}
              stroke={stage >= 4 ? '#0891B2' : '#CBD5E1'}
              strokeWidth="3"
            />
            <text x="895" y="96" textAnchor="middle" fontSize="22" fontWeight="900" fill="#164E63">
              Kullanıcı
            </text>
            <text x="895" y="136" textAnchor="middle" fontSize="16" fontWeight="700" fill="#334155">
              Sonucu kontrol etme ve
            </text>
            <text x="895" y="162" textAnchor="middle" fontSize="16" fontWeight="700" fill="#334155">
              doğru kullanma sorumluluğu
            </text>
          </svg>
        </div>

        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 flex items-center justify-center gap-3 text-[18px] font-black text-amber-950">
          <Scale className="w-6 h-6 text-amber-700 shrink-0" />
          Yanlış öneride yalnızca bilgisayarı suçlamak yeterli değildir; hukuk olayın şartlarına bakar.
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 31 — Sistem Öyle Dedi Demek Yeterli mi? (Sağlık Uygulaması Örneği) */
export function Scene31ResponsibilityExample(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'yanlış bir öneri', fallbackProgress: 0.1 },
    { phrase: 'güvenli bir sistem', fallbackProgress: 0.32 },
    { phrase: 'yalnızca uygulamanın önerisine', fallbackProgress: 0.54 },
    { phrase: 'gerekli kontrolleri', fallbackProgress: 0.72 },
    { phrase: 'sorumluluğu ortadan kaldırmaz', fallbackProgress: 0.88 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'gerekli kontrolleri', 0.55, 0.92));

  return (
    <BilisimStage
      ariaLabel="Sağlık Uygulaması Sorumluluk Örneği"
      title="Sistem Öyle Dedi Demek Yeterli mi?"
      rightTag="Temsilî Örnek"
      caption={stage >= 5 ? '“Bilgisayar öyle söyledi” demek sorumluluğu ortadan kaldırmaz; uzman kontrolü gerekir.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* SOL: Temsilî Mobil Uygulama Ekranı */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-rose-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900">Temsilî Sağlık Uygulaması</span>
            <AlertTriangle className="w-6 h-6 text-rose-600" />
          </div>
          <div className="my-3 flex-1 rounded-xl bg-rose-50 border-2 border-rose-200 p-5 flex flex-col justify-center gap-3">
            <div className="px-3 py-1 rounded-md bg-rose-600 text-white text-[13px] font-black self-start">
              Hatalı Öneri Uyarısı
            </div>
            <div className="text-[19px] font-extrabold text-rose-950 leading-relaxed">
              Sağlık gibi kritik konularda tek başına yapay zekâ uygulamasına güvenilemez!
            </div>
          </div>
          <div className="text-[14px] font-bold text-slate-600">
            Doktor ve uzman görüşü zorunludur.
          </div>
        </div>

        {/* SAĞ: Sorumluluk Zinciri */}
        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div
            className="rounded-2xl bg-white border-2 p-5 flex items-center gap-4 shadow-sm transition-all duration-400"
            style={{
              opacity: stage >= 2 ? 1 : 0.35,
              borderColor: stage >= 2 ? '#0284C7' : '#E2E8F0',
            }}
          >
            <Building2 className="w-8 h-8 text-sky-600 shrink-0" />
            <div className="text-[18px] font-black text-slate-900">
              1. Şirket: Güvenli ve test edilmiş sistem sunmakla sorumludur.
            </div>
          </div>

          <div
            className="rounded-2xl bg-white border-2 p-5 flex items-center gap-4 shadow-sm transition-all duration-400"
            style={{
              opacity: stage >= 4 ? 1 : 0.35,
              borderColor: stage >= 4 ? '#10B981' : '#E2E8F0',
            }}
          >
            <Users className="w-8 h-8 text-emerald-600 shrink-0" />
            <div className="text-[18px] font-black text-emerald-950">
              2. Kullanıcı: Uzman kontrolü ve gerekli doğrulamayı yapmalıdır.
            </div>
          </div>

          <div
            className="rounded-2xl bg-amber-100 border-2 border-amber-400 p-5 text-center text-[19px] font-black text-amber-950 transition-opacity duration-400"
            style={{ opacity: stage >= 5 ? 1 : 0.35 }}
          >
            “Bilgisayar öyle söyledi” sorumluluğu ortadan kaldırmaz!
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 32 — Bilgiyi Gerçek Hayatta Kullan (Okul Panosunu Tamamlama) */
export function Scene32ProjectCompletion(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'okul panosuna', fallbackProgress: 0.08 },
    { phrase: 'metin üreticiyi', fallbackProgress: 0.24 },
    { phrase: 'görsel üreticiyi', fallbackProgress: 0.4 },
    { phrase: 'komut hazırladın', fallbackProgress: 0.54 },
    { phrase: 'bilgileri kontrol ettin', fallbackProgress: 0.68 },
    { phrase: 'telif haklarına', fallbackProgress: 0.8 },
    { phrase: 'amacına uygun kullandın', fallbackProgress: 0.9 },
  ]);

  const outT = easeOutCubic(cueProgress(props, 'amacına uygun kullandın', 0.75, 0.98));
  useSceneSfx(stage === 7, props.isPlaying, 'correct', 0.16);

  return (
    <BilisimStage
      ariaLabel="Okul Panosunu Tamamlama"
      title="Bilgiyi Gerçek Hayatta Kullan"
      rightTag="Proje Tamamlandı"
      caption={stage >= 7 ? 'Doğru araç, açık komut, doğrulama ve etik ilkelerle okul panosu hazır!' : undefined}
      cameraPreset="zoom-out"
      cameraProgress={outT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* SOL: Canlı Montajlanan Okul Panosu */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-emerald-400 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
            <span className="text-[21px] font-black text-slate-900">Çevre Kirliliği Okul Panosu</span>
            <span
              className="px-3.5 py-1 rounded-full text-white text-[14px] font-black transition-colors"
              style={{ backgroundColor: stage >= 7 ? '#059669' : '#0284C7' }}
            >
              {stage >= 7 ? 'Tamamlandı' : 'Hazırlanıyor'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 my-3 flex-1">
            <div
              className="rounded-xl border-2 p-4 flex flex-col justify-center transition-all duration-400"
              style={{
                opacity: stage >= 2 ? 1 : 0.3,
                backgroundColor: stage >= 2 ? '#F0F9FF' : '#F8FAFC',
                borderColor: stage >= 2 ? '#38BDF8' : '#E2E8F0',
              }}
            >
              <FileText className="w-7 h-7 text-sky-700 mb-2" />
              <div className="text-[18px] font-black text-slate-900">Doğrulanmış Bilgi</div>
              <div className="text-[15px] font-bold text-slate-700 mt-1">Metin üretici + kaynak kontrolü</div>
            </div>

            <div
              className="rounded-xl border-2 p-4 flex flex-col justify-center transition-all duration-400"
              style={{
                opacity: stage >= 3 ? 1 : 0.3,
                backgroundColor: stage >= 3 ? '#F5F3FF' : '#F8FAFC',
                borderColor: stage >= 3 ? '#A78BFA' : '#E2E8F0',
              }}
            >
              <ImageIcon className="w-7 h-7 text-violet-700 mb-2" />
              <div className="text-[18px] font-black text-slate-900">Özgün Doğa Görseli</div>
              <div className="text-[15px] font-bold text-slate-700 mt-1">Açık komutla üretildi</div>
            </div>
          </div>

          <div
            className="rounded-xl border-2 px-4 py-2.5 text-[15px] font-extrabold text-center transition-opacity duration-400"
            style={{
              opacity: stage >= 6 ? 1 : 0.3,
              backgroundColor: '#ECFDF5',
              borderColor: '#10B981',
              color: '#065F46',
            }}
          >
            Kaynaklar ve Telif / Atıf Açıklamaları Eklendi
          </div>
        </div>

        {/* SAĞ: Tamamlanan Kontrol Listesi */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          {[
            { text: 'Doğru araçlar seçildi', minStage: 2 },
            { text: 'Açık komutlar yazıldı', minStage: 4 },
            { text: 'Bilgiler doğrulandı', minStage: 5 },
            { text: 'Telif ve etik gözetildi', minStage: 6 },
          ].map((item) => {
            const done = stage >= item.minStage;
            return (
              <div
                key={item.text}
                className="rounded-xl bg-white border-2 px-5 py-4 flex items-center gap-3.5 transition-all duration-400"
                style={{
                  opacity: done ? 1 : 0.35,
                  borderColor: done ? '#10B981' : '#E2E8F0',
                }}
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <span className="text-[18px] font-black text-slate-900">{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 33 — Neler Öğrendik? (Konu Özeti) */
export function Scene33LessonSummary(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'dijital uygulamalardır', fallbackProgress: 0.1 },
    { phrase: 'ihtiyaca göre seçilir', fallbackProgress: 0.28 },
    { phrase: 'açık ve anlaşılır', fallbackProgress: 0.44 },
    { phrase: 'doğruluk ve verimlilik', fallbackProgress: 0.6 },
    { phrase: 'telif hakları', fallbackProgress: 0.76 },
    { phrase: 'insandadır', fallbackProgress: 0.9 },
  ]);

  const outT = easeOutCubic(cueProgress(props, 'insandadır', 0.78, 0.98));

  const steps = [
    { title: '1. YZ Araçları', desc: 'Belirli görevler için dijital uygulamalar', color: '#0284C7', minStage: 1 },
    { title: '2. Doğru Seçim', desc: 'Popülerliğe değil ihtiyaca göre seçim', color: '#7C3AED', minStage: 2 },
    { title: '3. Açık Komut', desc: 'Konu, nesne, biçim ve sınır belirtme', color: '#D97706', minStage: 3 },
    { title: '4. Kontrol & Verimlilik', desc: 'Hız + doğruluk + kaynak kontrolü', color: '#059669', minStage: 4 },
    { title: '5. Etik & Güvenlik', desc: 'Mahremiyet, telif, deepfake bilinci', color: '#E11D48', minStage: 5 },
    { title: '6. İnsan Denetimi', desc: 'Son karar ve sorumluluk insandadır', color: '#1D4ED8', minStage: 6 },
  ];

  return (
    <BilisimStage
      ariaLabel="Konu Özeti"
      title="Neler Öğrendik?"
      rightTag="BTY.6.5.2 Özeti"
      caption={stage >= 6 ? 'Seç, kullan, değerlendir, sorumluluk al — son karar her zaman insandadır.' : undefined}
      cameraPreset="zoom-out"
      cameraProgress={outT}
    >
      <div className="absolute top-[130px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-3 gap-4 content-center">
        {steps.map((c) => {
          const active = stage >= c.minStage;
          return (
            <div
              key={c.title}
              className="rounded-2xl bg-white border-2 p-5 h-[176px] flex flex-col justify-between shadow-sm transition-all duration-400"
              style={{
                opacity: active ? 1 : 0.35,
                borderColor: active ? c.color : '#E2E8F0',
              }}
            >
              <div className="text-[20px] font-black" style={{ color: c.color }}>
                {c.title}
              </div>
              <div className="text-[17px] font-bold text-slate-800">{c.desc}</div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}
