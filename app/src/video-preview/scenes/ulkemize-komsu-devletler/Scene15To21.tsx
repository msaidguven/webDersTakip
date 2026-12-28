'use client';

import React from 'react';
import { ShieldCheck, Truck, Users } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueCard,
  FlagFrame,
  MapBorderLine,
  MapPin,
  NeighborAtlasMap,
  PhotoFrame,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 15 — IĞDIR: ÜÇ KOMŞULU İL */
export function UkdScene15IgdirThreeNeighbors(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const igdirT = easeOutCubic(cueProgress(props, 'Iğdır', 0.04, 0.22, 0.7));
  const armT = easeOutCubic(cueProgress(props, "Ermenistan'dır", 0.25, 0.48, 0.7));
  const nakhT = easeOutCubic(cueProgress(props, "Nahçıvan'dır", 0.50, 0.72, 0.7));
  const iranT = easeOutCubic(cueProgress(props, "İran'dır", 0.74, 0.96, 0.7));

  const cLon = 44.3;
  const cLat = 39.8;
  const zoom = lerp(5.6, 6.2, armT * 0.4 + iranT * 0.6);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Iğdır'ın Üç Komşusu" thumbnail>
        <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.8}>
          <MapPin lon={44.04} lat={39.92} centerLon={cLon} centerLat={cLat} zoom={5.8} label="Iğdır" color="#B45309" pulse />
        </NeighborAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Iğdır İlinin Üç Sınır Komşusu Haritası"
      eyebrow="Özel Konum • Doğu Sınırı"
      title="Iğdır’ın Üç Komşusu"
      rightTag="Iğdır • 3 Komşu"
      caption={iranT > 0.2 ? 'Iğdır; Ermenistan, Nahçıvan ve İran ile sınırı olan özel konumlu ilimizdir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapBorderLine from={[44.04, 39.92]} to={[44.45, 40.2]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={armT} color="#0F766E" strokeWidth={4.5} />
            <MapBorderLine from={[44.04, 39.92]} to={[45.1, 39.55]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={nakhT} color="#0284C7" strokeWidth={4.5} />
            <MapBorderLine from={[44.04, 39.92]} to={[44.6, 39.2]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={iranT} color="#991B1B" strokeWidth={4.5} />

            <MapPin lon={44.04} lat={39.92} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Iğdır" t={Math.max(0.8, igdirT)} color="#B45309" pulse anchor="end" dxLabel={-12} />
            <MapPin lon={44.52} lat={40.22} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Ermenistan" t={armT} color="#0F766E" anchor="start" dxLabel={10} dyLabel={-12} />
            <MapPin lon={45.22} lat={39.52} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Nahçıvan" t={nakhT} color="#0284C7" anchor="start" dxLabel={10} />
            <MapPin lon={44.65} lat={39.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İran" t={iranT} color="#991B1B" dyLabel={22} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={armT > 0.08} t={armT}>
            <div className="p-4 rounded-2xl bg-white border border-teal-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">1. Komşu</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Ermenistan</div>
            </div>
          </CueCard>

          <CueCard visible={nakhT > 0.08} t={nakhT}>
            <div className="p-4 rounded-2xl bg-white border border-sky-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">2. Komşu</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Nahçıvan</div>
            </div>
          </CueCard>

          <CueCard visible={iranT > 0.08} t={iranT}>
            <div className="p-4 rounded-2xl bg-white border border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">3. Komşu</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">İran</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — IRAK */
export function UkdScene16Iraq(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const baghdadT = easeOutCubic(cueProgress(props, "başkenti Bağdat'tır", 0.05, 0.20, 0.7));
  const regimeT = easeOutCubic(cueProgress(props, 'cumhuriyet sistemiyle', 0.21, 0.34, 0.7));
  const langT = easeOutCubic(cueProgress(props, 'Arapça ve Kürtçedir', 0.35, 0.50, 0.7));
  const dinarT = easeOutCubic(cueProgress(props, 'Para birimi Dinardır', 0.51, 0.64, 0.7));
  const kufiT = easeOutCubic(cueProgress(props, 'Kufi yazıyla Allahu Ekber', 0.65, 0.82, 0.7));
  const hakkariT = easeOutCubic(cueProgress(props, 'Hakkâri ilimiz', 0.83, 0.97, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Irak" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-iraq.svg" alt="Irak Bayrağı" label="Irak" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Irak Ülke Tanıtımı"
      eyebrow="Güney Komşumuz"
      title="Irak’ı Tanıyalım"
      rightTag="Bağdat • Dinar"
      caption={hakkariT > 0.2 ? 'Hakkâri ilimiz hem Irak hem de İran ile sınır komşusudur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-iraq.svg"
            alt="Irak Bayrağı"
            label="Irak Bayrağı"
            detailNote={kufiT > 0.1 ? 'Kufi Yazı Ayrıntısı' : undefined}
            zoomT={kufiT}
            imgHeightClass="h-[175px]"
          />

          <CueCard visible={regimeT > 0.08} t={regimeT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm space-y-1.5">
              <div className="text-[13px] font-bold text-slate-700">
                Yönetim: <span className="font-black text-slate-900">Cumhuriyet</span>
              </div>
              <div className="text-[13px] font-bold text-slate-700" style={{ opacity: r2(langT) }}>
                Diller: <span className="font-black text-slate-900">Arapça ve Kürtçe</span>
              </div>
              <div className="text-[14px] font-bold text-slate-700" style={{ opacity: r2(dinarT) }}>
                Para Birimi: <span className="font-black text-teal-800">Dinar</span>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-stretch">
          <div className="col-span-7 flex flex-col justify-center min-h-0">
            <CueCard visible={baghdadT > 0.08} t={baghdadT}>
              <PhotoFrame
                file="city-baghdad.jpg"
                alt="Irak'ın başkenti Bağdat"
                badge="Başkent: Bağdat"
                caption="Bağdat, Irak’ın başkentidir."
                zoomT={baghdadT}
                imgHeightClass="h-[250px]"
              />
            </CueCard>
          </div>

          <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={43.6} centerLat={36.4} zoom={4.9}>
              <MapPin lon={44.36} lat={33.31} centerLon={43.6} centerLat={36.4} zoom={4.9} label="Bağdat" t={1} color="#991B1B" dyLabel={-18} />
              <MapPin lon={43.74} lat={37.57} centerLon={43.6} centerLat={36.4} zoom={4.9} label="Hakkâri" t={hakkariT} color="#B45309" pulse />
              <MapBorderLine from={[43.74, 37.57]} to={[43.6, 36.8]} centerLon={43.6} centerLat={36.4} zoom={4.9} t={hakkariT} color="#991B1B" strokeWidth={4} />
              <MapBorderLine from={[43.74, 37.57]} to={[45.0, 37.4]} centerLon={43.6} centerLat={36.4} zoom={4.9} t={hakkariT} color="#0F766E" strokeWidth={4} />
            </NeighborAtlasMap>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — SURİYE VE EN UZUN SINIRIMIZ */
export function UkdScene17SyriaLongestBorder(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const damascusT = easeOutCubic(cueProgress(props, "başkenti Şam'dır", 0.06, 0.22, 0.7));
  const liraT = easeOutCubic(cueProgress(props, 'Suriye Lirasıdır', 0.23, 0.42, 0.7));
  const flagT = easeOutCubic(cueProgress(props, 'üç kırmızı yıldızdan', 0.43, 0.64, 0.7));
  const longT = easeOutCubic(cueProgress(props, 'en uzun sınırı Suriye iledir', 0.65, 0.84, 0.8));
  const seaT = easeOutCubic(cueProgress(props, 'Akdeniz üzerinden deniz komşuluğumuz', 0.85, 0.98, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Suriye" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-syria.svg" alt="Suriye Bayrağı" label="Suriye" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Suriye ve En Uzun Kara Sınırımız"
      eyebrow="Güney Komşumuz • En Uzun Sınır"
      title="En Uzun Kara Sınırımız: Suriye"
      rightTag="Şam • Suriye Lirası"
      caption={seaT > 0.2 ? 'En uzun kara sınırımız Suriye iledir; Akdeniz’de deniz komşuluğumuz da bulunur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-syria.svg"
            alt="Suriye Bayrağı"
            label="Suriye Bayrağı"
            detailNote={flagT > 0.1 ? 'Yeşil-Beyaz-Siyah • 3 Kırmızı Yıldız' : undefined}
            zoomT={flagT}
            imgHeightClass="h-[170px]"
          />

          <CueCard visible={liraT > 0.08} t={liraT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm grid grid-cols-2 gap-2">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Resmî Dil</div>
                <div className="text-[15px] font-black text-slate-900 mt-0.5">Arapça</div>
              </div>
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Para Birimi</div>
                <div className="text-[15px] font-black text-teal-800 mt-0.5">Suriye Lirası</div>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-stretch">
          <div className="col-span-6 flex flex-col justify-center min-h-0">
            <CueCard visible={damascusT > 0.08} t={damascusT}>
              <PhotoFrame
                file="city-damascus.jpg"
                alt="Suriye'nin başkenti Şam"
                badge="Başkent: Şam"
                caption="Şam, Suriye’nin başkentidir."
                zoomT={damascusT}
                imgHeightClass="h-[245px]"
              />
            </CueCard>
          </div>

          <div className="col-span-6 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={38.8} centerLat={36.4} zoom={4.9}>
              <MapBorderLine from={[35.9, 36.1]} to={[42.3, 37.1]} centerLon={38.8} centerLat={36.4} zoom={4.9} t={Math.max(0.4, longT)} color="#DC2626" strokeWidth={5.5} arcLift={-8} />
              <MapPin lon={39.1} lat={36.6} centerLon={38.8} centerLat={36.4} zoom={4.9} label="En Uzun Kara Sınırı" t={longT} color="#DC2626" dyLabel={-22} />
              <MapPin lon={35.3} lat={35.6} centerLon={38.8} centerLat={36.4} zoom={4.9} label="Akdeniz" t={seaT} color="#0284C7" dyLabel={20} />
            </NeighborAtlasMap>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — SEKİZ KARA KOMŞUSUNUN GENEL GÖRÜNÜMÜ */
export function UkdScene18EightNeighborsOverview(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const t1 = easeOutCubic(cueProgress(props, 'Bulgaristan', 0.05, 0.16, 0.5));
  const t2 = easeOutCubic(cueProgress(props, 'Yunanistan', 0.17, 0.27, 0.5));
  const t3 = easeOutCubic(cueProgress(props, 'Gürcistan', 0.28, 0.38, 0.5));
  const t4 = easeOutCubic(cueProgress(props, 'Ermenistan', 0.39, 0.49, 0.5));
  const t5 = easeOutCubic(cueProgress(props, 'Nahçıvan', 0.50, 0.60, 0.5));
  const t6 = easeOutCubic(cueProgress(props, 'İran', 0.61, 0.71, 0.5));
  const t7 = easeOutCubic(cueProgress(props, 'Irak', 0.72, 0.82, 0.5));
  const t8 = easeOutCubic(cueProgress(props, 'Suriye', 0.83, 0.92, 0.5));
  const allT = easeOutBack(cueProgress(props, 'sekiz kara sınır komşusunu', 0.92, 0.99, 0.5));

  useSceneSfx(allT > 0.3, props.isPlaying, 'correct', 0.15);

  const items = [
    { name: '1. Bulgaristan', dir: 'Kuzeybatı', t: t1 },
    { name: '2. Yunanistan', dir: 'Batı', t: t2 },
    { name: '3. Gürcistan', dir: 'Kuzeydoğu', t: t3 },
    { name: '4. Ermenistan', dir: 'Doğu', t: t4 },
    { name: '5. Nahçıvan', dir: 'Doğu', t: t5 },
    { name: '6. İran', dir: 'Doğu', t: t6 },
    { name: '7. Irak', dir: 'Güney', t: t7 },
    { name: '8. Suriye', dir: 'Güney', t: t8 },
  ];

  const cLon = 35.6;
  const cLat = 39.2;
  const zoom = 3.8;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sekiz Kara Komşumuz" thumbnail>
        <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <MapPin lon={33.5} lat={39.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="8 Kara Komşusu" color="#0F766E" pulse />
        </NeighborAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkiye'nin Sekiz Kara Sınır Komşusu Haritası"
      eyebrow="Genel Görünüm"
      title="Sekiz Kara Komşumuzu Bulalım"
      rightTag="8 Kara Komşusu"
      caption={allT > 0.2 ? 'Türkiye’nin dört bir yanında sekiz kara sınır komşusu bulunur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapPin lon={34.0} lat={39.3} centerLon={cLon} centerLat={cLat} zoom={zoom} label="TÜRKİYE" t={1} color="#0F766E" />
            <MapPin lon={25.3} lat={42.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bulgaristan" t={t1} color="#B45309" />
            <MapPin lon={23.9} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Yunanistan" t={t2} color="#0284C7" dyLabel={20} />
            <MapPin lon={43.6} lat={42.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Gürcistan" t={t3} color="#991B1B" />
            <MapPin lon={44.6} lat={40.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Ermenistan" t={t4} color="#7C3AED" anchor="start" dxLabel={8} />
            <MapPin lon={45.4} lat={39.2} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Nahçıvan" t={t5} color="#0284C7" anchor="start" dxLabel={8} dyLabel={16} />
            <MapPin lon={46.5} lat={37.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İran" t={t6} color="#0F766E" anchor="start" dxLabel={8} />
            <MapPin lon={43.5} lat={35.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Irak" t={t7} color="#991B1B" dyLabel={20} />
            <MapPin lon={38.8} lat={35.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Suriye" t={t8} color="#DC2626" dyLabel={20} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-4 grid grid-cols-1 gap-1.5 content-center min-h-0">
          {items.map((item) => (
            <CueCard key={item.name} visible={item.t > 0.08} t={item.t}>
              <div className="px-3.5 py-2 rounded-xl bg-white border border-[#D6CCB8] shadow-sm flex items-center justify-between">
                <span className="text-[14px] font-black text-slate-900">{item.name}</span>
                <span className="text-[12px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  {item.dir}
                </span>
              </div>
            </CueCard>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 — SINIRLARIN GENEL ÖZELLİKLERİ */
export function UkdScene19BorderFeatures(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const longT = easeOutCubic(cueProgress(props, 'en uzun kara sınırı Suriye', 0.06, 0.22, 0.7));
  const shortT = easeOutCubic(cueProgress(props, 'En kısa kara sınırı ise Nahçıvan', 0.23, 0.38, 0.7));
  const bgT = easeOutCubic(cueProgress(props, 'Bulgaristan ile hem kara hem deniz', 0.39, 0.50, 0.6));
  const grT = easeOutCubic(cueProgress(props, 'Yunanistan ile hem kara hem deniz', 0.51, 0.62, 0.6));
  const geT = easeOutCubic(cueProgress(props, 'Gürcistan ile hem kara hem deniz', 0.63, 0.74, 0.6));
  const syT = easeOutCubic(cueProgress(props, 'Suriye ile hem kara hem deniz', 0.75, 0.85, 0.6));
  const blackSeaT = easeOutCubic(cueProgress(props, "Karadeniz'e doğrudan kıyısı", 0.86, 0.97, 0.7));

  const cLon = 35.6;
  const cLat = 39.2;
  const zoom = 3.85;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sınırlarımızın Özellikleri" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[28px] font-black text-slate-900">En uzun: Suriye • En kısa: Nahçıvan</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sınırların Uzunluk ve Deniz Komşuluğu Özellikleri"
      eyebrow="Karşılaştırmalı Analiz"
      title="Sınırlarımızın Özellikleri"
      rightTag="Uzunluk • Deniz"
      caption={blackSeaT > 0.2 ? 'Karadeniz’e doğrudan kıyısı olan komşularımız Bulgaristan ve Gürcistan’dır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapBorderLine from={[35.9, 36.1]} to={[42.3, 37.1]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={Math.max(0.5, longT)} color="#DC2626" strokeWidth={5.5} />
            <MapPin lon={39.0} lat={35.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="En Uzun: Suriye" t={longT} color="#DC2626" dyLabel={22} />

            <MapPin lon={45.1} lat={39.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="En Kısa: Nahçıvan" t={shortT} color="#B45309" anchor="start" dxLabel={8} />

            <MapPin lon={27.5} lat={42.7} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bulgaristan" t={bgT} color="#0284C7" />
            <MapPin lon={24.5} lat={39.8} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Yunanistan" t={grT} color="#0284C7" dyLabel={22} />
            <MapPin lon={41.4} lat={42.2} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Gürcistan" t={geT} color="#0284C7" />
            <MapPin lon={35.5} lat={35.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Akdeniz" t={syT} color="#0284C7" anchor="end" dxLabel={-8} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-3.5 rounded-2xl bg-white border border-rose-200 shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Kara Sınırı Uzunluğu</div>
            <div className="text-[16px] font-black text-slate-900 mt-1">En Uzun: Suriye</div>
            <div className="text-[16px] font-black text-amber-800 mt-0.5" style={{ opacity: r2(shortT) }}>
              En Kısa: Nahçıvan
            </div>
          </div>

          <CueCard visible={bgT > 0.08} t={bgT}>
            <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">Hem Kara Hem Deniz Komşusu (4)</div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[
                  { name: 'Bulgaristan', on: bgT > 0.1 },
                  { name: 'Yunanistan', on: grT > 0.1 },
                  { name: 'Gürcistan', on: geT > 0.1 },
                  { name: 'Suriye', on: syT > 0.1 },
                ].map((c) => (
                  <span
                    key={c.name}
                    className={`px-2.5 py-1 rounded-full text-[13px] font-black border ${
                      c.on ? 'bg-white border-sky-400 text-sky-950' : 'bg-sky-100/50 border-sky-200 text-sky-400'
                    }`}
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          </CueCard>

          <CueCard visible={blackSeaT > 0.08} t={blackSeaT}>
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Karadeniz Kıyısı Olanlar (2)</div>
              <div className="text-[16px] font-black text-teal-950 mt-0.5">Bulgaristan ve Gürcistan</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 — HAKKÂRİ'NİN İKİ KOMŞUSU */
export function UkdScene20HakkariNeighbors(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hakT = easeOutCubic(cueProgress(props, 'Hakkâri', 0.06, 0.28, 0.7));
  const iranT = easeOutCubic(cueProgress(props, 'İran ile sınır komşusudur', 0.34, 0.62, 0.7));
  const iraqT = easeOutCubic(cueProgress(props, 'Irak ile de sınır komşusudur', 0.66, 0.94, 0.7));

  const cLon = 43.9;
  const cLat = 37.3;
  const zoom = lerp(5.4, 6.0, Math.max(iranT * 0.5, iraqT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hakkâri'nin İki Komşusu" thumbnail>
        <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.6}>
          <MapPin lon={43.74} lat={37.57} centerLon={cLon} centerLat={cLat} zoom={5.6} label="Hakkâri" color="#B45309" pulse />
        </NeighborAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hakkâri İlinin İki Sınır Komşusu"
      eyebrow="Sınır İli • Güneydoğu"
      title="Hakkâri’nin İki Sınır Komşusu"
      rightTag="Hakkâri • İran • Irak"
      caption={iraqT > 0.2 ? 'Hakkâri ilimiz hem İran hem de Irak ile sınır komşusudur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapBorderLine from={[43.74, 37.57]} to={[45.1, 37.5]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={iranT} color="#0F766E" strokeWidth={4.5} />
            <MapBorderLine from={[43.74, 37.57]} to={[43.4, 36.6]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={iraqT} color="#991B1B" strokeWidth={4.5} />

            <MapPin lon={43.74} lat={37.57} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Hakkâri" t={Math.max(0.8, hakT)} color="#B45309" pulse />
            <MapPin lon={45.2} lat={37.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İran" t={iranT} color="#0F766E" anchor="start" dxLabel={8} />
            <MapPin lon={43.35} lat={36.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Irak" t={iraqT} color="#991B1B" dyLabel={22} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-amber-300 shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Konum</div>
            <div className="text-[20px] font-black text-slate-900 mt-0.5">Hakkâri İlimiz</div>
            <div className="text-[13px] font-semibold text-slate-600 mt-1">
              Türkiye’nin doğu ve güneydoğu sınır bölgesinde yer alır.
            </div>
          </div>

          <CueCard visible={iranT > 0.08} t={iranT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">1. Sınır Komşusu</div>
              <div className="text-[20px] font-black text-teal-950 mt-0.5">İran</div>
            </div>
          </CueCard>

          <CueCard visible={iraqT > 0.08} t={iraqT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">2. Sınır Komşusu</div>
              <div className="text-[20px] font-black text-rose-950 mt-0.5">Irak</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 21 — SINIR KAPISI NE İŞE YARAR? */
export function UkdScene21BorderGate(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lineT = easeOutCubic(cueProgress(props, 'herkes istediği yerden geçmez', 0.06, 0.28, 0.7));
  const peopleT = easeOutCubic(cueProgress(props, 'İnsanların geçişi', 0.30, 0.54, 0.7));
  const tradeT = easeOutCubic(cueProgress(props, 'Ticari araçların geçişi', 0.56, 0.78, 0.7));
  const orderT = easeOutCubic(cueProgress(props, 'geçiş ve ticaretin düzenli', 0.80, 0.96, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sınır Kapısının Görevi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <PhotoFrame file="gate-habur.jpg" alt="Habur Sınır Kapısı" badge="Resmî Sınır Kapısı" imgHeightClass="h-[240px]" className="w-[460px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sınır Kapısının Görevleri"
      eyebrow="Sınır Yönetimi"
      title="Sınır Kapısının Görevi"
      rightTag="Resmî Kontrol Noktası"
      caption={orderT > 0.2 ? 'Sınır kapıları, ülkeler arasındaki geçiş ve ticaretin düzenli yapılmasını sağlar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-center">
          <PhotoFrame
            file="gate-habur.jpg"
            alt="Türkiye-Irak Habur Sınır Kapısı"
            badge="Resmî Sınır Kapısı"
            caption="Geçişler yalnızca resmî kapılardan yapılır."
            zoomT={lineT}
            imgHeightClass="h-[245px]"
          />

          <CueCard visible={tradeT > 0.08} t={tradeT}>
            <PhotoFrame
              file="border-checkpoint.jpg"
              alt="Sınır kontrol noktası ve ticari geçiş"
              badge="Gümrük & Ticari Geçiş"
              caption="Ticari araçlar ve yükler kontrol edilir."
              zoomT={tradeT}
              imgHeightClass="h-[245px]"
            />
          </CueCard>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-[16px] font-black text-slate-900">Düzenli Kontrol</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-0.5">
                Kara sınırında herkes istediği yerden geçemez; kontrol noktalarından geçilir.
              </div>
            </div>
          </div>

          <CueCard visible={peopleT > 0.08} t={peopleT}>
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 shadow-sm flex items-start gap-3">
              <Users className="w-6 h-6 text-sky-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[16px] font-black text-sky-950">İnsan Geçişleri</div>
                <div className="text-[13px] font-semibold text-sky-900 mt-0.5">
                  Yolcuların kimlik ve pasaport kontrolleri resmî görevlilerce yapılır.
                </div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={tradeT > 0.08} t={tradeT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-start gap-3">
              <Truck className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[16px] font-black text-amber-950">Ticari Araçlar</div>
                <div className="text-[13px] font-semibold text-amber-900 mt-0.5">
                  İthalat ve ihracat yapan araçlar düzenli biçimde denetlenir.
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
