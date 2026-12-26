'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, FileText, ShieldAlert, Users, XCircle } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeOutBack, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnatoliaAtlasMap, CueCard, MapPin, PhotoFrame, r2, useSceneSfx } from './shared';

/** SAHNE 07 — GÜMRÜ ANTLAŞMASI */
export function DgcScene07GumruAntlasmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const diploT = easeOutCubic(cueProgress(props, 'diplomatik görüşmeler başladı', 0.06, 0.24, 0.8));
  const dateT = easeOutBack(cueProgress(props, '3 Aralık 1920', 0.22, 0.44, 0.8));
  const sevrT = easeOutCubic(cueProgress(props, "Sevr Antlaşması'nın geçersizliğini kabul etti", 0.42, 0.64, 0.8));
  const claimsT = easeOutCubic(cueProgress(props, 'toprak taleplerinden vazgeçti', 0.62, 0.82, 0.8));
  const finalT = easeOutBack(cueProgress(props, 'diplomatik bir kazanıma dönüştü', 0.8, 0.96, 0.8));

  useSceneSfx(dateT > 0.3, props.isPlaying, 'impact', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Gümrü Antlaşması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="gumru-antlasmasi.webp" alt="Gümrü Antlaşması" badge="3 Aralık 1920" imgHeightClass="h-[360px]" className="w-[460px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Gümrü Antlaşması"
      eyebrow="Diplomatik Çözüm"
      title="Gümrü Antlaşması"
      rightTag="3 Aralık 1920"
      caption={finalT > 0.2 ? 'Askerî zafer, 3 Aralık 1920 Gümrü Antlaşması ile diplomatik kazanıma dönüştü' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Before: Sevr claims */}
        <div className="col-span-5 flex flex-col min-h-0 relative">
          <PhotoFrame
            file="sevr-harita.webp"
            alt="Sevr Antlaşması haritası"
            badge="Önce: Sevr Talepleri"
            caption="Doğu Anadolu üzerinde toprak talepleri"
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
          {sevrT > 0.1 && (
            <div
              className="mt-2 px-4 py-2 rounded-xl bg-rose-50 border border-rose-300 text-rose-950 text-[14px] font-black flex items-center gap-2"
              style={{ opacity: r2(sevrT) }}
            >
              <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
              Sevr’in geçersizliği kabul edildi
            </div>
          )}
        </div>

        {/* Center transition */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <div
            className="w-16 h-16 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-md"
            style={{ opacity: r2(0.4 + diploT * 0.6) }}
          >
            <ArrowRight className="w-8 h-8" />
          </div>
          {dateT > 0.05 && (
            <div
              className="px-3.5 py-2 rounded-xl bg-amber-50 border-2 border-amber-400 text-amber-950 text-[14px] font-black text-center shadow-sm"
              style={{ opacity: r2(dateT) }}
            >
              3 Aralık 1920
            </div>
          )}
        </div>

        {/* After: Gumru result (before-after preview at opacity 0.3 -> 1) */}
        <div
          className="col-span-5 flex flex-col min-h-0"
          style={{ opacity: r2(lerp(0.3, 1, Math.max(dateT, claimsT))) }}
        >
          <PhotoFrame
            file="gumru-antlasmasi.webp"
            alt="Gümrü Antlaşması sınır haritası"
            badge="Sonra: Gümrü Antlaşması"
            caption="Ermenistan toprak taleplerinden vazgeçti"
            zoomT={finalT}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
          {claimsT > 0.1 && (
            <div
              className="mt-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-[14px] font-black flex items-center gap-2"
              style={{ opacity: r2(claimsT) }}
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              Doğu sınırı güvence altına alındı
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — GÜMRÜ'NÜN TARİHÎ ÖNEMİ */
export function DgcScene08GumrununOnemi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bothT = easeOutCubic(cueProgress(props, 'ilk askerî ve siyasi başarısıydı', 0.06, 0.28, 0.8));
  const milT = easeOutCubic(cueProgress(props, 'Askerî başarı', 0.28, 0.52, 0.8));
  const polT = easeOutCubic(cueProgress(props, 'Siyasi başarı', 0.5, 0.74, 0.8));
  const recT = easeOutBack(cueProgress(props, 'ilk devlet oldu', 0.74, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Gümrü Antlaşmasının Önemi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Gümrü Antlaşması • İlk Askerî ve Siyasi Zafer
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Gümrü Antlaşmasının Tarihî Önemi"
      eyebrow="Tarihî Değerlendirme"
      title="Gümrü’nün Askerî ve Siyasi Önemi"
      rightTag="İlk Başarı"
      caption={recT > 0.2 ? 'Ermenistan, BMM Hükûmetini uluslararası alanda tanıyan ilk devlet oldu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="15-kolordu.webp"
            alt="15. Kolordu düzenli ordu birlikleri"
            badge="Askerî Başarı"
            caption="15. Kolordu’nun sahada kazandığı zafer"
            zoomT={milT}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
          <CueCard visible={milT > 0.08} t={milT}>
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-300 text-teal-950 text-[15px] font-black text-center">
              Düzenli ordu sahada kesin üstünlük sağladı.
            </div>
          </CueCard>
        </div>

        <CueCard visible={polT > 0.05 || bothT > 0.8} t={Math.max(polT, bothT * 0.4)} className="col-span-6 flex flex-col gap-3 min-h-0">
          <PhotoFrame
            file="gumru-antlasmasi.webp"
            alt="Gümrü Antlaşması diplomatik sonuç haritası"
            badge="Siyasi Başarı"
            caption="Sevr’in geçersizliği kabul edildi"
            zoomT={polT}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
          <CueCard visible={recT > 0.05} t={recT}>
            <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-amber-950 text-[15px] font-black text-center">
              BMM’yi tanıyan ilk devlet: Ermenistan
            </div>
          </CueCard>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — GÜNEY CEPHESİ'NİN ORTAYA ÇIKIŞI */
export function DgcScene09GuneyOrtayaCikisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const southT = easeOutCubic(cueProgress(props, "Anadolu'nun güneyine çevirelim", 0.06, 0.25, 0.8));
  const citiesT = easeOutCubic(cueProgress(props, "Antep, Maraş ve Urfa'yı işgal etti", 0.24, 0.5, 0.8));
  const franceT = easeOutCubic(cueProgress(props, 'Fransızlara devretti', 0.5, 0.72, 0.8));
  const resistT = easeOutBack(cueProgress(props, "Güney Cephesi'nde direniş başladı", 0.72, 0.94, 0.8));

  const cLon = 37.9;
  const cLat = 37.3;
  const zoom = lerp(4.8, 5.8, southT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Güney Cephesinin Ortaya Çıkışı" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.4}>
          <MapPin lon={36.93} lat={37.58} centerLon={cLon} centerLat={cLat} zoom={5.4} label="Maraş" color="#991B1B" />
          <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={5.4} label="Antep" color="#991B1B" dyLabel={22} />
          <MapPin lon={38.79} lat={37.16} centerLon={cLon} centerLat={cLat} zoom={5.4} label="Urfa" color="#991B1B" />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Güney Cephesinin Ortaya Çıkışı"
      eyebrow="İşgal ve Devir Süreci"
      title="Güney Cephesi’nin Ortaya Çıkışı"
      rightTag="Antep • Maraş • Urfa"
      caption={resistT > 0.2 ? 'İngilizlerin şehirleri Fransızlara devretmesi ve baskılar üzerine direniş başladı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapPin lon={36.93} lat={37.58} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Maraş" t={Math.max(0.6, citiesT)} color={franceT > 0.2 ? '#991B1B' : '#1E3A5F'} dyLabel={-22} />
            <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Antep" t={Math.max(0.6, citiesT)} color={franceT > 0.2 ? '#991B1B' : '#1E3A5F'} dyLabel={24} />
            <MapPin lon={38.79} lat={37.16} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Urfa" t={Math.max(0.6, citiesT)} color={franceT > 0.2 ? '#991B1B' : '#1E3A5F'} pulse={resistT > 0.2} dyLabel={-22} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <PhotoFrame
            file="guney-isgal.webp"
            alt="Güney Cephesi direnişi dönem kolajı"
            badge={franceT > 0.2 ? 'Fransız İşgal Dönemi' : 'İngiliz İşgali'}
            caption="Antep, Maraş ve Urfa’da işgal süreci"
            imgHeightClass="h-[220px]"
          />

          <CueCard visible={franceT > 0.05} t={franceT}>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm text-[14px] font-bold text-amber-950">
              İngilizler şehirleri Fransızlara devretti; Ermeni birliklerle baskı arttı.
            </div>
          </CueCard>

          <CueCard visible={resistT > 0.05} t={resistT}>
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm text-[15px] font-black text-rose-950">
              Güney Cephesi’nde halk direnişi başladı.
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — KUVÂ-YI MİLLÎYE: HALKIN DİRENİŞİ */
export function DgcScene10KuvayiMilliye(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const noRegT = easeOutCubic(cueProgress(props, 'düzenli ordu birlikleri bulunmuyordu', 0.06, 0.28, 0.8));
  const kuvaT = easeOutCubic(cueProgress(props, 'Kuvâ-yı Millîye birlikleri', 0.26, 0.54, 0.8));
  const uniteT = easeOutCubic(cueProgress(props, 'gönüllü birlikler hâlinde birleşerek', 0.52, 0.76, 0.8));
  const offT = easeOutBack(cueProgress(props, 'subaylar görevlendirdi', 0.74, 0.95, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kuvâ-yı Millîye" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="kuvay-i-milliye.webp" alt="Kuvâ-yı Millîye birlikleri" badge="Kuvâ-yı Millîye" imgHeightClass="h-[360px]" className="w-[460px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kuvâ-yı Millîye Halk Direnişi"
      eyebrow="Savunma Yöntemi"
      title="Kuvâ-yı Millîye: Halkın Direnişi"
      rightTag="Gönüllü Birlikler"
      caption={offT > 0.2 ? 'Düzenli ordu yerine halkın kurduğu Kuvâ-yı Millîye birlikleri şehirlerini savundu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="flex items-center gap-2 text-[14px] font-extrabold text-slate-500">
              <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0" />
              Durum
            </div>
            <div className="text-[18px] font-black text-slate-900 mt-1">Düzenli Ordu Yoktu</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">
              Güney Cephesi’nde savunmayı doğrudan bölge halkı üstlendi.
            </div>
          </div>

          <CueCard visible={uniteT > 0.05} t={uniteT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm flex items-start gap-2.5">
              <Users className="w-6 h-6 text-teal-800 shrink-0 mt-0.5" />
              <div className="text-[14px] font-bold text-teal-950">
                Gönüllü birlikler kendi imkânlarıyla birleşti.
              </div>
            </div>
          </CueCard>

          <CueCard visible={offT > 0.05} t={offT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm text-[14px] font-black text-amber-950">
              Mustafa Kemal Paşa, halkı örgütlemek için subaylar görevlendirdi.
            </div>
          </CueCard>
        </div>

        <div
          className="col-span-8 flex flex-col min-h-0"
          style={{ opacity: r2(lerp(0.35, 1, Math.max(noRegT * 0.4, kuvaT))) }}
        >
          <PhotoFrame
            file="kuvay-i-milliye.webp"
            alt="Kuvâ-yı Millîye birlikleri dönem fotoğrafı"
            badge="Kuvâ-yı Millîye Birlikleri"
            caption="Halkın kendi imkânlarıyla oluşturduğu millî direniş güçleri"
            zoomT={kuvaT}
            imgHeightClass="h-[330px]"
            className="flex-1"
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 11 — MARAŞ DİRENİŞİ: SÜTÇÜ İMAM */
export function DgcScene11MarasDirenisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const marasT = easeOutCubic(cueProgress(props, "Maraş'ta", 0.05, 0.24, 0.8));
  const sutcuT = easeOutCubic(cueProgress(props, 'Sütçü İmam', 0.24, 0.5, 0.8));
  const ridvanT = easeOutCubic(cueProgress(props, 'Rıdvan Hoca', 0.5, 0.74, 0.8));
  const daysT = easeOutCubic(cueProgress(props, '22 gün süren mücadele', 0.74, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Maraş Direnişi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="sutcu-imam.webp" alt="Sütçü İmam" badge="Maraş • 22 Gün" imgHeightClass="h-[360px]" className="w-[360px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Maraş Direnişi Sütçü İmam ve Rıdvan Hoca"
      eyebrow="Şehir Direnişi 1"
      title="Maraş Direnişi: Sütçü İmam"
      rightTag="22 Gün"
      caption={daysT > 0.2 ? 'Maraş halkı 22 gün süren mücadele sonunda şehri düşmandan temizledi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="kahramanmaras-tarihi.webp"
            alt="Maraş tarihî şehir görünümü"
            badge="Maraş"
            caption="Fransız ve Ermeni baskılarına karşı direniş"
            zoomT={marasT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </div>

        <CueCard visible={sutcuT > 0.05} t={sutcuT} className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="sutcu-imam.webp"
            alt="Sütçü İmam portresi"
            badge="Sütçü İmam"
            caption="Maraş direnişinin sembol ismi"
            zoomT={sutcuT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </CueCard>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={ridvanT > 0.05} t={ridvanT}>
            <PhotoFrame
              file="maras-ulu-cami.webp"
              alt="Maraş Ulu Camii"
              badge="Rıdvan Hoca"
              caption="Ulu Camii’de bağımsızlık çağrısı"
              imgHeightClass="h-[195px]"
            />
          </CueCard>

          <CueCard visible={daysT > 0.05} t={daysT}>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm">
              <div className="flex items-center justify-between text-[15px] font-black text-emerald-950">
                <span>22 Günlük Mücadele</span>
                <span>Kurtuluş</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-emerald-200 mt-2 overflow-hidden">
                <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${r2(daysT * 100)}%` }} />
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — URFA DİRENİŞİ: ALİ SAİP BEY VE ONİKİLER */
export function DgcScene12UrfaDirenisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const aliT = easeOutCubic(cueProgress(props, 'Ali Saip Bey', 0.06, 0.25, 0.8));
  const onikiT = easeOutCubic(cueProgress(props, 'Onikiler grubu', 0.24, 0.44, 0.8));
  const uniteT = easeOutCubic(cueProgress(props, 'halkı bir araya getirdi', 0.44, 0.62, 0.8));
  const ultT = easeOutCubic(cueProgress(props, 'ültimatom vererek', 0.62, 0.8, 0.8));
  const freeT = easeOutBack(cueProgress(props, "Fransızlar Urfa'dan çekilmek zorunda kaldı", 0.8, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Urfa Direnişi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <PhotoFrame file="ali-saip-bey.webp" alt="Ali Saip Bey" badge="Urfa • Ali Saip Bey" imgHeightClass="h-[360px]" className="w-[360px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Urfa Direnişi Ali Saip Bey ve Onikiler"
      eyebrow="Şehir Direnişi 2"
      title="Urfa Direnişi: Ali Saip Bey ve Onikiler"
      rightTag="Yerel Örgütlenme"
      caption={freeT > 0.2 ? 'Onikiler’in ültimatomu ve halk direnişi sonucunda Fransızlar Urfa’dan çekildi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="ali-saip-bey.webp"
            alt="Ali Saip Bey portresi"
            badge="Ali Saip Bey"
            caption="Urfa direnişinin askerî önderi"
            zoomT={aliT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={onikiT > 0.05} t={onikiT}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Yerel Grup</div>
              <div className="text-[20px] font-black text-slate-900 mt-1">Onikiler Grubu</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Urfa’nın önde gelen 12 ismi halkı direniş için örgütledi.
              </div>
            </div>
          </CueCard>

          <CueCard visible={ultT > 0.05} t={ultT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="flex items-center gap-2 text-[14px] font-black text-amber-950">
                <FileText className="w-4 h-4 text-amber-800 shrink-0" />
                Fransızlara Ültimatom
              </div>
              <div className="text-[13px] font-semibold text-slate-800 mt-1 leading-snug">
                “Şehri 24 saat içinde boşaltmanız talep edilmektedir.”
              </div>
            </div>
          </CueCard>
        </div>

        <CueCard visible={uniteT > 0.05} t={uniteT} className="col-span-4 flex flex-col min-h-0">
          <PhotoFrame
            file="urfa-tarihi.webp"
            alt="Şanlıurfa tarihî kalesi"
            badge={freeT > 0.2 ? 'Urfa Kurtuldu' : 'Urfa'}
            caption="Fransız kuvvetleri Urfa’dan çekildi."
            zoomT={freeT}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}
