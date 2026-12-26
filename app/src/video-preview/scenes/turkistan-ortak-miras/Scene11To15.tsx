'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import { BookOpen, Calendar, Coins, Compass, Feather, Globe, HeartPulse, Landmark, Languages, Scale, ScrollText, Sparkles } from 'lucide-react';
import { StagePointerCursor, VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { r2, TOM_COLORS, useSceneSfx } from './shared';

/** SAHNE 11 — TIP, HUKUK VE DEVLET KURUMLARI (process-flow) */
export function TomScene11TipHukukKurumlar(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const healthT = easeOutCubic(cueProgress(props, 'Tıbb-ı Nebevî', 0.08, 0.28, 0.8));
  const kadiT = easeOutCubic(cueProgress(props, 'kadılık makamı', 0.28, 0.45, 0.8));
  const beytT = easeOutCubic(cueProgress(props, 'Beytülmal', 0.42, 0.58, 0.8));
  const ebubekirT = easeOutBack(cueProgress(props, 'Hz. Ebu Bekir döneminde', 0.58, 0.72, 0.8));
  const osmanT = easeOutBack(cueProgress(props, 'Hz. Osman döneminde', 0.72, 0.85, 0.8));
  const omerT = easeOutBack(cueProgress(props, 'Hz. Ömer döneminde', 0.85, 0.97, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tıp, Hukuk ve Devlet Kurumları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-teal-800">
          Sağlık • Hukuk • Devlet Kurumları
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hz. Muhammed ve Dört Halife dönemindeki kurumsallaşma"
      eyebrow="Kurumsallaşma"
      title="Tıp, Hukuk ve Devlet Kurumları"
      rightTag="SB.6.3.2"
      caption={omerT > 0.2 ? 'Sağlık, adalet, maliye ve yazılı miras devlet düzenini güçlendirdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col gap-5 justify-between">
        {/* Top Row: Stage 1 (Health) + Stage 2 (Law & Treasury) */}
        <div className="grid grid-cols-12 gap-5 flex-1">
          {/* Stage 1: Health */}
          <div
            className="col-span-5 rounded-2xl bg-white border border-emerald-200 shadow-sm p-5 flex flex-col justify-between"
            style={{ opacity: r2(0.25 + healthT * 0.75) }}
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-emerald-700">1. Aşama • Sağlık</div>
                <div className="text-[18px] font-black text-slate-900">Tıbb-ı Nebevî</div>
              </div>
            </div>
            <div className="text-[14px] text-slate-700 leading-snug">
              Koruyucu sağlık tavsiyeleri ve Hendek Savaşı sırasında kurulan erken dönem sağlık çadırı örnekleri.
            </div>
            <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${Math.round(healthT * 100)}%` }} />
            </div>
          </div>

          {/* Stage 2: Law & Treasury */}
          <div className="col-span-7 rounded-2xl bg-white border border-sky-200 shadow-sm p-5 flex flex-col justify-between">
            <div className="text-[12px] font-bold uppercase tracking-wider text-sky-700">2. Aşama • Hukuk ve Maliye</div>
            <div className="grid grid-cols-2 gap-4 my-2 flex-1">
              <div
                className="rounded-xl bg-sky-50/70 border border-sky-200 p-4 flex flex-col justify-center gap-1.5"
                style={{ opacity: r2(0.2 + kadiT * 0.8) }}
              >
                <div className="flex items-center gap-2 text-sky-900 font-black text-[17px]">
                  <Scale className="w-5 h-5" /> Kadılık Makamı
                </div>
                <div className="text-[13px] text-slate-600">Adalet işlerinin bağımsız yürütülmesi</div>
              </div>
              <div
                className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 flex flex-col justify-center gap-1.5"
                style={{ opacity: r2(0.2 + beytT * 0.8) }}
              >
                <div className="flex items-center gap-2 text-amber-900 font-black text-[17px]">
                  <Coins className="w-5 h-5" /> Beytülmal
                </div>
                <div className="text-[13px] text-slate-600">Kamu kaynaklarını yöneten devlet hazinesi</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Stage 3 (Written Heritage Timeline) */}
        <div className="h-[146px] rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold uppercase tracking-wider text-teal-700">3. Aşama • Yazılı Miras ve Takvim</span>
            <span className="text-[13px] font-bold text-slate-500">Dört Halife Dönemi</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { who: 'Hz. Ebu Bekir', what: 'Kur’an-ı Kerim kitap hâline getirildi', t: ebubekirT, icon: BookOpen },
              { who: 'Hz. Osman', what: 'Kur’an nüshaları çoğaltıldı', t: osmanT, icon: ScrollText },
              { who: 'Hz. Ömer', what: 'Hicri takvim uygulanmaya başlandı', t: omerT, icon: Calendar },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.who}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 flex items-center gap-3"
                  style={{
                    opacity: r2(0.2 + item.t * 0.8),
                    borderColor: item.t > 0.4 ? TOM_COLORS.teal : '#E2E8F0',
                  }}
                >
                  <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[15px] font-black text-slate-900">{item.who}</div>
                    <div className="text-[12px] font-semibold text-slate-600 leading-tight">{item.what}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — EMEVÎLER VE ENDÜLÜS (timeline-map) */
export function TomScene12EmevilerEndulus(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const coinT = easeOutCubic(cueProgress(props, 'İslam parasının standartlaştırılması', 0.08, 0.28, 0.8));
  const langT = easeOutCubic(cueProgress(props, 'Arapçanın resmî yönetim dili', 0.26, 0.44, 0.8));
  const endulusT = easeInOutCubic(cueProgress(props, 'Endülüs Emevî Devleti', 0.46, 0.66, 0.9));
  const kurtubaT = easeOutBack(cueProgress(props, 'Kurtuba Ulu Camii', 0.62, 0.8, 0.8));
  const mevaliT = easeOutCubic(cueProgress(props, 'mevali politikası', 0.8, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Emevîler ve Endülüs" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-slate-900">
          Emevîler ve Endülüs
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Emevîler dönemi yönetim, Endülüs bilim mirası ve mevali politikası"
      eyebrow="VII–VIII. Yüzyıl"
      title="Emevîler ve Endülüs"
      rightTag="SB.6.3.2"
      caption={mevaliT > 0.25 ? 'Endülüs’te bilim ve mimari gelişirken mevali politikası eşitsizliklere yol açtı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 min-h-0 overflow-hidden">
        {/* Left: Abdülmelik Standardization + Mevali Comparison */}
        <div className="col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex-1 flex flex-col justify-between">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-700">Abdülmelik Dönemi</div>
            <div className="space-y-3 my-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200" style={{ opacity: r2(0.25 + coinT * 0.75) }}>
                <Coins className="w-6 h-6 text-amber-700 shrink-0" />
                <div>
                  <div className="text-[15px] font-black text-slate-900">İslam Parasının Standartlaştırılması</div>
                  <div className="text-[12px] text-slate-600">Ortak ekonomik ölçü ve ticari birlik</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-sky-50/80 border border-sky-200" style={{ opacity: r2(0.25 + langT * 0.75) }}>
                <Languages className="w-6 h-6 text-sky-700 shrink-0" />
                <div>
                  <div className="text-[15px] font-black text-slate-900">Resmî Yönetim Dili: Arapça</div>
                  <div className="text-[12px] text-slate-600">Devlet yazışmalarında birlik sağlandı</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mevali Policy Critical Balance */}
          <div
            className="rounded-2xl bg-rose-50/80 border border-rose-200 shadow-sm p-4"
            style={{ opacity: r2(0.2 + mevaliT * 0.8) }}
          >
            <div className="text-[15px] font-black text-rose-900">Mevali Politikası</div>
            <div className="text-[13px] text-rose-950/85 mt-1 leading-snug">
              Arap olmayan Müslümanlara yönelik ayrıcalık farkları toplumsal eşitsizliklere neden oldu.
            </div>
          </div>
        </div>

        {/* Right: Schematic Western Mediterranean -> Andalusia & Cordoba */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-teal-700" />
              <span className="text-[17px] font-black text-slate-900">İspanya • Endülüs Emevî Devleti</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-[12px] font-bold">Batı Akdeniz Havzası</span>
          </div>

          {/* Schematic West-to-East Knowledge & Geographic Vector + Real Kurtuba Photo */}
          <div className="grid grid-cols-12 gap-3 my-2 flex-1 items-stretch min-h-0 overflow-hidden">
            <svg viewBox="0 0 420 260" className="col-span-7 w-full h-full rounded-xl">
              <rect x="0" y="0" width="420" height="260" rx="14" fill="#E4EFF7" />
              {/* Schematic Iberian Peninsula & Eastern Med Regions */}
              <rect x="26" y="42" width="160" height="122" rx="22" fill="#F1F4EE" stroke="#94A3B8" strokeWidth="2" />
              <text x="106" y="72" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">
                İber Yarımadası (İspanya)
              </text>

              {/* Andalusia highlight */}
              <rect
                x="36"
                y="92"
                width="140"
                height="56"
                rx="14"
                fill={TOM_COLORS.teal}
                fillOpacity={r2(0.18 * endulusT)}
                stroke={TOM_COLORS.teal}
                strokeWidth="2.5"
              />
              <text x="106" y="118" textAnchor="middle" fill={TOM_COLORS.text} fontSize="14" fontWeight="900">
                Endülüs / Kurtuba
              </text>
              <text x="106" y="137" textAnchor="middle" fill={TOM_COLORS.teal} fontSize="11.5" fontWeight="800">
                Kurtuba Ulu Camii
              </text>

              {/* Eastern Mediterranean */}
              <rect x="256" y="88" width="142" height="96" rx="18" fill="#F1F4EE" stroke="#94A3B8" strokeWidth="2" />
              <text x="327" y="132" textAnchor="middle" fill={TOM_COLORS.text} fontSize="13" fontWeight="800">
                Doğu Akdeniz & Şam
              </text>

              {/* Knowledge & Library Route */}
              <path
                d="M 256 132 Q 212 68 176 120"
                fill="none"
                stroke={TOM_COLORS.warning}
                strokeWidth="3.5"
                strokeDasharray="160 160"
                strokeDashoffset={r2(160 * (1 - kurtubaT))}
              />
            </svg>

            <div
              className="col-span-5 rounded-xl overflow-hidden border border-slate-300 bg-[#FAF6EE] relative flex flex-col items-center justify-center"
              style={{ opacity: r2(Math.max(0.75, kurtubaT)) }}
            >
              <img
                src={videoAssetUrl('turkistan-ortak-miras/kurtuba-ulu-camii.jpg')}
                alt="Kurtuba Ulu Camii kemerleri"
                className="w-full h-full object-contain p-1"
              />
              <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[11.5px] font-bold text-center">
                Kurtuba Ulu Camii
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[14px] font-bold text-slate-700" style={{ opacity: r2(kurtubaT) }}>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-600" /> Kütüphaneler ve Bilimsel Faaliyetler
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-teal-700" /> Kurtuba Ulu Camii
            </span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — BEYTÜLHİKME: BİLGİNİN YOLCULUĞU (interface-simulation) */
export function TomScene13Beytulhikme(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Bağdat’ta kurulan Beytülhikme', fallbackProgress: 0.2 },
    { phrase: 'Farklı medeniyetlerin oluşturduğu eserler', fallbackProgress: 0.42 },
    { phrase: 'Arapçaya çevrildi', fallbackProgress: 0.62 },
    { phrase: 'yeni çalışmalar için temel oluşturdu', fallbackProgress: 0.8 },
    { phrase: 'aktarılarak gelişmeye devam etti', fallbackProgress: 0.92 },
  ]);

  const cursorMove = stage === 1 ? easeInOutCubic(Math.min(1, stageProgress * 1.8)) : 1;
  const cursorX = lerp(820, 270, cursorMove);
  const cursorY = lerp(420, 290, cursorMove);
  const translateT = stage >= 2 ? easeInOutCubic(stage === 2 ? stageProgress : 1) : 0;
  const networkT = stage >= 3 ? easeOutCubic(stage === 3 ? stageProgress : 1) : 0;

  useSceneSfx(stage === 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Beytülhikme" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-teal-800">
          Beytülhikme • Bağdat
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Abbâsîler döneminde Bağdat’taki Beytülhikme tercüme simülasyonu"
      eyebrow="Abbâsîler • Bilim ve Tercüme"
      title="Beytülhikme: Bilginin Yolculuğu"
      rightTag="SB.6.3.2"
      caption={stage >= 4 ? 'Bilgi tek bir topluma ait değildir; korunur, çevrilir ve aktarılarak gelişir' : undefined}
    >
      {/* Light, scholarly archive & translation studio panel */}
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl bg-white/95 border border-stone-300/90 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col">
        {/* Top Bar */}
        <div className="h-[48px] px-5 bg-[#F6F3EC] border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-teal-800 font-black text-[15px]">
            <BookOpen className="w-4 h-4" /> Bağdat • Beytülhikme Arşiv ve Tercüme Merkezi
          </div>
          <span className="px-3 py-0.5 rounded-full bg-white border border-stone-200 text-[12px] font-bold text-slate-700">
            Bilgi Aktarım Süreci
          </span>
        </div>

        {/* 3-Column Translation Pipeline */}
        <div className="flex-1 p-5 grid grid-cols-12 gap-5 relative">
          {/* Column 1: Source Works */}
          <div className="col-span-4 rounded-xl bg-slate-50/90 border border-slate-200 p-4 flex flex-col justify-between">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-700">1. Kaynak Eserler</div>
            <div className="space-y-2.5 my-2">
              {[
                { name: 'Antik Yunan Eserleri', active: stage >= 1 },
                { name: 'Hint Matematik & Astronomi Kaynakları', active: stage >= 1 },
                { name: 'Diğer Bilgi Gelenekleri', active: stage >= 1 },
              ].map((src, i) => (
                <div
                  key={src.name}
                  className="p-3 rounded-lg border text-[13.5px] font-bold"
                  style={{
                    opacity: r2(src.active ? 1 : 0.4),
                    backgroundColor: i === 0 && stage >= 1 ? '#E0F2FE' : '#FFFFFF',
                    borderColor: i === 0 && stage >= 1 ? '#0284C7' : '#CBD5E1',
                    color: '#0F172A',
                  }}
                >
                  {src.name}
                </div>
              ))}
            </div>
            <div className="text-[12px] font-semibold text-slate-600">Farklı dillerden seçilen eserler</div>
          </div>

          {/* Column 2: Translation Layer (real readable examples, zero bar-placeholders) */}
          <div className="col-span-4 rounded-xl bg-[#FAF6EE] border border-[#D8CBB4] p-4 flex flex-col justify-between">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">2. Tercüme Süreci</div>
            <div className="my-2 p-3.5 rounded-lg bg-white border border-[#E2D6C1] space-y-2.5">
              <div className="text-[12.5px] font-extrabold text-stone-700 border-b border-stone-100 pb-1.5">
                Kaynak Metin → Arapça Çeviri
              </div>
              {[
                'Geometri → Hendese',
                'Tıp Bilgisi → Külliyat',
                'Sayı Sistemi → El-Cebr',
              ].map((pair, line) => {
                const lt = clamp01((translateT - line * 0.18) / 0.45);
                return (
                  <div
                    key={pair}
                    className="px-2.5 py-1.5 rounded-md bg-amber-50/80 border border-amber-200/80 text-[13px] font-bold text-stone-800"
                    style={{ opacity: r2(0.25 + lt * 0.75) }}
                  >
                    {pair}
                  </div>
                );
              })}
              <div className="text-[12.5px] font-extrabold text-teal-800 pt-1" style={{ opacity: r2(translateT) }}>
                Eski bilgiler korundu ve incelendi
              </div>
            </div>
            <div className="text-[12px] font-semibold text-stone-600">Çok dilli bilim insanları</div>
          </div>

          {/* Column 3: New Scientific Fields */}
          <div className="col-span-4 rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 flex flex-col justify-between">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-emerald-800">3. Yeni Çalışmalar</div>
            <div className="grid grid-cols-1 gap-2.5 my-2">
              {['Matematik & Cebir', 'Tıp & Eczacılık', 'Felsefe & Astronomi'].map((field, i) => {
                const ft = clamp01((networkT - i * 0.18) / 0.45);
                return (
                  <div
                    key={field}
                    className="p-3 rounded-lg bg-white border border-emerald-300 text-[14px] font-extrabold text-emerald-950 flex items-center justify-between shadow-sm"
                    style={{ opacity: r2(0.25 + ft * 0.75) }}
                  >
                    <span>{field}</span>
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                  </div>
                );
              })}
            </div>
            <div className="text-[12px] font-semibold text-emerald-900/80">Ortak insanlık mirasına katkı</div>
          </div>

          <StagePointerCursor
            x={cursorX}
            y={cursorY}
            clicking={stage === 1 && stageProgress > 0.65}
            opacity={stage === 1 ? 1 : 0}
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — İBN-İ SİNA VE TIP BİLİMİ (macro-focus) */
export function TomScene14IbniSina(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const lifeT = easeOutCubic(cueProgress(props, '980 ile 1037 yılları', 0.22, 0.4, 0.8));
  const transT = easeInOutCubic(cueProgress(props, 'farklı dillere çevrildi', 0.64, 0.82, 0.8));
  const euroT = easeInOutCubic(cueProgress(props, 'tıp eğitimini uzun süre etkiledi', 0.8, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İbn-i Sina ve Tıp Bilimi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-teal-800">
          İbn-i Sina • el-Kânûn fi’t-Tıbb
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İbn-i Sina ve el-Kânûn fi’t-Tıbb eserinin etkisi"
      eyebrow="Bilim Tarihi • 980–1037"
      title="İbn-i Sina ve Tıp Bilimi"
      rightTag="SB.6.3.2"
      caption={euroT > 0.25 ? 'el-Kânûn fi’t-Tıbb farklı dillere çevrilerek Avrupa’da tıp eğitimini etkiledi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 min-h-0 overflow-hidden">
        {/* Left: Book Macro Focus + Real Manuscript */}
        <div className="col-span-6 rounded-2xl bg-white border border-amber-300 shadow-md p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[13px] font-black">
              980 – 1037
            </span>
            <span className="text-[13px] font-bold text-slate-700" style={{ opacity: r2(0.75 + lifeT * 0.25) }}>
              Hekim ve Düşünür
            </span>
          </div>

          <div className="mt-3 flex-1 min-h-0 rounded-xl bg-gradient-to-br from-amber-50 to-white border border-amber-200 p-4 flex flex-col justify-between gap-3 overflow-hidden">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[19px] font-black text-slate-900">el-Kânûn fi’t-Tıbb</div>
                <div className="text-[12.5px] font-semibold text-slate-600">Sistemli Tıp Bilgileri</div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-3 flex-1 min-h-0 items-stretch overflow-hidden">
              <div className="col-span-5 h-[205px] shrink-0 rounded-lg overflow-hidden border border-amber-200 bg-[#FAF6EE] flex items-center justify-center">
                <img
                  src={videoAssetUrl('turkistan-ortak-miras/ibni-sina-kanun.jpg')}
                  alt="İbn-i Sina el-Kânûn fi't-Tıbb el yazması"
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <div className="col-span-7 grid grid-cols-1 gap-2 content-center">
                {['Hastalık Tanımları', 'Tedavi Yöntemleri', 'İlaç Bilgisi', 'Koruyucu Hekimlik'].map((chapter) => (
                  <div key={chapter} className="px-3 py-2 rounded-lg bg-white border border-amber-200 text-[13px] font-bold text-slate-800">
                    {chapter}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Cross-Regional Translation & European Medical Education Impact */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-teal-800">
            <Globe className="w-5 h-5" />
            <span className="text-[17px] font-black">Bilginin Kıtalararası Aktarımı</span>
          </div>

          <svg viewBox="0 0 520 230" className="w-full h-[210px]">
            <g transform="translate(110, 115)">
              <rect x="-82" y="-34" width="164" height="68" rx="14" fill={TOM_COLORS.tealSoft} stroke={TOM_COLORS.teal} strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" fill={TOM_COLORS.text} fontSize="15" fontWeight="900">
                İslam Medeniyeti
              </text>
              <text x="0" y="18" textAnchor="middle" fill={TOM_COLORS.teal} fontSize="12" fontWeight="800">
                Bilimsel Birikim
              </text>
            </g>

            {/* Transfer Curve */}
            <path
              d="M 192 115 Q 260 55 328 115"
              fill="none"
              stroke={TOM_COLORS.warning}
              strokeWidth="4"
              strokeDasharray="180 180"
              strokeDashoffset={r2(180 * (1 - transT))}
            />
            {transT > 0.3 && (
              <text x="260" y="62" textAnchor="middle" fill={TOM_COLORS.warning} fontSize="13" fontWeight="900">
                Farklı Dillere Çeviri
              </text>
            )}

            <g transform="translate(410, 115)" opacity={r2(0.25 + euroT * 0.75)}>
              <rect x="-82" y="-34" width="164" height="68" rx="14" fill={TOM_COLORS.infoSoft} stroke={TOM_COLORS.info} strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" fill={TOM_COLORS.text} fontSize="15" fontWeight="900">
                Avrupa Üniversiteleri
              </text>
              <text x="0" y="18" textAnchor="middle" fill={TOM_COLORS.info} fontSize="12" fontWeight="800">
                Uzun Süreli Tıp Eğitimi
              </text>
            </g>
          </svg>

          <div className="text-[13px] font-bold text-slate-600">
            İbn-i Sina, İslam medeniyetinin bilimsel birikimi içinde yetişmiş büyük bir hekimdir.
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15A — KİTAP SANATLARI: HÜSN-Ü HAT VE TEZHİP (spatial-transformation) */
export function TomScene15aKitapSanatlari(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const hatT = easeInOutCubic(cueProgress(props, 'hüsn-ü hat', 0.14, 0.52, 0.9));
  const tezhipT = easeOutCubic(cueProgress(props, 'tezhip', 0.5, 0.92, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kitap Sanatları: Hüsn-ü Hat ve Tezhip" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-teal-800">
          Hüsn-ü Hat • Tezhip
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hüsn-ü hat ve tezhip kitap sanatları"
      eyebrow="Sanat ve Estetik"
      title="Kitap Sanatları: Hüsn-ü Hat ve Tezhip"
      rightTag="SB.6.3.2"
      caption={tezhipT > 0.25 ? 'Güzel yazı ve altın süsleme kitap sanatlarında birlikte gelişti' : undefined}
    >
      <div className="absolute left-[72px] right-[72px] top-[128px] bottom-[144px] grid grid-cols-2 gap-6 min-h-0 overflow-hidden">
        <div
          className="rounded-2xl bg-white border shadow-md p-5 flex flex-col justify-between gap-3 min-h-0 overflow-hidden"
          style={{ borderColor: hatT > 0.2 ? TOM_COLORS.teal : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between text-slate-900 shrink-0">
            <div className="flex items-center gap-2">
              <Feather className="w-5 h-5 text-teal-700" />
              <span className="text-[19px] font-black">Hüsn-ü Hat</span>
            </div>
            <span className="px-3 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[12px] font-bold">Güzel Yazı</span>
          </div>
          <div className="h-[260px] shrink-0 rounded-xl overflow-hidden border border-stone-200 bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/husnu-hat.jpg')}
              alt="Hüsn-ü Hat sanatı örneği"
              className="w-full h-full object-contain p-1.5"
              style={{ transform: `scale(${lerp(1, 1.04, hatT).toFixed(3)})` }}
            />
          </div>
          <div className="text-[14px] font-bold text-slate-700 shrink-0">
            Ölçülü harf kompozisyonu ve güzel yazı sanatı
          </div>
        </div>

        <div
          className="rounded-2xl bg-white border shadow-md p-5 flex flex-col justify-between gap-3 min-h-0 overflow-hidden"
          style={{ borderColor: tezhipT > 0.2 ? TOM_COLORS.warning : '#FDE68A' }}
        >
          <div className="flex items-center justify-between text-amber-950 shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span className="text-[19px] font-black">Tezhip</span>
            </div>
            <span className="px-3 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[12px] font-bold">Altın Süsleme</span>
          </div>
          <div className="h-[260px] shrink-0 rounded-xl overflow-hidden border border-amber-200 bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/tezhip.jpg')}
              alt="Tezhip sanatı örneği"
              className="w-full h-full object-contain p-1.5"
              style={{ transform: `scale(${lerp(1, 1.05, tezhipT).toFixed(3)})` }}
            />
          </div>
          <div className="text-[14px] font-bold text-slate-700 shrink-0">
            El yazması eserleri altın ve geometrik motiflerle bezeme sanatı
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15B — İSLAM MİMARİSİ: SAMERRA ULU CAMİİ (macro-focus) */
export function TomScene15bSamerraMimari(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const samarraT = easeOutCubic(cueProgress(props, 'Samerra Ulu Camii', 0.1, 0.45, 0.9));
  const spiralT = easeInOutCubic(cueProgress(props, 'sarmal minaresiyle', 0.42, 0.92, 1.0));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Samerra Ulu Camii" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-teal-800">
          Samerra Ulu Camii
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Abbâsî dönemi Samerra Ulu Camii ve sarmal minaresi"
      eyebrow="Mimari Miras • Abbâsî Dönemi"
      title="İslam Mimarisi: Samerra Ulu Camii"
      rightTag="SB.6.3.2"
      caption={spiralT > 0.25 ? 'Yükselen sarmal minare formu İslam mimarisinin özgün örneklerindendir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        <div className="col-span-7 rounded-2xl bg-white border border-teal-200 shadow-md p-3 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 min-h-0 rounded-xl overflow-hidden bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/samerra-ulu-camii.jpg')}
              alt="Samerra Ulu Camii ve Malviya sarmal minaresi"
              className="w-full h-full object-contain p-1.5"
              style={{ transform: `scale(${lerp(1, 1.06, spiralT).toFixed(3)})` }}
            />
          </div>
        </div>

        <div
          className="col-span-5 rounded-2xl bg-white border shadow-md p-6 flex flex-col justify-between"
          style={{ borderColor: samarraT > 0.25 ? TOM_COLORS.teal : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-teal-950">
              <Landmark className="w-5 h-5 text-teal-700" />
              <span className="text-[19px] font-black">Samerra Ulu Camii</span>
            </div>
            <span className="px-3 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[12px] font-bold">Abbâsîler</span>
          </div>

          <div className="space-y-3 my-3">
            {[
              { title: 'Özgün Sarmal Minare (Malviya)', desc: 'Dıştan dolanarak yükselen helezonik rampa yapısı' },
              { title: 'Anıtsal Avlu Planı', desc: 'Geniş cemaat alanı ve erken İslam şehir mimarisi' },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-[#FAF8F3] border border-stone-200">
                <div className="text-[15.5px] font-black text-slate-900">{item.title}</div>
                <div className="text-[13px] text-slate-600 mt-1">{item.desc}</div>
              </div>
            ))}
          </div>

          <div className="text-[13.5px] font-bold text-teal-800">
            Mimari estetik ve mühendislik birikimini yansıtır.
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
