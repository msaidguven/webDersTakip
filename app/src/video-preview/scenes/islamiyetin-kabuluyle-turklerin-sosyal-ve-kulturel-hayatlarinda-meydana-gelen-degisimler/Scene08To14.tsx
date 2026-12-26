'use client';

import React from 'react';
import { Crown, Landmark } from 'lucide-react';
import { EurasiaAtlasMap, geoToStage1280, VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueCard, CenteredArcRoute, CenteredAtlasMap, CenteredMarker, GeoMarker, PhotoFrame } from './shared';

/** SAHNE 08 — TÜRK-İSLAM SANATININ GELİŞMESİ */
export function IkdScene08TurkIslamSanati(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const geoT = easeOutCubic(cueProgress(props, 'Geometrik motifler', 0.15, 0.38, 0.8));
  const floralT = easeOutCubic(cueProgress(props, 'Bitkisel motifler', 0.38, 0.58, 0.8));
  const hatT = easeOutCubic(cueProgress(props, 'Hat sanatı', 0.58, 0.78, 0.8));
  const tezhipT = easeOutCubic(cueProgress(props, 'Tezhip', 0.78, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Türk-İslam Sanatı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Geometrik • Bitkisel • Hat • Tezhip
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türk-İslam sanatında geometrik, bitkisel motifler, hat ve tezhip"
      eyebrow="Sanat ve Estetik"
      title="Sanatta Yeni Bir Anlayış"
      rightTag="SB.6.3.3"
      caption={tezhipT > 0.2 ? 'Mimari ve kitap sanatlarında özgün eserler ortaya çıktı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-3 gap-5 items-stretch">
        <div className="flex flex-col min-h-0">
          <PhotoFrame
            file="selcuklu-geometrik.jpg"
            alt="Selçuklu taş süsleme geometrik ve bitkisel motifleri"
            badge={floralT > 0.2 ? 'Geometrik & Bitkisel' : 'Geometrik Motif'}
            caption={floralT > 0.2 ? 'Taş ve yüzey süslemeleri' : 'Mimari taş süsleme'}
            zoomT={Math.max(geoT, floralT)}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={hatT > 0.05} t={hatT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="hat-sanati.jpg"
            alt="Hüsn-ü Hat güzel yazı sanatı örneği"
            badge="Hat Sanatı"
            caption="Güzel yazı yazma geleneği"
            zoomT={hatT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={tezhipT > 0.05} t={tezhipT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="tezhip-sanati.jpg"
            alt="Tezhip el yazması süsleme sanatı"
            badge="Tezhip"
            caption="Altın ve renkli el yazması süsleme"
            zoomT={tezhipT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — İLK TÜRK-İSLAM ESERLERİ */
export function IkdScene09TurkIslamEserleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const yusufT = easeOutCubic(cueProgress(props, 'Yusuf Has Hacib', 0.2, 0.42, 0.8));
  const kutadguThemeT = easeOutCubic(cueProgress(props, 'devlet yönetimi', 0.4, 0.58, 0.8));
  const kasgarT = easeOutCubic(cueProgress(props, 'Kaşgarlı Mahmud', 0.58, 0.78, 0.8));
  const divanThemeT = easeOutCubic(cueProgress(props, 'Türkçenin zenginliğini', 0.78, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İlk Türk-İslam Eserleri" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Kutadgu Bilig &amp; Divanü Lügati&apos;t-Türk
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kutadgu Bilig ve Divanü Lügati't-Türk eserleri"
      eyebrow="Bilim ve Edebiyat"
      title="İlk Türk-İslam Eserleri"
      rightTag="Yazılı Miras"
      caption={divanThemeT > 0.2 ? 'Türk dili ve devlet kültürü açısından temel kaynaklar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-2 gap-6 items-stretch">
        <div className="flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="kutadgu-bilig.jpg"
            alt="Kutadgu Bilig el yazması"
            badge="Kutadgu Bilig"
            caption={
              kutadguThemeT > 0.2
                ? 'Yusuf Has Hacib • Devlet yönetimi öğütleri'
                : yusufT > 0.2
                  ? 'Yusuf Has Hacib'
                  : 'Karahanlı Dönemi El Yazması'
            }
            zoomT={Math.max(yusufT, kutadguThemeT)}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={kasgarT > 0.05} t={kasgarT} className="flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="kasgarli-harita.jpg"
            alt="Kaşgarlı Mahmud Divanü Lügati't-Türk dünya haritası"
            badge="Divanü Lügati't-Türk"
            caption={
              divanThemeT > 0.2
                ? 'Kaşgarlı Mahmud • Türkçenin zenginliği ve harita'
                : 'Kaşgarlı Mahmud'
            }
            zoomT={Math.max(kasgarT, divanThemeT)}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — İLK MÜSLÜMAN TÜRK DEVLETLERİ */
export function IkdScene10IlkMuslumanDevletler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const karaT = easeOutCubic(cueProgress(props, 'Karahanlılar', 0.22, 0.45, 0.8));
  const gazneT = easeOutCubic(cueProgress(props, 'Gazneli Mahmud', 0.48, 0.72, 0.8));
  const selcukT = easeOutBack(cueProgress(props, 'Büyük Selçuklular', 0.72, 0.96, 0.8));

  const [cx, cy] = geoToStage1280(63, 36);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İlk Müslüman Türk Devletleri" thumbnail>
        <EurasiaAtlasMap cameraScale={1.45} cameraOriginX={cx} cameraOriginY={cy}>
          <GeoMarker lon={69.2} lat={41.3} label="Karahanlılar" t={1} color="#0F766E" />
          <GeoMarker lon={68.4} lat={33.5} label="Gazneliler" t={1} color="#D97706" />
          <GeoMarker lon={51.6} lat={32.6} label="Büyük Selçuklular" t={1} color="#1E3A5F" />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Karahanlılar, Gazneliler ve Büyük Selçuklular coğrafyası"
      eyebrow="Siyasi Tarih"
      title="İlk Müslüman Türk Devletleri"
      rightTag="SB.6.3.3"
      caption={selcukT > 0.2 ? 'Orta Asya’dan İran ve Anadolu’ya uzanan güçlü Türk-İslam devletleri' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <EurasiaAtlasMap cameraScale={1.42} cameraOriginX={cx} cameraOriginY={cy}>
            <GeoMarker lon={69.2} lat={41.3} label="Karahanlılar" t={Math.max(0.5, karaT)} color="#0F766E" pulse={karaT > 0.3} />
            <GeoMarker lon={68.4} lat={33.5} label="Gazneliler" t={gazneT} color="#D97706" dyLabel={24} pulse={gazneT > 0.3} />
            <GeoMarker lon={51.6} lat={32.6} label="Büyük Selçuklular" t={selcukT} color="#1E3A5F" pulse={selcukT > 0.3} />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={karaT > 0.05} t={karaT}>
            <div className="p-4 rounded-2xl bg-white border-l-4 border-teal-700 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Karahanlılar</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">İlk Müslüman Türk devleti</div>
            </div>
          </CueCard>

          <CueCard visible={gazneT > 0.05} t={gazneT}>
            <div className="p-4 rounded-2xl bg-white border-l-4 border-amber-600 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Gazneliler</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">Gazneli Mahmud &ldquo;Sultan&rdquo; unvanını kullandı</div>
            </div>
          </CueCard>

          <CueCard visible={selcukT > 0.05} t={selcukT}>
            <div className="p-4 rounded-2xl bg-white border-l-4 border-slate-800 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Büyük Selçuklular</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">Geniş coğrafyada güçlü devlet</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 11 — DİL VE KÜLTÜRDE SÜREKLİLİK */
export function IkdScene11ResmiDil(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const karaT = easeOutCubic(cueProgress(props, 'Karahanlılar', 0.22, 0.45, 0.8));
  const arFaT = easeOutCubic(cueProgress(props, 'Arapçadan ve Farsçadan', 0.45, 0.68, 0.8));
  const selcukT = easeOutCubic(cueProgress(props, 'Büyük Selçuklular', 0.68, 0.84, 0.8));
  const divT = easeOutCubic(cueProgress(props, 'kültürel çeşitliliği', 0.84, 0.97, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Resmî Dil Kullanımı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Karahanlılar: Türkçe • Gazneliler &amp; Selçuklular
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Karahanlılar ile Gazneliler ve Büyük Selçukluların resmî dil karşılaştırması"
      eyebrow="Dil ve Kültür"
      title="Dil Kullanımındaki Farklılıklar"
      rightTag="SB.6.3.3"
      caption={divT > 0.2 ? 'Bu durum Türk-İslam devletlerinin kültürel çeşitliliğini gösterir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="kutadgu-bilig.jpg"
            alt="Karahanlı Türkçesi el yazması örneği"
            badge="Karahanlılar"
            caption="Resmî dil: Türkçe korundu"
            zoomT={karaT}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={arFaT > 0.05} t={arFaT} className="col-span-6 flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="kagit-el-yazmasi.jpg"
            alt="Tarihî Arapça-Farsça yazışma geleneği el yazması"
            badge={selcukT > 0.2 ? 'Gazneliler & Büyük Selçuklular' : 'Gazneliler'}
            caption="Resmî yazışmalarda Arapça ve Farsça"
            zoomT={Math.max(arFaT, selcukT)}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — ANADOLU'YA YÖNELEN İLK AKINLAR (1048 PASİNLER) */
export function IkdScene12AnadoluyaAkinlar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const akinT = easeInOutCubic(cueProgress(props, 'Selçuklu akınları', 0.22, 0.48, 0.9));
  const yearT = easeOutCubic(cueProgress(props, '1048 yılında', 0.48, 0.65, 0.8));
  const pasinT = easeOutBack(cueProgress(props, 'Pasinler Savaşı', 0.65, 0.82, 0.8));
  const byzT = easeOutCubic(cueProgress(props, 'Doğu Roma', 0.8, 0.96, 0.8));

  const cLon = 40.5;
  const cLat = 39.0;
  const zoom = lerp(2.6, 3.3, Math.max(yearT, pasinT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="1048 Pasinler Savaşı" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={3.2}>
          <CenteredMarker lon={41.67} lat={39.98} centerLon={cLon} centerLat={cLat} zoom={3.2} label="1048 Pasinler" t={1} color="#D97706" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Anadolu'ya ilk Selçuklu akınları ve 1048 Pasinler Savaşı"
      eyebrow="Anadolu'ya Açılan Yol"
      title="1048 – Pasinler Savaşı"
      rightTag="SB.6.3.4"
      caption={byzT > 0.2 ? 'Selçuklular ile Doğu Roma arasındaki ilk büyük düzenli savaş' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[51.4, 35.7]} to={[41.67, 39.98]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={Math.max(0.3, akinT)} color="#0F766E" strokeWidth={4} arcLift={-28} />
            <CenteredArcRoute from={[28.97, 41.0]} to={[41.67, 39.98]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={byzT} color="#7C3AED" strokeWidth={3.5} arcLift={-24} dashed />
            <CenteredMarker lon={51.4} lat={35.7} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Büyük Selçuklu" t={Math.max(0.5, akinT)} color="#0F766E" dyLabel={28} />
            <CenteredMarker lon={41.67} lat={39.98} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1048 Pasinler" t={Math.max(yearT, pasinT)} color="#D97706" dyLabel={-26} pulse />
            <CenteredMarker lon={28.97} lat={41.0} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Doğu Roma" t={byzT} color="#7C3AED" dyLabel={-24} />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[13px] font-extrabold text-teal-800 uppercase">Keşif Süreci</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">Anadolu&apos;ya Akınlar</div>
          </div>

          <CueCard visible={yearT > 0.05} t={yearT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[22px] font-black text-amber-950">1048 • Pasinler</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Anadolu’ya ilk büyük askerî adım atıldı.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — ANİ KALESİ'NİN FETHİ (1064) */
export function IkdScene13AniKalesi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const alpT = easeOutCubic(cueProgress(props, 'Sultan Alparslan', 0.12, 0.35, 0.8));
  const aniT = easeOutCubic(cueProgress(props, 'Ani Kalesi', 0.35, 0.65, 0.8));
  const mosqueT = easeOutBack(cueProgress(props, 'ilk caminin', 0.68, 0.94, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="1064 Ani Kalesi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          1064 • Ani Kalesi&apos;nin Fethi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="1064 Ani Kalesi fethi ve Menuçehr Camii"
      eyebrow="Stratejik Fetih"
      title="1064 – Ani Kalesi"
      rightTag="Sultan Alparslan"
      caption={mosqueT > 0.2 ? 'Fetih sonrası inşa edilen cami bölgedeki Türk-İslam varlığını güçlendirdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-7 flex flex-col min-h-0">
          <PhotoFrame
            file="ani-kalesi.jpg"
            alt="Ani Antik Kenti ve Ebu'l Menuçehr Camii"
            badge="1064 • Ani Kalesi"
            caption="Doğu Anadolu'nun stratejik geçiş merkezi"
            zoomT={aniT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={alpT > 0.05} t={alpT}>
            <div className="p-5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
              <Crown className="w-8 h-8 text-amber-700 shrink-0" />
              <div>
                <div className="text-[13px] font-extrabold text-amber-800 uppercase">Komutan</div>
                <div className="text-[20px] font-black text-slate-900">Sultan Alparslan</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={mosqueT > 0.05} t={mosqueT}>
            <div className="p-5 rounded-2xl bg-teal-50 border-2 border-teal-600/50 shadow-sm flex items-center gap-3">
              <Landmark className="w-8 h-8 text-teal-800 shrink-0" />
              <div>
                <div className="text-[13px] font-extrabold text-teal-800 uppercase">Kalıcı İz</div>
                <div className="text-[18px] font-black text-slate-900">Bölgede İlk Cami İnşası</div>
                <div className="text-[14px] font-semibold text-slate-700 mt-1">
                  Anadolu’da Türk-İslam varlığı güçlendi.
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — 1071 MALAZGİRT SAVAŞI */
export function IkdScene14Malazgirt(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const alpT = easeOutCubic(cueProgress(props, 'Sultan Alparslan', 0.14, 0.34, 0.8));
  const winT = easeOutCubic(cueProgress(props, 'Doğu Roma ordusu mağlup', 0.34, 0.54, 0.8));
  const openT = easeInOutCubic(cueProgress(props, 'Anadolu’nun kapılarını', 0.54, 0.72, 0.8));
  const beylikT = easeOutCubic(cueProgress(props, 'Türk beylikleri', 0.72, 0.88, 0.8));
  const vatanT = easeOutBack(cueProgress(props, 'vatan kuran zafer', 0.86, 0.98, 0.8));

  const cLon = lerp(41.5, 35.5, openT);
  const cLat = 39.2;
  const zoom = lerp(4.8, 4.3, openT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="1071 Malazgirt Savaşı" thumbnail>
        <CenteredAtlasMap centerLon={35.5} centerLat={39.2} zoom={4.3}>
          <CenteredMarker lon={42.53} lat={39.14} centerLon={35.5} centerLat={39.2} zoom={4.3} label="1071 Malazgirt" t={1} color="#0F766E" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="26 Ağustos 1071 Malazgirt Zaferi ve Anadolu'nun kapılarının açılması"
      eyebrow="26 Ağustos 1071"
      title="Malazgirt: Vatan Kuran Zafer"
      rightTag="SB.6.3.4"
      caption={vatanT > 0.2 ? 'Malazgirt Zaferi ile Anadolu’nun kapıları Türklere açıldı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[42.53, 39.14]} to={[37.01, 39.75]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={openT} color="#0F766E" strokeWidth={4} arcLift={-28} />
            <CenteredArcRoute from={[42.53, 39.14]} to={[32.49, 37.87]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={openT} color="#0F766E" strokeWidth={4} arcLift={24} />
            <CenteredArcRoute from={[42.53, 39.14]} to={[27.14, 38.42]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={openT} color="#0F766E" strokeWidth={4} arcLift={-38} />

            <CenteredMarker lon={42.53} lat={39.14} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1071 Malazgirt" t={Math.max(0.5, alpT)} color="#D97706" dyLabel={28} pulse />
            <CenteredMarker lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Erzurum" t={beylikT} color="#0F766E" dyLabel={-28} />
            <CenteredMarker lon={37.01} lat={39.75} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Sivas" t={beylikT} color="#0F766E" dyLabel={-26} />
            <CenteredMarker lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İzmir" t={beylikT} color="#0F766E" dyLabel={28} />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col gap-3 min-h-0 justify-between">
          <PhotoFrame
            file="alparslan-temsili.jpg"
            alt="Sultan Alparslan tarihî minyatür temsili"
            badge="Tarihî Temsil"
            caption="Sultan Alparslan"
            imgHeightClass="h-[175px]"
          />

          <CueCard visible={winT > 0.05} t={winT}>
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200">
              <div className="text-[16px] font-black text-teal-950">Doğu Roma Mağlup Edildi</div>
              <div className="text-[13px] font-semibold text-slate-700 mt-0.5">
                Anadolu’da Türk beylikleri kurulmaya başladı.
              </div>
            </div>
          </CueCard>

          <CueCard visible={vatanT > 0.05} t={vatanT}>
            <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-center">
              <div className="text-[18px] font-black text-amber-950">Vatan Kuran Zafer</div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
