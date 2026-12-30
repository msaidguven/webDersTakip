'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Shield, ShieldAlert, Users, FileText } from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import {
  AnatoliaAtlasMap,
  ArchivalPhotoCard,
  BatiSceneShell,
  BC_COLORS,
  CueCard,
  LayeredReveal,
  MapPin,
  MapRouteArc,
  r2,
  useSceneSfx,
} from './shared';

// ── SAHNE 01: Bir Ülke İşgal Altında ────────────────────────────────────────
export function BatiScene01Mondros(props: PreviewSceneProps) {
  const cDisband = hasReachedCue(props, 'Osmanlı ordusu terhis edildi', 0.22);
  const cOcc = hasReachedCue(props, 'işgaller başladı', 0.48);
  const pOcc = cueProgress(props, 'işgaller başladı', 0.48, 0.72);
  const cWest = hasReachedCue(props, 'nasıl bir direniş', 0.76);
  const pWest = cueProgress(props, 'nasıl bir direniş', 0.76, 0.96);

  useSceneSfx(cOcc, props.isPlaying, 'impact', 0.14);

  return (
    <BatiSceneShell
      ariaLabel="Mondros Sonrası Anadolu Haritası"
      eyebrow="8. Sınıf · T.C. İnkılap Tarihi"
      title="Bir Ülke İşgal Altında"
      rightTag="Mondros Sonrası"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={34.5} centerLat={39.0} zoom={lerp(4.4, 5.1, pWest)}>
            <MapPin lon={27.14} lat={38.42} centerLon={34.5} centerLat={39.0} zoom={lerp(4.4, 5.1, pWest)} label="İzmir" t={cOcc ? pOcc : 0} color={BC_COLORS.crimson} pulse={cWest} anchor="start" dyLabel={-22} />
            <MapPin lon={35.32} lat={37.0} centerLon={34.5} centerLat={39.0} zoom={lerp(4.4, 5.1, pWest)} label="Çukurova" t={cOcc ? clamp01(pOcc * 1.2 - 0.15) : 0} color={BC_COLORS.amber} dyLabel={28} />
            <MapPin lon={28.98} lat={41.01} centerLon={34.5} centerLat={39.0} zoom={lerp(4.4, 5.1, pWest)} label="İstanbul" t={cOcc ? clamp01(pOcc * 1.2 - 0.25) : 0} color={BC_COLORS.navy} dyLabel={-24} />
            <MapPin lon={32.85} lat={39.93} centerLon={34.5} centerLat={39.0} zoom={lerp(4.4, 5.1, pWest)} label="Ankara" t={1} color={BC_COLORS.teal} dyLabel={-24} />
            <MapPin lon={43.1} lat={40.6} centerLon={34.5} centerLat={39.0} zoom={lerp(4.4, 5.1, pWest)} label="Doğu Anadolu" t={cOcc ? clamp01(pOcc * 1.2 - 0.35) : 0} color={BC_COLORS.amber} anchor="end" dyLabel={-22} />
            {cWest && (
              <MapRouteArc
                from={[27.14, 38.42]}
                to={[30.5, 39.4]}
                centerLon={34.5}
                centerLat={39.0}
                zoom={lerp(4.4, 5.1, pWest)}
                t={pWest}
                color={BC_COLORS.crimson}
                strokeWidth={5}
                arcLift={-18}
              />
            )}
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#991B1B]">
              1918 – 1919
            </div>
            <div className="text-[24px] font-black text-[#0F2544] mt-1 leading-tight">
              Mondros Sonrası Tablo
            </div>
            <p className="text-[18px] text-slate-700 mt-2 leading-snug">
              Anadolu’nun dört bir yanında işgal baskısı başladı.
            </p>
          </div>

          <CueCard visible={cDisband} t={cueProgress(props, 'Osmanlı ordusu terhis edildi', 0.22, 0.42)}>
            <div className="rounded-2xl bg-[#FEF2F2] border border-red-200 p-4 flex items-center gap-3">
              <ShieldAlert className="w-7 h-7 text-[#991B1B] shrink-0" />
              <div className="text-[18px] font-bold text-slate-900">Osmanlı ordusu terhis edildi</div>
            </div>
          </CueCard>

          <CueCard visible={cWest} t={pWest}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 shadow-sm">
              <div className="text-[15px] font-bold uppercase tracking-wider text-amber-300">Soru</div>
              <div className="text-[20px] font-extrabold mt-1 leading-snug">
                Bu işgallere karşı nasıl bir direniş doğacaktı?
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 02: Kuvâ-yı Millîye Direnişi ──────────────────────────────────────
export function BatiScene02KuvayiMilliye(props: PreviewSceneProps) {
  const cRegions = hasReachedCue(props, 'farklı bölgelerinde', 0.28);
  const pRegions = cueProgress(props, 'farklı bölgelerinde', 0.28, 0.52);
  const cNoCenter = hasReachedCue(props, 'tek bir merkezden', 0.56);
  const pNoCenter = cueProgress(props, 'tek bir merkezden', 0.56, 0.76);
  const cLimit = hasReachedCue(props, 'zorlaştırıyordu', 0.80);
  const pLimit = cueProgress(props, 'zorlaştırıyordu', 0.80, 0.96);

  return (
    <BatiSceneShell
      ariaLabel="Kuvâ-yı Millîye Bölgesel Direnişi"
      eyebrow="İlk Direniş"
      title="Kuvâ-yı Millîye Direnişi"
      rightTag="Bölgesel Mücadele"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="dogu-ve-guney-cepheleri/kuvay-i-milliye.webp"
            alt="Kuvâ-yı Millîye direniş birlikleri"
            headerBadge="Arşiv Fotoğrafı"
            caption="Halkın kurduğu bölgesel direniş birlikleri"
            imgHeightClass="h-[320px]"
            zoomT={props.progress}
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="relative h-[220px] rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] overflow-hidden shrink-0">
            <AnatoliaAtlasMap centerLon={30.2} centerLat={38.8} zoom={5.4}>
              <MapPin lon={27.5} lat={39.6} centerLon={30.2} centerLat={38.8} zoom={5.4} label="Balıkesir" t={1} color={BC_COLORS.teal} dyLabel={-22} />
              <MapPin lon={27.84} lat={37.84} centerLon={30.2} centerLat={38.8} zoom={5.4} label="Aydın" t={cRegions ? pRegions : 0} color={BC_COLORS.teal} dyLabel={26} />
              <MapPin lon={29.98} lat={39.42} centerLon={30.2} centerLat={38.8} zoom={5.4} label="Kütahya" t={cRegions ? clamp01(pRegions * 1.2 - 0.15) : 0} color={BC_COLORS.teal} dyLabel={-22} />
              <MapPin lon={32.85} lat={39.93} centerLon={30.2} centerLat={38.8} zoom={5.4} label="Ankara" t={cNoCenter ? pNoCenter : 0} color={BC_COLORS.navy} anchor="end" dyLabel={-22} />
              {cNoCenter && (
                <>
                  <MapRouteArc from={[27.5, 39.6]} to={[32.85, 39.93]} centerLon={30.2} centerLat={38.8} zoom={5.4} t={pNoCenter} color={BC_COLORS.crimson} strokeWidth={3} dashed arcLift={-22} />
                  <MapRouteArc from={[27.84, 37.84]} to={[32.85, 39.93]} centerLon={30.2} centerLat={38.8} zoom={5.4} t={pNoCenter} color={BC_COLORS.crimson} strokeWidth={3} dashed arcLift={20} />
                </>
              )}
            </AnatoliaAtlasMap>
          </div>

          <div className="grid grid-cols-2 gap-4 shrink-0">
            <CueCard visible={cNoCenter} t={pNoCenter}>
              <div className="rounded-2xl bg-white border border-amber-300 p-4 shadow-sm h-full">
                <div className="flex items-center gap-2 text-[#B45309] font-extrabold text-[18px]">
                  <Users className="w-6 h-6" /> Merkezî Bağı Yok
                </div>
                <p className="text-[18px] text-slate-700 mt-1">Her bölge kendi imkânlarıyla savaşıyordu.</p>
              </div>
            </CueCard>
            <CueCard visible={cLimit} t={pLimit}>
              <div className="rounded-2xl bg-[#FEF2F2] border border-red-200 p-4 shadow-sm h-full">
                <div className="flex items-center gap-2 text-[#991B1B] font-extrabold text-[18px]">
                  <ShieldAlert className="w-6 h-6" /> Önemli Sınırlılık
                </div>
                <p className="text-[18px] text-slate-800 mt-1">Düzenli düşman ordusunu durdurmak zordu.</p>
              </div>
            </CueCard>
          </div>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 03: Neden Düzenli Orduya İhtiyaç Duyuldu? ─────────────────────────
export function BatiScene03DuzenliOrdu(props: PreviewSceneProps) {
  const cNoCmd = hasReachedCue(props, 'ortak komuta', 0.24);
  const cBmm = hasReachedCue(props, 'Büyük Millet Meclisi', 0.44);
  const cRegular = hasReachedCue(props, 'düzenli ordu dönemi', 0.62);
  const pRegular = cueProgress(props, 'düzenli ordu dönemi', 0.62, 0.82);
  const cLinks = hasReachedCue(props, 'ortak emirlerle', 0.84);
  const pLinks = cueProgress(props, 'ortak emirlerle', 0.84, 0.98);

  useSceneSfx(cRegular, props.isPlaying, 'pop', 0.16);

  return (
    <BatiSceneShell
      ariaLabel="Düzensiz ve Düzenli Ordu Karşılaştırması"
      eyebrow="Askerî Dönüşüm"
      title="Düzenli Orduya Geçiş"
      rightTag="Karşılaştırma"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="perspective-shift"
    >
      <div className="grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-4 items-center h-full min-h-0 overflow-hidden">
        {/* Before */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-[#D6CCB8] p-5 h-[430px] flex flex-col justify-between shadow-sm overflow-hidden">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-[16px] font-extrabold text-amber-900">
              Önce: Kuvâ-yı Millîye
            </span>
            <div className="text-[24px] font-black text-[#0F2544] mt-2">Dağınık Birlikler</div>
          </div>
          <svg viewBox="0 0 420 220" className="w-full h-[210px]">
            <circle cx="80" cy="60" r="26" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            <circle cx="290" cy="52" r="26" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            <circle cx="150" cy="165" r="26" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            <circle cx="340" cy="155" r="26" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            <text x="80" y="66" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350F">B1</text>
            <text x="290" y="58" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350F">B2</text>
            <text x="150" y="171" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350F">B3</text>
            <text x="340" y="161" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350F">B4</text>
            <line x1="108" y1="60" x2="262" y2="54" stroke="#991B1B" strokeWidth="2.5" strokeDasharray="7 7" opacity={cNoCmd ? '0.85' : '0.25'} />
            <line x1="94" y1="84" x2="136" y2="141" stroke="#991B1B" strokeWidth="2.5" strokeDasharray="7 7" opacity={cNoCmd ? '0.85' : '0.25'} />
            <line x1="176" y1="162" x2="312" y2="156" stroke="#991B1B" strokeWidth="2.5" strokeDasharray="7 7" opacity={cNoCmd ? '0.85' : '0.25'} />
          </svg>
          <div className="rounded-xl bg-[#FEF2F2] border border-red-200 px-4 py-2.5 text-[18px] font-bold text-[#991B1B]">
            Ortak komuta ve disiplin eksikti
          </div>
        </div>

        {/* Arrow */}
        <div className="col-span-1 flex flex-col items-center justify-center gap-2">
          <div className="w-14 h-14 rounded-full bg-[#0F2544] text-white flex items-center justify-center shadow-md">
            <ArrowRight className="w-8 h-8" />
          </div>
        </div>

        {/* After (preview opacity 0.30 until cue per before-after rule) */}
        <div
          className="col-span-5 rounded-2xl bg-white border-2 border-[#0F766E] p-5 h-[430px] flex flex-col justify-between shadow-sm overflow-hidden"
          style={{ opacity: cBmm ? r2(lerp(0.35, 1, cRegular ? pRegular : 0.45)) : '0.30' }}
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-teal-50 border border-teal-300 text-[16px] font-extrabold text-teal-900">
              Sonra: Düzenli Ordu
            </span>
            <div className="text-[24px] font-black text-[#0F2544] mt-2">Merkezî Komuta</div>
          </div>
          <svg viewBox="0 0 420 220" className="w-full h-[210px]">
            <rect x="145" y="16" width="130" height="44" rx="12" fill="#0F2544" />
            <text x="210" y="45" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFFFFF">TBMM</text>
            {[60, 160, 260, 360].map((cx, i) => (
              <g key={cx}>
                <line
                  x1="210"
                  y1="60"
                  x2={cx}
                  y2="132"
                  stroke="#0F766E"
                  strokeWidth="3.5"
                  strokeDasharray="180"
                  strokeDashoffset={cLinks ? r2(180 * (1 - pLinks)) : cRegular ? '60' : '180'}
                />
                <rect x={cx - 34} y="132" width="68" height="48" rx="10" fill="#ECFDF5" stroke="#0F766E" strokeWidth="3" />
                <text x={cx} y="162" textAnchor="middle" fontSize="17" fontWeight="800" fill="#064E3B">
                  Birlik {i + 1}
                </text>
              </g>
            ))}
          </svg>
          <div className="rounded-xl bg-[#ECFDF5] border border-emerald-300 px-4 py-2.5 text-[18px] font-bold text-[#047857]">
            Ortak emir ve askerî disiplin sağlandı
          </div>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 04: Gediz Taarruzu ve Cephelerin Ayrılması ────────────────────────
export function BatiScene04Gediz(props: PreviewSceneProps) {
  const cAli = hasReachedCue(props, 'Ali Fuat Paşa', 0.28);
  const cSplit = hasReachedCue(props, 'Cephe ikiye ayrıldı', 0.50);
  const pSplit = cueProgress(props, 'Cephe ikiye ayrıldı', 0.50, 0.68);
  const cIsmet = hasReachedCue(props, 'İsmet Bey', 0.72);
  const cRefet = hasReachedCue(props, 'Refet Bey', 0.86);

  return (
    <BatiSceneShell
      ariaLabel="Gediz Taarruzu ve Cephelerin Ayrılması"
      eyebrow="Ekim 1920"
      title="Gediz Taarruzu ve Cepheler"
      rightTag="Yeniden Düzenleme"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={29.8} centerLat={38.6} zoom={5.6}>
            <MapPin lon={29.39} lat={38.99} centerLon={29.8} centerLat={38.6} zoom={5.6} label="Gediz" t={1} color={BC_COLORS.crimson} pulse />
            {cSplit && (
              <MapRouteArc
                from={[27.2, 38.7]}
                to={[32.8, 38.7]}
                centerLon={29.8}
                centerLat={38.6}
                zoom={5.6}
                t={pSplit}
                color={BC_COLORS.navy}
                strokeWidth={5}
                dashed
                arcLift={0}
              />
            )}
            <MapPin lon={30.0} lat={39.9} centerLon={29.8} centerLat={38.6} zoom={5.6} label="Batı Cephesi" t={cIsmet ? 1 : 0} color={BC_COLORS.teal} dyLabel={-22} />
            <MapPin lon={30.5} lat={37.6} centerLon={29.8} centerLat={38.6} zoom={5.6} label="Güney Cephesi" t={cRefet ? 1 : 0} color={BC_COLORS.amber} dyLabel={24} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#991B1B]">Ekim 1920</div>
            <div className="text-[22px] font-black text-[#0F2544] mt-1">Gediz Taarruzu Başarısız Oldu</div>
          </div>
          <CueCard visible={cAli} t={cueProgress(props, 'Ali Fuat Paşa', 0.28, 0.44)}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 text-[18px] font-bold text-slate-900">
              Ali Fuat Paşa Batı Cephesi görevinden alındı.
            </div>
          </CueCard>
          <CueCard visible={cIsmet} t={cueProgress(props, 'İsmet Bey', 0.72, 0.84)}>
            <div className="rounded-2xl bg-[#F0FDFA] border border-teal-300 p-4 flex items-center gap-3">
              <Shield className="w-7 h-7 text-[#0F766E] shrink-0" />
              <div>
                <div className="text-[15px] font-bold text-[#0F766E]">Batı Cephesi Komutanı</div>
                <div className="text-[21px] font-black text-[#0F2544]">İsmet Bey</div>
              </div>
            </div>
          </CueCard>
          <CueCard visible={cRefet} t={cueProgress(props, 'Refet Bey', 0.86, 0.98)}>
            <div className="rounded-2xl bg-[#FFFBEB] border border-amber-300 p-4 flex items-center gap-3">
              <Shield className="w-7 h-7 text-[#B45309] shrink-0" />
              <div>
                <div className="text-[15px] font-bold text-[#B45309]">Güney Cephesi Komutanı</div>
                <div className="text-[21px] font-black text-[#0F2544]">Refet Bey</div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 05: Düzenli Orduya Karşı Ayaklanmalar ─────────────────────────────
export function BatiScene05Ayaklanmalar(props: PreviewSceneProps) {
  const cEthem = hasReachedCue(props, 'Çerkez Ethem', 0.28);
  const cDemirci = hasReachedCue(props, 'Demirci Mehmet Efe', 0.44);
  const cSuppress = hasReachedCue(props, 'isyanları bastırdı', 0.68);
  const cAuth = hasReachedCue(props, 'otorite güçlendi', 0.86);

  return (
    <BatiSceneShell
      ariaLabel="Düzenli Orduya Karşı Ayaklanmalar"
      eyebrow="İç Güvenlik"
      title="Düzenli Orduya Direniş"
      rightTag="Merkezî Otorite"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="flex flex-col justify-center gap-6 h-full min-h-0 overflow-hidden">
        <div className="grid grid-cols-3 gap-5 items-stretch">
          <div className="rounded-2xl bg-[#0F2544] text-white p-6 shadow-md flex flex-col justify-center items-center text-center">
            <Shield className="w-11 h-11 text-amber-300 mb-3" />
            <div className="text-[24px] font-black">TBMM Düzenli Ordu</div>
            <div className="text-[18px] text-slate-200 mt-1">Tek merkezî komuta</div>
          </div>

          <CueCard visible={cEthem} t={cueProgress(props, 'Çerkez Ethem', 0.28, 0.42)}>
            <div className={`rounded-2xl p-6 border-2 h-full flex flex-col justify-center text-center shadow-sm ${cSuppress ? 'bg-[#ECFDF5] border-emerald-400' : 'bg-[#FEF2F2] border-red-300'}`}>
              <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#991B1B]">
                {cSuppress ? 'Bastırıldı' : 'Ayaklanma'}
              </div>
              <div className="text-[24px] font-black text-[#0F2544] mt-1">Çerkez Ethem</div>
              <div className="text-[18px] text-slate-700 mt-2">Düzenli orduya katılmayı reddetti</div>
            </div>
          </CueCard>

          <CueCard visible={cDemirci} t={cueProgress(props, 'Demirci Mehmet Efe', 0.44, 0.60)}>
            <div className={`rounded-2xl p-6 border-2 h-full flex flex-col justify-center text-center shadow-sm ${cSuppress ? 'bg-[#ECFDF5] border-emerald-400' : 'bg-[#FEF2F2] border-red-300'}`}>
              <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#991B1B]">
                {cSuppress ? 'Bastırıldı' : 'Ayaklanma'}
              </div>
              <div className="text-[24px] font-black text-[#0F2544] mt-1">Demirci Mehmet Efe</div>
              <div className="text-[18px] text-slate-700 mt-2">Merkezî emre direndi</div>
            </div>
          </CueCard>
        </div>

        <CueCard visible={cAuth} t={cueProgress(props, 'otorite güçlendi', 0.86, 0.98)}>
          <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 flex items-center justify-center gap-4 shadow-sm">
            <CheckCircle2 className="w-8 h-8 text-[#047857] shrink-0" />
            <div className="text-[22px] font-black text-[#064E3B]">
              İsyanlar bastırıldı, TBMM’nin merkezî askerî otoritesi güçlendi.
            </div>
          </div>
        </CueCard>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 06: I. İnönü Zaferi ───────────────────────────────────────────────
export function BatiScene06BirinciInonu(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '6 Ocak 1921', 0.25);
  const cLine = hasReachedCue(props, 'İnönü mevzilerine', 0.48);
  const cPush = hasReachedCue(props, 'geri püskürttü', 0.70);
  const pPush = cueProgress(props, 'geri püskürttü', 0.70, 0.88);
  const cWin = hasReachedCue(props, 'ilk askerî zaferiydi', 0.88);

  useSceneSfx(cPush, props.isPlaying, 'impact', 0.16);

  return (
    <BatiSceneShell
      ariaLabel="I. İnönü Muharebesi Haritası"
      eyebrow="6 – 10 Ocak 1921"
      title="I. İnönü Zaferi"
      rightTag="İlk Düzenli Ordu Zaferi"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={30.4} centerLat={39.7} zoom={6.0}>
            <MapPin lon={29.06} lat={40.18} centerLon={30.4} centerLat={39.7} zoom={6.0} label="Bursa (Yunan)" t={1} color={BC_COLORS.crimson} anchor="start" dyLabel={-22} />
            <MapPin lon={30.14} lat={39.81} centerLon={30.4} centerLat={39.7} zoom={6.0} label="İnönü" t={cLine ? 1 : 0.4} color={BC_COLORS.teal} pulse={cLine} dyLabel={28} />
            <MapPin lon={32.85} lat={39.93} centerLon={30.4} centerLat={39.7} zoom={6.0} label="Ankara (TBMM)" t={1} color={BC_COLORS.navy} anchor="end" dyLabel={-22} />
            <MapRouteArc from={[29.06, 40.18]} to={[30.14, 39.81]} centerLon={30.4} centerLat={39.7} zoom={6.0} t={cDate ? 1 : 0.35} color={BC_COLORS.crimson} strokeWidth={5} arcLift={-18} />
            {cPush && (
              <MapRouteArc from={[30.14, 39.81]} to={[29.15, 40.05]} centerLon={30.4} centerLat={39.7} zoom={6.0} t={pPush} color={BC_COLORS.teal} strokeWidth={6} arcLift={24} />
            )}
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#991B1B]">Yunan Hedefi</div>
            <div className="text-[22px] font-black text-[#0F2544] mt-1">Ankara ve TBMM</div>
          </div>
          <CueCard visible={cDate} t={cueProgress(props, '6 Ocak 1921', 0.25, 0.42)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-4 text-[18px] font-bold text-slate-900">
              6 Ocak 1921’de Yunan ilerleyişi başladı.
            </div>
          </CueCard>
          <CueCard visible={cWin} t={cueProgress(props, 'ilk askerî zaferiydi', 0.88, 0.99)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-4 shadow-sm">
              <div className="text-[16px] font-extrabold text-[#047857]">10 Ocak 1921</div>
              <div className="text-[21px] font-black text-[#064E3B] mt-0.5">Düzenli ordunun ilk zaferi!</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 07: İsmet Bey Generalliğe Yükseliyor ──────────────────────────────
export function BatiScene07IsmetPasa(props: PreviewSceneProps) {
  const cRank = hasReachedCue(props, 'generalliğe yükseltildi', 0.48);
  const cImpact = hasReachedCue(props, 'başarının önemini', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="İsmet Bey Generalliğe Yükseliyor"
      eyebrow="I. İnönü’nün İlk Sonucu"
      title="İsmet Bey Generalliğe Yükseliyor"
      rightTag="Komuta Başarısı"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="ismet-inonu.jpg"
            alt="İsmet İnönü (Millî Mücadele Dönemi)"
            headerBadge="Batı Cephesi Komutanı"
            caption="İsmet Bey (İnönü)"
            imgHeightClass="h-[340px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-5 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-6 shadow-sm">
            <div className="text-[16px] font-extrabold text-[#0F766E]">I. İnönü Zaferi Sonrası</div>
            <div className="text-[30px] font-black text-[#0F2544] mt-1">Albay İsmet Bey → General</div>
          </div>
          <CueCard visible={cRank} t={cueProgress(props, 'generalliğe yükseltildi', 0.48, 0.68)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 flex items-center gap-4 shadow-sm">
              <CheckCircle2 className="w-9 h-9 text-[#047857] shrink-0" />
              <div className="text-[21px] font-bold text-[#064E3B]">
                Zaferdeki başarısı takdir edildi, rütbesi generalliğe yükseltildi.
              </div>
            </div>
          </CueCard>
          <CueCard visible={cImpact} t={cueProgress(props, 'başarının önemini', 0.78, 0.96)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-5 text-[20px] font-semibold text-slate-800">
              Düzenli ordunun kazandığı güven, cephede ve Mecliste büyük moral oluşturdu.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 08: Teşkilat-ı Esasiye Kanunu ─────────────────────────────────────
export function BatiScene08TeskilatEsasiye(props: PreviewSceneProps) {
  const cDoc = hasReachedCue(props, 'Teşkilat-ı Esasiye', 0.30);
  const cSov = hasReachedCue(props, 'egemenliğin kayıtsız şartsız', 0.56);
  const cPow = hasReachedCue(props, 'güçler birliği', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Teşkilat-ı Esasiye Kanunu 1921"
      eyebrow="20 Ocak 1921"
      title="Teşkilat-ı Esasiye Kanunu"
      rightTag="İlk Anayasa"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <LayeredReveal revealProgress={cDoc ? 1 : 0.85} revealMode="wipe-up" depth={-0.3} progress={props.progress}>
            <ArchivalPhotoCard
              file="dogu-ve-guney-cepheleri/bmm-binasi.webp"
              alt="I. TBMM Binası (Teşkilat-ı Esasiye Kanunu’nun kabul edildiği bina)"
              headerBadge="I. TBMM · 1921"
              caption="İlk anayasanın kabul edildiği Meclis binası"
              imgHeightClass="h-[340px]"
              zoomT={props.progress}
            />
          </LayeredReveal>
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm flex items-center gap-4">
            <FileText className="w-10 h-10 text-[#991B1B] shrink-0" />
            <div>
              <div className="text-[16px] font-extrabold text-[#991B1B]">20 Ocak 1921</div>
              <div className="text-[24px] font-black text-[#0F2544]">Anayasal Temel Atıldı</div>
            </div>
          </div>
          <CueCard visible={cSov} t={cueProgress(props, 'egemenliğin kayıtsız şartsız', 0.56, 0.74)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-5 shadow-md">
              <div className="text-[15px] font-bold uppercase tracking-wider text-amber-300">1. Temel İlke</div>
              <div className="text-[24px] font-black mt-1">Egemenlik Kayıtsız Şartsız Milletindir</div>
            </div>
          </CueCard>
          <CueCard visible={cPow} t={cueProgress(props, 'güçler birliği', 0.80, 0.96)}>
            <div className="rounded-2xl bg-[#F0FDFA] border-2 border-[#0F766E] p-5 shadow-sm">
              <div className="text-[15px] font-extrabold uppercase tracking-wider text-[#0F766E]">2. Yönetim İlkesi</div>
              <div className="text-[22px] font-black text-[#0F2544] mt-1">Güçler Birliği (Yasama ve Yürütme TBMM’de)</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}
