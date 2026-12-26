'use client';

import React from 'react';
import { ArrowRight, BookOpen, Compass, HeartHandshake, Landmark, Shield, Sparkles } from 'lucide-react';
import { EurasiaAtlasMap, geoToStage1280, VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueCard, GeoArcRoute, GeoMarker, PhotoFrame, r2, useSceneSfx } from './shared';

/** SAHNE 01 — İSLAMİYET'İN KABULÜ: İKİ FARKLI DÜNYANIN KARŞILAŞMASI */
export function IkdScene01GirisMerak(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const steppeT = easeOutCubic(cueProgress(props, 'inancı değişirse', 0.05, 0.3, 0.8));
  const cityT = easeOutCubic(cueProgress(props, 'şehirleri', 0.25, 0.55, 0.8));
  const bridgeT = easeInOutCubic(cueProgress(props, 'büyük bir dönüşüm', 0.5, 0.78, 0.8));
  const hintT = easeOutBack(cueProgress(props, 'nasıl başladı', 0.78, 0.96, 0.7));

  useSceneSfx(cityT > 0.3, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İslamiyet'in Kabulü" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-teal-900">
          İslamiyet&apos;in Kabulü • Tarihî Dönüşüm
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bozkır kültüründen Türk-İslam şehir kültürüne dönüşüm"
      eyebrow="6. Sınıf • Sosyal Bilgiler • 14. Hafta"
      title="İslamiyet'in Kabulü: Tarihî Dönüşüm"
      rightTag="SB.6.3.3"
      caption={bridgeT > 0.2 ? 'İnanç değişimi günlük hayatı, şehirleri ve sanatı dönüştürdü' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        {/* Left: Steppe Culture (Visible at t=0) */}
        <div className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="bozkir-yurt.jpg"
            alt="Orta Asya bozkırında geleneksel yurt yerleşimi"
            badge="Bozkır Kültürü"
            caption="Konargöçer yaşam ve geleneksel düzen"
            zoomT={steppeT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        {/* Center Bridge */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <div
            className="w-16 h-16 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-md"
            style={{ opacity: r2(0.35 + bridgeT * 0.65), transform: `scale(${r2(lerp(0.85, 1.05, bridgeT))})` }}
          >
            <ArrowRight className="w-8 h-8" />
          </div>
          {hintT > 0.05 && (
            <div
              className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-[15px] font-black text-center shadow-sm"
              style={{ opacity: r2(hintT) }}
            >
              751 • Başlangıç
            </div>
          )}
        </div>

        {/* Right: Islamic-Turkish City Architecture (Revealed sequentially) */}
        <CueCard visible={cityT > 0.05} t={cityT} className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="semerkand-mimari.jpg"
            alt="Semerkant tarihî Türk-İslam şehir mimarisi"
            badge="Türk-İslam Şehirleri"
            caption="Yerleşik hayat, medrese ve sanat"
            zoomT={cityT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — 751 TALAS SAVAŞI */
export function IkdScene02TalasSavasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const yearT = easeOutCubic(cueProgress(props, 'Yıl 751', 0.05, 0.25, 0.8));
  const tangT = easeOutCubic(cueProgress(props, 'Çin kuvvetleri', 0.22, 0.45, 0.8));
  const supportT = easeInOutCubic(cueProgress(props, 'Müslüman Arapları destekledi', 0.42, 0.66, 0.9));
  const linkT = easeOutCubic(cueProgress(props, 'yakınlaşmayı güçlendirdi', 0.64, 0.84, 0.8));
  const endT = easeOutBack(cueProgress(props, 'dönüm noktası oldu', 0.82, 0.97, 0.8));

  const [talasX, talasY] = geoToStage1280(71.37, 42.52);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="751 Talas Savaşı" thumbnail>
        <EurasiaAtlasMap cameraScale={1.55} cameraOriginX={talasX} cameraOriginY={talasY}>
          <GeoMarker lon={71.37} lat={42.52} label="751 Talas" t={1} color="#D97706" pulse />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="751 Talas Savaşı harita animasyonu"
      eyebrow="Dönüm Noktası"
      title="751 – Talas Savaşı"
      rightTag="Orta Asya"
      caption={endT > 0.2 ? '751 Talas Savaşı, Türk-Arap yakınlaşmasının dönüm noktası oldu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <EurasiaAtlasMap cameraScale={lerp(1.3, 1.75, Math.max(yearT, supportT))} cameraOriginX={talasX} cameraOriginY={talasY}>
            <GeoArcRoute from={[95, 42]} to={[71.37, 42.52]} t={tangT} color="#DC2626" strokeWidth={3.5} arcLift={-26} />
            <GeoArcRoute from={[62, 38]} to={[71.37, 42.52]} t={tangT} color="#0F766E" strokeWidth={3.5} arcLift={-26} />
            <GeoArcRoute from={[78, 46]} to={[68, 41]} t={supportT} color="#D97706" strokeWidth={4.5} arcLift={-20} />

            <GeoMarker lon={95} lat={42} label="Çin Kuvvetleri" t={tangT} color="#DC2626" dyLabel={-20} />
            <GeoMarker lon={62} lat={38} label="Müslüman Araplar" t={tangT} color="#0F766E" dyLabel={24} />
            <GeoMarker lon={78} lat={46} label="Türk Toplulukları" t={supportT} color="#D97706" dyLabel={-20} />
            <GeoMarker lon={71.37} lat={42.52} label="Talas (751)" t={Math.max(0.5, yearT)} color="#1E3A5F" pulse={linkT > 0.2} />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[13px] font-extrabold text-teal-800 uppercase tracking-wider">Tarihî Olay</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">751 Talas</div>
          </div>

          <CueCard visible={supportT > 0.1} t={supportT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm">
              <div className="text-[16px] font-extrabold text-amber-950">Türk-Arap Desteği</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Türk toplulukları Müslüman Arapların yanında yer aldı.
              </div>
            </div>
          </CueCard>

          <CueCard visible={linkT > 0.1} t={linkT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 shadow-sm">
              <div className="text-[16px] font-extrabold text-teal-950">Kültürel Yakınlaşma</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                İslamiyet Türkler arasında hızla tanındı.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — İSLAMİYET'İN BENİMSENMESİNİ KOLAYLAŞTIRAN UNSURLAR */
export function IkdScene03OrtakDegerler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const v1 = easeOutCubic(cueProgress(props, 'tek Tanrı anlayışı', 0.2, 0.42, 0.8));
  const v2 = easeOutCubic(cueProgress(props, 'Ahiret inancı', 0.42, 0.62, 0.8));
  const v3 = easeOutCubic(cueProgress(props, 'Ahlaki değerler', 0.62, 0.8, 0.8));
  const timelineT = easeInOutCubic(cueProgress(props, 'zaman içinde gerçekleşti', 0.8, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ortak Değerler" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Gök Tengri &amp; İslamiyet Ortak Değerleri
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Gök Tengri inancı ile İslamiyet arasındaki ortak değerler"
      eyebrow="Tarihsel Bağlam"
      title="Ortak Değerler ve Süreç"
      rightTag="SB.6.3.3"
      caption={timelineT > 0.2 ? 'Bu geçiş bir anda değil, tarihsel süreç içinde gerçekleşti' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="orhun-yaziti.jpg"
            alt="Orhun Yazıtı - Eski Türk inanç ve kültür kaynağı"
            badge="Tarihî Kaynak"
            caption="Gök Tengri inancı ve yazıt mirası"
            zoomT={Math.max(v1, v2)}
            imgHeightClass="h-[300px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div className="flex flex-col gap-3">
            <CueCard visible={v1 > 0.05} t={v1}>
              <div className="p-4 rounded-2xl bg-white border border-teal-200 shadow-sm flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[19px] font-black text-slate-900">Tek Tanrı Anlayışı</div>
                  <div className="text-[14px] font-semibold text-slate-600">Yüce yaratıcı inancı benzerlik gösterdi.</div>
                </div>
              </div>
            </CueCard>

            <CueCard visible={v2 > 0.05} t={v2}>
              <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-sm flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[19px] font-black text-slate-900">Ahiret İnancı</div>
                  <div className="text-[14px] font-semibold text-slate-600">Ölümden sonra yaşam düşüncesi ortaktı.</div>
                </div>
              </div>
            </CueCard>

            <CueCard visible={v3 > 0.05} t={v3}>
              <div className="p-4 rounded-2xl bg-white border border-sky-200 shadow-sm flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[19px] font-black text-slate-900">Ahlaki Değerler</div>
                  <div className="text-[14px] font-semibold text-slate-600">Doğruluk, adalet ve yardımseverlik ortak zemindi.</div>
                </div>
              </div>
            </CueCard>
          </div>

          <CueCard visible={timelineT > 0.05} t={timelineT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="flex justify-between text-[13px] font-extrabold text-slate-700 mb-1.5">
                <span>751 Talas</span>
                <span>Aşamalı Yayılış</span>
                <span>X. Yüzyıl Devletler</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-teal-700 rounded-full" style={{ width: `${Math.round(timelineT * 100)}%` }} />
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — KONARGÖÇER HAYATTAN ŞEHİRLEŞMEYE */
export function IkdScene04Sehirlesme(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const semerkandT = easeOutCubic(cueProgress(props, 'Semerkant', 0.35, 0.55, 0.8));
  const buharaT = easeOutCubic(cueProgress(props, 'Buhara', 0.55, 0.75, 0.8));
  const balasagunT = easeOutCubic(cueProgress(props, 'Balasagun', 0.75, 0.95, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bozkırdan Şehirlere" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Semerkant • Buhara • Balasagun
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konargöçer yaşamın devam etmesi ve Türk-İslam şehirlerinin gelişmesi"
      eyebrow="Sosyal Yaşam"
      title="Bozkırdan Şehirlere"
      rightTag="Bir Arada Yaşam"
      caption={balasagunT > 0.2 ? 'Geleneksel bozkır yaşamı ile şehir kültürü bir arada sürdü' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-4 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="bozkir-yurt.jpg"
            alt="Konargöçer bozkır yaşamı"
            badge="Bozkır Geleneği"
            caption="Konargöçer gelenekler sürdü"
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-8 grid grid-cols-3 gap-4 min-h-0">
          <CueCard visible={semerkandT > 0.05} t={semerkandT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="semerkand-mimari.jpg"
              alt="Semerkant tarihî mimarisi"
              badge="Semerkant"
              caption="Şehir yaşamı gelişti"
              zoomT={semerkandT}
              imgHeightClass="h-[310px]"
              className="flex-1"
            />
          </CueCard>

          <CueCard visible={buharaT > 0.05} t={buharaT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="buhara-mimari.jpg"
              alt="Buhara Poi-Kalyan tarihî mimarisi"
              badge="Buhara"
              caption="Ticaret merkezi oldu"
              zoomT={buharaT}
              imgHeightClass="h-[310px]"
              className="flex-1"
            />
          </CueCard>

          <CueCard visible={balasagunT > 0.05} t={balasagunT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="balasagun-burana.jpg"
              alt="Balasagun Burana Kulesi"
              badge="Balasagun"
              caption="Kültür merkezi oldu"
              zoomT={balasagunT}
              imgHeightClass="h-[310px]"
              className="flex-1"
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — İSİMLER VE UNVANLARDAKİ DEĞİŞİM */
export function IkdScene05IsimlerUnvanlar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const trT = easeOutCubic(cueProgress(props, 'Türkçe isimler', 0.25, 0.5, 0.8));
  const arT = easeOutCubic(cueProgress(props, 'Arapça kökenli isimler', 0.5, 0.75, 0.8));
  const satukT = easeOutBack(cueProgress(props, 'Satuk Buğra Han', 0.75, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İsimlerde Kültürel Değişim" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Satuk Buğra Han • İsim ve Unvanlar
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkçe ve Arapça kökenli isim ile unvanların birlikte kullanımı"
      eyebrow="Kültürel Süreklilik"
      title="İsimlerde Kültürel Değişim"
      rightTag="SB.6.3.3"
      caption={satukT > 0.2 ? 'Türkçe gelenek ile İslami unvanlar bir arada kullanıldı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="orhun-yaziti.jpg"
            alt="Eski Türk yazıtı"
            badge="Tarihî Yazıt"
            caption="Türkçe isim ve unvan geleneği"
            zoomT={trT}
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="grid grid-cols-2 gap-4">
            <CueCard visible={trT > 0.05} t={trT}>
              <div className="p-5 rounded-2xl bg-white border-2 border-teal-600/50 shadow-sm">
                <div className="text-[13px] font-extrabold text-teal-800 uppercase">Süreklilik</div>
                <div className="text-[20px] font-black text-slate-900 mt-1">Türkçe İsimler</div>
                <div className="text-[15px] font-bold text-slate-700 mt-2">Alparslan, Tuğrul, Çağrı, Han</div>
              </div>
            </CueCard>

            <CueCard visible={arT > 0.05} t={arT}>
              <div className="p-5 rounded-2xl bg-white border-2 border-amber-600/50 shadow-sm">
                <div className="text-[13px] font-extrabold text-amber-800 uppercase">Yeni Etkileşim</div>
                <div className="text-[20px] font-black text-slate-900 mt-1">Arapça İsim &amp; Unvan</div>
                <div className="text-[15px] font-bold text-slate-700 mt-2">Abdülkerim, Mahmud, Sultan</div>
              </div>
            </CueCard>
          </div>

          <CueCard visible={satukT > 0.05} t={satukT}>
            <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-400 shadow-md flex items-center justify-between">
              <div>
                <div className="text-[13px] font-extrabold text-amber-900 uppercase">Tarihî Sentez Örneği</div>
                <div className="text-[24px] font-black text-slate-900 mt-0.5">Satuk Buğra Han (Abdülkerim)</div>
              </div>
              <Landmark className="w-10 h-10 text-amber-800 shrink-0" />
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 06 — KURGANDAN TÜRBEYE */
export function IkdScene06KurgandanTurbeye(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kurganT = easeOutCubic(cueProgress(props, 'kurganlara defin', 0.08, 0.3, 0.8));
  const itemsT = easeOutCubic(cueProgress(props, 'eşyalarıyla birlikte', 0.3, 0.5, 0.8));
  const turbeT = easeOutCubic(cueProgress(props, 'türbe mimarisi', 0.52, 0.78, 0.8));
  const levelT = easeInOutCubic(cueProgress(props, 'toprak üzerinde', 0.76, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kurgandan Türbeye" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Kurgan (Yer Altı) → Türbe (Yer Üstü)
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kurgan mezar geleneğinden türbe mimarisine geçiş"
      eyebrow="Mimari Dönüşüm"
      title="Kurgandan Türbeye"
      rightTag="Defin Geleneği"
      caption={levelT > 0.2 ? 'Kurgan toprak altında; türbe ise toprak üzerinde yükselir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: Kurgan (Visible at t=0) */}
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="kurgan-mezar.jpg"
            alt="Issık Kurganı tarihî mezarı"
            badge="İslamiyet Öncesi • Kurgan"
            caption="Toprak altında mezar odası"
            zoomT={kurganT}
            imgHeightClass="h-[225px]"
          />
          <div className="p-3.5 rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] flex items-center justify-between">
            <span className="text-[15px] font-bold text-slate-800">
              {itemsT > 0.2 ? 'Eşyalarla birlikte yer altına defin' : 'Toprak altı mezar geleneği'}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-[13px] font-black">
              Yer Altı
            </span>
          </div>
        </div>

        {/* Right: Ayşe Bibi Türbesi (Revealed sequentially) */}
        <CueCard visible={turbeT > 0.05} t={turbeT} className="col-span-6 flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="ayse-bibi-turbesi.jpg"
            alt="Ayşe Bibi Türbesi, Kazakistan"
            badge="Türk-İslam • Ayşe Bibi Türbesi"
            caption="Toprak üzerinde anıt mezar"
            zoomT={turbeT}
            imgHeightClass="h-[225px]"
          />
          <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-between">
            <span className="text-[15px] font-bold text-teal-950">Anıtsal taş ve tuğla mimari</span>
            <span className="px-3 py-1 rounded-full bg-teal-700 text-white text-[13px] font-black">
              Yer Üstü
            </span>
          </div>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — MEDRESE VE RİBAT */
export function IkdScene07MedreseRibat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const medreseT = easeOutCubic(cueProgress(props, 'Medreselerde', 0.2, 0.42, 0.8));
  const ribatT = easeOutCubic(cueProgress(props, 'Ribatlar', 0.42, 0.65, 0.8));
  const stayT = easeOutCubic(cueProgress(props, 'konaklayabiliyordu', 0.65, 0.8, 0.8));
  const vakifT = easeInOutCubic(cueProgress(props, 'vakıflar', 0.8, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medrese ve Ribat" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[36px] font-black text-teal-900">
          Medrese • Ribat • Vakıf Sistemi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medrese, ribat ve vakıf destek sistemi"
      eyebrow="Toplumsal Kurumlar"
      title="Medrese ve Ribat"
      rightTag="Vakıf Desteği"
      caption={vakifT > 0.2 ? 'Medrese ve ribatların giderleri vakıflar tarafından karşılanırdı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          <CueCard visible={true} t={1} className="flex flex-col min-h-0">
            <PhotoFrame
              file="karahanli-mimari.jpg"
              alt="Karahanlı dönemi eğitim ve mimari eseri"
              badge="Medrese"
              caption="Dinî ve bilimsel eğitim merkezi"
              zoomT={medreseT}
              imgHeightClass="h-[220px]"
              className="flex-1"
            />
          </CueCard>

          <CueCard visible={ribatT > 0.05} t={ribatT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="sultanhani-kervansaray.jpg"
              alt="Ticaret yolu üzerinde konaklama ve güvenlik yapısı"
              badge="Ribat"
              caption={stayT > 0.2 ? 'Güvenlik ve tüccar konaklaması' : 'Ticaret yollarında güvenlik'}
              imgHeightClass="h-[220px]"
              className="flex-1"
            />
          </CueCard>
        </div>

        <CueCard visible={vakifT > 0.05} t={vakifT}>
          <div className="p-3.5 rounded-2xl bg-white border-2 border-teal-600/60 shadow-sm flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-teal-900 font-black text-[17px]">
              <BookOpen className="w-5 h-5" />
              <span>Medrese (Eğitim)</span>
            </div>
            <ArrowRight className="w-5 h-5 text-amber-700" />
            <div className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-950 font-black text-[17px]">
              Vakıf: Kurumsal Destek
            </div>
            <ArrowRight className="w-5 h-5 text-amber-700" />
            <div className="flex items-center gap-2 text-teal-900 font-black text-[17px]">
              <Shield className="w-5 h-5" />
              <span>Ribat (Güvenlik)</span>
            </div>
          </div>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}
