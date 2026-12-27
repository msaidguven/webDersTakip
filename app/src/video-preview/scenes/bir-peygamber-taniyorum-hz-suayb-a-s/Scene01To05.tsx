'use client';

import React from 'react';
import { AlertTriangle, ArrowRight, Compass, MapPin, ShieldAlert } from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap, VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BalanceScaleDiagram,
  CueCard,
  PhotoFrame,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 01 — İKİ TERAZİ, İKİ FARKLI SONUÇ (knowledge-challenge) */
export function SuaybScene01Opening(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'aynı miktarda ürün', fallbackProgress: 0.08 },
    { phrase: 'farklı sonuçlarla', fallbackProgress: 0.28 },
    { phrase: 'ne hissederdin', fallbackProgress: 0.45 },
    { phrase: 'insanların haklarını korumak', fallbackProgress: 0.67 },
  ]);

  const pushInT = easeInOutCubic(cueProgress(props, 'aynı miktarda ürün', 0.04, 0.24, 0.85));
  const tiltT = easeInOutCubic(cueProgress(props, 'farklı sonuçlarla', 0.24, 0.44, 0.8));
  const showQuestion = hasReachedCue(props, 'ne hissederdin', 0.44);
  const rebalanced = hasReachedCue(props, 'insanların haklarını korumak', 0.67);
  const rebalanceT = easeOutCubic(cueProgress(props, 'insanların haklarını korumak', 0.67, 0.88, 0.85));

  const remSec = Math.ceil(cueRemainingSec(props, 'insanların haklarını korumak', 0.67));
  const timerProgress = clamp01(1 - remSec / 4);

  useSceneSfx(stage === 1, props.isPlaying, 'tick', 0.16);
  useSceneSfx(rebalanced, props.isPlaying, 'victory', 0.2);

  const rightTilt = rebalanced ? lerp(-11, 0, rebalanceT) : lerp(0, -11, tiltT);
  const camScale = lerp(1.0, 1.04, pushInT) - (rebalanced ? 0.03 * rebalanceT : 0);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] p-6 flex items-center justify-center">
          <BalanceScaleDiagram
            tiltDeg={0}
            leftLabel="Eşit Ürün"
            rightLabel="Adil Ölçü"
            statusColor="#0F766E"
            statusText="İki Terazi, İki Sonuç"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İki Terazi, İki Sonuç — Merak Uyandıran Açılış"
      eyebrow="8. Sınıf • Din Kültürü ve Ahlak Bilgisi"
      title="İki Terazi, İki Sonuç"
      rightTag="DKAB.8.2.4"
    >
      <div
        className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col gap-3 min-h-0 overflow-hidden"
        style={{ transform: `scale(${r2(camScale)})`, transformOrigin: '50% 45%' }}
      >
        {/* İki Terazi Karşılaştırma Grid'i (t=0'da tam görünür, 0 ikon+hap geçiştirme) */}
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-teal-600/40 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between mb-1 shrink-0">
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[14px] font-extrabold text-teal-900">
                1. Terazi • Doğru Ölçü
              </span>
              <span className="text-[18px] font-black text-teal-800">1000 g</span>
            </div>
            <div className="flex-1 min-h-0">
              <BalanceScaleDiagram
                tiltDeg={0}
                leftLabel="1 kg Ürün"
                rightLabel="1 kg Ağırlık"
                statusColor="#0F766E"
                statusText="Tam Denge"
              />
            </div>
          </div>

          <div
            className={`rounded-2xl bg-white border-2 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden ${
              rebalanced
                ? 'border-teal-600/50'
                : tiltT > 0.3
                  ? 'border-amber-600/60'
                  : 'border-[#D6CCB8]'
            }`}
          >
            <div className="flex items-center justify-between mb-1 shrink-0">
              <span
                className={`px-3 py-1 rounded-full border text-[14px] font-extrabold ${
                  rebalanced
                    ? 'bg-teal-50 border-teal-200 text-teal-900'
                    : tiltT > 0.3
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-[#FAF6EE] border-[#D6CCB8] text-slate-800'
                }`}
              >
                {rebalanced ? '2. Terazi • Dengelendi' : '2. Terazi • Farklı Sonuç'}
              </span>
              <span
                className={`text-[18px] font-black ${
                  rebalanced ? 'text-teal-800' : tiltT > 0.3 ? 'text-amber-800' : 'text-slate-800'
                }`}
              >
                {rebalanced ? '1000 g' : tiltT > 0.3 ? '820 g' : '1000 g'}
              </span>
            </div>
            <div className="flex-1 min-h-0">
              <BalanceScaleDiagram
                tiltDeg={rightTilt}
                leftLabel="Aynı Ürün"
                rightLabel={rebalanced ? 'Adil Tartı' : 'Eksik Ölçüm'}
                statusColor={rebalanced ? '#0F766E' : tiltT > 0.3 ? '#B45309' : '#0F766E'}
                statusText={rebalanced ? 'Adalet Sağlandı' : tiltT > 0.3 ? 'Hangisi Adil?' : 'Eşit Başlangıç'}
              />
            </div>
          </div>
        </div>

        {/* Alt Soru / Başlık Bandı + Düşünme Sayacı (y < 625 güvenli alan) */}
        <div className="shrink-0 flex items-center justify-between gap-4 rounded-2xl bg-white border-l-4 border-teal-700 border border-[#D6CCB8] px-6 py-3 shadow-md">
          <div className="min-w-0">
            <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-teal-800">
              {rebalanced
                ? 'Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)'
                : 'Merak Sorusu • Ticarette Adalet'}
            </div>
            <div className="text-[23px] font-black text-slate-900 leading-tight mt-0.5 truncate">
              {rebalanced
                ? 'Hakları korumak ve dürüst davranmak neden önemlidir?'
                : showQuestion
                  ? 'Sence aynı ürün neden iki farklı tartıda farklı geliyor?'
                  : 'Bir pazarda aynı miktarda ürün aldığını düşün...'}
            </div>
          </div>

          {showQuestion && !rebalanced ? (
            <div className="shrink-0">
              <ThinkTimerPill label="Düşün" secondsLeft={remSec} progress={timerProgress} />
            </div>
          ) : (
            <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-[16px] font-extrabold shrink-0">
              8. Sınıf • DKAB
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — HZ. ŞUAYB (A.S.) VE MEDYEN (timeline-map) */
export function SuaybScene02Map(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Kuzeybatı Arabistan’da', fallbackProgress: 0.12 },
    { phrase: 'Akabe Körfezi’nin doğu kıyılarında', fallbackProgress: 0.45 },
    { phrase: 'Medyen halkına', fallbackProgress: 0.72 },
  ]);

  const showNw = hasReachedCue(props, 'Kuzeybatı Arabistan’da', 0.1);
  const nwT = easeOutCubic(cueProgress(props, 'Kuzeybatı Arabistan’da', 0.1, 0.35, 0.7));
  const showAqaba = hasReachedCue(props, 'Akabe Körfezi’nin doğu kıyılarında', 0.44);
  const aqabaT = easeOutCubic(cueProgress(props, 'Akabe Körfezi’nin doğu kıyılarında', 0.44, 0.68, 0.7));
  const showMidian = hasReachedCue(props, 'Medyen halkına', 0.7);
  const midianT = easeOutCubic(cueProgress(props, 'Medyen halkına', 0.7, 0.94, 0.7));

  useSceneSfx(stage === 2, props.isPlaying, 'pop', 0.2);

  const centerLon = 35.2;
  const centerLat = 28.4;
  const zoom = 4.2;
  const [aqabaX, aqabaY] = projectCenteredMap(34.82, 29.15, centerLon, centerLat, zoom);
  const [midianX, midianY] = projectCenteredMap(35.05, 28.48, centerLon, centerLat, zoom);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hz. Şuayb (a.s.) ve Medyen" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white">
          <div className="relative w-full h-full">
            <CenteredAtlasMap centerLon={centerLon} centerLat={centerLat} zoom={zoom} />
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hz. Şuayb (a.s.) ve Medyen Coğrafi Konumu"
      eyebrow="Coğrafi Konum"
      title="Hz. Şuayb (a.s.) ve Medyen"
      rightTag="Kuzeybatı Arabistan"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: CenteredAtlasMap (relative + min-h-0 + overflow-hidden) */}
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border-2 border-[#D6CCB8] shadow-md bg-[#D3E5F2]">
          <CenteredAtlasMap centerLon={centerLon} centerLat={centerLat} zoom={zoom}>
            {/* Kuzeybatı Arabistan Bölge Vurgusu */}
            <circle
              cx={midianX}
              cy={midianY}
              r={r2(lerp(60, 120, nwT))}
              fill="rgba(180, 83, 9, 0.14)"
              stroke="#B45309"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              opacity={showNw ? 1 : 0.45}
            />

            {/* Akabe Körfezi Vurgusu */}
            {showAqaba && (
              <g opacity={r2(aqabaT)}>
                <circle cx={aqabaX} cy={aqabaY} r="22" fill="rgba(2, 132, 199, 0.25)" stroke="#0284C7" strokeWidth="3" />
                <rect x={aqabaX - 165} y={aqabaY - 52} width="150" height="32" rx="16" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                <text x={aqabaX - 90} y={aqabaY - 31} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
                  Akabe Körfezi
                </text>
              </g>
            )}

            {/* Medyen Konum İşaretçisi (t=0'da görünür, cue ile büyür) */}
            <g>
              <circle
                cx={midianX}
                cy={midianY}
                r={showMidian ? r2(lerp(12, 18, midianT)) : '11'}
                fill="#0F766E"
                stroke="#FFFFFF"
                strokeWidth="3.5"
              />
              <rect
                x={midianX + 22}
                y={midianY - 19}
                width="126"
                height="38"
                rx="19"
                fill="#0F766E"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <text
                x={midianX + 85}
                y={midianY + 6}
                textAnchor="middle"
                fontSize="17"
                fontWeight="900"
                fill="#FFFFFF"
              >
                MEDYEN
              </text>
            </g>
          </CenteredAtlasMap>

          <div className="absolute top-3 left-3 z-10 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#D6CCB8] shadow-sm flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-700" />
            <span className="text-[14px] font-extrabold text-slate-900">
              Akabe Körfezi’nin Doğu Kıyısı
            </span>
          </div>
        </div>

        {/* Sağ: Sıralı Açılan Gerçek Fotoğraf Kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <CueCard visible={showNw} t={nwT}>
            <PhotoFrame
              file="kuzeybati-arabistan.jpg"
              alt="Kuzeybatı Arabistan çöl ve dağ görünümü"
              badge="Bölge • Kuzeybatı Arabistan"
              footer="Kuzeybatı Arabistan coğrafyası"
              imgHeightClass="h-[155px]"
              zoomT={nwT}
            />
          </CueCard>

          <CueCard visible={showAqaba} t={aqabaT}>
            <PhotoFrame
              file="akabe-korfezi.jpg"
              alt="Akabe Körfezi kıyısı"
              badge="Kıyı • Akabe Körfezi"
              footer="Medyen, Akabe Körfezi’nin doğu kıyılarındadır"
              imgHeightClass="h-[155px]"
              zoomT={aqabaT}
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — MEDYEN BİR TİCARET MERKEZİYDİ (spatial-transformation) */
export function SuaybScene03TradeCenter(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'önemli ticaret yolları', fallbackProgress: 0.12 },
    { phrase: 'temel geçim kaynağı ticaretti', fallbackProgress: 0.42 },
    { phrase: 'ürünlerini satıyor', fallbackProgress: 0.72 },
  ]);

  const routeT = easeInOutCubic(cueProgress(props, 'önemli ticaret yolları', 0.08, 0.42, 0.85));
  const showCaravan = hasReachedCue(props, 'temel geçim kaynağı ticaretti', 0.4);
  const caravanT = easeOutCubic(cueProgress(props, 'temel geçim kaynağı ticaretti', 0.4, 0.68, 0.75));
  const showBazaar = hasReachedCue(props, 'ürünlerini satıyor', 0.7);
  const bazaarT = easeOutCubic(cueProgress(props, 'ürünlerini satıyor', 0.7, 0.94, 0.75));

  useSceneSfx(stage >= 1, props.isPlaying, 'whoosh', 0.18);

  const centerLon = 35.4;
  const centerLat = 28.4;
  const zoom = 3.7;
  const [mX, mY] = projectCenteredMap(35.05, 28.48, centerLon, centerLat, zoom);
  const [nX, nY] = projectCenteredMap(36.2, 31.8, centerLon, centerLat, zoom);
  const [sX, sY] = projectCenteredMap(38.2, 24.5, centerLon, centerLat, zoom);
  const [wX, wY] = projectCenteredMap(31.8, 29.8, centerLon, centerLat, zoom);

  const dashOffset = r2(lerp(420, 0, routeT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medyen Bir Ticaret Merkeziydi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="tarihi-kervan-yollari.jpg"
            alt="Tarihî kervan yolları"
            footer="Ticaret Yollarının Üzerinde"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medyen Ticaret Yolları ve Çarşı"
      eyebrow="Ekonomik Hayat"
      title="Medyen Bir Ticaret Merkeziydi"
      rightTag="Temel Geçim: Ticaret"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Ticaret Yolları Haritası */}
        <div className="col-span-6 relative min-h-0 overflow-hidden rounded-2xl border-2 border-[#D6CCB8] shadow-md bg-[#D3E5F2]">
          <CenteredAtlasMap centerLon={centerLon} centerLat={centerLat} zoom={zoom}>
            {/* Kuzey -> Medyen */}
            <line
              x1={nX}
              y1={nY}
              x2={mX}
              y2={mY}
              stroke="#B45309"
              strokeWidth="4.5"
              strokeDasharray="420"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
            {/* Güney -> Medyen */}
            <line
              x1={sX}
              y1={sY}
              x2={mX}
              y2={mY}
              stroke="#B45309"
              strokeWidth="4.5"
              strokeDasharray="420"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
            {/* Batı -> Medyen */}
            <line
              x1={wX}
              y1={wY}
              x2={mX}
              y2={mY}
              stroke="#0F766E"
              strokeWidth="4"
              strokeDasharray="420"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />

            {/* Medyen Düğüm Noktası */}
            <circle cx={mX} cy={mY} r="15" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3.5" />
            <rect x={mX + 18} y={mY - 17} width="124" height="34" rx="17" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
            <text x={mX + 80} y={mY + 5} textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F766E">
              Medyen
            </text>
          </CenteredAtlasMap>

          <div className="absolute bottom-3 left-3 right-3 z-10 px-4 py-2 rounded-xl bg-white/95 border border-[#D6CCB8] shadow-sm flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="text-[14px] font-bold text-slate-900">
              Kervan rotaları Medyen’de birleşir
            </span>
          </div>
        </div>

        {/* Sağ: Kervan ve Çarşı Fotoğrafları (sırayla açılır) */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <CueCard visible={showCaravan} t={caravanT}>
            <PhotoFrame
              file="tarihi-kervan-yollari.jpg"
              alt="Tarihî çöl kervan yolu"
              badge="Ticaret Yolları"
              footer="Kervanlar ticaret malları taşırdı"
              imgHeightClass="h-[155px]"
              zoomT={caravanT}
            />
          </CueCard>

          <CueCard visible={showBazaar} t={bazaarT}>
            <PhotoFrame
              file="geleneksel-pazar-carsi.jpg"
              alt="Geleneksel pazar ve çarşı ortamı"
              badge="Çarşı ve Alışveriş"
              footer="Temel geçim kaynağı ticaretti"
              imgHeightClass="h-[155px]"
              zoomT={bazaarT}
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — MEDYEN HALKININ İNANÇ DURUMU (before-after) */
export function SuaybScene04BeliefShift(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'tevhit inancından uzaklaşmıştı', fallbackProgress: 0.25 },
    { phrase: 'sahte ilahlara yönelmişlerdi', fallbackProgress: 0.6 },
  ]);

  const arrowT = easeOutCubic(cueProgress(props, 'tevhit inancından uzaklaşmıştı', 0.2, 0.52, 0.75));
  const afterActive = hasReachedCue(props, 'sahte ilahlara yönelmişlerdi', 0.58);
  const afterT = easeOutCubic(cueProgress(props, 'sahte ilahlara yönelmişlerdi', 0.58, 0.88, 0.8));

  useSceneSfx(stage === 1, props.isPlaying, 'impact', 0.16, 0.72);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tevhitten Uzaklaşma" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[28px] font-black text-slate-900">
          Tevhit → Sahte İlahlar
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medyen Halkının İnanç Durumu"
      eyebrow="İnanç Değişimi"
      title="Tevhitten Uzaklaşma"
      rightTag="Kavramsal Dönüşüm"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex items-center gap-5 min-h-0 overflow-hidden">
        {/* Öncesi: Tevhit İnancı (t=0 tam net ve opak) */}
        <div className="flex-1 h-full rounded-2xl bg-white border-2 border-teal-600/40 shadow-sm p-4 flex flex-col items-center justify-center min-h-0 overflow-hidden">
          <div className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-extrabold mb-2">
            Öncesi • Hz. İbrahim’in Mirası
          </div>
          <svg viewBox="0 0 260 210" className="w-full max-w-[240px] h-[180px]" aria-hidden="true">
            <circle cx="130" cy="105" r="72" fill="#ECFDF5" stroke="#0F766E" strokeWidth="3.5" />
            <circle cx="130" cy="105" r="46" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="6 4" />
            <circle cx="130" cy="105" r="18" fill="#0F766E" />
            <text x="130" y="198" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0F766E">
              TEVHİT (BİRLİK)
            </text>
          </svg>
          <p className="mt-2 text-[17px] font-bold text-slate-800 text-center">
            Yalnızca Allah’a kulluk
          </p>
        </div>

        {/* Ortada Dönüşüm Oku */}
        <div
          className="shrink-0 flex flex-col items-center gap-2"
          style={{ opacity: r2(lerp(0.5, 1, arrowT)) }}
        >
          <div className="w-12 h-12 rounded-full bg-amber-50 border-2 border-amber-400 flex items-center justify-center shadow-sm">
            <ArrowRight className="w-6 h-6 text-amber-800" />
          </div>
          <span className="text-[13px] font-extrabold text-amber-900">Zamanla</span>
        </div>

        {/* Sonrası: Sahte İlahlar (before-after soluk önizleme -> cue'da netleşir) */}
        <div
          className="flex-1 h-full rounded-2xl bg-white border-2 border-rose-500/40 shadow-sm p-4 flex flex-col items-center justify-center min-h-0 overflow-hidden"
          style={{
            opacity: r2(afterActive ? lerp(0.3, 1, afterT) : 0.3),
          }}
        >
          <div className="px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-[14px] font-extrabold mb-2">
            Sonrası • İnancın Bozulması
          </div>
          <svg viewBox="0 0 260 210" className="w-full max-w-[240px] h-[180px]" aria-hidden="true">
            {/* Dağınık çoklu odaklar */}
            <line x1="130" y1="105" x2="62" y2="54" stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 5" />
            <line x1="130" y1="105" x2="198" y2="54" stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 5" />
            <line x1="130" y1="105" x2="68" y2="152" stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 5" />
            <line x1="130" y1="105" x2="192" y2="152" stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 5" />
            <rect x="44" y="38" width="36" height="32" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
            <rect x="180" y="38" width="36" height="32" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
            <rect x="50" y="136" width="36" height="32" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
            <rect x="174" y="136" width="36" height="32" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
            <text x="130" y="198" textAnchor="middle" fontSize="16" fontWeight="900" fill="#991B1B">
              SAHTE İLAHLAR
            </text>
          </svg>
          <p className="mt-2 text-[17px] font-bold text-slate-800 text-center">
            Tevhitten uzaklaşma
          </p>
        </div>
      </div>

      {/* Caption güvenliği: ana içerik bottom-[144px] */}
      <VideoStageFrameCaptionFallback text="Medyen halkı zamanla tevhit inancından uzaklaşmıştı." />
    </VideoStageFrame>
  );
}

function VideoStageFrameCaptionFallback({ text }: { text: string }) {
  return (
    <div
      data-stage-caption="true"
      className="absolute left-1/2 -translate-x-1/2 top-[590px] z-20 px-6 py-1.5 rounded-full bg-white/95 border border-slate-200/90 shadow-sm text-[18px] font-bold text-slate-700 whitespace-nowrap"
    >
      {text}
    </div>
  );
}

/** SAHNE 05 — TİCARETTE HİLE VE ADALETSİZLİK (macro-focus) */
export function SuaybScene05Cheating(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'ticarette dürüstlükten uzaklaşmaları', fallbackProgress: 0.1 },
    { phrase: 'tartıda hile yapıyor', fallbackProgress: 0.36 },
    { phrase: 'miktarını eksik gösteriyor', fallbackProgress: 0.6 },
    { phrase: 'insanların haklarını yiyorlardı', fallbackProgress: 0.8 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'ticarette dürüstlükten uzaklaşmaları', 0.08, 0.38, 0.8));
  const cheatT = easeInOutCubic(cueProgress(props, 'tartıda hile yapıyor', 0.34, 0.6, 0.8));
  const showDeficit = hasReachedCue(props, 'miktarını eksik gösteriyor', 0.58);
  const deficitT = easeOutCubic(cueProgress(props, 'miktarını eksik gösteriyor', 0.58, 0.78, 0.7));
  const showKulHakki = hasReachedCue(props, 'insanların haklarını yiyorlardı', 0.78);
  const kulT = easeOutCubic(cueProgress(props, 'insanların haklarını yiyorlardı', 0.78, 0.96, 0.7));

  useSceneSfx(stage === 3, props.isPlaying, 'impact', 0.16, 0.72);

  const tiltDeg = lerp(0, -14, cheatT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ticarette Hile" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="eski-agirlik-taslari.jpg"
            alt="Eski ağırlık taşları"
            footer="Ticarette Hile"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ticarette Hile ve Adaletsizlik"
      eyebrow="Toplumsal Sorun"
      title="Ticarette Hile ve Adaletsizlik"
      rightTag="Eksik Tartı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Eski Ağırlık Taşları Makro Fotoğraf */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <PhotoFrame
            file="eski-agirlik-taslari.jpg"
            alt="Tarihî ticari ağırlık taşı"
            badge="Makro İnceleme • Ölçü Taşı"
            footer="Tarihî ağırlık ve ölçü aracı"
            imgHeightClass="h-[340px]"
            zoomT={zoomT}
          />
        </div>

        {/* Sağ: Hileli Terazi Simülasyonu + Sıralı Uyarı Kartları */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border-2 border-rose-400/50 shadow-sm p-4 h-[255px] shrink-0">
            <BalanceScaleDiagram
              tiltDeg={tiltDeg}
              leftLabel={showDeficit ? 'Eksik Ürün (800 g)' : 'Ürün'}
              rightLabel="Hileli Ağırlık"
              statusColor={cheatT > 0.3 ? '#991B1B' : '#B45309'}
              statusText={cheatT > 0.3 ? 'Dengesiz Tartı!' : 'Ölçüm Başlıyor'}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <CueCard visible={showDeficit} t={deficitT}>
              <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />
                <div>
                  <div className="text-[16px] font-black text-amber-950">Eksik Tartı</div>
                  <div className="text-[13px] font-semibold text-amber-900">
                    Miktar bilerek azaltılıyor
                  </div>
                </div>
              </div>
            </CueCard>

            <CueCard visible={showKulHakki} t={kulT}>
              <div className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-3 flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-rose-700 shrink-0" />
                <div>
                  <div className="text-[16px] font-black text-rose-950">Kul Hakkı</div>
                  <div className="text-[13px] font-semibold text-rose-900">
                    İnsanların hakkı yeniyor
                  </div>
                </div>
              </div>
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
