'use client';

import React from 'react';
import { Award, CheckCircle2, Clock, Flag, Shield, Target } from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import {
  AnatoliaAtlasMap,
  ArchivalPhotoCard,
  BatiSceneShell,
  BC_COLORS,
  CueCard,
  MapPin,
  MapRouteArc,
  r2,
  useSceneSfx,
} from './shared';

// ── SAHNE 25: 22 Gün 22 Gece ────────────────────────────────────────────────
export function BatiScene25YirmiIkiGun(props: PreviewSceneProps) {
  const pBar = cueProgress(props, '22 gün 22 gece', 0.08, 0.48);
  const cWin = hasReachedCue(props, 'büyük bir zafer', 0.48);
  const cRet = hasReachedCue(props, 'batısına çekilmek', 0.66);
  const cBal = hasReachedCue(props, 'askerî dengesi', 0.82);

  const dayNum = Math.max(1, Math.min(22, Math.round(lerp(1, 22, pBar))));

  return (
    <BatiSceneShell
      ariaLabel="22 Gün 22 Gece Sakarya Meydan Savaşı"
      eyebrow="23 Ağustos – 13 Eylül 1921"
      title="22 Gün 22 Gece"
      rightTag="Dönüm Noktası"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="flex flex-col justify-center gap-6 h-full min-h-0 overflow-hidden">
        <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] p-7 shadow-sm">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#991B1B]">
                Sakarya Muharebe Süresi
              </div>
              <div className="text-[38px] font-black text-[#0F2544] leading-none mt-1">
                {dayNum} Gün · {dayNum} Gece
              </div>
            </div>
            <div className="text-[20px] font-extrabold text-[#0F766E]">
              23 Ağustos – 13 Eylül 1921
            </div>
          </div>
          <div className="w-full h-9 rounded-full bg-[#EAE6DC] overflow-hidden p-1 border border-[#D6CCB8]">
            <div
              className="h-full rounded-full"
              style={{
                width: `${r2(Math.max(5, pBar * 100))}%`,
                background: 'linear-gradient(90deg, #991B1B 0%, #B45309 55%, #047857 100%)',
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <CueCard visible={cWin} t={cueProgress(props, 'büyük bir zafer', 0.48, 0.62)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 h-full">
              <Award className="w-9 h-9 text-[#047857] mb-2" />
              <div className="text-[22px] font-black text-[#064E3B]">Büyük Savunma Zaferi</div>
            </div>
          </CueCard>
          <CueCard visible={cRet} t={cueProgress(props, 'batısına çekilmek', 0.66, 0.80)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-5 h-full">
              <Flag className="w-9 h-9 text-[#0F766E] mb-2" />
              <div className="text-[20px] font-black text-[#0F2544]">Yunan ordusu Sakarya’nın batısına çekildi.</div>
            </div>
          </CueCard>
          <CueCard visible={cBal} t={cueProgress(props, 'askerî dengesi', 0.82, 0.96)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-5 h-full">
              <CheckCircle2 className="w-9 h-9 text-amber-300 mb-2" />
              <div className="text-[20px] font-black">Askerî denge Türk ordusu lehine değişti.</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 26: Gazi ve Mareşal ───────────────────────────────────────────────
export function BatiScene26GaziMaresal(props: PreviewSceneProps) {
  const cGazi = hasReachedCue(props, 'Gazi unvanını', 0.36);
  const cMaresal = hasReachedCue(props, 'Mareşal rütbesini', 0.56);
  const cNote = hasReachedCue(props, 'göstergesiydi', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Mustafa Kemal Paşa Gazi ve Mareşal Unvanları"
      eyebrow="19 Eylül 1921"
      title="Gazi ve Mareşal"
      rightTag="TBMM Kararı"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="mustafa-kemal-maresal.jpg"
            alt="Mustafa Kemal Paşa TBMM’de (1921)"
            headerBadge="TBMM · 1921"
            caption="Başkomutan Mustafa Kemal Paşa"
            imgHeightClass="h-[340px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="text-[19px] font-extrabold text-[#0F766E]">Sakarya Zaferi’nin Ardından TBMM Kararı:</div>
          <CueCard visible={cGazi} t={cueProgress(props, 'Gazi unvanını', 0.36, 0.52)}>
            <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#B45309] p-5 flex items-center gap-4 shadow-sm">
              <Award className="w-11 h-11 text-[#B45309] shrink-0" />
              <div>
                <div className="text-[16px] font-extrabold text-[#B45309]">TBMM Unvanı</div>
                <div className="text-[30px] font-black text-[#0F2544]">Gazi</div>
              </div>
            </div>
          </CueCard>
          <CueCard visible={cMaresal} t={cueProgress(props, 'Mareşal rütbesini', 0.56, 0.72)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-5 flex items-center gap-4 shadow-md">
              <Shield className="w-11 h-11 text-amber-300 shrink-0" />
              <div>
                <div className="text-[16px] font-bold text-amber-300">En Yüksek Askerî Rütbe</div>
                <div className="text-[30px] font-black">Mareşal</div>
              </div>
            </div>
          </CueCard>
          <CueCard visible={cNote} t={cueProgress(props, 'göstergesiydi', 0.80, 0.96)}>
            <div className="rounded-xl bg-white border border-[#D6CCB8] px-5 py-3 text-[19px] font-semibold text-slate-800">
              Zaferin askerî ve millî öneminin güçlü bir göstergesi oldu.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 27: Kars Antlaşması ───────────────────────────────────────────────
export function BatiScene27Kars(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '13 Ekim 1921', 0.25);
  const cCauc = hasReachedCue(props, 'Kafkas Cumhuriyetleri', 0.48);
  const cBorder = hasReachedCue(props, 'doğu sınırı kesinleşti', 0.74);

  return (
    <BatiSceneShell
      ariaLabel="Kars Antlaşması 13 Ekim 1921"
      eyebrow="13 Ekim 1921"
      title="Kars Antlaşması"
      rightTag="Doğu Sınırı Kesinleşti"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={43.2} centerLat={40.4} zoom={5.4}>
            <MapPin lon={43.09} lat={40.6} centerLon={43.2} centerLat={40.4} zoom={5.4} label="Kars" t={1} color={BC_COLORS.teal} pulse={cDate} anchor="end" dyLabel={28} />
            <MapPin lon={44.51} lat={40.18} centerLon={43.2} centerLat={40.4} zoom={5.4} label="Ermenistan" t={cCauc ? 1 : 0.25} color={BC_COLORS.amber} anchor="start" dyLabel={24} />
            <MapPin lon={44.78} lat={41.71} centerLon={43.2} centerLat={40.4} zoom={5.4} label="Gürcistan" t={cCauc ? 1 : 0.25} color={BC_COLORS.amber} anchor="start" dyLabel={-22} />
            {cBorder && (
              <MapRouteArc from={[41.6, 41.6]} to={[44.8, 39.6]} centerLon={43.2} centerLat={40.4} zoom={5.4} t={cueProgress(props, 'doğu sınırı kesinleşti', 0.74, 0.96)} color={BC_COLORS.success} strokeWidth={7} arcLift={12} />
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#0F766E]">13 Ekim 1921</div>
            <div className="text-[24px] font-black text-[#0F2544] mt-1">Kafkas Cumhuriyetleri ile İmzalandı</div>
          </div>
          <CueCard visible={cBorder} t={cueProgress(props, 'doğu sınırı kesinleşti', 0.74, 0.96)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 shadow-sm flex items-center gap-4">
              <CheckCircle2 className="w-10 h-10 text-[#047857] shrink-0" />
              <div className="text-[22px] font-black text-[#064E3B]">
                Türkiye’nin doğu sınırı kesinleşti.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 28: Ankara Antlaşması ─────────────────────────────────────────────
export function BatiScene28AnkaraAntlasmasi(props: PreviewSceneProps) {
  const cFirst = hasReachedCue(props, 'ilk İtilaf devleti', 0.34);
  const cClose = hasReachedCue(props, 'Güney Cephesi kapandı', 0.56);
  const cHatay = hasReachedCue(props, 'Hatay', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Ankara Antlaşması 20 Ekim 1921"
      eyebrow="20 Ekim 1921"
      title="Ankara Antlaşması"
      rightTag="Fransa · Güney Cephesi"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-right"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={36.4} centerLat={36.9} zoom={5.4}>
            <MapPin lon={35.32} lat={37.0} centerLon={36.4} centerLat={36.9} zoom={5.4} label="Adana" t={1} color={BC_COLORS.teal} anchor="end" dyLabel={-22} />
            <MapPin lon={37.38} lat={37.06} centerLon={36.4} centerLat={36.9} zoom={5.4} label="Antep" t={1} color={BC_COLORS.teal} anchor="start" dyLabel={-22} />
            <MapPin lon={36.16} lat={36.2} centerLon={36.4} centerLat={36.9} zoom={5.4} label="Hatay (Özerk)" t={cHatay ? 1 : 0.25} color={BC_COLORS.amber} pulse={cHatay} dyLabel={28} />
            {cClose && (
              <>
                <MapRouteArc from={[35.32, 37.0]} to={[35.9, 35.6]} centerLon={36.4} centerLat={36.9} zoom={5.4} t={cueProgress(props, 'Güney Cephesi kapandı', 0.56, 0.78)} color={BC_COLORS.navy} strokeWidth={5} dashed arcLift={16} />
                <MapRouteArc from={[37.38, 37.06]} to={[37.1, 35.5]} centerLon={36.4} centerLat={36.9} zoom={5.4} t={cueProgress(props, 'Güney Cephesi kapandı', 0.56, 0.78)} color={BC_COLORS.navy} strokeWidth={5} dashed arcLift={-12} />
              </>
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cFirst} t={cueProgress(props, 'ilk İtilaf devleti', 0.34, 0.50)}>
            <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-300 p-4 text-[19px] font-bold text-[#064E3B]">
              Fransa, TBMM’yi tanıyan ilk İtilaf devleti oldu.
            </div>
          </CueCard>
          <CueCard visible={cClose} t={cueProgress(props, 'Güney Cephesi kapandı', 0.56, 0.74)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 text-[20px] font-black">
              Güney Cephesi kapandı, Fransız birlikleri çekildi.
            </div>
          </CueCard>
          <CueCard visible={cHatay} t={cueProgress(props, 'Hatay', 0.80, 0.96)}>
            <div className="rounded-2xl bg-[#FFFBEB] border border-amber-300 p-4 text-[19px] font-bold text-slate-900">
              Hatay’a özerk yönetim statüsü verildi.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 29: Büyük Taarruz Öncesi Hazırlık ─────────────────────────────────
export function BatiScene29Hazirlik(props: PreviewSceneProps) {
  const cYear = hasReachedCue(props, 'yaklaşık bir yıl', 0.22);
  const cTrain = hasReachedCue(props, 'Askerlerin eğitimi', 0.42);
  const cSupply = hasReachedCue(props, 'askerî malzemeler', 0.62);
  const cCmd = hasReachedCue(props, 'süresiz uzatıldı', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Büyük Taarruz Öncesi Bir Yıllık Hazırlık"
      eyebrow="1921 – 1922"
      title="Büyük Taarruz Öncesi Hazırlık"
      rightTag="Bir Yıllık Hazırlık"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="flex flex-col justify-center gap-5 h-full min-h-0 overflow-hidden">
        <CueCard visible={cYear} t={cueProgress(props, 'yaklaşık bir yıl', 0.22, 0.36)}>
          <div className="rounded-2xl bg-[#0F2544] text-white px-6 py-4 flex items-center justify-center gap-3 shadow-sm">
            <Clock className="w-8 h-8 text-amber-300" />
            <span className="text-[24px] font-black">Sakarya’dan Büyük Taarruz’a Yaklaşık 1 Yıl Hazırlık</span>
          </div>
        </CueCard>
        <div className="grid grid-cols-3 gap-5">
          <CueCard visible={cTrain} t={cueProgress(props, 'Askerlerin eğitimi', 0.42, 0.56)}>
            <div className="rounded-2xl bg-white border-2 border-[#0F766E] p-6 h-full shadow-sm">
              <div className="text-[16px] font-extrabold text-[#0F766E]">1. Adım</div>
              <div className="text-[24px] font-black text-[#0F2544] mt-1">Askerî Eğitim</div>
              <p className="text-[18px] text-slate-700 mt-2">Ordu taarruz düzenine göre eğitildi.</p>
            </div>
          </CueCard>
          <CueCard visible={cSupply} t={cueProgress(props, 'askerî malzemeler', 0.62, 0.76)}>
            <div className="rounded-2xl bg-white border-2 border-[#B45309] p-6 h-full shadow-sm">
              <div className="text-[16px] font-extrabold text-[#B45309]">2. Adım</div>
              <div className="text-[24px] font-black text-[#0F2544] mt-1">Silah ve Cephane</div>
              <p className="text-[18px] text-slate-700 mt-2">Tüm lojistik eksikler tamamlandı.</p>
            </div>
          </CueCard>
          <CueCard visible={cCmd} t={cueProgress(props, 'süresiz uzatıldı', 0.80, 0.96)}>
            <div className="rounded-2xl bg-white border-2 border-[#991B1B] p-6 h-full shadow-sm">
              <div className="text-[16px] font-extrabold text-[#991B1B]">3. Adım</div>
              <div className="text-[24px] font-black text-[#0F2544] mt-1">Başkomutanlık</div>
              <p className="text-[18px] text-slate-700 mt-2">Mustafa Kemal’in yetkisi süresiz uzatıldı.</p>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 30: Kocatepe ve Büyük Taarruz ─────────────────────────────────────
export function BatiScene30Kocatepe(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '26 Ağustos 1922', 0.20);
  const cLoc = hasReachedCue(props, 'Afyon Kocatepe', 0.44);
  const cGo = hasReachedCue(props, 'taarruza geçti', 0.70);

  useSceneSfx(cGo, props.isPlaying, 'impact', 0.16);

  return (
    <BatiSceneShell
      ariaLabel="Kocatepe 26 Ağustos 1922"
      eyebrow="26 Ağustos 1922"
      title="Kocatepe ve Büyük Taarruz"
      rightTag="Harekât Başladı"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-6 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="kocatepe.png"
            alt="Mustafa Kemal Paşa Kocatepe’de (26 Ağustos 1922)"
            headerBadge="Kocatepe · 26 Ağustos 1922"
            caption="Mustafa Kemal Paşa Büyük Taarruz sabahında"
            imgHeightClass="h-[340px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cDate} t={cueProgress(props, '26 Ağustos 1922', 0.20, 0.36)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
              <div className="text-[16px] font-extrabold text-[#991B1B]">Tarih</div>
              <div className="text-[30px] font-black text-[#0F2544]">26 Ağustos 1922</div>
            </div>
          </CueCard>
          <CueCard visible={cLoc} t={cueProgress(props, 'Afyon Kocatepe', 0.44, 0.60)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-5 flex items-center gap-3">
              <Target className="w-9 h-9 text-[#B45309] shrink-0" />
              <div className="text-[22px] font-black text-[#0F2544]">Afyon Kocatepe Mevzisi</div>
            </div>
          </CueCard>
          <CueCard visible={cGo} t={cueProgress(props, 'taarruza geçti', 0.70, 0.90)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-5 shadow-md">
              <div className="text-[22px] font-black">Türk ordusu büyük taarruza geçti!</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 31: Büyük Taarruz Harekâtı ────────────────────────────────────────
export function BatiScene31TaarruzHaritasi(props: PreviewSceneProps) {
  const cFevzi = hasReachedCue(props, 'Fevzi Paşa', 0.24);
  const cAfyon = hasReachedCue(props, 'Afyon bölgesindeki', 0.48);
  const pMove = cueProgress(props, 'Afyon bölgesindeki', 0.48, 0.85);
  const cGoal = hasReachedCue(props, 'etkisiz hâle getirerek', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Büyük Taarruz Harekât Haritası"
      eyebrow="Taarruz Planı"
      title="Büyük Taarruz Harekâtı"
      rightTag="Afyon’dan Batıya"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-left"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={29.9} centerLat={38.8} zoom={5.8}>
            <MapPin lon={30.54} lat={38.76} centerLon={29.9} centerLat={38.8} zoom={5.8} label="Afyon" t={1} color={BC_COLORS.teal} pulse={cAfyon} anchor="start" dyLabel={32} />
            <MapPin lon={29.98} lat={38.85} centerLon={29.9} centerLat={38.8} zoom={5.8} label="Dumlupınar" t={cGoal ? 1 : 0.35} color={BC_COLORS.navy} dyLabel={-34} />
            <MapPin lon={29.4} lat={38.68} centerLon={29.9} centerLat={38.8} zoom={5.8} label="Uşak" t={cGoal ? 1 : 0.35} color={BC_COLORS.amber} anchor="end" dyLabel={30} />
            <MapRouteArc from={[30.54, 38.76]} to={[29.98, 38.85]} centerLon={29.9} centerLat={38.8} zoom={5.8} t={cAfyon ? pMove : 0.2} color={BC_COLORS.crimson} strokeWidth={6} arcLift={-18} />
            <MapRouteArc from={[30.54, 38.76]} to={[29.4, 38.68]} centerLon={29.9} centerLat={38.8} zoom={5.8} t={cGoal ? 1 : clamp01(pMove * 0.7)} color={BC_COLORS.teal} strokeWidth={5} arcLift={24} />
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cFevzi} t={cueProgress(props, 'Fevzi Paşa', 0.24, 0.42)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
              <div className="text-[16px] font-extrabold text-[#0F766E]">Askerî Plan</div>
              <div className="text-[22px] font-black text-[#0F2544] mt-1">Fevzi Paşa (Çakmak)</div>
            </div>
          </CueCard>
          <CueCard visible={cGoal} t={cueProgress(props, 'etkisiz hâle getirerek', 0.78, 0.96)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5">
              <div className="text-[20px] font-black text-[#064E3B]">
                Hedef: Yunan ana kuvvetlerini etkisiz hâle getirmek.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 32: Başkomutanlık Meydan Muharebesi ───────────────────────────────
export function BatiScene32Dumlupinar(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '30 Ağustos 1922', 0.18);
  const cTrik = hasReachedCue(props, 'General Trikupis', 0.62);

  useSceneSfx(cTrik, props.isPlaying, 'pop', 0.16);

  return (
    <BatiSceneShell
      ariaLabel="Başkomutanlık Meydan Muharebesi Dumlupınar 30 Ağustos 1922"
      eyebrow="30 Ağustos 1922"
      title="Başkomutanlık Meydan Muharebesi"
      rightTag="Büyük Zafer"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="trikupis.jpg"
            alt="General Nikolaos Trikupis’in esir alınması"
            headerBadge="Dumlupınar · 1922"
            caption="General Trikupis kılıcını Mustafa Kemal’e teslim ediyor"
            imgHeightClass="h-[330px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cDate} t={cueProgress(props, '30 Ağustos 1922', 0.18, 0.34)}>
            <div className="rounded-2xl bg-white border-2 border-[#991B1B] p-5 shadow-sm">
              <div className="text-[16px] font-extrabold text-[#991B1B]">30 Ağustos 1922</div>
              <div className="text-[28px] font-black text-[#0F2544]">Dumlupınar’da Kesin Zafer</div>
            </div>
          </CueCard>
          <CueCard visible={cTrik} t={cueProgress(props, 'General Trikupis', 0.62, 0.84)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 shadow-sm">
              <div className="text-[22px] font-black text-[#064E3B]">
                Yunan Başkomutanı General Trikupis esir alındı.
              </div>
              <p className="text-[18px] text-slate-800 mt-2">
                Bu zafer Büyük Taarruz’un kesin sonucunu belirledi.
              </p>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}
