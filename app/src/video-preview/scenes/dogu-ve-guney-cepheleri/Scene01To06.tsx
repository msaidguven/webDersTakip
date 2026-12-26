'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, FileText, Shield, Sparkles } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnatoliaAtlasMap, CueCard, MapPin, MapRouteArc, PhotoFrame, useSceneSfx } from './shared';

/** SAHNE 01 — İKİ CEPHE, İKİ FARKLI MÜCADELE */
export function DgcScene01Acilis(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const eastT = easeOutCubic(cueProgress(props, 'düzenli orduyla yürütülen bir savaş', 0.08, 0.34, 0.8));
  const southT = easeOutCubic(cueProgress(props, 'şehirlerini savunmak için birleşen halk', 0.32, 0.58, 0.8));
  const bothT = easeInOutCubic(cueProgress(props, 'iki farklı direniş hikâyesi', 0.56, 0.78, 0.8));
  const hookT = easeOutBack(cueProgress(props, 'nasıl zaferle sonuçlandı', 0.76, 0.96, 0.7));

  useSceneSfx(southT > 0.25, props.isPlaying, 'whoosh', 0.16);

  const zoom = lerp(4.1, 4.5, bothT);
  const cLon = 37.8;
  const cLat = 38.6;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Doğu ve Güney Cepheleri" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={4.2}>
          <MapPin lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={4.2} label="Doğu Cephesi" color="#1E3A5F" pulse />
          <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={4.2} label="Güney Cephesi" color="#991B1B" pulse dyLabel={22} />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Doğu ve Güney Cepheleri Açılış Haritası"
      eyebrow="8. Sınıf • T.C. İnkılap Tarihi ve Atatürkçülük"
      title="Doğu ve Güney Cepheleri"
      rightTag="İTA.8.3.1"
      caption={hookT > 0.2 ? 'Doğu’da düzenli ordu, Güney’de halk direnişi: İki farklı mücadele hikâyesi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[41.27, 39.9]} to={[43.09, 40.6]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={eastT} color="#1E3A5F" strokeWidth={4.5} arcLift={-22} />
            <MapPin lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="15. Kolordu (Doğu)" t={Math.max(0.6, eastT)} color="#1E3A5F" pulse={bothT > 0.2} dyLabel={-22} />
            <MapPin lon={36.93} lat={37.58} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Maraş" t={southT} color="#991B1B" dyLabel={-20} />
            <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Antep" t={southT} color="#991B1B" dyLabel={24} />
            <MapPin lon={38.79} lat={37.16} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Urfa" t={southT} color="#991B1B" dyLabel={-20} anchor="start" />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-[#1E3A5F]">Doğu Cephesi</div>
            <div className="text-[19px] font-black text-slate-900 mt-1">Düzenli Ordu Savaşı</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">15. Kolordu ile yürütülen askerî harekât</div>
          </div>

          <CueCard visible={southT > 0.08} t={southT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-[#991B1B]">Güney Cephesi</div>
              <div className="text-[19px] font-black text-slate-900 mt-1">Halkın Direnişi</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">Antep, Maraş ve Urfa’da Kuvâ-yı Millîye</div>
            </div>
          </CueCard>

          <CueCard visible={hookT > 0.08} t={hookT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-amber-700 shrink-0" />
              <div className="text-[15px] font-black text-amber-950">
                Bu iki mücadele nasıl zaferle sonuçlandı?
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — DOĞU CEPHESİ'NİN ORTAYA ÇIKIŞI */
export function DgcScene02DoguOrtayaCikisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dangerT = easeOutCubic(cueProgress(props, "Doğu Anadolu'da yeni bir tehlike", 0.06, 0.28, 0.8));
  const attackT = easeOutCubic(cueProgress(props, 'Türk nüfusa yönelik saldırılar', 0.26, 0.48, 0.8));
  const mondrosT = easeOutCubic(cueProgress(props, '24. maddesi', 0.46, 0.7, 0.8));
  const sevrT = easeOutCubic(cueProgress(props, 'Sevr Antlaşması hükümleri', 0.68, 0.92, 0.8));

  const cLon = 41.5;
  const cLat = 40.0;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Doğu Cephesinin Ortaya Çıkışı" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.0}>
          <MapPin lon={43.09} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={5.0} label="Doğu Anadolu" color="#991B1B" pulse />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Doğu Cephesinin Ortaya Çıkışı"
      eyebrow="Tarihsel Arka Plan"
      title="Doğu Cephesi’nin Ortaya Çıkışı"
      rightTag="Mondros • Sevr"
      caption={sevrT > 0.2 ? 'Mondros 24. madde ve Sevr Antlaşması, Doğu Anadolu’da işgal tehdidi oluşturdu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={lerp(4.6, 5.2, dangerT)}>
            <MapPin lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={lerp(4.6, 5.2, dangerT)} label="Erzurum" t={1} color="#1E3A5F" />
            <MapPin lon={43.09} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={lerp(4.6, 5.2, dangerT)} label="Kars Çevresi" t={dangerT} color="#991B1B" pulse dyLabel={-22} />
            <MapRouteArc from={[44.5, 40.2]} to={[42.4, 40.3]} centerLon={cLon} centerLat={cLat} zoom={lerp(4.6, 5.2, dangerT)} t={attackT} color="#DC2626" strokeWidth={4} arcLift={-18} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-7 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
          <div className="flex flex-col justify-center gap-3 min-h-0">
            <CueCard visible={attackT > 0.05} t={attackT}>
              <PhotoFrame
                file="mondros-belge.webp"
                alt="Mondros Ateşkes Antlaşması dönemi HMS Agamemnon"
                badge="Mondros Süreci"
                caption="Bölgede Türk nüfusa yönelik saldırılar arttı."
                imgHeightClass="h-[175px]"
              />
            </CueCard>

            <CueCard visible={mondrosT > 0.05} t={mondrosT}>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
                <div className="flex items-center gap-2 text-[14px] font-black text-amber-950">
                  <FileText className="w-4 h-4 text-amber-800 shrink-0" />
                  Mondros • 24. Madde
                </div>
                <div className="text-[13px] font-semibold text-slate-800 mt-1 leading-snug">
                  “Vilayet-i Sitte’de karışıklık çıkarsa İtilaf Devletleri buraları işgal edebilecektir.”
                </div>
              </div>
            </CueCard>
          </div>

          <CueCard visible={sevrT > 0.05} t={sevrT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="sevr-harita.webp"
              alt="Sevr Antlaşması bölünme haritası"
              badge="Sevr Antlaşması"
              caption="Doğu Anadolu’da Ermeni devleti kurulması hedeflendi."
              zoomT={sevrT}
              imgHeightClass="h-[310px]"
              className="flex-1"
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — KÂZIM KARABEKİR PAŞA VE 15. KOLORDU */
export function DgcScene03KazimKarabekir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bmmT = easeOutCubic(cueProgress(props, 'Büyük Millet Meclisi', 0.06, 0.3, 0.8));
  const pasaT = easeOutCubic(cueProgress(props, 'Kâzım Karabekir Paşa', 0.28, 0.56, 0.8));
  const corpsT = easeOutCubic(cueProgress(props, '15. Kolordu', 0.54, 0.8, 0.8));
  const regT = easeOutBack(cueProgress(props, 'düzenli askerî birlikti', 0.78, 0.96, 0.7));

  useSceneSfx(corpsT > 0.3, props.isPlaying, 'pop', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kâzım Karabekir Paşa" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="kazim-karabekir.webp" alt="Kâzım Karabekir Paşa" badge="Doğu Cephesi Komutanı" imgHeightClass="h-[380px]" className="w-[380px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kâzım Karabekir Paşa ve 15. Kolordu"
      eyebrow="Düzenli Ordu Komutanlığı"
      title="Kâzım Karabekir Paşa ve 15. Kolordu"
      rightTag="Doğu Cephesi"
      caption={regT > 0.2 ? 'Doğu Cephesi’nde mücadele, dağıtılmamış düzenli 15. Kolordu ile yürütüldü' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="kazim-karabekir.webp"
            alt="Kâzım Karabekir Paşa portresi"
            badge="Cephe Komutanı"
            caption="Kâzım Karabekir Paşa"
            zoomT={pasaT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0">
          <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
            <CueCard visible={bmmT > 0.05} t={bmmT} className="flex flex-col min-h-0">
              <PhotoFrame
                file="bmm-binasi.webp"
                alt="Birinci TBMM Binası"
                badge="Büyük Millet Meclisi"
                caption="Askerî çözüm kararı alındı"
                imgHeightClass="h-[210px]"
              />
            </CueCard>

            <CueCard visible={corpsT > 0.05} t={corpsT} className="flex flex-col min-h-0">
              <PhotoFrame
                file="15-kolordu.webp"
                alt="Kâzım Karabekir ve 15. Kolordu birlikleri"
                badge="15. Kolordu"
                caption="Düzenli askerî birlik"
                zoomT={corpsT}
                imgHeightClass="h-[210px]"
              />
            </CueCard>
          </div>

          <CueCard visible={regT > 0.05} t={regT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm flex items-center gap-3">
              <Shield className="w-6 h-6 text-teal-800 shrink-0" />
              <div className="text-[16px] font-black text-teal-950">
                15. Kolordu, Doğu Cephesi’nde görev yapan düzenli ordu birliğiydi.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — DOĞU CEPHESİ'NDE TAARRUZ */
export function DgcScene04DoguTaarruz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const attackT = easeInOutCubic(cueProgress(props, '15. Kolordu taarruza geçti', 0.25, 0.55, 0.9));
  const shiftT = easeOutCubic(cueProgress(props, 'askerî üstünlük', 0.52, 0.76, 0.8));
  const citiesT = easeOutBack(cueProgress(props, 'önemli şehirleri yeniden kontrol altına almak', 0.74, 0.95, 0.8));

  const cLon = 42.3;
  const cLat = 40.3;
  const zoom = lerp(5.0, 5.8, attackT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="28 Eylül 1920 Taarruzu" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.4}>
          <MapRouteArc from={[41.27, 39.9]} to={[43.09, 40.6]} centerLon={cLon} centerLat={cLat} zoom={5.4} t={1} color="#0F766E" strokeWidth={5} />
          <MapPin lon={43.09} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={5.4} label="Kars" color="#0F766E" pulse />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="28 Eylül 1920 Doğu Cephesi Taarruzu"
      eyebrow="Askerî Harekât"
      title="Doğu Cephesi’nde Taarruz"
      rightTag="28 Eylül 1920"
      caption={citiesT > 0.2 ? '15. Kolordu taarruzu ile doğuda askerî üstünlük Millî Mücadele’ye geçti' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[41.27, 39.9]} to={[42.57, 40.33]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={attackT} color="#0F766E" strokeWidth={5} arcLift={-18} />
            <MapRouteArc from={[42.57, 40.33]} to={[43.09, 40.6]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={shiftT} color="#0F766E" strokeWidth={5} arcLift={-14} />

            <MapPin lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Erzurum (Hareket)" t={1} color="#1E3A5F" dyLabel={22} />
            <MapPin lon={42.57} lat={40.33} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Sarıkamış" t={Math.max(0.45, citiesT)} color={citiesT > 0.2 ? '#059669' : '#B45309'} dyLabel={-22} />
            <MapPin lon={43.09} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Kars" t={Math.max(0.45, citiesT)} color={citiesT > 0.2 ? '#059669' : '#B45309'} pulse={citiesT > 0.2} dyLabel={-22} anchor="start" />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Başlangıç Tarihi</div>
            <div className="text-[26px] font-black text-slate-900 mt-1">28 Eylül 1920</div>
          </div>

          <CueCard visible={attackT > 0.1} t={attackT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 shadow-sm">
              <div className="text-[16px] font-black text-teal-950">15. Kolordu İlerleyişi</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Düzenli ordu birlikleri doğuya doğru taarruza geçti.
              </div>
            </div>
          </CueCard>

          <CueCard visible={shiftT > 0.1} t={shiftT}>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm flex items-center gap-3">
              <ArrowRight className="w-6 h-6 text-emerald-700 shrink-0" />
              <div className="text-[15px] font-black text-emerald-950">
                Askerî üstünlük Millî Mücadele güçlerine geçti.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — SARIKAMIŞ, KARS VE GÜMRÜ'NÜN GERİ ALINMASI */
export function DgcScene05SarikamisKarsGumru(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sarikamisT = easeOutCubic(cueProgress(props, 'Sarıkamış geri alındı', 0.08, 0.3, 0.8));
  const karsT = easeOutCubic(cueProgress(props, 'Kars yeniden kontrol altına alındı', 0.3, 0.55, 0.8));
  const gumruT = easeOutCubic(cueProgress(props, "Gümrü'ye kadar ulaştı", 0.55, 0.78, 0.8));
  const victoryT = easeOutBack(cueProgress(props, 'Ermeni kuvvetleri yenilgiye uğratıldı', 0.76, 0.96, 0.8));

  useSceneSfx(karsT > 0.3, props.isPlaying, 'tick', 0.15);

  const cLon = 43.1;
  const cLat = 40.55;
  const zoom = lerp(5.4, 6.2, gumruT);

  const activePhoto =
    gumruT > 0.35
      ? { file: 'gumru-tarihi.webp', alt: 'Gümrü tarihî şehir görünümü', badge: '3. Gümrü', caption: 'İlerleyiş Gümrü’ye kadar ulaştı.' }
      : karsT > 0.35
        ? { file: 'kars-tarihi.webp', alt: 'Kars tarihî görünümü', badge: '2. Kars', caption: 'Kars yeniden kontrol altına alındı.' }
        : { file: 'sarikamis-tarihi.webp', alt: 'Sarıkamış tarihî fotoğrafı', badge: '1. Sarıkamış', caption: 'Önce Sarıkamış geri alındı.' };

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sarıkamış, Kars ve Gümrü" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.6}>
          <MapPin lon={42.57} lat={40.33} centerLon={cLon} centerLat={cLat} zoom={5.6} label="Sarıkamış" color="#059669" />
          <MapPin lon={43.09} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={5.6} label="Kars" color="#059669" />
          <MapPin lon={43.84} lat={40.79} centerLon={cLon} centerLat={cLat} zoom={5.6} label="Gümrü" color="#0F766E" pulse />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sarıkamış, Kars ve Gümrü’nün Geri Alınması"
      eyebrow="Aşamalı İlerleyiş"
      title="Sarıkamış → Kars → Gümrü"
      rightTag="Askerî Zafer"
      caption={victoryT > 0.2 ? 'Askerî başarı, diplomatik çözümün kapısını açtı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[42.57, 40.33]} to={[43.09, 40.6]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={karsT} color="#059669" strokeWidth={5} arcLift={-16} />
            <MapRouteArc from={[43.09, 40.6]} to={[43.84, 40.79]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={gumruT} color="#0F766E" strokeWidth={5} arcLift={-16} />

            <MapPin lon={42.57} lat={40.33} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1. Sarıkamış" t={Math.max(0.5, sarikamisT)} color="#059669" dyLabel={22} />
            <MapPin lon={43.09} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="2. Kars" t={karsT} color="#059669" dyLabel={-22} />
            <MapPin lon={43.84} lat={40.79} centerLon={cLon} centerLat={cLat} zoom={zoom} label="3. Gümrü" t={gumruT} color="#0F766E" pulse={victoryT > 0.2} dyLabel={-22} anchor="end" />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <PhotoFrame
            file={activePhoto.file}
            alt={activePhoto.alt}
            badge={activePhoto.badge}
            caption={activePhoto.caption}
            imgHeightClass="h-[245px]"
          />

          <div className="grid grid-cols-3 gap-2">
            {[
              { name: 'Sarıkamış', ok: sarikamisT > 0.1 },
              { name: 'Kars', ok: karsT > 0.1 },
              { name: 'Gümrü', ok: gumruT > 0.1 },
            ].map((step) => (
              <div
                key={step.name}
                className={`px-3 py-2 rounded-xl border text-center text-[14px] font-black transition-colors ${
                  step.ok ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {step.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 06 — GENERAL HARBORD RAPORU */
export function DgcScene06HarbordRaporu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const diploT = easeOutCubic(cueProgress(props, 'yalnızca askerî alanda değerlendirilmedi', 0.06, 0.26, 0.8));
  const portT = easeOutCubic(cueProgress(props, 'General Harbord', 0.24, 0.48, 0.8));
  const popT = easeOutCubic(cueProgress(props, 'nüfus çoğunluğuna sahip olmadığı', 0.48, 0.74, 0.8));
  const docT = easeOutBack(cueProgress(props, 'uluslararası değerlendirmeydi', 0.72, 0.94, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="General Harbord Raporu" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="general-harbord.webp" alt="General Harbord" badge="General Harbord Raporu" imgHeightClass="h-[360px]" className="w-[360px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="General Harbord Raporu"
      eyebrow="Uluslararası İnceleme"
      title="General Harbord Raporu"
      rightTag="1919 İncelemesi"
      caption={docT > 0.2 ? 'Harbord Raporu, Türklerin bölgedeki haklılığını uluslararası alanda destekledi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="general-harbord.webp"
            alt="General James Harbord portresi"
            badge="General Harbord"
            caption="ABD askerî inceleme heyeti başkanı"
            zoomT={portT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0">
          <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
            <CueCard visible={diploT > 0.05} t={diploT} className="col-span-7 flex flex-col min-h-0">
              <PhotoFrame
                file="harbord-raporu.webp"
                alt="General Harbord Raporu dönem görseli"
                badge="Dönem Belgesi"
                caption="Bölgedeki nüfus durumu incelendi"
                zoomT={docT}
                imgHeightClass="h-[225px]"
              />
            </CueCard>

            <CueCard visible={popT > 0.05} t={popT} className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-900">Raporun Temel Bulgusu</div>
                <div className="text-[17px] font-black text-slate-900 mt-1.5 leading-snug">
                  Ermeniler bölgede nüfus çoğunluğuna sahip değil.
                </div>
              </div>

              <CueCard visible={docT > 0.05} t={docT}>
                <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                  <div className="text-[14px] font-bold text-teal-950">
                    Türklerin hak iddialarını destekleyen uluslararası değerlendirme.
                  </div>
                </div>
              </CueCard>
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
