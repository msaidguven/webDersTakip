'use client';

import React from 'react';
import { ArrowLeftRight, CheckCircle2, MapPin as MapPinIcon } from 'lucide-react';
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

/** SAHNE 08 — YUNANİSTAN */
export function UkdScene08Greece(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const athensT = easeOutCubic(cueProgress(props, "başkenti Atina'dır", 0.06, 0.25, 0.7));
  const langT = easeOutCubic(cueProgress(props, 'resmî dili Yunancadır', 0.26, 0.44, 0.7));
  const currT = easeOutCubic(cueProgress(props, "Para birimi Avro'dur", 0.45, 0.62, 0.7));
  const flagT = easeOutCubic(cueProgress(props, 'mavi ve beyaz çizgilidir', 0.63, 0.80, 0.7));
  const seaT = easeOutCubic(cueProgress(props, 'Ege Denizi üzerinden', 0.81, 0.96, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Yunanistan" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-greece.svg" alt="Yunanistan Bayrağı" label="Yunanistan" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yunanistan Ülke Tanıtımı"
      eyebrow="Batı Komşumuz"
      title="Yunanistan’ı Tanıyalım"
      rightTag="Atina • Yunanca • Avro"
      caption={seaT > 0.2 ? 'Edirne üzerinden kara sınırı, Ege Denizi üzerinden deniz komşuluğu vardır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-greece.svg"
            alt="Yunanistan Bayrağı"
            label="Yunanistan Bayrağı"
            detailNote={flagT > 0.1 ? 'Mavi-Beyaz • Sol Üst Haç' : undefined}
            zoomT={flagT}
            focusOrigin="left top"
            imgHeightClass="h-[185px]"
          />

          <CueCard visible={langT > 0.08} t={langT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm grid grid-cols-2 gap-2.5">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Yönetim & Dil</div>
                <div className="text-[15px] font-black text-slate-900 mt-0.5">Cumhuriyet • Yunanca</div>
              </div>
              <div style={{ opacity: r2(currT) }}>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Para Birimi</div>
                <div className="text-[15px] font-black text-sky-800 mt-0.5">Avro</div>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-stretch">
          <div className="col-span-7 flex flex-col justify-center min-h-0">
            <CueCard visible={athensT > 0.08} t={athensT}>
              <PhotoFrame
                file="city-athens.jpg"
                alt="Yunanistan'ın başkenti Atina"
                badge="Başkent: Atina"
                caption="Atina, Yunanistan’ın başkentidir."
                zoomT={athensT}
                imgHeightClass="h-[250px]"
              />
            </CueCard>
          </div>

          <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={25.5} centerLat={39.6} zoom={4.7}>
              <MapPin lon={23.72} lat={37.98} centerLon={25.5} centerLat={39.6} zoom={4.7} label="Atina" t={1} color="#0284C7" />
              <MapBorderLine from={[26.55, 41.67]} to={[26.0, 40.9]} centerLon={25.5} centerLat={39.6} zoom={4.7} t={seaT} color="#B45309" strokeWidth={4} />
              <MapPin lon={26.55} lat={41.67} centerLon={25.5} centerLat={39.6} zoom={4.7} label="Edirne" t={seaT} color="#B45309" dyLabel={-18} />
              <MapPin lon={25.2} lat={39.0} centerLon={25.5} centerLat={39.6} zoom={4.7} label="Ege Denizi" t={seaT} color="#0284C7" dyLabel={18} />
            </NeighborAtlasMap>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — BULGARİSTAN VE YUNANİSTAN KARŞILAŞTIRMASI */
export function UkdScene09WestComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const levaT = easeOutCubic(cueProgress(props, "para birimi Leva'dır", 0.14, 0.36, 0.7));
  const euroT = easeOutCubic(cueProgress(props, "para birimi Avro'dur", 0.38, 0.58, 0.7));
  const flagsT = easeOutCubic(cueProgress(props, 'renkleri ve tasarımları farklıdır', 0.60, 0.78, 0.7));
  const bothT = easeOutCubic(cueProgress(props, 'hem kara hem deniz komşuluğumuz', 0.80, 0.96, 0.7));

  useSceneSfx(bothT > 0.25, props.isPlaying, 'pop', 0.14);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bulgaristan ve Yunanistan Karşılaştırması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Leva ≠ Avro</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bulgaristan ve Yunanistan Karşılaştırması"
      eyebrow="Karşılaştırma"
      title="İki Batı Komşusunu Karşılaştıralım"
      rightTag="Leva ≠ Avro"
      caption={bothT > 0.2 ? 'İki batı komşumuzla da hem kara hem deniz komşuluğumuz bulunur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-4 min-h-0">
        <div className="grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-4 items-center">
          {/* Sol: Bulgaristan (t=0 tam net) */}
          <div className="col-span-5 flex flex-col gap-3 min-h-0">
            <FlagFrame
              file="flag-bulgaria.svg"
              alt="Bulgaristan Bayrağı"
              label="Bulgaristan"
              detailNote={flagsT > 0.1 ? '3 Yatay Şerit' : undefined}
              imgHeightClass="h-[165px]"
            />
            <CueCard visible={levaT > 0.08} t={levaT}>
              <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-300 text-center">
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Para Birimi</div>
                <div className="text-[22px] font-black text-teal-950">Leva</div>
              </div>
            </CueCard>
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-white border border-[#D6CCB8] shadow-sm flex items-center justify-center">
              <ArrowLeftRight className="w-5 h-5 text-amber-700" />
            </div>
          </div>

          {/* Sağ: Yunanistan */}
          <div
            className="col-span-5 flex flex-col gap-3 min-h-0 transition-opacity duration-300"
            style={{ opacity: r2(lerp(0.35, 1, Math.max(euroT, flagsT))) }}
          >
            <FlagFrame
              file="flag-greece.svg"
              alt="Yunanistan Bayrağı"
              label="Yunanistan"
              detailNote={flagsT > 0.1 ? 'Çizgili & Haçlı' : undefined}
              imgHeightClass="h-[165px]"
            />
            <CueCard visible={euroT > 0.08} t={euroT}>
              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-300 text-center">
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">Para Birimi</div>
                <div className="text-[22px] font-black text-sky-950">Avro</div>
              </div>
            </CueCard>
          </div>
        </div>

        <CueCard visible={bothT > 0.08} t={bothT}>
          <div className="p-3.5 rounded-2xl bg-white border border-emerald-300 shadow-sm flex items-center justify-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span className="text-[16px] font-black text-slate-900">
              Ortak Özellik: Her iki ülkeyle de hem kara hem deniz komşuluğumuz vardır.
            </span>
          </div>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — EDİRNE VE SINIR KAPILARI */
export function UkdScene10EdirneGates(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoT = easeOutCubic(cueProgress(props, 'hem Bulgaristan hem de Yunanistan', 0.08, 0.36, 0.8));
  const roadT = easeOutCubic(cueProgress(props, 'kara ve demir yolu bağlantımızda', 0.38, 0.68, 0.8));
  const fiveT = easeOutBack(cueProgress(props, 'beş sınır kapısı', 0.70, 0.94, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Edirne Sınır Kapıları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <PhotoFrame file="gate-kapikule.jpg" alt="Edirne Kapıkule Sınır Kapısı" badge="Edirne • 5 Sınır Kapısı" imgHeightClass="h-[240px]" className="w-[460px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Edirne'nin Sınır Bağlantısı"
      eyebrow="Sınır İli • Avrupa Bağlantısı"
      title="Edirne’nin Sınır Bağlantısı"
      rightTag="Edirne • 5 Sınır Kapısı"
      caption={fiveT > 0.2 ? 'Edirne il sınırları içinde Avrupa’ya bağlanan 5 sınır kapısı bulunur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={27.5} centerLat={41.3} zoom={6.2}>
            <MapBorderLine from={[26.55, 41.67]} to={[25.6, 42.2]} centerLon={27.5} centerLat={41.3} zoom={6.2} t={twoT} color="#0F766E" strokeWidth={4.5} />
            <MapBorderLine from={[26.55, 41.67]} to={[25.4, 41.0]} centerLon={27.5} centerLat={41.3} zoom={6.2} t={twoT} color="#0284C7" strokeWidth={4.5} />
            <MapPin lon={26.55} lat={41.67} centerLon={27.5} centerLat={41.3} zoom={6.2} label="Edirne" t={1} color="#B45309" pulse anchor="start" dxLabel={10} />
            <MapPin lon={25.5} lat={42.25} centerLon={27.5} centerLat={41.3} zoom={6.2} label="Bulgaristan" t={twoT} color="#0F766E" anchor="start" dxLabel={8} />
            <MapPin lon={25.3} lat={40.95} centerLon={27.5} centerLat={41.3} zoom={6.2} label="Yunanistan" t={twoT} color="#0284C7" anchor="start" dxLabel={8} dyLabel={22} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={roadT > 0.08} t={roadT}>
            <PhotoFrame
              file="gate-kapikule.jpg"
              alt="Edirne sınır kapısı geçişi"
              badge="Kara ve Demir Yolu Bağlantısı"
              caption="Avrupa’ya kara ve demir yolu ulaşımında önemli bir konumdadır."
              zoomT={roadT}
              imgHeightClass="h-[205px]"
            />
          </CueCard>

          <CueCard visible={fiveT > 0.08} t={fiveT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-600 text-white font-black text-[28px] flex items-center justify-center shrink-0">
                5
              </div>
              <div>
                <div className="text-[17px] font-black text-amber-950">Beş Sınır Kapısı</div>
                <div className="text-[13px] font-semibold text-amber-900">
                  Edirne il sınırları içinde Avrupa kıtasına bağlantı sağlayan beş sınır kapısı yer alır.
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 11 — GÜRCİSTAN */
export function UkdScene11Georgia(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mapT = easeOutCubic(cueProgress(props, 'kuzeydoğusunda Gürcistan', 0.05, 0.24, 0.7));
  const tbilisiT = easeOutCubic(cueProgress(props, "Başkenti Tiflis'tir", 0.25, 0.44, 0.7));
  const infoT = easeOutCubic(cueProgress(props, 'Gürcüce, para birimi Laridir', 0.45, 0.64, 0.7));
  const flagT = easeOutCubic(cueProgress(props, 'kırmızı haçlar', 0.65, 0.80, 0.7));
  const seaT = easeOutCubic(cueProgress(props, 'Karadeniz kıyısında', 0.81, 0.96, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Gürcistan" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-georgia.svg" alt="Gürcistan Bayrağı" label="Gürcistan" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Gürcistan Ülke Tanıtımı"
      eyebrow="Kuzeydoğu Komşumuz"
      title="Gürcistan’ı Tanıyalım"
      rightTag="Tiflis • Gürcüce • Lari"
      caption={seaT > 0.2 ? 'Gürcistan ile hem kara sınırımız hem de Karadeniz’de deniz komşuluğumuz vardır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-georgia.svg"
            alt="Gürcistan Bayrağı"
            label="Gürcistan Bayrağı"
            detailNote={flagT > 0.1 ? 'Beyaz Zemin • 5 Kırmızı Haç' : undefined}
            zoomT={flagT}
            imgHeightClass="h-[185px]"
          />

          <CueCard visible={infoT > 0.08} t={infoT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm grid grid-cols-2 gap-2.5">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Resmî Dil</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Gürcüce</div>
              </div>
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Para Birimi</div>
                <div className="text-[16px] font-black text-rose-700 mt-0.5">Lari</div>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-stretch">
          <div className="col-span-7 flex flex-col justify-center min-h-0">
            <CueCard visible={tbilisiT > 0.08} t={tbilisiT}>
              <PhotoFrame
                file="city-tbilisi.jpg"
                alt="Gürcistan'ın başkenti Tiflis"
                badge="Başkent: Tiflis"
                caption="Tiflis, Gürcistan’ın başkentidir."
                zoomT={tbilisiT}
                imgHeightClass="h-[250px]"
              />
            </CueCard>
          </div>

          <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={42.8} centerLat={41.8} zoom={5.0}>
              <MapPin lon={44.8} lat={41.72} centerLon={42.8} centerLat={41.8} zoom={5.0} label="Tiflis" t={mapT} color="#991B1B" />
              <MapBorderLine from={[41.55, 41.52]} to={[43.4, 41.2]} centerLon={42.8} centerLat={41.8} zoom={5.0} t={mapT} color="#B45309" strokeWidth={4} />
              <MapPin lon={39.9} lat={42.3} centerLon={42.8} centerLat={41.8} zoom={5.0} label="Karadeniz" t={seaT} color="#0284C7" />
            </NeighborAtlasMap>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — ERMENİSTAN */
export function UkdScene12Armenia(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const yerevanT = easeOutCubic(cueProgress(props, "başkenti Erivan'dır", 0.08, 0.34, 0.7));
  const langT = easeOutCubic(cueProgress(props, 'Ermenice', 0.35, 0.54, 0.7));
  const dramT = easeOutCubic(cueProgress(props, 'para birimi Dramdır', 0.55, 0.72, 0.7));
  const flagT = easeOutCubic(cueProgress(props, 'kırmızı, mavi ve turuncu', 0.73, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ermenistan" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-armenia.svg" alt="Ermenistan Bayrağı" label="Ermenistan" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ermenistan Ülke Tanıtımı"
      eyebrow="Doğu Komşularımız"
      title="Ermenistan’ı Tanıyalım"
      rightTag="Erivan • Ermenice • Dram"
      caption={flagT > 0.2 ? 'Bayrağı yukarıdan aşağıya kırmızı, mavi ve turuncu yatay şeritlerden oluşur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-armenia.svg"
            alt="Ermenistan Bayrağı"
            label="Ermenistan Bayrağı"
            detailNote={flagT > 0.1 ? 'Kırmızı • Mavi • Turuncu' : undefined}
            zoomT={flagT}
            imgHeightClass="h-[185px]"
          />

          <CueCard visible={langT > 0.08} t={langT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm grid grid-cols-2 gap-2.5">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Resmî Dil</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Ermenice</div>
              </div>
              <div style={{ opacity: r2(dramT) }}>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Para Birimi</div>
                <div className="text-[16px] font-black text-amber-800 mt-0.5">Dram</div>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-stretch">
          <div className="col-span-7 flex flex-col justify-center min-h-0">
            <CueCard visible={yerevanT > 0.08} t={yerevanT}>
              <PhotoFrame
                file="city-yerevan.jpg"
                alt="Ermenistan'ın başkenti Erivan"
                badge="Başkent: Erivan"
                caption="Erivan, Ermenistan’ın başkentidir."
                zoomT={yerevanT}
                imgHeightClass="h-[250px]"
              />
            </CueCard>
          </div>

          <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={44.2} centerLat={40.3} zoom={5.4}>
              <MapPin lon={44.51} lat={40.18} centerLon={44.2} centerLat={40.3} zoom={5.4} label="Erivan" t={1} color="#B45309" />
              <MapBorderLine from={[43.55, 40.9]} to={[43.75, 40.05]} centerLon={44.2} centerLat={40.3} zoom={5.4} t={1} color="#DC2626" strokeWidth={4} />
            </NeighborAtlasMap>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — AZERBAYCAN VE NAHÇIVAN */
export function UkdScene13Nakhchivan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const nakhAreaT = easeOutCubic(cueProgress(props, 'Nahçıvan Özerk Cumhuriyeti', 0.05, 0.22, 0.7));
  const bakuT = easeOutCubic(cueProgress(props, "Azerbaycan'ın başkenti Bakü'dür", 0.23, 0.40, 0.7));
  const nakhCityT = easeOutCubic(cueProgress(props, "Nahçıvan'ın başkenti Nahçıvan şehridir", 0.41, 0.56, 0.7));
  const manatT = easeOutCubic(cueProgress(props, 'para birimi Manat', 0.57, 0.70, 0.7));
  const flagT = easeOutCubic(cueProgress(props, 'hilal ve sekiz köşeli yıldız', 0.71, 0.84, 0.7));
  const shortT = easeOutBack(cueProgress(props, 'en kısa kara sınırı', 0.85, 0.98, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Azerbaycan ve Nahçıvan" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-azerbaijan.svg" alt="Azerbaycan Bayrağı" label="Azerbaycan • Nahçıvan" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Azerbaycan ve Nahçıvan Özerk Cumhuriyeti"
      eyebrow="Doğu Komşumuz • En Kısa Sınır"
      title="Nahçıvan ile En Kısa Sınırımız"
      rightTag="Nahçıvan • Manat • Türkçe"
      caption={shortT > 0.2 ? 'Türkiye’nin en kısa kara sınırı Azerbaycan’a bağlı Nahçıvan iledir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {/* Sol: Harita */}
        <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={45.8} centerLat={39.6} zoom={lerp(4.9, 5.8, shortT)}>
            <MapPin lon={49.86} lat={40.4} centerLon={45.8} centerLat={39.6} zoom={lerp(4.9, 5.8, shortT)} label="Bakü" sublabel="Azerbaycan" t={bakuT} color="#0F766E" anchor="end" dxLabel={-10} />
            <MapPin lon={45.41} lat={39.2} centerLon={45.8} centerLat={39.6} zoom={lerp(4.9, 5.8, shortT)} label="Nahçıvan" sublabel="Özerk Cum." t={Math.max(0.7, nakhAreaT)} color="#0284C7" pulse={shortT > 0.2} />
            <MapBorderLine from={[44.78, 39.67]} to={[44.95, 39.62]} centerLon={45.8} centerLat={39.6} zoom={lerp(4.9, 5.8, shortT)} t={Math.max(0.6, shortT)} color="#DC2626" strokeWidth={6} />
          </NeighborAtlasMap>
        </div>

        {/* Sağ: Şehirler, Bayrak ve Bilgi */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="grid grid-cols-2 gap-3 min-h-0">
            <CueCard visible={bakuT > 0.08} t={bakuT}>
              <PhotoFrame
                file="city-baku.jpg"
                alt="Azerbaycan'ın başkenti Bakü"
                badge="Azerbaycan Başkenti: Bakü"
                imgHeightClass="h-[155px]"
              />
            </CueCard>

            <CueCard visible={nakhCityT > 0.08} t={nakhCityT}>
              <PhotoFrame
                file="city-nakhchivan.jpg"
                alt="Nahçıvan şehri"
                badge="Nahçıvan Başkenti: Nahçıvan"
                imgHeightClass="h-[155px]"
              />
            </CueCard>
          </div>

          <div className="grid grid-cols-12 gap-3 items-stretch min-h-0">
            <div className="col-span-6">
              <FlagFrame
                file="flag-azerbaijan.svg"
                alt="Azerbaycan Bayrağı"
                label="Azerbaycan Bayrağı"
                detailNote={flagT > 0.1 ? 'Hilal & 8 Köşeli Yıldız' : undefined}
                zoomT={flagT}
                imgHeightClass="h-[105px]"
              />
            </div>

            <div className="col-span-6 flex flex-col justify-center gap-2">
              <CueCard visible={manatT > 0.08} t={manatT}>
                <div className="p-3 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Dil & Para Birimi</div>
                  <div className="text-[16px] font-black text-slate-900 mt-0.5">Türkçe • Manat</div>
                </div>
              </CueCard>

              <CueCard visible={shortT > 0.08} t={shortT}>
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm flex items-center gap-2">
                  <MapPinIcon className="w-4 h-4 text-rose-700 shrink-0" />
                  <div className="text-[14px] font-black text-rose-950">Türkiye’nin En Kısa Kara Sınırı</div>
                </div>
              </CueCard>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — İRAN */
export function UkdScene14Iran(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const tehranT = easeOutCubic(cueProgress(props, "başkenti Tahran'dır", 0.06, 0.22, 0.7));
  const regimeT = easeOutCubic(cueProgress(props, 'İslam Cumhuriyeti', 0.23, 0.36, 0.7));
  const langT = easeOutCubic(cueProgress(props, 'Farsça', 0.37, 0.50, 0.7));
  const rialT = easeOutCubic(cueProgress(props, 'para birimi Riyaldir', 0.51, 0.64, 0.7));
  const emblemT = easeOutCubic(cueProgress(props, 'devlet amblemi', 0.65, 0.80, 0.7));
  const gateT = easeOutCubic(cueProgress(props, 'Gürbulak Sınır Kapısı', 0.81, 0.97, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İran" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <FlagFrame file="flag-iran.svg" alt="İran Bayrağı" label="İran" imgHeightClass="h-[220px]" className="w-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İran Ülke Tanıtımı ve Gürbulak Sınır Kapısı"
      eyebrow="Doğu Komşumuz"
      title="İran’ı Tanıyalım"
      rightTag="Tahran • Farsça • Riyal"
      caption={gateT > 0.2 ? 'Ağrı ilindeki Gürbulak Sınır Kapısı, İran ile kara yolu bağlantımızı sağlar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <FlagFrame
            file="flag-iran.svg"
            alt="İran Bayrağı"
            label="İran Bayrağı"
            detailNote={emblemT > 0.1 ? 'Yeşil-Beyaz-Kırmızı • Amblem' : undefined}
            zoomT={emblemT}
            imgHeightClass="h-[175px]"
          />

          <CueCard visible={regimeT > 0.08} t={regimeT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm space-y-1.5">
              <div className="text-[13px] font-bold text-slate-700">
                Yönetim: <span className="font-black text-slate-900">İslam Cumhuriyeti</span>
              </div>
              <div className="flex items-center justify-between text-[14px] font-bold text-slate-700">
                <span style={{ opacity: r2(langT) }}>Dil: <strong className="text-slate-900">Farsça</strong></span>
                <span style={{ opacity: r2(rialT) }}>Para: <strong className="text-teal-800">Riyal</strong></span>
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-center">
          <CueCard visible={tehranT > 0.08} t={tehranT}>
            <PhotoFrame
              file="city-tehran.jpg"
              alt="İran'ın başkenti Tahran"
              badge="Başkent: Tahran"
              caption="Tahran, İran’ın başkentidir."
              zoomT={tehranT}
              imgHeightClass="h-[245px]"
            />
          </CueCard>

          <CueCard visible={gateT > 0.08} t={gateT}>
            <PhotoFrame
              file="gate-gurbulak.jpg"
              alt="Ağrı Gürbulak Sınır Kapısı çevresi"
              badge="Gürbulak Sınır Kapısı (Ağrı)"
              caption="İran ile kara yolu bağlantımızı sağlar."
              zoomT={gateT}
              imgHeightClass="h-[245px]"
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
