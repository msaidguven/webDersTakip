'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Coins,
  FileText,
  Landmark,
  ShieldAlert,
  Users,
  XCircle,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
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
  AnatoliaAtlasMap,
  CueCard,
  MapPin,
  MapRouteArc,
  PhotoFrame,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 01 — BİR ANTLAŞMA BİR DEVLETİ NASIL YOK EDEBİLİR? */
export function SevrScene01Opening(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const armyT = easeOutCubic(cueProgress(props, 'ordusunu başkaları belirlese', 0.04, 0.22, 0.7));
  const landT = easeOutCubic(cueProgress(props, 'topraklarını başka devletler paylaşsa', 0.2, 0.38, 0.7));
  const budgetT = easeOutCubic(cueProgress(props, 'bütçesini yabancı bir komisyon denetlese', 0.36, 0.54, 0.7));
  const sevrT = easeOutBack(cueProgress(props, "antlaşmanın adı Sevr'di", 0.76, 0.96, 0.7));

  const thinkingActive = budgetT > 0.5 && sevrT < 0.05;
  const remSec = Math.ceil(cueRemainingSec(props, "antlaşmanın adı Sevr'di", 0.76));
  const thinkProgress = clamp01(1 - remSec / 3);

  useSceneSfx(sevrT > 0.2, props.isPlaying, 'impact', 0.16);

  const cLon = 34.8;
  const cLat = 39.0;
  const zoom = lerp(4.1, 4.5, clamp01(landT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sevr Antlaşması ve Tepkiler" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={4.2}>
          <MapPin lon={28.97} lat={41.01} centerLon={cLon} centerLat={cLat} zoom={4.2} label="İstanbul" color="#1E3A5F" />
          <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={4.2} label="Ankara (TBMM)" color="#0F766E" pulse />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sevr Antlaşması Merak Sorusu"
      eyebrow="8. Sınıf • T.C. İnkılap Tarihi ve Atatürkçülük"
      title="Bir Antlaşma Bir Devleti Nasıl Yok Edebilir?"
      rightTag="İTA.8.2.8"
      caption={sevrT > 0.15 ? '1920: Osmanlı Devleti’nin bağımsızlığını hedef alan Sevr Antlaşması' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[27.14, 38.42]} to={[30.52, 37.76]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={landT} color="#991B1B" dashed arcLift={-18} />
            <MapRouteArc from={[30.71, 36.89]} to={[35.32, 37.0]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={landT} color="#B45309" dashed arcLift={18} />
            <MapPin lon={28.97} lat={41.01} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İstanbul" t={1} color="#1E3A5F" dyLabel={-20} />
            <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Anadolu" t={Math.max(0.7, landT)} color="#0F766E" dyLabel={22} />
            <MapPin lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Batı" t={landT} color="#991B1B" dyLabel={-18} anchor="start" />
            <MapPin lon={35.32} lat={37.0} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Güney" t={landT} color="#B45309" dyLabel={20} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-rose-700" />
            </div>
            <div>
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Askerî Kısıtlama</div>
              <div className="text-[17px] font-black text-slate-900">Ordusunu başkaları belirlese...</div>
            </div>
          </div>

          <CueCard visible={landT > 0.08} t={landT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Toprak Paylaşımı</div>
                <div className="text-[17px] font-black text-slate-900">Topraklarını başka devletler paylaşsa...</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={budgetT > 0.08} t={budgetT}>
            <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                <Coins className="w-5 h-5 text-sky-700" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">Mali Denetim</div>
                <div className="text-[17px] font-black text-slate-900">Bütçesini yabancı komisyon denetlese...</div>
              </div>
            </div>
          </CueCard>

          {thinkingActive && (
            <div className="flex justify-center pt-1">
              <ThinkTimerPill label="Bağımsızlık ne kadar kalırdı?" value={Math.max(1, remSec)} progress={thinkProgress} />
            </div>
          )}

          <CueCard visible={sevrT > 0.08} t={sevrT}>
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">1920 • Osmanlı Devleti</div>
                <div className="text-[22px] font-black text-slate-900">SEVR ANTLAŞMASI</div>
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-700 text-white text-[14px] font-black">1920</span>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — SAN REMO KONFERANSI */
export function SevrScene02SanRemo(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const placeT = easeOutCubic(cueProgress(props, "İtalya'da San Remo Konferansı'nı", 0.05, 0.3, 0.8));
  const startT = easeOutCubic(cueProgress(props, "18 Nisan'da başladı", 0.32, 0.55, 0.7));
  const endT = easeOutCubic(cueProgress(props, "26 Nisan 1920'ye kadar sürdü", 0.54, 0.75, 0.7));
  const draftT = easeOutBack(cueProgress(props, 'taslağı hazırlandı', 0.74, 0.95, 0.7));

  useSceneSfx(draftT > 0.2, props.isPlaying, 'pop', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="San Remo Konferansı" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="san-remo-konferansi.jpg" alt="San Remo Konferansı 1920" caption="San Remo Konferansı (1920)" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="San Remo Konferansı ve Sevr Taslağı"
      eyebrow="02 • Hazırlık Süreci"
      title="San Remo Konferansı"
      rightTag="18–26 Nisan 1920"
      caption="İtilaf Devletleri, antlaşma taslağını İtalya’nın San Remo kentinde hazırladı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="san-remo-konferansi.jpg"
            alt="1920 San Remo Konferansı katılımcıları"
            badge="İtalya • San Remo"
            caption="San Remo Konferansı (Nisan 1920)"
            zoomT={placeT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Zaman Çizgisi</div>
            <div className="mt-3 relative">
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-teal-700 rounded-full"
                  style={{ width: `${r2(lerp(18, 100, endT))}%` }}
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <CueCard visible={startT > 0.05} t={Math.max(0.85, startT)}>
                  <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D6CCB8]">
                    <div className="flex items-center gap-2 text-teal-800 text-[13px] font-extrabold">
                      <Calendar className="w-4 h-4" /> Başlangıç
                    </div>
                    <div className="text-[20px] font-black text-slate-900 mt-0.5">18 Nisan 1920</div>
                  </div>
                </CueCard>

                <CueCard visible={endT > 0.05} t={endT}>
                  <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D6CCB8]">
                    <div className="flex items-center gap-2 text-amber-800 text-[13px] font-extrabold">
                      <Calendar className="w-4 h-4" /> Bitiş
                    </div>
                    <div className="text-[20px] font-black text-slate-900 mt-0.5">26 Nisan 1920</div>
                  </div>
                </CueCard>
              </div>
            </div>
          </div>

          <CueCard visible={draftT > 0.05} t={draftT}>
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-900">Konferans Sonucu</div>
                <div className="text-[20px] font-black text-slate-900">Sevr Antlaşması’nın Taslağı Hazırlandı</div>
                <div className="text-[14px] font-semibold text-slate-700 mt-0.5">
                  Şartlar Osmanlı dışında İtilaf Devletleri tarafından belirlendi.
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — TEVFİK PAŞA'NIN REDDİ */
export function SevrScene03TevfikPasa(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const presentedT = easeOutCubic(cueProgress(props, 'Tevfik Paşa başkanlığındaki', 0.04, 0.25, 0.7));
  const heavyT = easeOutCubic(cueProgress(props, 'bağımsızlığına aykırı', 0.28, 0.5, 0.7));
  const rejectT = easeOutBack(cueProgress(props, 'kabul etmedi', 0.48, 0.72, 0.7));
  const pressureT = easeOutCubic(cueProgress(props, 'baskıyı artırdı', 0.72, 0.94, 0.7));

  useSceneSfx(rejectT > 0.25, props.isPlaying, 'impact', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tevfik Paşa'nın Reddi" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="tevfik-pasa.jpg" alt="Ahmet Tevfik Paşa" caption="Tevfik Paşa: Ağır Şartlara Ret" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tevfik Paşa'nın Antlaşma Taslağını Reddetmesi"
      eyebrow="03 • İlk Tepki"
      title="Tevfik Paşa’nın Reddi"
      rightTag="Osmanlı Heyeti"
      caption="Osmanlı heyeti başkanı Tevfik Paşa, bağımsızlığa aykırı taslağı kabul etmedi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="tevfik-pasa.jpg"
            alt="Osmanlı Sadrazamı ve Heyet Başkanı Ahmet Tevfik Paşa"
            badge="Heyet Başkanı"
            caption="Ahmet Tevfik Paşa"
            zoomT={presentedT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-1 flex items-center justify-center">
          <ArrowRight className="w-8 h-8 text-slate-400" />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="p-5 rounded-2xl bg-white border-2 shadow-sm transition-opacity duration-300"
            style={{
              borderColor: rejectT > 0.2 ? '#BE123C' : '#D6CCB8',
              opacity: heavyT > 0.05 ? 1 : 0.3,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-extrabold uppercase tracking-wider text-slate-600">
                San Remo Taslağı
              </span>
              {rejectT > 0.15 && (
                <span className="px-3 py-1 rounded-full bg-rose-700 text-white text-[13px] font-black inline-flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> KABUL EDİLMEDİ
                </span>
              )}
            </div>
            <div className="text-[21px] font-black text-slate-900 mt-2">
              Bağımsızlığa Aykırı Ağır Şartlar
            </div>
            <div className="text-[15px] font-semibold text-slate-700 mt-1.5">
              Tevfik Paşa, Osmanlı Devleti’nin bağımsızlığını ortadan kaldıran hükümleri reddetti.
            </div>
          </div>

          <CueCard visible={pressureT > 0.05} t={pressureT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm flex items-center gap-3">
              <AlertTriangle className="w-7 h-7 text-rose-700 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">
                  İtilaf Devletlerinin Tepkisi
                </div>
                <div className="text-[18px] font-black text-slate-900">
                  Antlaşmayı kabul ettirmek için askerî baskıyı artırdılar
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — MİLNE HATTI VE İŞGAL BASKISI */
export function SevrScene04MilneLine(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dateT = easeOutCubic(cueProgress(props, "22 Haziran 1920'de", 0.04, 0.18, 0.6));
  const milneT = easeOutCubic(cueProgress(props, "Milne Hattı'ndan saldırıya geçti", 0.12, 0.28, 0.7));
  const nazilliT = easeOutCubic(cueProgress(props, 'Nazilli', 0.26, 0.38, 0.6));
  const balBursaT = easeOutCubic(cueProgress(props, 'Balıkesir ve Bursa', 0.38, 0.52, 0.6));
  const usakAlasT = easeOutCubic(cueProgress(props, 'Uşak ve Alaşehir', 0.52, 0.66, 0.6));
  const edirneT = easeOutCubic(cueProgress(props, 'Edirne', 0.66, 0.78, 0.6));
  const britishT = easeOutCubic(cueProgress(props, "Mudanya ve Bandırma'ya", 0.78, 0.94, 0.7));

  useSceneSfx(milneT > 0.2, props.isPlaying, 'whoosh', 0.15);

  const cLon = 28.0;
  const cLat = 39.4;
  const zoom = 6.2;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Milne Hattı ve İşgal Baskısı" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <MapPin lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İzmir" color="#991B1B" />
          <MapPin lon={29.06} lat={40.18} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bursa" color="#991B1B" />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Milne Hattı Saldırısı ve Batı Anadolu İşgalleri"
      eyebrow="04 • Askerî Baskı"
      title="Milne Hattı ve İşgal Baskısı"
      rightTag="22 Haziran 1920"
      caption="İşgaller, Osmanlı yönetimine Sevr’i kabul ettirmek için baskı aracı olarak kullanıldı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {/* Milne Hattı yaklaşık Ayvalık - Nazilli hattı */}
            <MapRouteArc from={[26.69, 39.32]} to={[28.32, 37.91]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={milneT} color="#1E3A5F" strokeWidth={4.5} dashed arcLift={-14} />
            <MapPin lon={28.32} lat={37.91} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Nazilli" t={nazilliT} color="#991B1B" dyLabel={22} />
            <MapPin lon={27.88} lat={39.65} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Balıkesir" t={balBursaT} color="#991B1B" dyLabel={-20} />
            <MapPin lon={29.06} lat={40.18} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bursa" t={balBursaT} color="#991B1B" dyLabel={-20} anchor="start" />
            <MapPin lon={29.41} lat={38.68} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Uşak" t={usakAlasT} color="#991B1B" dyLabel={-20} anchor="start" />
            <MapPin lon={28.52} lat={38.35} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Alaşehir" t={usakAlasT} color="#991B1B" dyLabel={22} />
            <MapPin lon={26.56} lat={41.68} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Edirne" t={edirneT} color="#991B1B" dyLabel={-20} anchor="start" />
            <MapPin lon={28.88} lat={40.37} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Mudanya" t={britishT} color="#B45309" dyLabel={22} anchor="start" />
            <MapPin lon={27.97} lat={40.35} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bandırma" t={britishT} color="#B45309" dyLabel={22} anchor="end" />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">
              {dateT > 0.1 ? '22 Haziran 1920 • Saldırı' : 'Askerî Harekat'}
            </div>
            <div className="text-[18px] font-black text-slate-900 mt-0.5">Milne Hattı’ndan İlerleyiş</div>
            <div className="text-[13.5px] font-semibold text-slate-600 mt-1">
              Yunan ordusu Batı Anadolu ve Trakya’ya doğru ilerledi.
            </div>
          </div>

          <CueCard visible={nazilliT > 0.05} t={nazilliT}>
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-[14px] font-bold text-slate-900">
              İşgal edilenler: Nazilli, Balıkesir, Bursa, Uşak, Alaşehir, Edirne
            </div>
          </CueCard>

          <CueCard visible={britishT > 0.05} t={britishT}>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-[14px] font-bold text-amber-950">
              İngiliz çıkarması: Mudanya ve Bandırma
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — SALTANAT ŞURASI TOPLANIYOR */
export function SevrScene05SaltanatSurasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const councilT = easeOutCubic(cueProgress(props, 'Saltanat Şurası toplandı', 0.04, 0.25, 0.7));
  const rizaNameT = easeOutCubic(cueProgress(props, 'Topçu Feriki Rıza Paşa dışında', 0.28, 0.55, 0.7));
  const yesT = easeOutCubic(cueProgress(props, 'kabul edilmesi yönünde oy kullandı', 0.52, 0.75, 0.7));
  const noT = easeOutBack(cueProgress(props, 'tek ret oyunun sahibiydi', 0.74, 0.96, 0.7));

  useSceneSfx(noT > 0.25, props.isPlaying, 'pop', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Saltanat Şurası" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[34px] font-black text-slate-900">Saltanat Şurası • Tek Ret: Rıza Paşa</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Saltanat Şurası Toplantısı ve Rıza Paşa'nın Tutumu"
      eyebrow="05 • İstanbul Yönetimi"
      title="Saltanat Şurası Toplanıyor"
      rightTag="Padişah Başkanlığında"
      caption="Kurulda yalnızca Topçu Feriki Rıza Paşa antlaşmaya ret oyu verdi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#D6CCB8] flex items-center justify-center">
                <Landmark className="w-6 h-6 text-amber-800" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">İstanbul • Kurul</div>
                <div className="text-[22px] font-black text-slate-900">Saltanat Şurası</div>
              </div>
            </div>
            <div className="mt-4 text-[15px] font-semibold text-slate-700 leading-relaxed">
              İşgaller ilerleyince antlaşma taslağını görüşmek üzere padişah başkanlığında toplandı.
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="text-[13px] font-extrabold text-slate-600 mb-2">Kurul Üyesi Oyları (Temsilî Dağılım)</div>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 11 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-9 h-9 rounded-lg border flex items-center justify-center text-[13px] font-black transition-all"
                    style={{
                      backgroundColor: idx === 10 && noT > 0.1 ? '#BE123C' : yesT > 0.1 ? '#D1FAE5' : '#F8FAFC',
                      borderColor: idx === 10 && noT > 0.1 ? '#9F1239' : yesT > 0.1 ? '#059669' : '#CBD5E1',
                      color: idx === 10 && noT > 0.1 ? '#FFFFFF' : '#0F172A',
                      opacity: councilT > 0.05 ? 1 : 0.7,
                    }}
                  >
                    {idx === 10 ? (noT > 0.1 ? 'RET' : '?') : yesT > 0.1 ? '✓' : '•'}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={yesT > 0.05} t={yesT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
              <Users className="w-6 h-6 text-teal-800 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Çoğunluk Kararı</div>
                <div className="text-[18px] font-black text-slate-900">Diğer üyeler kabul yönünde oy kullandı</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={rizaNameT > 0.05} t={Math.max(rizaNameT, noT)}>
            <div className="p-5 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">İstisnai Tutum</span>
                {noT > 0.1 && (
                  <span className="px-3 py-0.5 rounded-full bg-rose-700 text-white text-[12px] font-black">TEK RET OYU</span>
                )}
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Topçu Feriki Rıza Paşa</div>
              <div className="text-[14.5px] font-semibold text-slate-700 mt-1">
                Saltanat Şurası’nda antlaşma taslağına karşı çıkan tek isim oldu.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 06 — SEVR ANTLAŞMASI İMZALANIYOR */
export function SevrScene06SevrSigning(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dateT = easeOutCubic(cueProgress(props, "10 Ağustos 1920'de", 0.04, 0.18, 0.6));
  const placeT = easeOutCubic(cueProgress(props, "Versay Sarayı'ydı", 0.16, 0.32, 0.6));
  const hadiT = easeOutCubic(cueProgress(props, 'Hâdi Paşa', 0.32, 0.46, 0.6));
  const rizaT = easeOutCubic(cueProgress(props, 'Rıza Tevfik', 0.46, 0.6, 0.6));
  const resatT = easeOutCubic(cueProgress(props, 'Reşat Halis', 0.6, 0.74, 0.6));
  const artT = easeOutBack(cueProgress(props, '433 maddeden', 0.74, 0.88, 0.6));
  const legalT = easeOutCubic(cueProgress(props, 'hukuken yürürlüğe girdiği anlamına gelmiyordu', 0.86, 0.98, 0.6));

  useSceneSfx(artT > 0.25, props.isPlaying, 'impact', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sevr Antlaşması İmzalanıyor" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="sevr-antlasmasi-belgesi.jpg" alt="Sevr Antlaşması imza töreni 10 Ağustos 1920" caption="10 Ağustos 1920 • Sevr Antlaşması" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sevr Antlaşması İmzalanması ve Heyet Üyeleri"
      eyebrow="06 • İmza Süreci"
      title="Sevr Antlaşması İmzalanıyor"
      rightTag={dateT > 0.1 ? '10 Ağustos 1920' : undefined}
      caption={legalT > 0.15 ? 'İmzalanmış olması, antlaşmanın hukuken yürürlüğe girdiği anlamına gelmiyordu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {/* Sol: Versay Sarayı ve İmza Belgesi */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <PhotoFrame
            file={placeT > 0.1 && resatT > 0.5 ? 'sevr-antlasmasi-belgesi.jpg' : 'versay-sarayi.jpg'}
            alt={placeT > 0.1 && resatT > 0.5 ? '10 Ağustos 1920 Sevr imza töreni' : 'Paris yakınlarındaki Versay Sarayı'}
            badge={placeT > 0.1 ? 'Paris / Versay Sarayı' : '10 Ağustos 1920'}
            caption={placeT > 0.1 && resatT > 0.5 ? '10 Ağustos 1920 • İmza Töreni' : 'Versay Sarayı (Paris Yakınları)'}
            imgHeightClass="h-[250px]"
          />

          <CueCard visible={artT > 0.05} t={artT}>
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between">
              <span className="text-[14px] font-extrabold text-amber-950">Antlaşma Kapsamı</span>
              <span className="text-[20px] font-black text-amber-900">433 Madde</span>
            </div>
          </CueCard>
        </div>

        {/* Sağ: Osmanlı İmza Heyeti (3 ayrı gerçek portre) */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
            Osmanlı İmza Heyeti
          </div>
          <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-3 min-h-0">
            <CueCard visible={hadiT > 0.05} t={Math.max(0.85, hadiT)} className="min-h-0">
              <PhotoFrame file="hadi-pasa.jpg" alt="Hâdi Paşa portresi" badge="1. Üye" caption="Hâdi Paşa" imgHeightClass="h-[220px]" />
            </CueCard>

            <CueCard visible={rizaT > 0.05} t={rizaT} className="min-h-0">
              <PhotoFrame file="rizatevfik.jpg" alt="Rıza Tevfik portresi" badge="2. Üye" caption="Rıza Tevfik" imgHeightClass="h-[220px]" />
            </CueCard>

            <CueCard visible={resatT > 0.05} t={resatT} className="min-h-0">
              <PhotoFrame file="resat-halis.jpg" alt="Reşat Halis portresi" badge="3. Üye" caption="Reşat Halis" imgHeightClass="h-[220px]" />
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
