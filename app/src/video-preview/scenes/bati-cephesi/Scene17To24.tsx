'use client';

import React from 'react';
import { BookOpen, Clock, Package, Shield, ShieldCheck, Truck, Users, Wrench } from 'lucide-react';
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
} from './shared';

// ── SAHNE 17: Sakarya'nın Doğusuna Çekilme ──────────────────────────────────
export function BatiScene17SakaryaCekilme(props: PreviewSceneProps) {
  const cRetreat = hasReachedCue(props, 'Sakarya Irmağı’nın doğusuna', 0.24);
  const pRetreat = cueProgress(props, 'Sakarya Irmağı’nın doğusuna', 0.24, 0.50);
  const cNot = hasReachedCue(props, 'teslimiyet değildi', 0.52);
  const cTime = hasReachedCue(props, 'zaman kazanmaktı', 0.68);
  const cSupply = hasReachedCue(props, 'ikmal merkezlerinden uzaklaşarak', 0.82);

  return (
    <BatiSceneShell
      ariaLabel="Sakarya'nın Doğusuna Stratejik Çekilme"
      eyebrow="Askerî Strateji"
      title="Sakarya’nın Doğusuna Çekilme"
      rightTag="Stratejik Hamle"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={31.2} centerLat={39.7} zoom={5.3}>
            <MapPin lon={30.52} lat={39.77} centerLon={31.2} centerLat={39.7} zoom={5.3} label="Eskişehir" t={1} color={BC_COLORS.crimson} anchor="middle" dyLabel={-34} />
            <MapPin lon={32.15} lat={39.58} centerLon={31.2} centerLat={39.7} zoom={5.3} label="Sakarya Hattı" t={cRetreat ? 1 : 0.3} color={BC_COLORS.teal} pulse={cTime} dyLabel={34} />
            <MapPin lon={32.85} lat={39.93} centerLon={31.2} centerLat={39.7} zoom={5.3} label="Ankara" t={1} color={BC_COLORS.navy} anchor="start" dyLabel={-28} />
            {cRetreat && (
              <MapRouteArc from={[30.52, 39.77]} to={[32.15, 39.58]} centerLon={31.2} centerLat={39.7} zoom={5.3} t={pRetreat} color={BC_COLORS.teal} strokeWidth={5} arcLift={-22} />
            )}
            {cSupply && (
              <MapRouteArc from={[28.4, 38.8]} to={[31.8, 39.55]} centerLon={31.2} centerLat={39.7} zoom={5.3} t={cueProgress(props, 'ikmal merkezlerinden uzaklaşarak', 0.82, 0.98)} color={BC_COLORS.crimson} strokeWidth={4} dashed arcLift={26} />
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cNot} t={cueProgress(props, 'teslimiyet değildi', 0.52, 0.66)}>
            <div className="rounded-2xl bg-[#FFFBEB] border border-amber-300 p-4 text-[19px] font-bold text-slate-900">
              Bu karar bir teslimiyet değildi.
            </div>
          </CueCard>
          <CueCard visible={cTime} t={cueProgress(props, 'zaman kazanmaktı', 0.68, 0.80)}>
            <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-300 p-4 text-[19px] font-bold text-[#064E3B]">
              Orduyu korumak ve toparlanmak için zaman kazanıldı.
            </div>
          </CueCard>
          <CueCard visible={cSupply} t={cueProgress(props, 'ikmal merkezlerinden uzaklaşarak', 0.82, 0.98)}>
            <div className="rounded-2xl bg-[#FEF2F2] border border-red-200 p-4 text-[19px] font-bold text-[#991B1B]">
              Yunan ordusu ikmal merkezlerinden uzaklaştı.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 18: İstiklal Yolu ─────────────────────────────────────────────────
export function BatiScene18IstiklalYolu(props: PreviewSceneProps) {
  const cRoute = hasReachedCue(props, 'İnebolu’dan Ankara’ya', 0.36);
  const pRoute = cueProgress(props, 'İnebolu’dan Ankara’ya', 0.36, 0.72);
  const cName = hasReachedCue(props, 'İstiklal Yolu', 0.76);

  return (
    <BatiSceneShell
      ariaLabel="İstiklal Yolu İnebolu - Ankara Lojistik Hattı"
      eyebrow="Cephe Gerisi Lojistik"
      title="İstiklal Yolu"
      rightTag="İnebolu → Ankara"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={33.4} centerLat={40.9} zoom={5.5}>
            <MapPin lon={33.76} lat={41.97} centerLon={33.4} centerLat={40.9} zoom={5.5} label="İnebolu" t={1} color={BC_COLORS.amber} pulse dyLabel={-22} />
            <MapPin lon={33.77} lat={41.39} centerLon={33.4} centerLat={40.9} zoom={5.5} label="Kastamonu" t={cRoute ? clamp01(pRoute * 1.4) : 0.2} color={BC_COLORS.teal} anchor="start" dyLabel={0} />
            <MapPin lon={33.62} lat={40.6} centerLon={33.4} centerLat={40.9} zoom={5.5} label="Çankırı" t={cRoute ? clamp01(pRoute * 1.4 - 0.3) : 0.2} color={BC_COLORS.teal} anchor="start" dyLabel={0} />
            <MapPin lon={32.85} lat={39.93} centerLon={33.4} centerLat={40.9} zoom={5.5} label="Ankara" t={1} color={BC_COLORS.navy} anchor="end" dyLabel={24} />
            <MapRouteArc from={[33.76, 41.97]} to={[32.85, 39.93]} centerLon={33.4} centerLat={40.9} zoom={5.5} t={cRoute ? pRoute : 0.2} color={BC_COLORS.amber} strokeWidth={6} arcLift={18} />
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm flex items-center gap-3">
            <Truck className="w-9 h-9 text-[#B45309] shrink-0" />
            <div className="text-[20px] font-black text-[#0F2544]">Silah ve Cephane Taşındı</div>
          </div>
          <CueCard visible={cName} t={cueProgress(props, 'İstiklal Yolu', 0.76, 0.96)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-5 shadow-md">
              <div className="text-[15px] font-bold uppercase tracking-wider text-amber-300">Tarihî Güzergâh</div>
              <div className="text-[24px] font-black mt-1">İstiklal Yolu</div>
              <p className="text-[18px] text-slate-200 mt-1">Halkın omuzlarında cepheye umut taşındı.</p>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 19: Maarif Kongresi ───────────────────────────────────────────────
export function BatiScene19MaarifKongresi(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '15-21 Temmuz 1921', 0.20);
  const cEdu = hasReachedCue(props, 'cehaletle mücadele', 0.62);

  return (
    <BatiSceneShell
      ariaLabel="Maarif Kongresi 15-21 Temmuz 1921"
      eyebrow="15 – 21 Temmuz 1921"
      title="Maarif Kongresi"
      rightTag="Savaş Sürerken Eğitim"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-6 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="mustafa-kemal-maresal.jpg"
            alt="Mustafa Kemal Paşa (1921, Ankara)"
            headerBadge="Ankara · 1921"
            caption="Mustafa Kemal Paşa, 1921 (Savaş sürerken eğitim hamlesi)"
            imgHeightClass="h-[320px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cDate} t={cueProgress(props, '15-21 Temmuz 1921', 0.20, 0.36)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm flex items-center gap-4">
              <BookOpen className="w-10 h-10 text-[#0F766E] shrink-0" />
              <div>
                <div className="text-[16px] font-extrabold text-[#0F766E]">15–21 Temmuz 1921</div>
                <div className="text-[22px] font-black text-[#0F2544]">Kongre Ertelenmedi</div>
              </div>
            </div>
          </CueCard>
          <CueCard visible={cEdu} t={cueProgress(props, 'cehaletle mücadele', 0.62, 0.88)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 shadow-sm">
              <div className="text-[22px] font-black text-[#064E3B] leading-snug">
                “Cehaletle mücadele de düşmanla mücadele kadar önemliydi.”
              </div>
              <p className="text-[18px] text-slate-800 mt-2">
                Bağımsızlık yalnızca cephede değil, eğitimle de korunacaktı.
              </p>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 20: Başkomutanlık Kanunu ──────────────────────────────────────────
export function BatiScene20Baskomutanlik(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '5 Ağustos 1921', 0.22);
  const cPow = hasReachedCue(props, 'yasama ve yürütme', 0.50);
  const pPow = cueProgress(props, 'yasama ve yürütme', 0.50, 0.72);
  const cDur = hasReachedCue(props, 'üç ay süreyle', 0.76);

  return (
    <BatiSceneShell
      ariaLabel="Başkomutanlık Kanunu 5 Ağustos 1921"
      eyebrow="5 Ağustos 1921"
      title="Başkomutanlık Kanunu"
      rightTag="Yetki Devri"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="perspective-shift"
    >
      <div className="flex flex-col justify-center gap-6 h-full min-h-0 overflow-hidden">
        <div className="grid grid-cols-11 gap-4 items-center">
          <div className="col-span-4 rounded-2xl bg-white border-2 border-[#0F2544] p-6 text-center shadow-sm">
            <div className="text-[16px] font-extrabold text-[#0F766E]">Yetki Kaynağı</div>
            <div className="text-[30px] font-black text-[#0F2544] mt-1">TBMM</div>
            <div className="text-[18px] text-slate-700 mt-1">Yasama ve Yürütme</div>
          </div>

          <div className="col-span-3 flex flex-col items-center justify-center gap-2">
            <svg viewBox="0 0 220 70" className="w-full h-[70px]">
              <line x1="10" y1="35" x2="195" y2="35" stroke="#991B1B" strokeWidth="6" strokeDasharray="190" strokeDashoffset={cPow ? r2(190 * (1 - pPow)) : '140'} strokeLinecap="round" />
              <polygon points="190,22 214,35 190,48" fill="#991B1B" opacity={cPow ? '1' : '0.3'} />
            </svg>
            <div className="text-[16px] font-extrabold text-[#991B1B]">
              {cDur ? '3 Ay Süreyle' : 'Hızlı Karar İçin'}
            </div>
          </div>

          <div className="col-span-4 rounded-2xl bg-[#0F2544] text-white p-6 text-center shadow-md">
            <div className="text-[16px] font-bold text-amber-300">Başkomutan</div>
            <div className="text-[28px] font-black mt-1">Mustafa Kemal Paşa</div>
            <div className="text-[18px] text-slate-200 mt-1">Savaş yönetiminin başına geçti</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <CueCard visible={cDate} t={cueProgress(props, '5 Ağustos 1921', 0.22, 0.38)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-4 flex items-center gap-3">
              <Clock className="w-8 h-8 text-[#B45309] shrink-0" />
              <div className="text-[20px] font-bold text-slate-900">5 Ağustos 1921 tarihinde kabul edildi.</div>
            </div>
          </CueCard>
          <CueCard visible={cDur} t={cueProgress(props, 'üç ay süreyle', 0.76, 0.94)}>
            <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-300 p-4 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-[#047857] shrink-0" />
              <div className="text-[20px] font-bold text-[#064E3B]">Amaç: Olağanüstü şartlarda hızlı karar almak.</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 21: Tekalif-i Millîye Emirleri ────────────────────────────────────
export function BatiScene21Tekalif(props: PreviewSceneProps) {
  const cFood = hasReachedCue(props, 'giyecek, yiyecek', props.progress, 0.32);
  const cGear = hasReachedCue(props, 'taşıt, binek hayvanı ve silahların', props.progress, 0.56);
  const cComm = hasReachedCue(props, 'komisyonlar kuruldu', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Tekalif-i Millîye Emirleri"
      eyebrow="7 – 8 Ağustos 1921"
      title="Tekalif-i Millîye Emirleri"
      rightTag="Millî Seferberlik"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <div className="rounded-2xl bg-white border-2 border-[#B45309] p-6 shadow-sm">
            <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#B45309]">7–8 Ağustos 1921</div>
            <div className="text-[28px] font-black text-[#0F2544] mt-1">Millî Yükümlülük Emirleri</div>
            <p className="text-[19px] text-slate-700 mt-3 leading-snug">
              Başkomutan Mustafa Kemal Paşa, ordunun acil ihtiyaçları için topyekûn seferberlik ilan etti.
            </p>
          </div>
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cFood} t={cueProgress(props, 'giyecek, yiyecek', props.progress, 0.32, 0.50)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-4 flex items-center gap-4">
              <Package className="w-9 h-9 text-[#0F766E] shrink-0" />
              <div className="text-[21px] font-black text-[#0F2544]">Giyecek ve Yiyecek Desteği</div>
            </div>
          </CueCard>
          <CueCard visible={cGear} t={cueProgress(props, 'taşıt, binek hayvanı ve silahların', props.progress, 0.56, 0.72)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-4 flex items-center gap-4">
              <Wrench className="w-9 h-9 text-[#991B1B] shrink-0" />
              <div className="text-[21px] font-black text-[#0F2544]">Taşıt, Binek Hayvanı ve Silahlar</div>
            </div>
          </CueCard>
          <CueCard visible={cComm} t={cueProgress(props, 'komisyonlar kuruldu', 0.78, 0.96)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-4 flex items-center gap-4">
              <Users className="w-9 h-9 text-[#047857] shrink-0" />
              <div className="text-[21px] font-black text-[#064E3B]">İlçelerde Tekalif-i Millîye Komisyonları Kuruldu</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 22: Halkın Millî Dayanışması ──────────────────────────────────────
export function BatiScene22MilliDayanisma(props: PreviewSceneProps) {
  const cFood = hasReachedCue(props, 'yiyecek sağladı', 0.28);
  const cClothes = hasReachedCue(props, 'giyecek', 0.44);
  const cTrans = hasReachedCue(props, 'taşıma aracı', 0.60);
  const cCourt = hasReachedCue(props, 'İstiklal Mahkemeleri', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Halkın Millî Dayanışması"
      eyebrow="Topyekûn Mücadele"
      title="Halkın Millî Dayanışması"
      rightTag="Millet – Ordu Birliği"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="flex flex-col justify-center gap-5 h-full min-h-0 overflow-hidden">
        <div className="grid grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#0F2544] text-white p-5 flex flex-col items-center justify-center text-center shadow-md">
            <Shield className="w-10 h-10 text-amber-300 mb-2" />
            <div className="text-[22px] font-black">Türk Ordusu</div>
            <div className="text-[16px] text-slate-200 mt-1">Ortak Hedef</div>
          </div>

          <CueCard visible={cFood} t={cueProgress(props, 'yiyecek sağladı', 0.28, 0.42)}>
            <div className="rounded-2xl bg-white border-2 border-[#0F766E] p-5 text-center shadow-sm h-full flex flex-col justify-center">
              <div className="text-[22px] font-black text-[#0F2544]">Yiyecek</div>
              <div className="text-[17px] text-slate-700 mt-1">Un, buğday, erzak</div>
            </div>
          </CueCard>

          <CueCard visible={cClothes} t={cueProgress(props, 'giyecek', 0.44, 0.58)}>
            <div className="rounded-2xl bg-white border-2 border-[#B45309] p-5 text-center shadow-sm h-full flex flex-col justify-center">
              <div className="text-[22px] font-black text-[#0F2544]">Giyecek</div>
              <div className="text-[17px] text-slate-700 mt-1">Çarık, çorap, giysi</div>
            </div>
          </CueCard>

          <CueCard visible={cTrans} t={cueProgress(props, 'taşıma aracı', 0.60, 0.74)}>
            <div className="rounded-2xl bg-white border-2 border-[#991B1B] p-5 text-center shadow-sm h-full flex flex-col justify-center">
              <div className="text-[22px] font-black text-[#0F2544]">Taşıma ve Silah</div>
              <div className="text-[17px] text-slate-700 mt-1">Kağnı ve cephane</div>
            </div>
          </CueCard>
        </div>

        <CueCard visible={cCourt} t={cueProgress(props, 'İstiklal Mahkemeleri', 0.78, 0.96)}>
          <div className="rounded-2xl bg-[#FAF6EE] border-2 border-[#D6CCB8] p-5 text-center shadow-sm">
            <div className="text-[21px] font-black text-[#0F2544]">
              İstiklal Mahkemeleri emirlerin uygulanmasını ve güvenliğini sağladı.
            </div>
          </div>
        </CueCard>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 23: Sakarya Meydan Savaşı Başlıyor ────────────────────────────────
export function BatiScene23Sakarya(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '23 Ağustos 1921', 0.22);
  const c100 = hasReachedCue(props, '100 kilometrelik cephe', 0.50);
  const p100 = cueProgress(props, '100 kilometrelik cephe', 0.50, 0.72);
  const cSubay = hasReachedCue(props, 'Subaylar Savaşı', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Sakarya Meydan Savaşı Haritası"
      eyebrow="23 Ağustos 1921"
      title="Sakarya Meydan Savaşı Başlıyor"
      rightTag="100 km Cephe"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-right"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={32.3} centerLat={39.6} zoom={6.3}>
            <MapPin lon={32.15} lat={39.58} centerLon={32.3} centerLat={39.6} zoom={6.3} label="Polatlı / Sakarya" t={1} color={BC_COLORS.teal} pulse={cDate} anchor="end" dyLabel={28} />
            <MapPin lon={32.85} lat={39.93} centerLon={32.3} centerLat={39.6} zoom={6.3} label="Ankara" t={1} color={BC_COLORS.navy} anchor="start" dyLabel={-22} />
            {c100 && (
              <MapRouteArc from={[31.85, 39.25]} to={[32.45, 39.95]} centerLon={32.3} centerLat={39.6} zoom={6.3} t={p100} color={BC_COLORS.crimson} strokeWidth={7} arcLift={0} />
            )}
          </AnatoliaAtlasMap>
        </div>
        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#991B1B]">23 Ağustos 1921</div>
            <div className="text-[22px] font-black text-[#0F2544] mt-1">Büyük Savunma Başladı</div>
          </div>
          <CueCard visible={c100} t={p100}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-amber-300 p-4 text-[20px] font-black text-[#0F2544]">
              Yaklaşık 100 km’lik geniş cephe
            </div>
          </CueCard>
          <CueCard visible={cSubay} t={cueProgress(props, 'Subaylar Savaşı', 0.78, 0.96)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 shadow-md">
              <div className="text-[15px] font-bold text-amber-300">Tarihî Adı</div>
              <div className="text-[24px] font-black">Subaylar Savaşı</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 24: Sathı Müdafaa Stratejisi ──────────────────────────────────────
export function BatiScene24SathiMudafaa(props: PreviewSceneProps) {
  const cArea = hasReachedCue(props, 'sathı müdafaa vardır', 0.28);
  const cNodes = hasReachedCue(props, 'yeni bir savunma hattı', 0.58);
  const pNodes = cueProgress(props, 'yeni bir savunma hattı', 0.58, 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Sathı Müdafaa Alan Savunması Stratejisi"
      eyebrow="Askerî Doktrin"
      title="Sathı Müdafaa Stratejisi"
      rightTag="Bütün Vatan Savunmadır"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="perspective-shift"
    >
      <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        {/* Hattı müdafaa */}
        <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] p-5 h-[410px] flex flex-col justify-between shadow-sm">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-red-50 border border-red-200 text-[16px] font-extrabold text-[#991B1B]">
              Eski Yaklaşım
            </span>
            <div className="text-[26px] font-black text-[#0F2544] mt-1">Hattı Müdafaa (Çizgi)</div>
          </div>
          <svg viewBox="0 0 480 210" className="w-full h-[200px]">
            <line x1="250" y1="20" x2="250" y2="190" stroke="#991B1B" strokeWidth="8" strokeLinecap="round" />
            <line x1="50" y1="105" x2="235" y2="105" stroke="#B45309" strokeWidth="5" strokeDasharray="10 6" />
            <polygon points="228,92 252,105 228,118" fill="#B45309" />
            <text x="140" y="90" textAnchor="middle" fontSize="18" fontWeight="800" fill="#78350F">Tek Nokta Kırılırsa</text>
            <text x="365" y="112" textAnchor="middle" fontSize="18" fontWeight="800" fill="#991B1B">Hat Çöker</text>
          </svg>
          <div className="text-[18px] font-bold text-slate-700">Tek çizgiye bağlı savunma kolay kırılabilir.</div>
        </div>

        {/* Sathı müdafaa */}
        <div
          className="rounded-2xl bg-[#F0FDFA] border-2 border-[#0F766E] p-5 h-[410px] flex flex-col justify-between shadow-md"
          style={{ opacity: cArea ? r2(lerp(0.4, 1, pNodes || 0.7)) : '0.35' }}
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 border border-emerald-400 text-[16px] font-extrabold text-[#064E3B]">
              Mustafa Kemal’in Emri
            </span>
            <div className="text-[26px] font-black text-[#0F2544] mt-1">Sathı Müdafaa (Alan)</div>
          </div>
          <svg viewBox="0 0 480 210" className="w-full h-[200px]">
            <rect x="140" y="20" width="310" height="170" rx="18" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" strokeDasharray="8 6" />
            {[190, 265, 340, 415].map((cx, i) => (
              <g key={cx} opacity={cNodes ? r2(clamp01(pNodes * 1.4 - i * 0.15)) : '0.35'}>
                <circle cx={cx} cy={65} r="14" fill="#0F766E" />
                <circle cx={cx - 18} cy={125} r="14" fill="#047857" />
                <circle cx={cx} cy={162} r="12" fill="#0F2544" />
              </g>
            ))}
            <text x="68" y="110" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0F766E">Her Bölgede</text>
            <text x="68" y="132" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0F766E">Direniş</text>
          </svg>
          <div className="text-[18px] font-black text-[#064E3B]">“O satıh bütün vatandır.”</div>
        </div>
      </div>
    </BatiSceneShell>
  );
}
