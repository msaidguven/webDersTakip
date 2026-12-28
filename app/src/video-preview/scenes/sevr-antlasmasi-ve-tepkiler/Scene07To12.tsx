'use client';

import React from 'react';
import {
  Anchor,
  ArrowRight,
  Ban,
  CheckCircle2,
  Coins,
  Scale,
  ShieldAlert,
  ShieldOff,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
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
  PhotoFrame,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 07 — SEVR İLE TOPRAKLARIN PAYLAŞILMASI */
export function SevrScene07Partition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const italyT = easeOutCubic(cueProgress(props, 'Antalya ve Konya', 0.05, 0.22, 0.7));
  const greeceT = easeOutCubic(cueProgress(props, 'İzmir ve Doğu Trakya', 0.22, 0.4, 0.7));
  const franceT = easeOutCubic(cueProgress(props, 'Çukurova ve Suriye', 0.4, 0.58, 0.7));
  const eastT = easeOutCubic(cueProgress(props, "Doğu Anadolu'da iki yeni devlet", 0.58, 0.76, 0.7));
  const ottomanT = easeOutBack(cueProgress(props, "İstanbul ve çevresiyle Anadolu'nun küçük bir bölümü", 0.76, 0.95, 0.7));

  useSceneSfx(ottomanT > 0.2, props.isPlaying, 'pop', 0.15);

  const cLon = 35.0;
  const cLat = 38.7;
  const zoom = 4.3;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sevr ile Toprakların Paylaşılması" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <MapPin lon={30.71} lat={36.89} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Antalya" color="#0284C7" />
          <MapPin lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İzmir" color="#991B1B" />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sevr Antlaşması ile Öngörülen Toprak Paylaşımı"
      eyebrow="07 • Ağır Hükümler"
      title="Sevr ile Toprakların Paylaşılması"
      rightTag="Öngörülen Paylaşım"
      caption="Antlaşma, Osmanlı toprak bütünlüğünü büyük ölçüde ortadan kaldırıyordu"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapPin lon={30.71} lat={36.89} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Antalya (İtalya)" t={Math.max(0.85, italyT)} color="#0284C7" dyLabel={22} />
            <MapPin lon={32.48} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Konya (İtalya)" t={Math.max(0.85, italyT)} color="#0284C7" dyLabel={-20} />
            <MapPin lon={27.14} lat={38.42} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İzmir (Yunanistan)" t={greeceT} color="#991B1B" dyLabel={-20} anchor="start" />
            <MapPin lon={26.56} lat={41.68} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Doğu Trakya" t={greeceT} color="#991B1B" dyLabel={-20} anchor="start" />
            <MapPin lon={35.32} lat={37.0} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Çukurova (Fransa)" t={franceT} color="#B45309" dyLabel={22} />
            <MapPin lon={36.3} lat={35.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Suriye" t={franceT} color="#B45309" dyLabel={22} />
            <MapPin lon={41.27} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Doğu Anadolu (2 Devlet)" t={eastT} color="#7C3AED" dyLabel={-20} anchor="end" />
            <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Osmanlı’ya Kalan Alan" t={ottomanT} color="#0F766E" dyLabel={-22} pulse />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-2.5 min-h-0">
          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
            <span className="text-[12px] font-extrabold text-sky-900">İTALYA:</span>{' '}
            <span className="text-[14.5px] font-bold text-slate-900">Antalya ve Konya çevresi</span>
          </div>

          <CueCard visible={greeceT > 0.05} t={greeceT}>
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
              <span className="text-[12px] font-extrabold text-rose-900">YUNANİSTAN:</span>{' '}
              <span className="text-[14.5px] font-bold text-slate-900">İzmir ve Doğu Trakya</span>
            </div>
          </CueCard>

          <CueCard visible={franceT > 0.05} t={franceT}>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <span className="text-[12px] font-extrabold text-amber-900">FRANSA:</span>{' '}
              <span className="text-[14.5px] font-bold text-slate-900">Çukurova ve Suriye</span>
            </div>
          </CueCard>

          <CueCard visible={eastT > 0.05} t={eastT}>
            <div className="p-3 rounded-xl bg-purple-50 border border-purple-200">
              <span className="text-[12px] font-extrabold text-purple-900">DOĞU ANADOLU:</span>{' '}
              <span className="text-[14.5px] font-bold text-slate-900">İki yeni devlet kurulması</span>
            </div>
          </CueCard>

          <CueCard visible={ottomanT > 0.05} t={ottomanT}>
            <div className="p-3 rounded-xl bg-teal-50 border-2 border-teal-400">
              <span className="text-[12px] font-extrabold text-teal-900">OSMANLI’YA KALAN:</span>{' '}
              <span className="text-[14.5px] font-bold text-slate-900">İstanbul çevresi ve küçük Anadolu alanı</span>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — BOĞAZLARIN KONTROLÜ */
export function SevrScene08Straits(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const istT = easeOutCubic(cueProgress(props, 'İstanbul ve çevresi', 0.04, 0.25, 0.7));
  const straitsT = easeOutCubic(cueProgress(props, 'Boğazlar üzerinde', 0.24, 0.48, 0.7));
  const commT = easeOutCubic(cueProgress(props, 'Türk üye bulunmayan uluslararası bir komisyon', 0.48, 0.75, 0.7));
  const foreignT = easeOutBack(cueProgress(props, 'yabancı denetime bırakılıyordu', 0.74, 0.96, 0.7));

  useSceneSfx(commT > 0.25, props.isPlaying, 'impact', 0.15);

  const cLon = 28.4;
  const cLat = 40.6;
  const zoom = lerp(6.8, 7.6, clamp01(straitsT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Boğazların Kontrolü" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={7.2}>
          <MapPin lon={29.02} lat={41.12} centerLon={cLon} centerLat={cLat} zoom={7.2} label="İstanbul Boğazı" color="#991B1B" />
          <MapPin lon={26.4} lat={40.15} centerLon={cLon} centerLat={cLat} zoom={7.2} label="Çanakkale Boğazı" color="#991B1B" />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Boğazların Uluslararası Komisyona Bırakılması"
      eyebrow="08 • Egemenlik Kaybı"
      title="Boğazların Kontrolü"
      rightTag="Uluslararası Komisyon"
      caption="Ülkenin en önemli geçiş noktalarından biri yabancı denetime bırakılıyordu"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapPin lon={29.02} lat={41.12} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İstanbul Boğazı" t={Math.max(0.85, istT)} color={commT > 0.2 ? '#991B1B' : '#0F766E'} dyLabel={-22} pulse={straitsT > 0.2} />
            <MapPin lon={26.4} lat={40.15} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Çanakkale Boğazı" t={straitsT} color={commT > 0.2 ? '#991B1B' : '#0F766E'} dyLabel={22} anchor="start" />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
            <Anchor className="w-6 h-6 text-teal-800 shrink-0" />
            <div>
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">İstanbul ve Çevresi</div>
              <div className="text-[17px] font-black text-slate-900">Osmanlı’ya bırakılsa da egemenlik kısıtlı</div>
            </div>
          </div>

          <CueCard visible={commT > 0.05} t={commT}>
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Boğazlar Komisyonu</div>
              <div className="text-[19px] font-black text-slate-900 mt-1">Türk Üye Bulunmayan Komisyon</div>
              <div className="text-[14.5px] font-semibold text-slate-700 mt-1">
                Boğazların yönetimi uluslararası bir komisyona devrediliyordu.
              </div>
            </div>
          </CueCard>

          <CueCard visible={foreignT > 0.05} t={foreignT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-center gap-3">
              <ShieldOff className="w-6 h-6 text-amber-800 shrink-0" />
              <div className="text-[15.5px] font-black text-amber-950">
                Stratejik geçiş noktası yabancı denetime geçti
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — ORDU VE MALİ BAĞIMSIZLIĞIN SINIRLANDIRILMASI */
export function SevrScene09ArmyFinance(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const armyT = easeOutCubic(cueProgress(props, 'askerî gücü sınırlandırılıyordu', 0.04, 0.25, 0.7));
  const capT = easeOutCubic(cueProgress(props, '50 bin 700 kişiyle', 0.24, 0.45, 0.7));
  const budgetT = easeOutCubic(cueProgress(props, 'Osmanlı bütçesi', 0.44, 0.62, 0.7));
  const commT = easeOutCubic(cueProgress(props, 'mali komisyon tarafından denetlenecekti', 0.6, 0.78, 0.7));
  const qT = easeOutCubic(cueProgress(props, 'bağımsızlığı nasıl korunabilirdi', 0.78, 0.96, 0.7));

  const remSec = Math.ceil(cueRemainingSec(props, 'bağımsızlığı nasıl korunabilirdi', 0.78));
  const thinkActive = commT > 0.4 && qT > 0.05 && props.progress < 0.97;

  useSceneSfx(capT > 0.25, props.isPlaying, 'tick', 0.14);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ordu ve Mali Bağımsızlık" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[36px] font-black text-slate-900">50.700 Asker • Mali Komisyon Denetimi</div>
        </div>
      </VideoStageFrame>
    );
  }

  const troopCount = Math.round(lerp(200000, 50700, capT));
  const barWidthPct = lerp(90, 26, capT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Askerî Gücün ve Bütçenin Sınırlandırılması"
      eyebrow="09 • Askerî ve Mali Kısıtlama"
      title="Ordu ve Mali Bağımsızlığın Sınırlandırılması"
      rightTag="50.700 Asker"
      caption="Kendi ordusunu ve bütçesini yönetemeyen bir devletin bağımsızlığı tehlikedeydi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Askerî Sınır */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-5 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-6 h-6 text-rose-700" />
                <span className="text-[14px] font-extrabold uppercase tracking-wider text-rose-800">
                  Askerî Güç Sınırı
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[13px] font-black text-rose-900">
                Jandarma dâhil
              </span>
            </div>

            <div className="mt-4 text-[44px] font-black text-slate-900 leading-none">
              {troopCount.toLocaleString('tr-TR')} <span className="text-[20px] font-bold text-slate-600">asker</span>
            </div>

            <div className="mt-4 h-5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${r2(barWidthPct)}%`,
                  backgroundColor: capT > 0.3 ? '#BE123C' : '#0F766E',
                }}
              />
            </div>

            <div className="mt-2.5 text-[14px] font-semibold text-slate-600">
              {armyT > 0.1 ? 'Osmanlı ordusu 50.700 kişiyle sınırlandırılıyordu.' : 'Devletin savunma gücü kısıtlanıyor.'}
            </div>
          </div>
        </div>

        {/* Sağ: Mali Denetim + Düşünme Sorusu */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={budgetT > 0.05} t={budgetT}>
            <div className="p-5 rounded-2xl bg-white border-2 border-amber-300 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                  <Coins className="w-6 h-6 text-amber-800" />
                </div>
                <div>
                  <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-900">
                    Ekonomik Bağımsızlık
                  </div>
                  <div className="text-[20px] font-black text-slate-900">Osmanlı Bütçesi</div>
                </div>
              </div>

              {commT > 0.1 && (
                <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-[15px] font-bold text-rose-950">
                  İtilaf Devletleri kontrolündeki mali komisyon tarafından denetlenecekti.
                </div>
              )}
            </div>
          </CueCard>

          <CueCard visible={qT > 0.05} t={qT}>
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-300 shadow-sm text-center">
              <div className="text-[17px] font-black text-slate-900">
                Ordusunu ve bütçesini özgürce yönetemeyen devletin bağımsızlığı nasıl korunabilirdi?
              </div>
              {thinkActive && (
                <div className="mt-3 flex justify-center">
                  <ThinkTimerPill label="Düşünme Süresi" value={Math.max(1, remSec)} progress={clamp01(1 - remSec / 3)} />
                </div>
              )}
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — KAPİTÜLASYONLARIN GENİŞLETİLMESİ */
export function SevrScene10Capitulations(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const capT = easeOutCubic(cueProgress(props, 'Kapitülasyonlar', 0.04, 0.3, 0.7));
  const privT = easeOutCubic(cueProgress(props, 'ayrıcalıkları artırılıyordu', 0.32, 0.65, 0.8));
  const weakT = easeOutCubic(cueProgress(props, 'ekonomik ve hukuki bağımsızlığı zayıflıyordu', 0.65, 0.95, 0.8));

  useSceneSfx(privT > 0.25, props.isPlaying, 'whoosh', 0.14);

  const foreignPct = lerp(45, 82, privT);
  const ottomanPct = 100 - foreignPct;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kapitülasyonların Genişletilmesi" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[36px] font-black text-slate-900">Kapitülasyonlar İtilaf Devletleri Lehine Genişletildi</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapitülasyonların Genişletilmesi ve Bağımsızlığa Etkisi"
      eyebrow="10 • Ekonomik ve Hukuki Etki"
      title="Kapitülasyonların Genişletilmesi"
      rightTag="Ayrıcalıklar Artırıldı"
      caption="Yabancı ayrıcalıkları genişledikçe Osmanlı’nın ekonomik ve hukuki kontrolü daraldı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-5">
        <div className="p-6 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-rose-800 text-[16px] font-black">
              <Scale className="w-5 h-5" /> İtilaf Devletleri Ayrıcalıkları
            </div>
            <div className="text-[16px] font-black text-teal-900">Osmanlı Ekonomik / Hukuki Kontrolü</div>
          </div>

          <div className="h-14 rounded-2xl overflow-hidden border border-slate-200 flex">
            <div
              className="h-full bg-rose-600 text-white flex items-center justify-center font-black text-[18px] transition-all"
              style={{ width: `${r2(foreignPct)}%` }}
            >
              Genişleyen Kapitülasyonlar
            </div>
            <div
              className="h-full bg-teal-700 text-white flex items-center justify-center font-black text-[15px] transition-all"
              style={{ width: `${r2(ottomanPct)}%` }}
            >
              {ottomanPct > 22 ? 'Osmanlı Alanı' : 'Daralan Alan'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">1. Adım</div>
            <div className="text-[18px] font-black text-slate-900 mt-1">Kapitülasyonlar</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">
              {capT > 0.1 ? 'İtilaf Devletleri lehine yeniden düzenlendi.' : 'Yabancı devletlere tanınan ayrıcalıklar.'}
            </div>
          </div>

          <CueCard visible={privT > 0.05} t={privT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm h-full">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-900">2. Adım</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">Ayrıcalıklar Arttı</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Ticaret ve hukuk alanında yabancı hakları genişletildi.
              </div>
            </div>
          </CueCard>

          <CueCard visible={weakT > 0.05} t={weakT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm h-full">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">3. Sonuç</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">Bağımsızlık Zayıfladı</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Ekonomik ve hukuki egemenlik ağır darbe aldı.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 11 — SEVR'İN AĞIRLIĞINI DEĞERLENDİR */
export function SevrScene11Evaluation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const landT = easeOutCubic(cueProgress(props, 'Topraklar paylaşılmak', 0.04, 0.2, 0.6));
  const straitsT = easeOutCubic(cueProgress(props, 'Boğazlar yabancı bir komisyona', 0.2, 0.36, 0.6));
  const armyT = easeOutCubic(cueProgress(props, 'Ordu sınırlandırılıyordu', 0.36, 0.52, 0.6));
  const budgetT = easeOutCubic(cueProgress(props, 'Bütçe denetleniyordu', 0.52, 0.68, 0.6));
  const sovT = easeOutCubic(cueProgress(props, 'egemenliğini doğrudan etkileyen', 0.68, 0.84, 0.6));
  const endT = easeOutBack(cueProgress(props, 'fiilen sona erdirme amacı taşıyordu', 0.82, 0.98, 0.6));

  useSceneSfx(endT > 0.25, props.isPlaying, 'impact', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sevr'in Ağırlığını Değerlendir" thumbnail>
        <AnatoliaAtlasMap centerLon={35.0} centerLat={39.0} zoom={4.3} />
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sevr Hükümlerinin Egemenliğe Etkisi"
      eyebrow="11 • Sentez ve Değerlendirme"
      title="Sevr’in Ağırlığını Değerlendir"
      rightTag="Egemenlik Analizi"
      caption={endT > 0.15 ? 'Sevr, Osmanlı Devleti’ni fiilen sona erdirme amacı taşıyordu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={35.0} centerLat={39.0} zoom={4.3}>
            <MapPin lon={28.97} lat={41.01} centerLon={35.0} centerLat={39.0} zoom={4.3} label="Boğazlar" t={straitsT} color="#991B1B" dyLabel={-20} />
            <MapPin lon={32.86} lat={39.93} centerLon={35.0} centerLat={39.0} zoom={4.3} label="Egemenlik" t={Math.max(0.85, landT)} color={sovT > 0.2 ? '#991B1B' : '#0F766E'} dyLabel={22} pulse={endT > 0.2} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-white border border-[#D6CCB8] shadow-sm">
              <div className="text-[12px] font-extrabold text-rose-800">1. Siyasi / Toprak</div>
              <div className="text-[16px] font-black text-slate-900 mt-0.5">Topraklar paylaşılıyordu</div>
            </div>

            <CueCard visible={straitsT > 0.05} t={straitsT}>
              <div className="p-3.5 rounded-xl bg-white border border-[#D6CCB8] shadow-sm">
                <div className="text-[12px] font-extrabold text-rose-800">2. Stratejik Geçiş</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Boğazlar komisyona bırakıldı</div>
              </div>
            </CueCard>

            <CueCard visible={armyT > 0.05} t={armyT}>
              <div className="p-3.5 rounded-xl bg-white border border-[#D6CCB8] shadow-sm">
                <div className="text-[12px] font-extrabold text-rose-800">3. Askerî Güç</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Ordu 50.700 ile sınırlandı</div>
              </div>
            </CueCard>

            <CueCard visible={budgetT > 0.05} t={budgetT}>
              <div className="p-3.5 rounded-xl bg-white border border-[#D6CCB8] shadow-sm">
                <div className="text-[12px] font-extrabold text-rose-800">4. Ekonomik Kontrol</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Bütçe yabancı denetimde</div>
              </div>
            </CueCard>
          </div>

          <CueCard visible={sovT > 0.05} t={Math.max(sovT, endT)}>
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Genel Değerlendirme</div>
              <div className="text-[19px] font-black text-slate-900 mt-0.5">
                {endT > 0.2
                  ? 'Osmanlı Devleti’ni fiilen sona erdirme amacı taşıyordu'
                  : 'Devletin egemenliğini doğrudan etkileyen ağır kararlar'}
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — HUKUKİ GEÇERSİZLİĞİN ANAHTARI */
export function SevrScene12LegalIntro(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const signedT = easeOutCubic(cueProgress(props, 'Sevr Antlaşması imzalanmıştı', 0.04, 0.22, 0.7));
  const questionT = easeOutCubic(cueProgress(props, 'otomatik olarak yürürlüğe girer miydi', 0.2, 0.38, 0.7));
  const kanunT = easeOutCubic(cueProgress(props, "Kanun-ı Esasi'ye göre", 0.54, 0.74, 0.7));
  const mebusanT = easeOutBack(cueProgress(props, 'Mebusan Meclisi tarafından onaylanması', 0.74, 0.94, 0.7));

  const remSec = Math.ceil(cueRemainingSec(props, "Kanun-ı Esasi'ye göre", 0.54));
  const thinkActive = questionT > 0.3 && !hasReachedCue(props, "Kanun-ı Esasi'ye göre", 0.54);

  useSceneSfx(mebusanT > 0.25, props.isPlaying, 'pop', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hukuki Geçersizliğin Anahtarı" thumbnail>
        <div className="absolute inset-8 grid grid-cols-2 gap-4">
          <PhotoFrame file="kanuni-esasi.jpg" alt="Kanun-ı Esasi" caption="Kanun-ı Esasi" imgHeightClass="h-[420px]" />
          <PhotoFrame file="mebusan-meclisi.jpg" alt="Mebusan Meclisi" caption="Mebusan Meclisi" imgHeightClass="h-[420px]" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kanun-ı Esasi ve Mebusan Meclisi Onayı Şartı"
      eyebrow="12 • Hukuki Süreç"
      title="Hukuki Geçersizliğin Anahtarı"
      rightTag="İmza ≠ Meclis Onayı"
      caption="Kanun-ı Esasi’ye göre uluslararası antlaşmalar Mebusan Meclisi onayı gerektiriyordu"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-4 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="sevr-imza-sureci.jpg"
            alt="Sevr Antlaşması imza süreci"
            badge="1. Aşama"
            caption="Antlaşma İmzalandı (10 Ağustos)"
            zoomT={signedT}
            imgHeightClass="h-[260px]"
          />
          {thinkActive && (
            <div className="mt-2 flex justify-center">
              <ThinkTimerPill label="Otomatik yürürlüğe girer mi?" value={Math.max(1, remSec)} progress={clamp01(1 - remSec / 2)} />
            </div>
          )}
        </div>

        <div className="col-span-4 flex flex-col justify-center min-h-0">
          <CueCard visible={kanunT > 0.05} t={kanunT} className="min-h-0">
            <PhotoFrame
              file="kanuni-esasi.jpg"
              alt="Osmanlı Anayasası Kanun-ı Esasi"
              badge="2. Anayasa Kuralı"
              caption="Kanun-ı Esasi (Anayasa)"
              imgHeightClass="h-[260px]"
            />
          </CueCard>
        </div>

        <div className="col-span-4 flex flex-col justify-center min-h-0">
          <CueCard visible={mebusanT > 0.05} t={mebusanT} className="min-h-0">
            <PhotoFrame
              file="mebusan-meclisi.jpg"
              alt="Osmanlı Mebusan Meclisi"
              badge="3. Zorunlu Şart"
              caption="Mebusan Meclisi Onayı Şarttır"
              imgHeightClass="h-[260px]"
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
