'use client';

import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe,
  HelpCircle,
  Landmark,
  Map as MapIcon,
  Search,
  Sparkles,
} from 'lucide-react';
import { StagePointerCursor, VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueCard,
  FlagFrame,
  MapBorderLine,
  MapPin,
  NeighborAtlasMap,
  PhotoFrame,
  ThinkTimerPill,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 01 — SEKİZ KOMŞU, TEK ÜLKE */
export function UkdScene01OpeningMap(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const centerT = easeOutCubic(cueProgress(props, 'haritanın tam ortasında Türkiye var', 0.05, 0.25, 0.8));
  const borderT = easeOutCubic(cueProgress(props, 'kara yoluyla ülkemizden başka', 0.26, 0.55, 0.9));
  const neighborsT = easeInOutCubic(cueProgress(props, 'Farklı yönlerde birçok komşu ülke göreceğiz', 0.62, 0.92, 1.0));

  useSceneSfx(neighborsT > 0.15, props.isPlaying, 'whoosh', 0.15);

  const zoom = lerp(3.4, 3.85, Math.max(centerT * 0.4, borderT));
  const cLon = 35.6;
  const cLat = 39.2;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ülkemize Komşu Devletler" thumbnail>
        <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={3.7}>
          <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={3.7} label="Türkiye" color="#0F766E" pulse />
        </NeighborAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkiye ve Çevresindeki Komşu Ülkeler Haritası"
      eyebrow="5. Sınıf • Sosyal Bilgiler"
      title="Ülkemize Komşu Devletler"
      rightTag="SB.5.2.4"
      caption={neighborsT > 0.2 ? 'Kara yoluyla ülkemizden hangi devletlere ulaşabiliriz?' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapPin lon={33.5} lat={39.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="TÜRKİYE" t={1} color="#0F766E" pulse={borderT > 0.2} />
            {/* Kara sınır okları */}
            <MapBorderLine from={[27.2, 41.7]} to={[25.4, 42.6]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[26.4, 41.2]} to={[23.8, 40.6]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[42.6, 41.4]} to={[43.8, 42.1]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[43.6, 40.2]} to={[44.6, 40.2]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[44.6, 39.7]} to={[45.4, 39.2]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[44.3, 38.2]} to={[46.2, 37.8]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[42.8, 37.2]} to={[43.8, 35.8]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />
            <MapBorderLine from={[38.5, 36.8]} to={[38.5, 35.2]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={neighborsT} color="#B45309" strokeWidth={3.5} />

            <MapPin lon={25.2} lat={42.7} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Kuzeybatı" t={neighborsT} color="#B45309" dyLabel={-18} />
            <MapPin lon={23.6} lat={40.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Batı" t={neighborsT} color="#B45309" dyLabel={22} />
            <MapPin lon={44.2} lat={42.2} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Kuzeydoğu" t={neighborsT} color="#B45309" dyLabel={-18} />
            <MapPin lon={46.4} lat={38.3} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Doğu" t={neighborsT} color="#B45309" anchor="start" dxLabel={10} dyLabel={4} />
            <MapPin lon={39.2} lat={35.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Güney" t={neighborsT} color="#B45309" dyLabel={22} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-teal-800">
              <Compass className="w-4 h-4" />
              Konum Odaklı Bakış
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-1">Haritanın Merkezinde Türkiye</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">
              Asya ve Avrupa arasında köprü konumundaki ülkemiz, pek çok devletle komşudur.
            </div>
          </div>

          <CueCard visible={borderT > 0.08} t={borderT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[15px] font-black text-amber-950">Merak Sorusu</div>
                <div className="text-[14px] font-semibold text-amber-900 mt-0.5">
                  Kara yoluyla ülkemizden başka hangi ülkelere geçebiliriz?
                </div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={neighborsT > 0.08} t={neighborsT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 shadow-sm">
              <div className="text-[14px] font-black text-teal-950">Farklı Yönlerde 8 Kara Komşusu</div>
              <div className="text-[13px] font-semibold text-teal-900 mt-0.5">
                Kuzeybatı, batı, kuzeydoğu, doğu ve güney yönlerini adım adım inceleyeceğiz.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — KOMŞU DEVLET VE KARA SINIRI */
export function UkdScene02LandNeighbor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoT = easeOutCubic(cueProgress(props, 'doğrudan sınır paylaşan devlettir', 0.08, 0.35, 0.8));
  const landT = easeOutCubic(cueProgress(props, 'kara komşularımızı inceliyoruz', 0.36, 0.64, 0.8));
  const lineT = easeInOutCubic(cueProgress(props, 'topraklarını birbirinden ayıran resmî çizgidir', 0.65, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Komşu Devlet ve Kara Sınırı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Komşu Devlet • Kara Sınırı</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Komşu Devlet ve Kara Sınırı Kavramı"
      eyebrow="Temel Kavramlar"
      title="Komşu Devlet Ne Demektir?"
      rightTag="Kara Sınırı"
      caption={lineT > 0.2 ? 'Kara sınırı: İki ülkenin topraklarını birbirinden ayıran resmî çizgi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl border border-[#D6CCB8] bg-white shadow-sm overflow-hidden flex items-center justify-center p-4">
          <svg viewBox="0 0 640 380" className="w-full h-full">
            {/* Deniz alanı (kara odağı gelince geri çekilir) */}
            <rect
              x="20"
              y="20"
              width="600"
              height="68"
              rx="14"
              fill="#DBEAFE"
              opacity={r2(lerp(0.95, 0.25, landT))}
            />
            <text
              x="320"
              y="60"
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fill="#1E40AF"
              opacity={r2(lerp(0.95, 0.3, landT))}
            >
              Deniz Alanı (Deniz Komşuluğu)
            </text>

            {/* Ülke A Toprağı */}
            <path
              d="M 30 110 L 315 110 L 330 205 L 300 345 L 30 345 Z"
              fill="#CCFBF1"
              stroke="#0F766E"
              strokeWidth="2.5"
              opacity={r2(lerp(0.75, 1, twoT))}
            />
            <text x="165" y="232" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0F172A">
              Ülke A
            </text>
            <text x="165" y="258" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F766E">
              Kara Toprağı
            </text>

            {/* Ülke B Toprağı */}
            <path
              d="M 315 110 L 610 110 L 610 345 L 300 345 L 330 205 Z"
              fill="#FEF3C7"
              stroke="#B45309"
              strokeWidth="2.5"
              opacity={r2(lerp(0.25, 1, twoT))}
            />
            <text x="470" y="232" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0F172A" opacity={r2(twoT)}>
              Ülke B
            </text>
            <text x="470" y="258" textAnchor="middle" fontSize="15" fontWeight="700" fill="#B45309" opacity={r2(twoT)}>
              Komşu Toprak
            </text>

            {/* Ortak Kara Sınırı Çizgisi */}
            <path
              d="M 315 110 L 330 205 L 300 345"
              fill="none"
              stroke="#DC2626"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="260"
              strokeDashoffset={r2(260 * (1 - lineT))}
            />
            {lineT > 0.35 && (
              <g opacity={r2(lineT)}>
                <rect x="228" y="128" width="176" height="34" rx="17" fill="#DC2626" />
                <text x="316" y="150" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#FFFFFF">
                  Resmî Kara Sınırı
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">1. Komşu Devlet</div>
            <div className="text-[19px] font-black text-slate-900 mt-1">Doğrudan Sınır Paylaşımı</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">
              Başka bir ülkeyle doğrudan kara veya deniz sınırı paylaşan bağımsız devlettir.
            </div>
          </div>

          <CueCard visible={landT > 0.08} t={landT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">2. Ders Odağımız</div>
              <div className="text-[19px] font-black text-slate-900 mt-1">Kara Komşularımız</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Bu konuda Türkiye ile doğrudan kara sınırı olan komşuları inceliyoruz.
              </div>
            </div>
          </CueCard>

          <CueCard visible={lineT > 0.08} t={lineT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">3. Kara Sınırı</div>
              <div className="text-[19px] font-black text-slate-900 mt-1">Resmî Ayırıcı Hat</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                İki ülkenin topraklarını birbirinden ayıran resmî sınır çizgisidir.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — ARAŞTIRMA KAYNAKLARINI SEÇ */
export function UkdScene03ResearchSources(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const planT = easeOutCubic(cueProgress(props, 'çalışma planı hazırlarız', 0.04, 0.22, 0.7));
  const questionT = easeOutCubic(cueProgress(props, 'hangi bilgilere ulaşacağımıza', 0.22, 0.44, 0.7));
  const selectT = easeOutCubic(cueProgress(props, 'hangi kaynaklardan yararlanacağımızı', 0.44, 0.65, 0.7));
  const sourcesT = easeOutCubic(
    cueProgress(props, 'Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri', 0.66, 0.94, 1.0)
  );

  useSceneSfx(sourcesT > 0.2, props.isPlaying, 'pop', 0.14);

  const cursorX = lerp(260, 830, Math.min(1, selectT * 0.7 + sourcesT * 0.3));
  const cursorY = lerp(230, 410, sourcesT);

  const sources = [
    { label: 'Harita', icon: MapIcon, active: sourcesT > 0.1 },
    { label: 'Atlas', icon: Globe, active: sourcesT > 0.28 },
    { label: 'Ansiklopedi', icon: BookOpen, active: sourcesT > 0.46 },
    { label: 'Ders Kitabı', icon: BookOpen, active: sourcesT > 0.64 },
    { label: 'Resmî Siteler', icon: Landmark, active: sourcesT > 0.82 },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Araştırma Kaynaklarını Seç" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Planla • Kaynak Seç</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Araştırma Planı ve Kaynak Seçimi Arayüzü"
      eyebrow="Araştırma Becerisi • SB.5.2.4.a"
      title="Araştırmaya Nereden Başlanır?"
      rightTag="Planla • Kaynak Seç"
      caption={sourcesT > 0.25 ? 'Araştırma öncesi çalışma planı yapılır ve güvenilir kaynaklar belirlenir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Dijital Çalışma Planı Penceresi */}
        <div className="col-span-7 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm p-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2 text-[17px] font-black text-slate-900">
              <Search className="w-5 h-5 text-teal-700" />
              Çalışma Planı
            </div>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-[12px] font-extrabold border border-teal-200">
              Adım 1–2
            </span>
          </div>

          <div
            className="p-3.5 rounded-xl border border-teal-200 bg-teal-50/70"
            style={{ opacity: r2(lerp(0.85, 1, planT)) }}
          >
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">
              1. Hangi bilgilere ulaşacağız?
            </div>
            <div className="text-[16px] font-bold text-slate-900 mt-1">
              {questionT > 0.2 ? 'Başkent • Dil • Para birimi • Bayrak • Sınır özellikleri' : 'Araştırma sorusu belirleniyor...'}
            </div>
          </div>

          <CueCard visible={selectT > 0.08} t={selectT}>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-slate-600 mb-2.5">
                2. Yararlanacağımız Güvenilir Kaynaklar
              </div>
              <div className="grid grid-cols-5 gap-2">
                {sources.map((src) => {
                  const Icon = src.icon;
                  return (
                    <div
                      key={src.label}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        src.active
                          ? 'bg-white border-teal-500 shadow-sm text-slate-900'
                          : 'bg-slate-100/70 border-slate-200 text-slate-400'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mx-auto ${src.active ? 'text-teal-700' : 'text-slate-400'}`} />
                      <div className="text-[12px] font-extrabold mt-1.5 leading-tight">{src.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CueCard>
        </div>

        {/* Sağ: Gerçek Atlas Fotoğrafı */}
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="atlas-book.jpg"
            alt="Dünya atlası ve harita kaynağı"
            badge="Güvenilir Başvuru Kaynağı"
            caption="Harita, atlas, ansiklopedi ve resmî siteler doğru bilgiye ulaşmamızı sağlar."
            zoomT={sourcesT}
            imgHeightClass="h-[275px]"
          />
        </div>
      </div>

      <StagePointerCursor
        x={cursorX}
        y={cursorY}
        clicking={sourcesT > 0.2 && sourcesT < 0.85}
        opacity={selectT > 0.1 && sourcesT < 0.96 ? 1 : 0}
      />
    </VideoStageFrame>
  );
}

/** SAHNE 04 — BİLGİYİ DOĞRULA VE KAYDET */
export function UkdScene04VerifyRecord(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const doubtT = easeOutCubic(cueProgress(props, 'hemen doğru kabul edilmez', 0.05, 0.24, 0.7));
  const compareT = easeOutCubic(cueProgress(props, 'başka güvenilir kaynaklarla karşılaştırırız', 0.25, 0.45, 0.7));
  const officialT = easeOutCubic(cueProgress(props, 'resmî kurumların bilgilerini kontrol ederiz', 0.46, 0.66, 0.7));
  const noteT = easeOutCubic(cueProgress(props, 'verileri not ederiz', 0.67, 0.83, 0.7));
  const bibT = easeOutCubic(cueProgress(props, 'kaynakça olarak ekleriz', 0.84, 0.98, 0.7));

  useSceneSfx(officialT > 0.3, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bilgiyi Doğrula ve Kaydet" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Karşılaştır • Doğrula • Kaydet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bilgi Doğrulama ve Kaynakça Süreci"
      eyebrow="Doğrulama Süreci • SB.5.2.4.c"
      title="Bilgiyi Doğrula, Sonra Kaydet"
      rightTag="Karşılaştır • Kaydet"
      caption={bibT > 0.2 ? 'Doğrulanan bilgiler not edilir ve yararlanılan kaynaklar kaynakçaya eklenir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {/* Adım 1: Tek Kaynak Şüphesi */}
        <div className="col-span-4 flex flex-col justify-center min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-amber-300 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">1. Tek İnternet Sayfası</span>
              <HelpCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-[18px] font-black text-slate-900 mt-2">Hemen Doğru Sayılmaz</div>
            <div className="mt-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[13px] font-bold text-amber-950">
              {doubtT > 0.2 ? 'Durum: Kontrol edilmedi — doğrulanmalı' : 'Bilgi inceleniyor...'}
            </div>
          </div>
        </div>

        {/* Adım 2: Karşılaştırma ve Resmî Kontrol */}
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={compareT > 0.08} t={compareT}>
            <div className="p-4 rounded-2xl bg-white border border-sky-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">2. Çapraz Karşılaştırma</div>
              <div className="text-[17px] font-black text-slate-900 mt-1">Başka Güvenilir Kaynak</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1">
                Atlas ve ansiklopedi bilgileriyle eşleştirilir.
              </div>
            </div>
          </CueCard>

          <CueCard visible={officialT > 0.08} t={officialT}>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm">
              <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-emerald-800">
                <Landmark className="w-4 h-4" />
                3. Resmî Kurum Kontrolü
              </div>
              <div className="text-[17px] font-black text-emerald-950 mt-1">Çelişki Varsa Resmî Site</div>
              <div className="text-[13px] font-semibold text-emerald-900 mt-1">
                Resmî kurum verisiyle kesinlik sağlanır.
              </div>
            </div>
          </CueCard>
        </div>

        {/* Adım 3: Not Defteri ve Kaynakça */}
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={noteT > 0.08} t={noteT}>
            <div className="p-4 rounded-2xl bg-white border border-teal-300 shadow-sm">
              <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-teal-800">
                <FileCheck2 className="w-4 h-4" />
                4. Not Alma
              </div>
              <div className="text-[17px] font-black text-slate-900 mt-1">Doğrulanmış Bilgi Defteri</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1">
                Doğruluğu kanıtlanan veriler düzenli biçimde kaydedilir.
              </div>
            </div>
          </CueCard>

          <CueCard visible={bibT > 0.08} t={bibT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm">
              <div className="flex items-center gap-2 text-[13px] font-black text-teal-950">
                <CheckCircle2 className="w-4 h-4 text-teal-700" />
                5. Kaynakça Eklendi
              </div>
              <div className="text-[13px] font-semibold text-teal-900 mt-1">
                Yararlanılan kitap, atlas ve resmî adresler çalışmanın sonuna yazılır.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — DÜŞÜN: İKİ FARKLI PARA BİRİMİ BİLGİSİ */
export function UkdScene05KnowledgeCheckSources(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const conflictT = easeOutCubic(cueProgress(props, 'birbirinden farklı bilgiler buldun', 0.08, 0.34, 0.8));
  const remSec = Math.ceil(cueRemainingSec(props, 'resmî kurumların bilgilerini kontrol ederiz', 0.56));
  const isThinking = hasReachedCue(props, 'nasıl anlarsın?', 0.36) && !hasReachedCue(props, 'resmî kurumların bilgilerini kontrol ederiz', 0.73);
  const officialAns = hasReachedCue(props, 'resmî kurumların bilgilerini kontrol ederiz', 0.73);
  const atlasAns = hasReachedCue(props, 'atlas ve ansiklopedilerle karşılaştırırız', 0.89);

  useSceneSfx(officialAns, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hangi Bilgiye Güvenmeliyiz?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Önce Doğrula!</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Çelişkili Bilgiyi Doğrulama Sorusu"
      eyebrow="Düşün ve Çöz"
      title="Hangi Bilgiye Güvenmeliyiz?"
      rightTag="Bilgi Kontrolü"
      caption={atlasAns ? 'Önce resmî kurumlar, ardından güvenilir atlas ve ansiklopediler kontrol edilir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-3 min-h-0">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0 overflow-hidden items-stretch">
          {/* Sol: İki çelişkili web sonucu */}
          <div className="col-span-6 flex flex-col justify-center gap-3 min-h-0">
            <div className="p-4 rounded-2xl bg-white border border-amber-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Genel Ağ Sonucu A</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">“Para birimi: X”</div>
              <div className="text-[13px] font-semibold text-slate-500 mt-0.5">Kişisel blog sayfası • Kaynak yok</div>
            </div>

            <CueCard visible={conflictT > 0.08} t={conflictT}>
              <div className="p-4 rounded-2xl bg-white border border-rose-300 shadow-sm">
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Genel Ağ Sonucu B</div>
                <div className="text-[18px] font-black text-slate-900 mt-1">“Para birimi: Y”</div>
                <div className="text-[13px] font-semibold text-slate-500 mt-0.5">Forum paylaşımı • Tarih belirsiz</div>
              </div>
            </CueCard>
          </div>

          {/* Sağ: Düşünme veya Çözüm */}
          <div className="col-span-6 flex flex-col justify-center gap-3 min-h-0">
            {!officialAns ? (
              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm text-center">
                <HelpCircle className="w-10 h-10 text-amber-700 mx-auto" />
                <div className="text-[22px] font-black text-slate-900 mt-2">
                  Hangisinin doğru olduğunu nasıl anlarsın?
                </div>
                <div className="text-[14px] font-semibold text-amber-900 mt-1">
                  İlk gördüğün sonuca hemen inanmadan önce hangi adımı atarsın?
                </div>
              </div>
            ) : (
              <>
                <CueCard visible={officialAns} t={1}>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm">
                    <div className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wider text-emerald-800">
                      <Landmark className="w-4 h-4" />
                      1. Resmî Kurum Kaynakları
                    </div>
                    <div className="text-[17px] font-black text-emerald-950 mt-1">
                      Merkez Bankası • T.C. Dışişleri Bakanlığı
                    </div>
                  </div>
                </CueCard>

                <CueCard visible={atlasAns} t={1}>
                  <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm">
                    <div className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
                      <BookOpen className="w-4 h-4" />
                      2. Basılı Güvenilir Kaynaklar
                    </div>
                    <div className="text-[17px] font-black text-teal-950 mt-1">
                      Güvenilir Atlas ve Ansiklopedilerle Çapraz Kontrol
                    </div>
                  </div>
                </CueCard>
              </>
            )}
          </div>
        </div>

        {/* Alt Düşünme Sayacı */}
        <div className="h-[46px] flex items-center justify-center shrink-0">
          {isThinking && (
            <ThinkTimerPill label="Düşünme Süresi" value={Math.max(1, remSec)} progress={1 - remSec / 6} />
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 06 — BATIDAKİ KOMŞULARIMIZ */
export function UkdScene06WestNeighborsMap(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bgT = easeOutCubic(cueProgress(props, 'kuzeybatısında Bulgaristan', 0.08, 0.36, 0.8));
  const grT = easeOutCubic(cueProgress(props, 'Batısında ise Yunanistan', 0.38, 0.66, 0.8));
  const edT = easeOutBack(cueProgress(props, 'Edirne ilimiz', 0.68, 0.94, 0.8));

  const cLon = 26.8;
  const cLat = 41.2;
  const zoom = lerp(4.8, 5.6, bgT * 0.5 + grT * 0.5);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Batıdaki Komşularımız" thumbnail>
        <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.2}>
          <MapPin lon={25.5} lat={42.4} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Bulgaristan" color="#0F766E" />
          <MapPin lon={24.2} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Yunanistan" color="#0284C7" />
        </NeighborAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bulgaristan, Yunanistan ve Edirne Konum Haritası"
      eyebrow="Batı ve Kuzeybatı"
      title="Batıdaki Komşularımız"
      rightTag="Bulgaristan • Yunanistan"
      caption={edT > 0.2 ? 'Edirne ilimiz hem Bulgaristan hem de Yunanistan ile kara sınırına sahiptir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapBorderLine from={[26.55, 41.67]} to={[25.4, 42.3]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={bgT} color="#0F766E" strokeWidth={4} />
            <MapBorderLine from={[26.55, 41.67]} to={[24.4, 40.8]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={grT} color="#0284C7" strokeWidth={4} />
            <MapPin lon={25.3} lat={42.45} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bulgaristan" sublabel="Kuzeybatı" t={bgT} color="#0F766E" />
            <MapPin lon={24.1} lat={40.7} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Yunanistan" sublabel="Batı" t={grT} color="#0284C7" dyLabel={24} />
            <MapPin lon={26.55} lat={41.67} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Edirne" t={edT} color="#B45309" pulse dxLabel={14} anchor="start" dyLabel={4} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-teal-200 shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Kuzeybatı</div>
            <div className="text-[20px] font-black text-slate-900 mt-0.5">Bulgaristan</div>
            <div className="text-[13px] font-semibold text-slate-600 mt-1">Türkiye’nin kuzeybatı sınır komşusu.</div>
          </div>

          <CueCard visible={grT > 0.08} t={grT}>
            <div className="p-4 rounded-2xl bg-white border border-sky-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">Batı</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Yunanistan</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1">Türkiye’nin batı sınır komşusu.</div>
            </div>
          </CueCard>

          <CueCard visible={edT > 0.08} t={edT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Ortak Sınır İli</div>
              <div className="text-[19px] font-black text-amber-950 mt-0.5">Edirne</div>
              <div className="text-[13px] font-semibold text-amber-900 mt-1">Her iki ülkeyle de kara sınırımız vardır.</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — BULGARİSTAN */
export function UkdScene07Bulgaria(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sofiaT = easeOutCubic(cueProgress(props, "başkenti Sofya'dır", 0.06, 0.25, 0.7));
  const langT = easeOutCubic(cueProgress(props, 'resmî dili Bulgarcadır', 0.26, 0.44, 0.7));
  const currT = easeOutCubic(cueProgress(props, "Para birimi Leva'dır", 0.45, 0.62, 0.7));
  const flagT = easeOutCubic(cueProgress(props, 'beyaz, yeşil ve kırmızı', 0.63, 0.80, 0.7));
  const seaT = easeOutCubic(cueProgress(props, 'Karadeniz üzerinden deniz komşuluğumuz', 0.81, 0.96, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bulgaristan" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-bulgaria.svg" alt="Bulgaristan Bayrağı" label="Bulgaristan" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bulgaristan Ülke Tanıtımı"
      eyebrow="Kuzeybatı Komşumuz"
      title="Bulgaristan’ı Tanıyalım"
      rightTag="Sofya • Bulgarca • Leva"
      caption={seaT > 0.2 ? 'Kara sınırının yanı sıra Karadeniz üzerinden deniz komşuluğumuz da vardır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-bulgaria.svg"
            alt="Bulgaristan Bayrağı"
            label="Bulgaristan Bayrağı"
            detailNote={flagT > 0.1 ? 'Beyaz • Yeşil • Kırmızı' : undefined}
            zoomT={flagT}
            imgHeightClass="h-[185px]"
          />

          <CueCard visible={langT > 0.08} t={langT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm grid grid-cols-2 gap-2.5">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Yönetim & Dil</div>
                <div className="text-[15px] font-black text-slate-900 mt-0.5">Cumhuriyet • Bulgarca</div>
              </div>
              <div style={{ opacity: r2(currT) }}>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Para Birimi</div>
                <div className="text-[15px] font-black text-teal-800 mt-0.5">Leva</div>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-stretch">
          <div className="col-span-7 flex flex-col justify-center min-h-0">
            <CueCard visible={sofiaT > 0.08} t={sofiaT}>
              <PhotoFrame
                file="city-sofia.jpg"
                alt="Bulgaristan'ın başkenti Sofya"
                badge="Başkent: Sofya"
                caption="Sofya, Bulgaristan’ın başkentidir."
                zoomT={sofiaT}
                imgHeightClass="h-[250px]"
              />
            </CueCard>
          </div>

          <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={27.3} centerLat={42.2} zoom={5.1}>
              <MapPin lon={25.5} lat={42.7} centerLon={27.3} centerLat={42.2} zoom={5.1} label="Bulgaristan" t={1} color="#0F766E" />
              <MapBorderLine from={[26.55, 41.67]} to={[27.9, 42.0]} centerLon={27.3} centerLat={42.2} zoom={5.1} t={seaT} color="#0284C7" strokeWidth={4} />
              <MapPin lon={29.2} lat={42.6} centerLon={27.3} centerLat={42.2} zoom={5.1} label="Karadeniz" t={seaT} color="#0284C7" dyLabel={-18} />
            </NeighborAtlasMap>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
