'use client';

import React from 'react';
import { CheckCircle2, Users } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnatoliaAtlasMap, CueCard, MapPin, MapRouteArc, PhotoFrame, r2, useSceneSfx } from './shared';

/** SAHNE 13 — ANTEP SAVUNMASI: ŞAHİN BEY */
export function DgcScene13SahinBey(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sahinT = easeOutCubic(cueProgress(props, "Şahin Bey'di", 0.06, 0.24, 0.8));
  const roadT = easeOutCubic(cueProgress(props, 'Antep-Kilis yolunda', 0.24, 0.45, 0.8));
  const supplyT = easeInOutCubic(cueProgress(props, 'ikmal hatlarına karşı mücadele etti', 0.44, 0.66, 0.8));
  const martyrT = easeOutCubic(cueProgress(props, 'şehit düştü', 0.66, 0.82, 0.8));
  const symbolT = easeOutBack(cueProgress(props, 'Antep savunmasının sembollerinden', 0.8, 0.96, 0.8));

  const cLon = 37.3;
  const cLat = 36.9;
  const zoom = 6.2;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Şahin Bey" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="sahin-bey.webp" alt="Şahin Bey" badge="Şahin Bey" imgHeightClass="h-[360px]" className="w-[360px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Antep Savunması Şahin Bey"
      eyebrow="Şehir Direnişi 3"
      title="Antep Savunması: Şahin Bey"
      rightTag="Antep–Kilis Yolu"
      caption={symbolT > 0.2 ? 'Şahin Bey, Antep-Kilis yolunda Fransız ikmal hatlarını durdurarak sembolleşti' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="sahin-bey.webp"
            alt="Şahin Bey portresi"
            badge="Şahin Bey"
            caption={martyrT > 0.2 ? 'Vatan savunmasında şehit düştü' : 'Antep savunmasının kahramanı'}
            zoomT={Math.max(sahinT * 0.5, martyrT)}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={roadT > 0.05} t={roadT} className="col-span-4 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[37.11, 36.71]} to={[37.38, 37.06]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={supplyT} color="#DC2626" strokeWidth={5} arcLift={-14} dashed />
            <MapPin lon={37.11} lat={36.71} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Kilis" t={roadT} color="#991B1B" dyLabel={22} />
            <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Antep" t={roadT} color="#0F766E" pulse={symbolT > 0.2} dyLabel={-22} />
          </AnatoliaAtlasMap>
        </CueCard>

        <CueCard visible={symbolT > 0.05 || supplyT > 0.4} t={Math.max(symbolT, supplyT * 0.5)} className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="gaziantep-kale.webp"
            alt="Gaziantep Kalesi"
            badge="Antep Savunması"
            caption="Antep–Kilis ikmal yolu direnişle kesildi"
            zoomT={symbolT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — ANTEP'İN 11 AYLIK DİRENİŞİ */
export function DgcScene14Antep11Ay(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const peopleT = easeOutCubic(cueProgress(props, 'Antep halkı', 0.06, 0.28, 0.8));
  const kuvaT = easeOutCubic(cueProgress(props, 'Kuvâ-yı Millîye birlikleri', 0.28, 0.52, 0.8));
  const monthsT = easeInOutCubic(cueProgress(props, '11 ay boyunca', 0.52, 0.78, 0.8));
  const legT = easeOutBack(cueProgress(props, 'şehir savunmalarından biri oldu', 0.78, 0.96, 0.8));

  const monthsCount = Math.max(1, Math.min(11, Math.round(lerp(1, 11, monthsT))));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Antep 11 Aylık Direniş" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="antep-savunmasi.webp" alt="Antep savunması" badge="11 Aylık Direniş" imgHeightClass="h-[360px]" className="w-[460px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Antep'in 11 Aylık Direnişi"
      eyebrow="Dayanışma ve Sabır"
      title="Antep’in 11 Aylık Direnişi"
      rightTag="11 Ay"
      caption={legT > 0.2 ? 'Antep halkı ve Kuvâ-yı Millîye, yaklaşık 11 ay boyunca şehri savundu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 flex flex-col min-h-0">
          <PhotoFrame
            file="antep-savunmasi.webp"
            alt="Antep savunması dönem fotoğrafı"
            badge="Antep Savunması"
            caption="Halk ve Kuvâ-yı Millîye omuz omuza"
            zoomT={Math.max(peopleT * 0.4, legT)}
            imgHeightClass="h-[330px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={kuvaT > 0.05} t={kuvaT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
              <Users className="w-6 h-6 text-teal-800 shrink-0" />
              <div className="text-[15px] font-black text-slate-900">
                Kuvâ-yı Millîye ve halk dayanışmasıyla sürdürülen savunma
              </div>
            </div>
          </CueCard>

          <CueCard visible={monthsT > 0.05} t={monthsT}>
            <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-400 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-extrabold uppercase tracking-wider text-amber-900">Savunma Süresi</span>
                <span className="text-[28px] font-black text-amber-950">{monthsCount} Ay</span>
              </div>
              <div className="grid grid-cols-11 gap-1.5 mt-3">
                {Array.from({ length: 11 }, (_, idx) => (
                  <div
                    key={idx}
                    className={`h-3 rounded-full transition-colors ${
                      idx < monthsCount ? 'bg-amber-600' : 'bg-amber-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — GÜNEY CEPHESİ'NDEKİ DİĞER DİRENİŞ ÖNDERLERİ */
export function DgcScene15DirenisOnderleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const marasT = easeOutCubic(cueProgress(props, "Maraş'ta Sütçü İmam ve Rıdvan Hoca", 0.12, 0.34, 0.8));
  const urfaT = easeOutCubic(cueProgress(props, "Urfa'da Ali Saip Bey ve Onikiler grubu", 0.34, 0.56, 0.8));
  const antepT = easeOutCubic(cueProgress(props, "Antep'te ise Şahin Bey ve Kılıç Ali Bey", 0.56, 0.78, 0.8));
  const uniteT = easeOutBack(cueProgress(props, 'ortak direniş iradesini güçlendirdi', 0.78, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Güney Cephesi Direniş Önderleri" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Maraş • Urfa • Antep Önderleri
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Güney Cephesi Direniş Önderleri"
      eyebrow="Üç Şehir • Ortak İrade"
      title="Güney Cephesi’nin Direniş Önderleri"
      rightTag="Yerel Önderlik"
      caption={uniteT > 0.2 ? 'Üç şehirdeki yerel önderler, halkın ortak direniş iradesini güçlendirdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <CueCard visible={marasT > 0.05} t={marasT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="sutcu-imam.webp"
            alt="Sütçü İmam"
            badge="Maraş"
            caption="Sütçü İmam ve Rıdvan Hoca"
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={urfaT > 0.05} t={urfaT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="ali-saip-bey.webp"
            alt="Ali Saip Bey"
            badge="Urfa"
            caption="Ali Saip Bey ve Onikiler Grubu"
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>

        <CueCard visible={antepT > 0.05} t={antepT} className="flex flex-col min-h-0">
          <PhotoFrame
            file="kilic-ali-bey.webp"
            alt="Kılıç Ali Bey"
            badge="Antep"
            caption="Şahin Bey ve Kılıç Ali Bey"
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — ANKARA ANTLAŞMASI */
export function DgcScene16AnkaraAntlasmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dateT = easeOutBack(cueProgress(props, '20 Ekim 1921', 0.28, 0.5, 0.8));
  const docT = easeOutCubic(cueProgress(props, 'Ankara Antlaşması imzalandı', 0.48, 0.72, 0.8));
  const closeT = easeOutBack(cueProgress(props, "Güney Cephesi'ndeki savaş resmen sona erdi", 0.72, 0.95, 0.8));

  useSceneSfx(docT > 0.3, props.isPlaying, 'impact', 0.16);

  const cLon = 37.9;
  const cLat = 37.3;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ankara Antlaşması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="ankara-antlasmasi.webp" alt="Ankara Antlaşması Belgesi" badge="20 Ekim 1921" imgHeightClass="h-[360px]" className="w-[360px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="20 Ekim 1921 Ankara Antlaşması"
      eyebrow="Diplomatik Kapanış"
      title="Ankara Antlaşması (20 Ekim 1921)"
      rightTag="TBMM • Fransa"
      caption={closeT > 0.2 ? '20 Ekim 1921 Ankara Antlaşması ile Güney Cephesi’ndeki savaş resmen sona erdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.2}>
            <MapPin lon={36.93} lat={37.58} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Maraş" t={1} color={closeT > 0.2 ? '#059669' : '#991B1B'} dyLabel={-20} />
            <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Antep" t={1} color={closeT > 0.2 ? '#059669' : '#991B1B'} dyLabel={22} />
            <MapPin lon={38.79} lat={37.16} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Urfa" t={1} color={closeT > 0.2 ? '#059669' : '#991B1B'} dyLabel={-20} />
          </AnatoliaAtlasMap>
        </div>

        <CueCard visible={docT > 0.05 || dateT > 0.3} t={Math.max(docT, dateT * 0.5)} className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="ankara-antlasmasi.webp"
            alt="1921 Ankara Antlaşması belgesi"
            badge="Tarihî Belge"
            caption="TBMM Hükûmeti – Fransa"
            zoomT={docT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </CueCard>

        <div className="col-span-3 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-3.5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Zemin</div>
            <div className="text-[16px] font-black text-slate-900 mt-1">Sakarya Zaferi Sonrası</div>
          </div>

          <CueCard visible={dateT > 0.05} t={dateT}>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm text-[17px] font-black text-amber-950 text-center">
              20 Ekim 1921
            </div>
          </CueCard>

          <CueCard visible={closeT > 0.05} t={closeT}>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm flex items-center gap-2 text-[14px] font-black text-emerald-950">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              Güney Cephesi resmen kapandı.
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — MARAŞ, URFA VE ANTEP'İN UNVANLARI */
export function DgcScene17SehirUnvanlari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const marasT = easeOutBack(cueProgress(props, "Maraş'a Kahraman unvanı", 0.14, 0.35, 0.8));
  const urfaT = easeOutBack(cueProgress(props, "Urfa'ya Şanlı unvanı", 0.35, 0.56, 0.8));
  const antepT = easeOutBack(cueProgress(props, "Antep'e ise Gazi unvanı", 0.56, 0.76, 0.8));
  const medalT = easeOutBack(cueProgress(props, 'İstiklal Madalyası', 0.76, 0.96, 0.8));

  useSceneSfx(medalT > 0.3, props.isPlaying, 'victory', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Şehir Unvanları ve İstiklal Madalyası" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="istiklal-madalyasi.webp" alt="İstiklal Madalyası" badge="Kahraman • Şanlı • Gazi" imgHeightClass="h-[360px]" className="w-[380px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Maraş, Urfa ve Antep Unvanları ve İstiklal Madalyası"
      eyebrow="Millî Onur"
      title="Kahraman • Şanlı • Gazi"
      rightTag="TBMM Kararı"
      caption={medalT > 0.2 ? 'Üç şehir unvanları ve İstiklal Madalyası ile onurlandırıldı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
          <div className="flex flex-col min-h-0">
            <PhotoFrame
              file="kahramanmaras-tarihi.webp"
              alt="Kahramanmaraş"
              badge={marasT > 0.2 ? 'Kahramanmaraş' : 'Maraş'}
              caption={marasT > 0.2 ? '“Kahraman” unvanı' : 'Cesaret ve direniş'}
              imgHeightClass="h-[280px]"
              className="flex-1"
            />
          </div>

          <CueCard visible={urfaT > 0.05} t={urfaT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="urfa-tarihi.webp"
              alt="Şanlıurfa"
              badge="Şanlıurfa"
              caption="“Şanlı” unvanı"
              imgHeightClass="h-[280px]"
              className="flex-1"
            />
          </CueCard>

          <CueCard visible={antepT > 0.05} t={antepT} className="flex flex-col min-h-0">
            <PhotoFrame
              file="gaziantep-kale.webp"
              alt="Gaziantep"
              badge="Gaziantep"
              caption="“Gazi” unvanı"
              imgHeightClass="h-[280px]"
              className="flex-1"
            />
          </CueCard>
        </div>

        <CueCard visible={medalT > 0.05} t={medalT} className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="istiklal-madalyasi.webp"
            alt="İstiklal Madalyası"
            badge="İstiklal Madalyası"
            caption="Fedakârlığın tarihî nişanı"
            zoomT={medalT}
            imgHeightClass="h-[280px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — DOĞU VE GÜNEY CEPHELERİNİN KARŞILAŞTIRILMASI */
export function DgcScene18Karsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const splitT = easeOutCubic(cueProgress(props, 'iki cepheyi karşılaştıralım', 0.06, 0.24, 0.8));
  const eastArmT = easeOutCubic(cueProgress(props, '15. Kolordu, düzenli orduyla', 0.22, 0.44, 0.8));
  const southKuvaT = easeOutCubic(cueProgress(props, 'Kuvâ-yı Millîye birlikleri', 0.44, 0.64, 0.8));
  const gumruT = easeOutCubic(cueProgress(props, "Gümrü Antlaşması'yla", 0.64, 0.8, 0.8));
  const ankaraT = easeOutBack(cueProgress(props, "Ankara Antlaşması'yla kapandı", 0.8, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Doğu ve Güney Cepheleri Karşılaştırması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[32px] font-black text-teal-900">
          Doğu: Düzenli Ordu | Güney: Kuvâ-yı Millîye
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Doğu ve Güney Cephelerinin Karşılaştırılması"
      eyebrow="Karşılaştırmalı Bakış"
      title="Doğu ve Güney Cepheleri"
      rightTag="Özet Tablo"
      caption={ankaraT > 0.2 ? 'Doğu: 15. Kolordu → Gümrü | Güney: Kuvâ-yı Millîye → Ankara' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white border-2 border-[#1E3A5F]/40 p-4 flex flex-col justify-center gap-3 min-h-0 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-[#1E3A5F]">Doğu Cephesi</span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-[#1E3A5F] text-[13px] font-extrabold">Düzenli Ordu</span>
          </div>
          <PhotoFrame
            file="15-kolordu.webp"
            alt="15. Kolordu"
            caption="Komutan: Kâzım Karabekir Paşa • 15. Kolordu"
            zoomT={eastArmT}
            imgHeightClass="h-[205px]"
          />
          <CueCard visible={gumruT > 0.05} t={gumruT}>
            <div className="p-3 rounded-xl bg-teal-50 border border-teal-300 text-teal-950 text-[15px] font-black text-center">
              Sonuç: Gümrü Antlaşması (3 Aralık 1920)
            </div>
          </CueCard>
        </div>

        <div
          className="col-span-6 rounded-2xl bg-white border-2 border-[#991B1B]/40 p-4 flex flex-col justify-center gap-3 min-h-0 shadow-sm"
          style={{ opacity: r2(lerp(0.3, 1, Math.max(splitT * 0.4, southKuvaT))) }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-[#991B1B]">Güney Cephesi</span>
            <span className="px-3 py-1 rounded-full bg-rose-50 text-[#991B1B] text-[13px] font-extrabold">Halk Direnişi</span>
          </div>
          <PhotoFrame
            file="kuvay-i-milliye.webp"
            alt="Kuvâ-yı Millîye"
            caption="Maraş, Urfa ve Antep’te Kuvâ-yı Millîye"
            zoomT={southKuvaT}
            imgHeightClass="h-[205px]"
          />
          <CueCard visible={ankaraT > 0.05} t={ankaraT}>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-[15px] font-black text-center">
              Sonuç: Ankara Antlaşması (20 Ekim 1921)
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
