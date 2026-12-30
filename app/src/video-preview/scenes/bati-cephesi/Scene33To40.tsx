'use client';

import React from 'react';
import { ArrowRight, Globe2, Scale, ShieldAlert } from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { cueProgress, hasReachedCue, lerp } from '../../timeline';
import {
  ArchivalPhotoCard,
  BatiSceneShell,
  CueCard,
  r2,
  useSceneSfx,
} from './shared';

// ── SAHNE 33: Ordular İlk Hedefiniz Akdeniz ─────────────────────────────────
export function BatiScene33Izmir(props: PreviewSceneProps) {
  const cOrder = hasReachedCue(props, 'ilk hedefiniz Akdeniz’dir', 0.22);
  const c9 = hasReachedCue(props, '9 Eylül 1922', 0.50);
  const c10 = hasReachedCue(props, '10 Eylül’de Bursa', 0.66);
  const c18 = hasReachedCue(props, '18 Eylül 1922', 0.82);

  useSceneSfx(c9, props.isPlaying, 'impact', 0.14);

  return (
    <BatiSceneShell
      ariaLabel="İzmir'in Kurtuluşu 9 Eylül 1922"
      eyebrow="9 Eylül 1922"
      title="Ordular İlk Hedefiniz Akdeniz"
      rightTag="Batı Anadolu’nun Kurtuluşu"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="tracking"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="izmir-1922.jpg"
            alt="Türk Ordusunun İzmir’e Girişi (9 Eylül 1922)"
            headerBadge="İzmir · 9 Eylül 1922"
            caption="Türk süvarileri İzmir’de"
            imgHeightClass="h-[290px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-3.5 min-h-0">
          <CueCard visible={cOrder} t={cueProgress(props, 'ilk hedefiniz Akdeniz’dir', 0.22, 0.38)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 shadow-md">
              <div className="text-[22px] font-black">“Ordular, ilk hedefiniz Akdeniz’dir. İleri!”</div>
            </div>
          </CueCard>
          <CueCard visible={c9} t={cueProgress(props, '9 Eylül 1922', 0.50, 0.62)}>
            <div className="rounded-xl bg-[#ECFDF5] border border-emerald-300 px-4 py-3 text-[20px] font-black text-[#064E3B]">
              9 Eylül 1922 — İzmir kurtarıldı.
            </div>
          </CueCard>
          <CueCard visible={c10} t={cueProgress(props, '10 Eylül’de Bursa', 0.66, 0.78)}>
            <div className="rounded-xl bg-[#F0FDFA] border border-teal-300 px-4 py-3 text-[20px] font-black text-[#0F2544]">
              10 Eylül 1922 — Bursa kurtarıldı.
            </div>
          </CueCard>
          <CueCard visible={c18} t={cueProgress(props, '18 Eylül 1922', 0.82, 0.96)}>
            <div className="rounded-xl bg-[#FAF6EE] border-2 border-[#B45309] px-4 py-3 text-[20px] font-black text-[#78350F]">
              18 Eylül 1922 — Batı Anadolu tamamen temizlendi.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 34: Mudanya Ateşkes Antlaşması ────────────────────────────────────
export function BatiScene34Mudanya(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '11 Ekim 1922', 0.25);
  const cIsmet = hasReachedCue(props, 'İsmet Paşa yürüttü', 0.45);
  const cReg = hasReachedCue(props, 'Doğu Trakya, İstanbul ve Boğazlar', props.progress, 0.65);
  const cEnd = hasReachedCue(props, 'silahlı dönemi sona erdi', 0.84);

  return (
    <BatiSceneShell
      ariaLabel="Mudanya Ateşkes Antlaşması 11 Ekim 1922"
      eyebrow="11 Ekim 1922"
      title="Mudanya Ateşkes Antlaşması"
      rightTag="Silahlı Dönem Bitti"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-right"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="mudanya-konferansi.jpg"
            alt="Mudanya Ateşkes Antlaşması Görüşmeleri"
            headerBadge="Mudanya · 1922"
            caption="Mudanya Ateşkes görüşmeleri"
            imgHeightClass="h-[310px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cDate} t={cueProgress(props, '11 Ekim 1922', 0.25, 0.40)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm">
              <div className="text-[16px] font-extrabold text-[#0F766E]">11 Ekim 1922</div>
              <div className="text-[22px] font-black text-[#0F2544]">Mudanya Ateşkes Antlaşması</div>
            </div>
          </CueCard>
          <CueCard visible={cIsmet} t={cueProgress(props, 'İsmet Paşa yürüttü', 0.45, 0.60)}>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#D6CCB8] p-4 text-[19px] font-bold text-slate-900">
              TBMM adına görüşmeleri İsmet Paşa yürüttü.
            </div>
          </CueCard>
          <CueCard visible={cReg} t={cueProgress(props, 'Doğu Trakya, İstanbul ve Boğazlar', props.progress, 0.65, 0.80)}>
            <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-300 p-4 text-[19px] font-bold text-[#064E3B]">
              Doğu Trakya, İstanbul ve Boğazlar savaş yapılmadan kurtarıldı.
            </div>
          </CueCard>
          <CueCard visible={cEnd} t={cueProgress(props, 'silahlı dönemi sona erdi', 0.84, 0.98)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 text-[21px] font-black">
              Millî Mücadele’nin silahlı dönemi sona erdi.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 35: Lozan'a Giden Yol (Saltanatın Kaldırılması) ───────────────────
export function BatiScene35LozanYolu(props: PreviewSceneProps) {
  const cDual = hasReachedCue(props, 'İstanbul Hükûmetini davet etti', 0.24);
  const cAbol = hasReachedCue(props, 'saltanatı kaldırdı', 0.62);
  const cSole = hasReachedCue(props, 'tek temsilcisinin TBMM', 0.82);

  return (
    <BatiSceneShell
      ariaLabel="Saltanatın Kaldırılması 1 Kasım 1922"
      eyebrow="1 Kasım 1922"
      title="Lozan’a Giden Yol"
      rightTag="Saltanatın Kaldırılması"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="perspective-shift"
    >
      <div className="flex flex-col justify-center gap-6 h-full min-h-0 overflow-hidden">
        <div className="grid grid-cols-11 gap-4 items-center">
          <div
            className="col-span-5 rounded-2xl bg-[#FEF2F2] border-2 border-red-300 p-6 text-center shadow-sm"
            style={{ opacity: cAbol ? '0.32' : cDual ? '1' : '0.85' }}
          >
            <div className="text-[16px] font-extrabold text-[#991B1B]">
              {cAbol ? '1 Kasım 1922: Kaldırıldı' : 'Eski Temsil'}
            </div>
            <div className="text-[28px] font-black text-[#0F2544] mt-1">İstanbul Hükûmeti</div>
            <div className="text-[18px] text-slate-700 mt-1">Saltanat</div>
          </div>

          <div className="col-span-1 flex justify-center">
            <ArrowRight className="w-8 h-8 text-[#0F2544]" />
          </div>

          <div className="col-span-5 rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-6 text-center shadow-md">
            <div className="text-[16px] font-extrabold text-[#047857]">
              {cSole ? 'Tek Temsilci' : 'Millî Egemenlik'}
            </div>
            <div className="text-[28px] font-black text-[#0F2544] mt-1">TBMM Hükûmeti</div>
            <div className="text-[18px] text-slate-800 mt-1">Türk milletinin gerçek temsilcisi</div>
          </div>
        </div>

        <CueCard visible={cSole} t={cueProgress(props, 'tek temsilcisinin TBMM', 0.82, 0.98)}>
          <div className="rounded-2xl bg-[#0F2544] text-white p-5 text-center shadow-md">
            <div className="text-[22px] font-black">
              1 Kasım 1922’de saltanat kaldırıldı; Lozan’a yalnızca TBMM katıldı.
            </div>
          </div>
        </CueCard>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 36: Lozan Konferansı ──────────────────────────────────────────────
export function BatiScene36LozanKonferansi(props: PreviewSceneProps) {
  const cIsmet = hasReachedCue(props, 'İsmet Paşa başkanlık', 0.24);
  const cRed = hasReachedCue(props, 'kapitülasyonlar ve Ermeni yurdu', 0.50);
  const cPause = hasReachedCue(props, 'kesintiye uğradı', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Lozan Konferansı 1922-1923"
      eyebrow="Kasım 1922 – Şubat 1923"
      title="Lozan Konferansı"
      rightTag="Zorlu Müzakereler"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="ismet-inonu.jpg"
            alt="Lozan Türk Heyeti Başkanı İsmet Paşa"
            headerBadge="Türk Heyeti Başkanı"
            caption="Dışişleri Bakanı İsmet Paşa"
            imgHeightClass="h-[320px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cIsmet} t={cueProgress(props, 'İsmet Paşa başkanlık', 0.24, 0.40)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
              <div className="text-[22px] font-black text-[#0F2544]">Türk heyetine İsmet Paşa başkanlık etti.</div>
            </div>
          </CueCard>
          <CueCard visible={cRed} t={cueProgress(props, 'kapitülasyonlar ve Ermeni yurdu', 0.50, 0.68)}>
            <div className="rounded-2xl bg-[#FEF2F2] border-2 border-[#991B1B] p-5">
              <div className="text-[16px] font-extrabold text-[#991B1B]">Kesinlikle Taviz Yok</div>
              <div className="text-[22px] font-black text-[#0F2544] mt-1">Kapitülasyonlar ve Ermeni Yurdu</div>
            </div>
          </CueCard>
          <CueCard visible={cPause} t={cueProgress(props, 'kesintiye uğradı', 0.80, 0.96)}>
            <div className="rounded-2xl bg-[#FFFBEB] border border-amber-300 p-4 text-[19px] font-bold text-slate-900">
              Musul, Boğazlar ve borçlar nedeniyle görüşmeler Şubat 1923’te kesildi.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 37: Lozan Barış Antlaşması (İmza) ─────────────────────────────────
export function BatiScene37LozanImza(props: PreviewSceneProps) {
  const cDate = hasReachedCue(props, '24 Temmuz 1923', 0.20);
  const cIndep = hasReachedCue(props, 'bağımsızlığını uluslararası alanda', 0.52);
  const cDone = hasReachedCue(props, 'diplomatik başarıyla tamamlandı', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Lozan Barış Antlaşması 24 Temmuz 1923"
      eyebrow="24 Temmuz 1923"
      title="Lozan Barış Antlaşması"
      rightTag="Bağımsızlığın Tescili"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="lozan-imza.jpg"
            alt="Lozan Barış Antlaşması (24 Temmuz 1923)"
            headerBadge="Lozan · 1923"
            caption="24 Temmuz 1923 tarihî antlaşması"
            imgHeightClass="h-[340px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={cDate} t={cueProgress(props, '24 Temmuz 1923', 0.20, 0.36)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
              <div className="text-[16px] font-extrabold text-[#0F766E]">İsviçre · Lozan</div>
              <div className="text-[30px] font-black text-[#0F2544]">24 Temmuz 1923</div>
            </div>
          </CueCard>
          <CueCard visible={cIndep} t={cueProgress(props, 'bağımsızlığını uluslararası alanda', 0.52, 0.70)}>
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 flex items-center gap-4">
              <Globe2 className="w-10 h-10 text-[#047857] shrink-0" />
              <div className="text-[22px] font-black text-[#064E3B]">
                Yeni Türk Devleti’nin bağımsızlığı dünyaya kabul ettirildi.
              </div>
            </div>
          </CueCard>
          <CueCard visible={cDone} t={cueProgress(props, 'diplomatik başarıyla tamamlandı', 0.80, 0.96)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 text-[20px] font-extrabold">
              Askerî zaferler büyük bir diplomatik başarıyla taçlandı.
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 38: Kapitülasyonlar ve Ekonomik Bağımsızlık ───────────────────────
export function BatiScene38Kapitulasyonlar(props: PreviewSceneProps) {
  const cKap = hasReachedCue(props, 'kapitülasyonlar tamamen kaldırıldı', 0.28);
  const cDuy = hasReachedCue(props, 'Düyûn-ı Umûmiye', 0.54);
  const cEco = hasReachedCue(props, 'ekonomik bağımsızlık', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Kapitülasyonların Kaldırılması"
      eyebrow="Ekonomik Bağımsızlık"
      title="Kapitülasyonlar ve Ekonomi"
      rightTag="Lozan Kararı"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="perspective-shift"
    >
      <div className="grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-4 items-center h-full min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col gap-4 justify-center">
          <div className="rounded-2xl bg-[#FEF2F2] border-2 border-red-300 p-5" style={{ opacity: cKap ? '0.45' : '1' }}>
            <div className="flex items-center gap-2 text-[#991B1B] font-extrabold text-[17px]">
              <ShieldAlert className="w-6 h-6" /> {cKap ? 'TAMAMEN KALDIRILDI' : 'Eski Yükümlülük'}
            </div>
            <div className="text-[26px] font-black text-[#0F2544] mt-1">Kapitülasyonlar</div>
          </div>
          <div className="rounded-2xl bg-[#FEF2F2] border-2 border-red-300 p-5" style={{ opacity: cDuy ? '0.45' : '0.9' }}>
            <div className="flex items-center gap-2 text-[#991B1B] font-extrabold text-[17px]">
              <ShieldAlert className="w-6 h-6" /> {cDuy ? 'SONA ERDİ' : 'Yabancı Denetim'}
            </div>
            <div className="text-[26px] font-black text-[#0F2544] mt-1">Düyûn-ı Umûmiye</div>
          </div>
        </div>

        <div className="col-span-1 flex justify-center">
          <ArrowRight className="w-10 h-10 text-[#0F2544]" />
        </div>

        <div className="col-span-5 flex flex-col justify-center" style={{ opacity: cEco ? '1' : '0.32' }}>
          <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-7 text-center shadow-md">
            <Scale className="w-12 h-12 text-[#047857] mx-auto mb-3" />
            <div className="text-[16px] font-extrabold text-[#047857]">YENİ TÜRK DEVLETİ</div>
            <div className="text-[30px] font-black text-[#064E3B] mt-1">Ekonomik Bağımsızlık</div>
            <p className="text-[19px] text-slate-800 mt-3">
              Yabancı devletlerin ekonomik ayrıcalıkları tamamen ortadan kalktı.
            </p>
          </div>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 39: Lozan'ın Diğer Kararları ──────────────────────────────────────
export function BatiScene39LozanKararlar(props: PreviewSceneProps) {
  const c1 = hasReachedCue(props, 'azınlıklar Türk vatandaşı', 0.22);
  const c2 = hasReachedCue(props, 'Karaağaç savaş tazminatı', 0.44);
  const c3 = hasReachedCue(props, 'Boğazlar', 0.66);
  const c4 = hasReachedCue(props, 'Musul sorunu Lozan’da çözülemedi', 0.84);

  return (
    <BatiSceneShell
      ariaLabel="Lozan'ın Diğer Kararları"
      eyebrow="Siyasi ve Coğrafi Sonuçlar"
      title="Lozan’ın Diğer Kararları"
      rightTag="4 Temel Başlık"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="lozan-konferansi.jpg"
            alt="Lozan Antlaşması Batı Sınırı Haritası"
            headerBadge="Batı Sınırı · Lozan"
            caption="Meriç Nehri ve Karaağaç düzenlemesi"
            imgHeightClass="h-[310px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 grid grid-cols-2 gap-4">
          <CueCard visible={c1} t={cueProgress(props, 'azınlıklar Türk vatandaşı', 0.22, 0.36)}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 h-full">
              <div className="text-[16px] font-extrabold text-[#0F766E]">Azınlıklar</div>
              <div className="text-[19px] font-bold text-[#0F2544] mt-1">Türk vatandaşı kabul edildi.</div>
            </div>
          </CueCard>
          <CueCard visible={c2} t={cueProgress(props, 'Karaağaç savaş tazminatı', 0.44, 0.58)}>
            <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-300 p-4 h-full">
              <div className="text-[16px] font-extrabold text-[#047857]">Batı Sınırı</div>
              <div className="text-[19px] font-bold text-[#064E3B] mt-1">Meriç Nehri; Karaağaç Türkiye’ye kaldı.</div>
            </div>
          </CueCard>
          <CueCard visible={c3} t={cueProgress(props, 'Boğazlar', 0.66, 0.80)}>
            <div className="rounded-2xl bg-[#FFFBEB] border border-amber-300 p-4 h-full">
              <div className="text-[16px] font-extrabold text-[#B45309]">Boğazlar</div>
              <div className="text-[19px] font-bold text-slate-900 mt-1">Başkanı Türk olan uluslararası komisyon.</div>
            </div>
          </CueCard>
          <CueCard visible={c4} t={cueProgress(props, 'Musul sorunu Lozan’da çözülemedi', 0.84, 0.96)}>
            <div className="rounded-2xl bg-[#FEF2F2] border border-red-200 p-4 h-full">
              <div className="text-[16px] font-extrabold text-[#991B1B]">Musul</div>
              <div className="text-[19px] font-bold text-[#991B1B] mt-1">Çözülemedi; ikili görüşmelere bırakıldı.</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 40: Sevr ve Lozan Karşılaştırması ─────────────────────────────────
export function BatiScene40SevrLozan(props: PreviewSceneProps) {
  const cLozan = hasReachedCue(props, 'Lozan ise', 0.40);
  const cSum = hasReachedCue(props, 'bağımsızlığın tescili', 0.78);

  return (
    <BatiSceneShell
      ariaLabel="Sevr ve Lozan Karşılaştırması"
      eyebrow="Tarihsel Karşılaştırma"
      title="Sevr ve Lozan Karşılaştırması"
      rightTag="Dayatma → Bağımsızlık"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="perspective-shift"
    >
      <div className="flex flex-col justify-center gap-5 h-full min-h-0 overflow-hidden">
        <div className="grid grid-cols-11 gap-4 items-stretch">
          <div className="col-span-5 rounded-2xl bg-[#FEF2F2] border-2 border-red-300 p-5 flex flex-col justify-center gap-2 shadow-sm">
            <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#991B1B]">Sevr (1920)</div>
            <div className="text-[28px] font-black text-[#0F2544]">Dayatma</div>
            <ul className="space-y-2 text-[19px] font-semibold text-slate-800 mt-1">
              <li>• Bağımsızlığı yok sayıyordu</li>
              <li>• Kapitülasyonları sürdürüyordu</li>
              <li>• Toprakları parçalıyordu</li>
            </ul>
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <ArrowRight className="w-10 h-10 text-[#0F2544]" />
          </div>

          <div
            className="col-span-5 rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-5 flex flex-col justify-center gap-2 shadow-md"
            style={{ opacity: cLozan ? r2(lerp(0.65, 1, cueProgress(props, 'Lozan ise', 0.40, 0.68))) : '0.32' }}
          >
            <div className="text-[16px] font-extrabold uppercase tracking-wider text-[#047857]">Lozan (1923)</div>
            <div className="text-[28px] font-black text-[#064E3B]">Bağımsızlık</div>
            <ul className="space-y-2 text-[19px] font-semibold text-slate-800 mt-1">
              <li>• Bağımsızlığı tescil etti</li>
              <li>• Kapitülasyonları kaldırdı</li>
              <li>• Uluslararası eşitlik sağladı</li>
            </ul>
          </div>
        </div>

        <CueCard visible={cSum} t={cueProgress(props, 'bağımsızlığın tescili', 0.78, 0.96)}>
          <div className="rounded-2xl bg-[#0F2544] text-white p-4 text-center text-[22px] font-black shadow-md">
            Sevr bir dayatma, Lozan ise bağımsızlığın uluslararası tescili oldu.
          </div>
        </CueCard>
      </div>
    </BatiSceneShell>
  );
}
