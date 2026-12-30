'use client';

import React from 'react';
import { ArrowRight, Award, CheckCircle2, Globe2, Landmark, Quote, ScrollText, ShieldAlert } from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { clamp01, cueProgress, hasReachedCue } from '../../timeline';
import {
  AnatoliaAtlasMap,
  ArchivalPhotoCard,
  BatiSceneShell,
  BC_COLORS,
  CueCard,
  LayeredReveal,
  MapPin,
  MapRouteArc,
  useSceneSfx,
} from './shared';

// ── SAHNE 09: İstiklal Marşı'nın Kabulü ─────────────────────────────────────
export function BatiScene09IstiklalMarsi(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '12 Mart 1921', 0.16);
  const cAkif = hasReachedCue(props, 'Mehmet Akif Bey', 0.36);
  const cAccept = hasReachedCue(props, 'millî marş olarak kabul edildi', 0.62);

  return (
    <BatiSceneShell
      ariaLabel="İstiklal Marşı'nın Kabulü"
      eyebrow="12 Mart 1921"
      title="İstiklal Marşı’nın Kabulü"
      rightTag="Millî Marş"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <LayeredReveal revealProgress={cDate ? 1 : 0.85} revealMode="wipe-right" depth={-0.25} progress={props.progress}>
            <ArchivalPhotoCard
              file="istiklal-marsi.jpg"
              alt="İstiklal Marşı tarihî basım / belge"
              headerBadge="12 Mart 1921"
              caption="Milletimizin bağımsızlık marşı"
              imgHeightClass="h-[340px]"
              zoomT={props.progress}
            />
          </LayeredReveal>
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm flex items-center gap-4">
            <ScrollText className="w-10 h-10 text-[#991B1B] shrink-0" />
            <div>
              <div className="text-[16px] font-extrabold text-[#991B1B]">Tarihî Gün</div>
              <div className="text-[28px] font-black text-[#0F2544]">12 Mart 1921</div>
            </div>
          </div>
          <CueCard visible={cAkif} t={cueProgress(props, 'Mehmet Akif Bey', 0.36, 0.56)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-5">
              <div className="text-[15px] font-extrabold uppercase tracking-wider text-[#0F766E]">Şairi</div>
              <div className="text-[24px] font-black text-[#0F2544] mt-0.5">Mehmet Akif Bey (Ersoy)</div>
            </div>
          </CueCard>
          <CueCard visible={cAccept} t={cueProgress(props, 'millî marş olarak kabul edildi', 0.62, 0.86)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 flex items-center gap-4 shadow-sm">
              <CheckCircle2 className="w-9 h-9 text-[#047857] shrink-0" />
              <div className="text-[21px] font-bold text-[#064E3B]">
                TBMM tarafından resmî millî marş olarak kabul edildi.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 10: Londra Konferansı ─────────────────────────────────────────────
export function BatiScene10LondraKonferansi(props: PreviewSceneProps) {
  const cIst = hasReachedCue(props, 'İstanbul Hükûmeti', 0.28);
  const cTbmm = hasReachedCue(props, 'TBMM davet edildi', 0.44);
  const cYield = hasReachedCue(props, 'Bekir Sami Bey’e bıraktı', 0.66);
  const cRec = hasReachedCue(props, 'uluslararası alanda', 0.84);

  useSceneSfx(cYield, props.isPlaying, 'pop', 0.14);

  return (
    <BatiSceneShell
      ariaLabel="Londra Konferansı 1921"
      eyebrow="21 Şubat – 12 Mart 1921"
      title="Londra Konferansı"
      rightTag="Diplomasi"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-right"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <div className="rounded-2xl bg-white border-2 border-[#0F2544] p-6 shadow-sm">
            <div className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FAF6EE] border border-[#D6CCB8] text-[15px] font-extrabold text-[#0F2544] mb-3">
              21 Şubat – 12 Mart 1921
            </div>
            <div className="text-[26px] font-black text-[#0F2544] leading-tight">Londra Konferansı</div>
            <p className="text-[19px] text-slate-700 mt-3 leading-snug">
              İtilaf devletleri, Sevr Antlaşması’nı yumuşatarak kabul ettirmek amacıyla İstanbul Hükûmeti ve TBMM’yi birlikte davet etti.
            </p>
            <div className="mt-4 rounded-xl bg-[#F0FDFA] border border-teal-200 px-4 py-3 text-[17px] font-bold text-[#0F766E]">
              Amaç: İki Türk heyetini birbirine düşürmek
            </div>
          </div>
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="grid grid-cols-11 gap-3 items-center">
            <CueCard visible={cIst} t={cueProgress(props, 'İstanbul Hükûmeti', 0.28, 0.42)} className="col-span-5">
              <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 text-center shadow-sm">
                <div className="text-[15px] font-bold text-slate-600">İstanbul Hükûmeti</div>
                <div className="text-[22px] font-black text-[#0F2544] mt-1">Tevfik Paşa</div>
              </div>
            </CueCard>
            <div className="col-span-1 flex justify-center">
              <ArrowRight className="w-7 h-7 text-[#991B1B]" style={{ opacity: cYield ? 1 : 0.2 }} />
            </div>
            <CueCard visible={cTbmm} t={cueProgress(props, 'TBMM davet edildi', 0.44, 0.58)} className="col-span-5">
              <div className={`rounded-2xl p-4 text-center border-2 shadow-sm ${cYield ? 'bg-[#ECFDF5] border-[#047857]' : 'bg-white border-[#0F766E]'}`}>
                <div className="text-[15px] font-bold text-[#0F766E]">TBMM Temsilcisi</div>
                <div className="text-[22px] font-black text-[#0F2544] mt-1">Bekir Sami Bey</div>
              </div>
            </CueCard>
          </div>

          <CueCard visible={cYield} t={cueProgress(props, 'Bekir Sami Bey’e bıraktı', 0.66, 0.80)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-amber-300 p-4 flex items-center gap-3">
              <Quote className="w-8 h-8 text-[#B45309] shrink-0" />
              <div className="text-[19px] font-bold text-slate-900">
                Tevfik Paşa söz hakkını TBMM temsilcisine bıraktı.
              </div>
            </div>
          </CueCard>

          <CueCard visible={cRec} t={cueProgress(props, 'uluslararası alanda', 0.84, 0.98)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 shadow-md flex items-center gap-3">
              <Globe2 className="w-8 h-8 text-amber-300 shrink-0" />
              <div className="text-[20px] font-extrabold">
                TBMM’nin meşruiyeti uluslararası alanda gösterildi.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 11: Afganistan ile Dostluk Antlaşması ─────────────────────────────
export function BatiScene11Afganistan(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '1 Mart 1921', 0.2);
  const cArc = hasReachedCue(props, 'Dostluk Antlaşması', 0.42);
  const pArc = cueProgress(props, 'Dostluk Antlaşması', 0.42, 0.72);
  const cFirst = hasReachedCue(props, 'ilk İslam devleti', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Afganistan ile Dostluk Antlaşması"
      eyebrow="1 Mart 1921"
      title="Afganistan ile Dostluk Antlaşması"
      rightTag="İlk İslam Devleti"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={51.5} centerLat={36.8} zoom={2.3}>
            <MapPin lon={32.85} lat={39.93} centerLon={51.5} centerLat={36.8} zoom={2.3} label="Ankara (TBMM)" t={1} color={BC_COLORS.navy} anchor="start" dyLabel={-24} />
            <MapPin lon={69.2} lat={34.55} centerLon={51.5} centerLat={36.8} zoom={2.3} label="Afganistan (Kâbil)" t={cDate ? 1 : 0.4} color={BC_COLORS.teal} pulse={cFirst} anchor="end" dyLabel={28} />
            {cArc && (
              <MapRouteArc from={[32.85, 39.93]} to={[69.2, 34.55]} centerLon={51.5} centerLat={36.8} zoom={2.3} t={pArc} color={BC_COLORS.teal} strokeWidth={5} arcLift={-48} />
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#0F766E]">1 Mart 1921</div>
            <div className="text-[24px] font-black text-[#0F2544] mt-1">Dostluk ve İş Birliği</div>
          </div>
          <CueCard visible={cFirst} t={cueProgress(props, 'ilk İslam devleti', 0.78, 0.96)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 shadow-sm">
              <div className="flex items-center gap-2 text-[#047857] font-extrabold text-[18px]">
                <Award className="w-7 h-7" /> Tarihî Sonuç
              </div>
              <div className="text-[21px] font-black text-[#064E3B] mt-2 leading-snug">
                Afganistan, TBMM’yi tanıyan ilk İslam devleti oldu.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 12: Moskova Antlaşması ────────────────────────────────────────────
export function BatiScene12Moskova(props: PreviewSceneProps) {
  const cMisak = hasReachedCue(props, 'Misakımillî’yi tanıyan', 0.30);
  const cKapit = hasReachedCue(props, 'kapitülasyonların kaldırılmasını', 0.56);
  const cBatum = hasReachedCue(props, 'Batum’un Gürcistan’a bırakılması', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Moskova Antlaşması 16 Mart 1921"
      eyebrow="16 Mart 1921"
      title="Moskova Antlaşması"
      rightTag="Sovyet Rusya"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={40.0} centerLat={43.5} zoom={2.7}>
            <MapPin lon={32.85} lat={39.93} centerLon={40.0} centerLat={43.5} zoom={2.7} label="Ankara" t={1} color={BC_COLORS.navy} anchor="start" dyLabel={28} />
            <MapPin lon={37.62} lat={55.75} centerLon={40.0} centerLat={43.5} zoom={2.7} label="Moskova" t={1} color={BC_COLORS.crimson} dyLabel={-22} />
            <MapPin lon={41.63} lat={41.64} centerLon={40.0} centerLat={43.5} zoom={2.7} label="Batum" t={cBatum ? 1 : 0.45} color={BC_COLORS.amber} pulse={cBatum} anchor="end" dyLabel={26} />
            <MapRouteArc from={[32.85, 39.93]} to={[37.62, 55.75]} centerLon={40.0} centerLat={43.5} zoom={2.7} t={cMisak ? 1 : 0.4} color={BC_COLORS.teal} strokeWidth={4.5} arcLift={-28} />
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cMisak} t={cueProgress(props, 'Misakımillî’yi tanıyan', 0.30, 0.48)}>
            <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-300 p-4 flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-[#047857] shrink-0" />
              <div className="text-[19px] font-bold text-[#064E3B]">Sovyet Rusya Misakımillî’yi tanıdı.</div>
            </div>
          </CueCard>
          <CueCard visible={cKapit} t={cueProgress(props, 'kapitülasyonların kaldırılmasını', 0.56, 0.72)}>
            <div className="rounded-2xl bg-[#F0FDFA] border border-teal-300 p-4 flex items-center gap-3">
              <Landmark className="w-7 h-7 text-[#0F766E] shrink-0" />
              <div className="text-[19px] font-bold text-slate-900">Kapitülasyonların kaldırılması kabul edildi.</div>
            </div>
          </CueCard>
          <CueCard visible={cBatum} t={cueProgress(props, 'Batum’un Gürcistan’a bırakılması', 0.78, 0.96)}>
            <div className="rounded-2xl bg-[#FFFBEB] border-2 border-amber-400 p-4 flex items-center gap-3">
              <ShieldAlert className="w-7 h-7 text-[#B45309] shrink-0" />
              <div>
                <div className="text-[15px] font-extrabold text-[#B45309]">İlk Taviz</div>
                <div className="text-[19px] font-black text-slate-900">Batum Gürcistan’a bırakıldı.</div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 13: II. İnönü Zaferi ──────────────────────────────────────────────
export function BatiScene13IkinciInonu(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '23 Mart 1921', 0.30);
  const cDef = hasReachedCue(props, 'geri püskürttü', 0.62);
  const pDef = cueProgress(props, 'geri püskürttü', 0.62, 0.80);
  const cEnd = hasReachedCue(props, '1 Nisan 1921', 0.82);

  useSceneSfx(cDef, props.isPlaying, 'impact', 0.14);

  return (
    <BatiSceneShell
      ariaLabel="II. İnönü Zaferi Haritası"
      eyebrow="23 Mart – 1 Nisan 1921"
      title="II. İnönü Zaferi"
      rightTag="İkinci Savunma Zaferi"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={30.3} centerLat={39.7} zoom={6.1}>
            <MapPin lon={29.06} lat={40.18} centerLon={30.3} centerLat={39.7} zoom={6.1} label="Bursa" t={1} color={BC_COLORS.crimson} anchor="start" dyLabel={-22} />
            <MapPin lon={30.14} lat={39.81} centerLon={30.3} centerLat={39.7} zoom={6.1} label="İnönü Hattı" t={1} color={BC_COLORS.teal} pulse={cDef} dyLabel={28} />
            <MapPin lon={32.85} lat={39.93} centerLon={30.3} centerLat={39.7} zoom={6.1} label="Ankara" t={1} color={BC_COLORS.navy} anchor="end" dyLabel={-22} />
            <MapRouteArc from={[29.06, 40.18]} to={[30.14, 39.81]} centerLon={30.3} centerLat={39.7} zoom={6.1} t={cDate ? 1 : 0.4} color={BC_COLORS.crimson} strokeWidth={5} arcLift={-18} />
            {cDef && (
              <MapRouteArc from={[30.14, 39.81]} to={[29.18, 40.06]} centerLon={30.3} centerLat={39.7} zoom={6.1} t={pDef} color={BC_COLORS.teal} strokeWidth={6} arcLift={26} />
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#991B1B]">23 Mart 1921</div>
            <div className="text-[22px] font-black text-[#0F2544] mt-1">Yunan ordusu yeniden saldırdı.</div>
          </div>
          <CueCard visible={cDef} t={pDef}>
            <div className="rounded-2xl bg-[#F0FDFA] border border-teal-300 p-4 text-[19px] font-bold text-slate-900">
              İsmet Paşa komutasındaki ordu saldırıyı durdurdu.
            </div>
          </CueCard>
          <CueCard visible={cEnd} t={cueProgress(props, '1 Nisan 1921', 0.82, 0.98)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-4">
              <div className="text-[16px] font-extrabold text-[#047857]">1 Nisan 1921</div>
              <div className="text-[21px] font-black text-[#064E3B]">Yunan ordusu geri çekildi.</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 14: Milletin Makus Talihi Yenildi ─────────────────────────────────
export function BatiScene14MakusTalih(props: PreviewSceneProps) {
  const cHeader = hasReachedCue(props, 'İsmet Paşa’ya gönderdiği telgrafta', 0.25);
  const cQuote = hasReachedCue(props, 'milletin makus talihini', 0.50);
  const cMeaning = hasReachedCue(props, 'büyük anlamı', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Milletin Makus Talihi Telgrafı"
      eyebrow="Tarihî Telgraf"
      title="Milletin Makus Talihi Yenildi"
      rightTag="II. İnönü Sonrası"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="mustafa-kemal-ismet-pasa.png"
            alt="Mustafa Kemal Paşa ve İsmet İnönü (Ankara, 1921)"
            headerBadge="Arşiv Fotoğrafı"
            caption="Mustafa Kemal Paşa ve İsmet Paşa"
            imgHeightClass="h-[320px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cHeader} t={cueProgress(props, 'İsmet Paşa’ya gönderdiği telgrafta', 0.25, 0.42)}>
            <div className="text-[18px] font-extrabold text-[#0F766E]">
              Mustafa Kemal Paşa’dan İsmet Paşa’ya Telgraf:
            </div>
          </CueCard>
          <CueCard visible={cQuote} t={cueProgress(props, 'milletin makus talihini', 0.50, 0.72)}>
            <div className="rounded-2xl bg-[#FAF6EE] border-2 border-[#B45309] p-6 shadow-md">
              <Quote className="w-9 h-9 text-[#B45309] mb-2" />
              <p className="text-[26px] font-black text-[#0F2544] leading-snug">
                “Siz orada yalnız düşmanı değil, milletin makus talihini de yendiniz.”
              </p>
            </div>
          </CueCard>
          <CueCard visible={cMeaning} t={cueProgress(props, 'büyük anlamı', 0.80, 0.96)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 text-[19px] font-semibold text-slate-800">
              Zafer, Türk milletinin bağımsızlık inancını ve moralini zirveye taşıdı.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 15: Aslıhanlar-Dumlupınar Taarruzu ────────────────────────────────
export function BatiScene15Aslihanlar(props: PreviewSceneProps) {
  const cStop = hasReachedCue(props, 'başarılı olamadı', 0.48);
  const cNext = hasReachedCue(props, 'yeniden cesaret kazanmasına', 0.76);

  return (
    <BatiSceneShell
      ariaLabel="Aslıhanlar-Dumlupınar Taarruzu"
      eyebrow="Nisan 1921"
      title="Aslıhanlar-Dumlupınar Taarruzu"
      rightTag="Başarısız Girişim"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-left"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={30.0} centerLat={38.9} zoom={6.0}>
            <MapPin lon={29.98} lat={38.85} centerLon={30.0} centerLat={38.9} zoom={6.0} label="Aslıhanlar–Dumlupınar" t={1} color={BC_COLORS.amber} pulse={cStop} dyLabel={-22} />
            <MapPin lon={29.4} lat={38.68} centerLon={30.0} centerLat={38.9} zoom={6.0} label="Uşak" t={1} color={BC_COLORS.crimson} anchor="start" dyLabel={24} />
            <MapRouteArc from={[30.45, 38.92]} to={[29.98, 38.85]} centerLon={30.0} centerLat={38.9} zoom={6.0} t={clamp01(props.progress * 1.4)} color={BC_COLORS.teal} strokeWidth={5} arcLift={-14} />
            {cNext && (
              <MapRouteArc from={[29.4, 38.68]} to={[29.9, 38.82]} centerLon={30.0} centerLat={38.9} zoom={6.0} t={cueProgress(props, 'yeniden cesaret kazanmasına', 0.76, 0.96)} color={BC_COLORS.crimson} strokeWidth={5} dashed arcLift={22} />
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#0F766E]">İlk Taarruz Denemesi</div>
            <div className="text-[22px] font-black text-[#0F2544] mt-1">Ordu henüz taarruz gücünde değildi.</div>
          </div>
          <CueCard visible={cStop} t={cueProgress(props, 'başarılı olamadı', 0.48, 0.68)}>
            <div className="rounded-2xl bg-[#FEF2F2] border-2 border-red-300 p-4 text-[19px] font-bold text-[#991B1B]">
              Aslıhanlar-Dumlupınar taarruzu başarısız oldu.
            </div>
          </CueCard>
          <CueCard visible={cNext} t={cueProgress(props, 'yeniden cesaret kazanmasına', 0.76, 0.96)}>
            <div className="rounded-2xl bg-[#FFFBEB] border border-amber-300 p-4 text-[19px] font-semibold text-slate-900">
              Bu durum Yunan ordusunun yeni büyük saldırısına zemin hazırladı.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 16: Kütahya-Eskişehir Muharebeleri ────────────────────────────────
export function BatiScene16KutahyaEskisehir(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '10 Temmuz 1921', 0.18);
  const cAfyon = hasReachedCue(props, 'Afyon', 0.44);
  const cKutahya = hasReachedCue(props, 'Kütahya', 0.60);
  const cEski = hasReachedCue(props, 'Eskişehir', 0.74);

  useSceneSfx(cKutahya, props.isPlaying, 'impact', 0.14);

  return (
    <BatiSceneShell
      ariaLabel="Kütahya-Eskişehir Muharebeleri"
      eyebrow="Temmuz 1921"
      title="Kütahya-Eskişehir Muharebeleri"
      rightTag="Zor Günler"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={30.4} centerLat={39.1} zoom={5.7}>
            <MapPin lon={30.54} lat={38.76} centerLon={30.4} centerLat={39.1} zoom={5.7} label="Afyon" t={cAfyon ? 1 : 0.25} color={BC_COLORS.crimson} pulse={cAfyon} dyLabel={32} />
            <MapPin lon={29.98} lat={39.42} centerLon={30.4} centerLat={39.1} zoom={5.7} label="Kütahya" t={cKutahya ? 1 : 0.25} color={BC_COLORS.crimson} pulse={cKutahya} anchor="end" dyLabel={16} />
            <MapPin lon={30.52} lat={39.77} centerLon={30.4} centerLat={39.1} zoom={5.7} label="Eskişehir" t={cEski ? 1 : 0.25} color={BC_COLORS.crimson} pulse={cEski} anchor="middle" dyLabel={-34} />
            <MapPin lon={32.85} lat={39.93} centerLon={30.4} centerLat={39.1} zoom={5.7} label="Ankara" t={1} color={BC_COLORS.navy} anchor="end" dyLabel={-24} />
            {cDate && (
              <>
                <MapRouteArc from={[28.9, 39.2]} to={[29.98, 39.42]} centerLon={30.4} centerLat={39.1} zoom={5.7} t={1} color={BC_COLORS.crimson} strokeWidth={5} arcLift={-18} />
                <MapRouteArc from={[29.1, 38.6]} to={[30.54, 38.76]} centerLon={30.4} centerLat={39.1} zoom={5.7} t={cAfyon ? 1 : 0.3} color={BC_COLORS.crimson} strokeWidth={5} arcLift={18} />
              </>
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#991B1B]">10 Temmuz 1921</div>
            <div className="text-[22px] font-black text-[#0F2544] mt-1">Büyük Yunan Taarruzu</div>
          </div>
          <CueCard visible={cAfyon} t={cueProgress(props, 'Afyon', 0.44, 0.56)}>
            <div className="rounded-xl bg-[#FEF2F2] border border-red-200 px-4 py-3 text-[20px] font-black text-[#991B1B]">
              1. Afyon işgal edildi
            </div>
          </CueCard>
          <CueCard visible={cKutahya} t={cueProgress(props, 'Kütahya', 0.60, 0.72)}>
            <div className="rounded-xl bg-[#FEF2F2] border border-red-200 px-4 py-3 text-[20px] font-black text-[#991B1B]">
              2. Kütahya işgal edildi
            </div>
          </CueCard>
          <CueCard visible={cEski} t={cueProgress(props, 'Eskişehir', 0.74, 0.90)}>
            <div className="rounded-xl bg-[#FEF2F2] border border-red-200 px-4 py-3 text-[20px] font-black text-[#991B1B]">
              3. Eskişehir işgal edildi
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}
