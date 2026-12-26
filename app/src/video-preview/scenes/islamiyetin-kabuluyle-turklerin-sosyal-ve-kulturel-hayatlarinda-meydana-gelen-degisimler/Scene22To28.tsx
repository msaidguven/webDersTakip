'use client';

import React from 'react';
import { Droplets, HeartPulse, Home, Landmark, ShieldCheck, Stethoscope, Store, Trees } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CenteredArcRoute, CenteredAtlasMap, CenteredMarker, CueCard, PhotoFrame, projectCentered, r2 } from './shared';

/** SAHNE 22 — I. HAÇLI SEFERİ VE İZNİK'TEN KONYA'YA */
export function IkdScene22IzniktenKonyaya(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const iznikT = easeOutCubic(cueProgress(props, 'Başkent İznik kaybedildi', 0.2, 0.45, 0.8));
  const moveT = easeInOutCubic(cueProgress(props, 'Konya’ya taşımak', 0.45, 0.75, 0.9));
  const konyaT = easeOutBack(cueProgress(props, 'Konya yeni başkent', 0.75, 0.96, 0.8));

  const cLon = 31.1;
  const cLat = 39.1;
  const zoom = 5.5;
  const [izX, izY] = projectCentered(29.72, 40.43, cLon, cLat, zoom);
  const [koX, koY] = projectCentered(32.49, 37.87, cLon, cLat, zoom);
  const capX = lerp(izX, koX, moveT);
  const capY = lerp(izY, koY, moveT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İznik'ten Konya'ya Başkent Değişikliği" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <CenteredArcRoute from={[29.72, 40.43]} to={[32.49, 37.87]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={1} color="#D97706" strokeWidth={4} />
          <CenteredMarker lon={29.72} lat={40.43} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İznik" t={1} color="#475569" />
          <CenteredMarker lon={32.49} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Konya (Yeni Başkent)" t={1} color="#0F766E" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkiye Selçuklu başkentinin İznik'ten Konya'ya taşınması"
      eyebrow="I. Haçlı Seferi Sonrası"
      title="Başkent Konya'ya Taşınıyor"
      rightTag="İznik → Konya"
      caption={konyaT > 0.2 ? 'Başkent İznik’ten Anadolu’nun iç kesimindeki Konya’ya taşındı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[29.72, 40.43]} to={[32.49, 37.87]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={Math.max(0.15, moveT)} color="#D97706" strokeWidth={5} arcLift={-28} />
            <CenteredMarker lon={29.72} lat={40.43} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İznik (Eski Başkent)" t={Math.max(0.6, iznikT)} color="#64748B" dyLabel={-26} />
            <CenteredMarker lon={32.49} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Konya (Yeni Başkent)" t={Math.max(0.4, konyaT)} color="#0F766E" dyLabel={28} pulse={konyaT > 0.2} />
            {/* Moving Capital Star */}
            <g transform={`translate(${r2(capX)}, ${r2(capY)})`}>
              <circle cx="0" cy="0" r="11" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            </g>
          </CenteredAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-3 min-h-0">
          <PhotoFrame
            file={konyaT > 0.25 ? 'konya-alaeddin-camii.jpg' : 'iznik-surlar.jpg'}
            alt={konyaT > 0.25 ? 'Konya Alâeddin Camii' : 'İznik tarihî surları'}
            badge={konyaT > 0.25 ? 'Yeni Başkent: Konya' : 'İlk Başkent: İznik'}
            caption={konyaT > 0.25 ? 'Konya Alâeddin Tepesi ve Selçuklu mirası' : 'İznik surları'}
            zoomT={Math.max(iznikT, konyaT)}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 23 — HAÇLI SEFERLERİNİN AVRUPA'YA ETKİLERİ */
export function IkdScene23HacliSonuclari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pusulaT = easeOutCubic(cueProgress(props, 'Pusula', 0.16, 0.34, 0.75));
  const kagitT = easeOutCubic(cueProgress(props, 'Kâğıt', 0.34, 0.52, 0.75));
  const matbaaT = easeOutCubic(cueProgress(props, 'Matbaa', 0.52, 0.7, 0.75));
  const barutT = easeOutCubic(cueProgress(props, 'Barut', 0.7, 0.86, 0.75));
  const linkT = easeOutCubic(cueProgress(props, 'kültürel etkileşim arttı', 0.84, 0.98, 0.75));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Doğu'dan Batı'ya Taşınan Bilgiler" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Pusula • Kâğıt • Matbaa • Barut
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Haçlı Seferleri ile Doğu'dan Batı'ya taşınan teknik buluşlar"
      eyebrow="Kültürel Etkileşim"
      title="Doğu'dan Batı'ya Taşınan Bilgiler"
      rightTag="SB.6.3.4"
      caption={linkT > 0.2 ? 'Doğu-Batı teması Avrupa’da teknik ve kültürel gelişmeleri hızlandırdı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-4 gap-4 items-stretch">
        <div className="flex flex-col min-h-0">
          <PhotoFrame
            file="pusula-tarihi.jpg"
            alt="Tarihî pusula kullanımı"
            badge="Pusula"
            caption="Denizcilik ve yön bulma"
            zoomT={pusulaT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={kagitT > 0.05} t={kagitT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="kagit-el-yazmasi.jpg"
            alt="Tarihî kâğıt ve el yazması"
            badge="Kâğıt"
            caption="Bilgi kaydı ve yayılım"
            zoomT={kagitT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={matbaaT > 0.05} t={matbaaT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="matbaa-tarihi.jpg"
            alt="Tarihî matbaa baskı makinesi"
            badge="Matbaa"
            caption="Kitapların çoğaltılması"
            zoomT={matbaaT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={barutT > 0.05} t={barutT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="barut-tarihi.jpg"
            alt="Tarihî barut ve ateşli silah temsili"
            badge="Barut"
            caption="Teknik ve askerî dönüşüm"
            zoomT={barutT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 24 — TÜRKİYE SELÇUKLU DEVLETİ'NİN KURULUŞU */
export function IkdScene24TurkiyeSelcukluKurulus(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const suleymanT = easeOutCubic(cueProgress(props, 'Kutalmışoğlu Süleyman Şah', 0.2, 0.5, 0.8));
  const iznikT = easeOutBack(cueProgress(props, 'İlk başkent İznik', 0.5, 0.75, 0.8));
  const growT = easeInOutCubic(cueProgress(props, 'güçlü bir yapı', 0.74, 0.96, 0.8));

  const cLon = lerp(30.0, 33.5, growT);
  const cLat = 39.4;
  const zoom = lerp(5.2, 4.4, growT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Türkiye Selçuklu Devleti Kuruluşu" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={4.6}>
          <CenteredMarker lon={29.72} lat={40.43} centerLon={cLon} centerLat={cLat} zoom={4.6} label="İznik • Süleyman Şah" t={1} color="#0F766E" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkiye Selçuklu Devleti'nin kuruluşu"
      eyebrow="Yeni Siyasi Güç"
      title="Türkiye Selçuklu Devleti"
      rightTag="Kuruluş"
      caption={growT > 0.2 ? 'Kutalmışoğlu Süleyman Şah kurucu, İznik ilk başkent oldu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {growT > 0.05 && (
              <ellipse
                cx="640"
                cy="360"
                rx={r2(280 * growT)}
                ry={r2(130 * growT)}
                fill="#0F766E"
                fillOpacity="0.16"
                stroke="#0F766E"
                strokeWidth="3"
                strokeDasharray="10 7"
              />
            )}
            <CenteredMarker lon={29.72} lat={40.43} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İlk Başkent: İznik" t={Math.max(0.5, iznikT)} color="#0F766E" dyLabel={-26} pulse />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-between gap-3 min-h-0">
          <PhotoFrame
            file="iznik-surlar.jpg"
            alt="İznik tarihî şehir surları"
            badge="İznik"
            caption="İlk başkent surları"
            imgHeightClass="h-[195px]"
          />

          <CueCard visible={suleymanT > 0.05} t={suleymanT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="text-[13px] font-extrabold text-teal-800 uppercase">Kurucu</div>
              <div className="text-[19px] font-black text-slate-900 mt-0.5">Kutalmışoğlu Süleyman Şah</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 25 — I. ALÂEDDİN KEYKUBAD DÖNEMİ */
export function IkdScene25AlaeddinKeykubad(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const keyT = easeOutCubic(cueProgress(props, 'I. Alâeddin Keykubad', 0.16, 0.38, 0.8));
  const sinopT = easeOutCubic(cueProgress(props, 'Sinop', 0.38, 0.58, 0.8));
  const alanyaT = easeOutCubic(cueProgress(props, 'Alanya', 0.58, 0.78, 0.8));
  const tradeT = easeInOutCubic(cueProgress(props, 'ticaret yollarındaki önemi', 0.78, 0.96, 0.8));

  const cLon = 34.2;
  const cLat = 39.2;
  const zoom = 4.5;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="I. Alâeddin Keykubad ve Limanlar" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <CenteredMarker lon={35.15} lat={42.02} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Sinop" t={1} color="#0284C7" />
          <CenteredMarker lon={32.0} lat={36.54} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Alanya" t={1} color="#D97706" />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="I. Alâeddin Keykubad döneminde Sinop ve Alanya limanları ile ticaretin gelişmesi"
      eyebrow="En Parlak Dönem"
      title="I. Alâeddin Keykubad ve Ticaret"
      rightTag="Deniz Ticareti"
      caption={tradeT > 0.2 ? 'Sinop ve Alanya limanları Anadolu’nun ticaret gücünü artırdı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[35.15, 42.02]} to={[32.49, 37.87]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={sinopT} color="#0284C7" strokeWidth={4} arcLift={-24} />
            <CenteredArcRoute from={[32.0, 36.54]} to={[32.49, 37.87]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={alanyaT} color="#D97706" strokeWidth={4} arcLift={24} />
            <CenteredArcRoute from={[32.49, 37.87]} to={[37.01, 39.75]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={tradeT} color="#0F766E" strokeWidth={4.5} arcLift={-20} />

            <CenteredMarker lon={35.15} lat={42.02} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Sinop Limanı" t={sinopT} color="#0284C7" dyLabel={-24} pulse={sinopT > 0.3} />
            <CenteredMarker lon={32.0} lat={36.54} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Alanya Limanı" t={alanyaT} color="#D97706" dyLabel={28} pulse={alanyaT > 0.3} />
            <CenteredMarker lon={32.49} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Konya" t={Math.max(0.5, keyT)} color="#0F766E" dyLabel={-24} />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-between gap-3 min-h-0">
          <PhotoFrame
            file="alaeddin-keykubad.jpg"
            alt="I. Alâeddin Keykubad dönemi sikkesi"
            badge="Dönem Sikkesi"
            caption="I. Alâeddin Keykubad"
            imgHeightClass="h-[185px]"
          />

          <CueCard visible={tradeT > 0.05 || sinopT > 0.2} t={Math.max(sinopT, tradeT)}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="flex justify-between text-[14px] font-black text-slate-800 mb-2">
                <span>Ticaret Hacmi</span>
                <span className="text-teal-800">Karadeniz ↔ Akdeniz</span>
              </div>
              <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-teal-700 rounded-full"
                  style={{ width: `${Math.round(lerp(28, 96, clamp01((sinopT + alanyaT + tradeT) / 3)))}%` }}
                />
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 26 — ULU CAMİLER VE İSKÂN */
export function IkdScene26UluCamiIskan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const camiT = easeOutCubic(cueProgress(props, 'Ulu Camiler', 0.14, 0.38, 0.8));
  const mahT = easeOutCubic(cueProgress(props, 'mahalleler gelişti', 0.38, 0.68, 0.8));
  const dokuT = easeInOutCubic(cueProgress(props, 'şehir dokusu oluştu', 0.68, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ulu Camiler ve İskân" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Ulu Cami → Mahalleleşme → Şehirleşme
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ulu Camiler çevresinde mahallelerin ve şehir dokusunun gelişimi"
      eyebrow="Şehirleşme ve İskân"
      title="Şehirlerin Yeni Merkezleri"
      rightTag="Ulu Camiler"
      caption={dokuT > 0.2 ? 'Ulu Camiler etrafında mahalleler kuruldu ve yerleşik hayat güçlendi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-6 flex flex-col min-h-0">
          <PhotoFrame
            file="konya-alaeddin-camii.jpg"
            alt="Konya Alâeddin Camii - Selçuklu Ulu Camii örneği"
            badge="Ulu Cami Merkezi"
            caption="İbadet ve şehir yaşamının odak noktası"
            zoomT={camiT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-6 relative min-h-0 rounded-2xl border border-[#D6CCB8] bg-[#FAF6EE] shadow-sm overflow-hidden flex flex-col">
          {/* Top badge strip (never overlaps diagram lines) */}
          <div className="shrink-0 flex items-center justify-between px-4 pt-3 pb-1 z-10">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D97706] text-[#0F172A] text-[13px] font-extrabold shadow-xs transition-opacity"
              style={{ opacity: r2(clamp01(mahT * 1.4)) }}
            >
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Mahalleleşme
            </div>
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#0F766E] text-[#0F172A] text-[13px] font-extrabold shadow-xs transition-opacity"
              style={{ opacity: r2(clamp01(dokuT * 1.4)) }}
            >
              <span className="w-2 h-2 rounded-full bg-[#0F766E]" />
              Yerleşik Şehir
            </div>
          </div>

          {/* Bird's-eye Schematic Urban Masterplan */}
          <div className="relative flex-1 min-h-0 w-full">
            <svg viewBox="0 0 480 320" className="w-full h-full" aria-hidden="true">
              {/* Subtle cadastral grid */}
              <g stroke="#E7DFD0" strokeWidth="1">
                <line x1="80" y1="0" x2="80" y2="320" />
                <line x1="160" y1="0" x2="160" y2="320" />
                <line x1="320" y1="0" x2="320" y2="320" />
                <line x1="400" y1="0" x2="400" y2="320" />
                <line x1="0" y1="64" x2="480" y2="64" />
                <line x1="0" y1="256" x2="480" y2="256" />
              </g>

              {/* Outer urban fabric boundary */}
              <rect
                x="44"
                y="24"
                width="392"
                height="272"
                rx="32"
                fill="#CCFBF1"
                fillOpacity={r2(0.28 * dokuT)}
                stroke="#0F766E"
                strokeWidth="2"
                strokeDasharray="8 6"
                opacity={r2(dokuT)}
              />

              {/* Inner neighborhood ring road */}
              <rect
                x="112"
                y="62"
                width="256"
                height="196"
                rx="28"
                fill="#FEF3C7"
                fillOpacity={r2(0.32 * mahT)}
                stroke="#D97706"
                strokeWidth="2"
                opacity={r2(mahT)}
              />

              {/* Radial streets expanding from Ulu Cami center (240, 160) */}
              <g stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" opacity={r2(clamp01(0.25 + mahT * 0.75))}>
                <line x1="240" y1="160" x2={r2(lerp(240, 240, mahT))} y2={r2(lerp(160, 24, dokuT))} />
                <line x1="240" y1="160" x2={r2(lerp(240, 240, mahT))} y2={r2(lerp(160, 296, dokuT))} />
                <line x1="240" y1="160" x2={r2(lerp(240, 44, dokuT))} y2="160" />
                <line x1="240" y1="160" x2={r2(lerp(240, 436, dokuT))} y2="160" />
              </g>

              {/* Diagonal neighborhood lanes */}
              <g stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" opacity={r2(mahT)}>
                <line x1="240" y1="160" x2={r2(lerp(240, 128, mahT))} y2={r2(lerp(160, 78, mahT))} />
                <line x1="240" y1="160" x2={r2(lerp(240, 352, mahT))} y2={r2(lerp(160, 78, mahT))} />
                <line x1="240" y1="160" x2={r2(lerp(240, 128, mahT))} y2={r2(lerp(160, 242, mahT))} />
                <line x1="240" y1="160" x2={r2(lerp(240, 352, mahT))} y2={r2(lerp(160, 242, mahT))} />
              </g>
            </svg>

            {/* Center Node: Ulu Cami (always visible at t=0) */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center w-[108px] h-[86px] rounded-2xl bg-[#0F766E] text-white border-4 border-white shadow-md"
              style={{ transform: `translate(-50%, -50%) scale(${r2(lerp(0.96, 1.03, camiT))})` }}
            >
              <Landmark className="w-6 h-6 text-[#CCFBF1]" strokeWidth={2.2} />
              <span className="mt-1 text-[13px] font-black tracking-tight">Ulu Cami</span>
            </div>

            {/* 4 Neighborhood Parcels (reveal on mahT) */}
            <div
              className="absolute left-[13%] top-[14%] flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#D97706] shadow-xs"
              style={{
                opacity: r2(mahT),
                transform: `translateY(${r2(lerp(10, 0, mahT))}px)`,
              }}
            >
              <div className="flex items-center -space-x-1 text-[#B45309]">
                <Home className="w-4 h-4" strokeWidth={2.2} />
                <Home className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <span className="text-[12px] font-extrabold text-[#0F172A]">Konutlar</span>
            </div>

            <div
              className="absolute right-[13%] top-[14%] flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#0284C7] shadow-xs"
              style={{
                opacity: r2(mahT),
                transform: `translateY(${r2(lerp(10, 0, mahT))}px)`,
              }}
            >
              <Store className="w-4 h-4 text-[#0369A1]" strokeWidth={2.2} />
              <span className="text-[12px] font-extrabold text-[#0F172A]">Çarşı</span>
            </div>

            <div
              className="absolute left-[13%] bottom-[14%] flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#D97706] shadow-xs"
              style={{
                opacity: r2(mahT),
                transform: `translateY(${r2(lerp(10, 0, mahT))}px)`,
              }}
            >
              <Droplets className="w-4 h-4 text-[#0284C7]" strokeWidth={2.2} />
              <Home className="w-4 h-4 text-[#B45309]" strokeWidth={2.2} />
              <span className="text-[12px] font-extrabold text-[#0F172A]">Mahalle</span>
            </div>

            <div
              className="absolute right-[13%] bottom-[14%] flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#0F766E] shadow-xs"
              style={{
                opacity: r2(mahT),
                transform: `translateY(${r2(lerp(10, 0, mahT))}px)`,
              }}
            >
              <Trees className="w-4 h-4 text-[#047857]" strokeWidth={2.2} />
              <Home className="w-4 h-4 text-[#0F766E]" strokeWidth={2.2} />
              <span className="text-[12px] font-extrabold text-[#0F172A]">İskân</span>
            </div>

            {/* Outer Urban Settlements (reveal on dokuT) */}
            {[
              { pos: 'left-[4%] top-[44%]', label: 'Mahalle' },
              { pos: 'right-[4%] top-[44%]', label: 'Mahalle' },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`absolute ${item.pos} flex items-center justify-center w-9 h-9 rounded-lg bg-[#ECFDF5] border border-[#0F766E]/60 text-[#0F766E] shadow-xs`}
                style={{
                  opacity: r2(dokuT),
                  transform: `scale(${r2(lerp(0.8, 1, dokuT))})`,
                }}
              >
                <Home className="w-4 h-4" strokeWidth={2.2} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 27 — DARÜŞŞİFALAR VE SAĞLIK HİZMETLERİ */
export function IkdScene27Darussifa(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const healT = easeOutCubic(cueProgress(props, 'tedavi hizmeti', 0.2, 0.4, 0.8));
  const eduT = easeOutCubic(cueProgress(props, 'tıp eğitimi', 0.4, 0.6, 0.8));
  const gevherT = easeOutCubic(cueProgress(props, 'Gevher Nesibe', 0.6, 0.78, 0.8));
  const keyT = easeOutCubic(cueProgress(props, 'I. İzzeddîn Keykâvus', 0.78, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Darüşşifalar" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Gevher Nesibe &amp; Keykâvus Darüşşifaları
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Selçuklu darüşşifalarında sağlık hizmeti ve tıp eğitimi"
      eyebrow="Sağlık ve Bilim"
      title="Darüşşifalar: Şifa ve Tıp Eğitimi"
      rightTag="SB.6.3.4"
      caption={keyT > 0.2 ? 'Darüşşifalar hem hastane hem tıp eğitimi kurumu olarak hizmet verdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={healT > 0.05} t={healT}>
            <div className="p-5 rounded-2xl bg-white border-l-4 border-teal-700 shadow-sm flex items-center gap-3">
              <HeartPulse className="w-8 h-8 text-teal-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">Tedavi Hizmeti</div>
                <div className="text-[14px] font-semibold text-slate-600">Hastalara şifa sunulan hastane</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={eduT > 0.05} t={eduT}>
            <div className="p-5 rounded-2xl bg-white border-l-4 border-amber-600 shadow-sm flex items-center gap-3">
              <Stethoscope className="w-8 h-8 text-amber-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">Tıp Eğitimi</div>
                <div className="text-[14px] font-semibold text-slate-600">Hekim yetiştirilen eğitim kurumu</div>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-8 grid grid-cols-2 gap-4 min-h-0">
          <div className="flex flex-col min-h-0">
            <PhotoFrame
              file="gevher-nesibe-darussifa.jpg"
              alt="Kayseri Gevher Nesibe Darüşşifası"
              badge="Kayseri"
              caption="Gevher Nesibe Darüşşifası"
              zoomT={gevherT}
              imgHeightClass="h-[310px]"
              className="flex-1"
            />
          </div>

          <CueCard visible={keyT > 0.05} t={keyT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="keykavus-darussifa.jpg"
              alt="Sivas I. İzzeddîn Keykâvus Darüşşifası"
              badge="Sivas"
              caption="I. İzzeddîn Keykâvus Darüşşifası"
              zoomT={keyT}
              imgHeightClass="h-[310px]"
              className="flex-1"
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 28 — KERVANSARAYLAR VE TİCARET GÜVENLİĞİ */
export function IkdScene28Kervansaray(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kervanT = easeOutCubic(cueProgress(props, 'kervansaraylar', 0.14, 0.34, 0.8));
  const kmT = easeInOutCubic(cueProgress(props, 'otuz kilometrelik', 0.34, 0.56, 0.8));
  const freeT = easeOutCubic(cueProgress(props, 'üç gün ücretsiz', 0.56, 0.76, 0.8));
  const openT = easeOutBack(cueProgress(props, 'ayrımı gözetilmiyordu', 0.76, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kervansaraylar" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Kervansaray • 30 km • 3 Gün Ücretsiz
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Selçuklu kervansarayları ve İpek Yolu ticaret güvenliği"
      eyebrow="Ticaret Ağı"
      title="İpek Yolu'nun Güvenli Durakları"
      rightTag="Sultanhanı"
      caption={openT > 0.2 ? 'Din, dil veya millet ayrımı gözetilmeden 3 gün ücretsiz konaklama sunulurdu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-6 flex flex-col min-h-0">
          <PhotoFrame
            file="sultanhani-kervansaray.jpg"
            alt="Aksaray Sultanhanı Kervansarayı"
            badge="Sultanhanı Kervansarayı"
            caption="Anadolu ticaret yollarının güvenli durağı"
            zoomT={kervanT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-6 flex flex-col justify-between gap-3 min-h-0">
          <CueCard visible={kmT > 0.05} t={kmT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="text-[14px] font-extrabold text-teal-800 uppercase mb-2">
                Yaklaşık 30 km Aralıklarla Duraklar
              </div>
              <svg viewBox="0 0 480 68" className="w-full h-[64px]">
                <line x1="36" y1="34" x2="444" y2="34" stroke="#CBD5E1" strokeWidth="4" />
                <line x1="36" y1="34" x2={r2(lerp(36, 444, kmT))} y2="34" stroke="#0F766E" strokeWidth="4" />
                {[36, 172, 308, 444].map((x, idx) => (
                  <g key={x} transform={`translate(${x}, 34)`}>
                    <circle cx="0" cy="0" r="10" fill={kmT > idx * 0.25 ? '#D97706' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="2.5" />
                    <text x="0" y="26" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
                      {idx === 0 ? '0 km' : `${idx * 30} km`}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </CueCard>

          <CueCard visible={freeT > 0.05} t={freeT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[19px] font-black text-amber-950">3 Gün Ücretsiz Konaklama</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-0.5">
                Tüccarların barınma, yemek ve bakım ihtiyaçları karşılanırdı.
              </div>
            </div>
          </CueCard>

          <CueCard visible={openT > 0.05} t={openT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-teal-800 shrink-0" />
              <div className="text-[16px] font-black text-teal-950">
                Din, dil ve millet ayrımı gözetilmezdi
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
