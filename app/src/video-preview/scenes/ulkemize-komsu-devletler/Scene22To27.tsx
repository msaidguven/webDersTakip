'use client';

import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Globe,
  HelpCircle,
  Landmark,
  Sparkles,
  Users,
} from 'lucide-react';
import { StagePointerCursor, VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueCard,
  MapBorderLine,
  MapPin,
  NeighborAtlasMap,
  PhotoFrame,
  ThinkTimerPill,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 22 — BİLGİLERİ KAYDET: ÜLKE BİLGİ DEFTERİ */
export function UkdScene22RecordCountryFacts(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const tableT = easeOutCubic(cueProgress(props, 'dağınık bırakmayız', 0.05, 0.22, 0.7));
  const countryT = easeOutCubic(cueProgress(props, 'Ülke adını', 0.24, 0.42, 0.7));
  const capitalT = easeOutCubic(cueProgress(props, 'Başkentini', 0.43, 0.60, 0.7));
  const currencyT = easeOutCubic(cueProgress(props, 'Para birimini', 0.61, 0.78, 0.7));
  const sourceT = easeOutCubic(cueProgress(props, 'hangi kaynaklardan aldığımızı', 0.79, 0.96, 0.7));

  useSceneSfx(sourceT > 0.2, props.isPlaying, 'correct', 0.14);

  const rows = [
    { country: 'Bulgaristan', capital: 'Sofya', currency: 'Leva' },
    { country: 'Yunanistan', capital: 'Atina', currency: 'Avro' },
    { country: 'Gürcistan', capital: 'Tiflis', currency: 'Lari' },
    { country: 'İran', capital: 'Tahran', currency: 'Riyal' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ülke Bilgilerini Düzenle" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Bilgiyi Düzenli Kaydet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ülke Bilgi Defteri ve Kaynakça Kaydı"
      eyebrow="Bilgi Kaydı • SB.5.2.4.ç"
      title="Ülke Bilgilerini Düzenle"
      rightTag="Bilgiyi Kaydet"
      caption={sourceT > 0.2 ? 'Doğrulanan bilgiler düzenli bir tabloya kaydedilir ve kaynaklar mutlaka yazılır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-3.5 min-h-0">
        <div
          className="rounded-2xl bg-white border border-[#D6CCB8] shadow-sm overflow-hidden"
          style={{ opacity: r2(lerp(0.85, 1, tableT)) }}
        >
          <div className="px-5 py-3 bg-teal-50 border-b border-teal-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[16px] font-black text-teal-950">
              <ClipboardList className="w-5 h-5 text-teal-700" />
              Komşu Ülkeler Bilgi Tablosu
            </div>
            <span className="text-[12px] font-extrabold text-teal-800 uppercase tracking-wider">Örnek Kayıt</span>
          </div>

          <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200 px-5 py-2.5 text-[13px] font-extrabold text-slate-600 uppercase tracking-wider">
            <div>Ülke Adı</div>
            <div>Başkent</div>
            <div>Para Birimi</div>
          </div>

          <div className="divide-y divide-slate-100">
            {rows.map((r) => (
              <div key={r.country} className="grid grid-cols-3 px-5 py-2.5 text-[16px] font-bold">
                <div className="text-slate-900" style={{ opacity: r2(countryT) }}>
                  {countryT > 0.08 ? r.country : '—'}
                </div>
                <div className="text-slate-800" style={{ opacity: r2(capitalT) }}>
                  {capitalT > 0.08 ? r.capital : '—'}
                </div>
                <div className="text-teal-800 font-black" style={{ opacity: r2(currencyT) }}>
                  {currencyT > 0.08 ? r.currency : '—'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <CueCard visible={sourceT > 0.08} t={sourceT}>
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-center justify-between px-5">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-amber-700 shrink-0" />
              <span className="text-[15px] font-black text-amber-950">Kaynakça:</span>
              <span className="text-[14px] font-semibold text-amber-900">
                MEB 5. Sınıf Sosyal Bilgiler Ders Kitabı, Dünya Atlası, T.C. Dışişleri Bakanlığı
              </span>
            </div>
          </div>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 23 — KONU ÖZETİ */
export function UkdScene23Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const eightT = easeOutCubic(cueProgress(props, 'sekiz kara sınır komşusu', 0.04, 0.22, 0.7));
  const lenT = easeOutCubic(cueProgress(props, 'En uzun kara sınırımız Suriye', 0.23, 0.40, 0.7));
  const edirneT = easeOutCubic(cueProgress(props, "Edirne'nin Bulgaristan", 0.41, 0.54, 0.6));
  const hakT = easeOutCubic(cueProgress(props, "Hakkâri'nin İran", 0.55, 0.68, 0.6));
  const igdirT = easeOutCubic(cueProgress(props, "Iğdır'ın Ermenistan", 0.69, 0.82, 0.6));
  const resT = easeOutCubic(cueProgress(props, 'doğrular ve kaydederiz', 0.83, 0.97, 0.7));

  const cLon = 35.6;
  const cLat = 39.2;
  const zoom = 3.75;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Konu Özeti" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Araştır • Doğrula • Kaydet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ülkemize Komşu Devletler Konu Özeti"
      eyebrow="Bütüncül Özet"
      title="Öğrendiklerimizi Toparlayalım"
      rightTag="Araştır • Doğrula • Kaydet"
      caption={resT > 0.2 ? 'Sekiz komşumuzu tanıdık; güvenilir kaynaklarla doğrulayıp kaydetmeyi öğrendik' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapPin lon={34.0} lat={39.3} centerLon={cLon} centerLat={cLat} zoom={zoom} label="TÜRKİYE" t={1} color="#0F766E" />
            <MapPin lon={25.3} lat={42.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bulgaristan" t={eightT} color="#0F766E" />
            <MapPin lon={23.9} lat={40.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Yunanistan" t={eightT} color="#0284C7" dyLabel={20} />
            <MapPin lon={43.6} lat={42.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Gürcistan" t={eightT} color="#991B1B" />
            <MapPin lon={44.7} lat={40.3} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Ermenistan" t={eightT} color="#7C3AED" anchor="start" dxLabel={6} />
            <MapPin lon={45.4} lat={39.2} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Nahçıvan" t={Math.max(eightT, lenT)} color="#B45309" anchor="start" dxLabel={6} dyLabel={16} />
            <MapPin lon={46.5} lat={37.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İran" t={eightT} color="#0F766E" anchor="start" dxLabel={6} />
            <MapPin lon={43.5} lat={35.6} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Irak" t={eightT} color="#991B1B" dyLabel={20} />
            <MapPin lon={38.8} lat={35.4} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Suriye" t={Math.max(eightT, lenT)} color="#DC2626" dyLabel={20} />
          </NeighborAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-2.5 min-h-0">
          <div className="p-3 rounded-2xl bg-white border border-teal-200 shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">8 Kara Komşumuz</div>
            <div className="text-[13px] font-bold text-slate-800 mt-0.5 leading-snug">
              Bulgaristan, Yunanistan, Gürcistan, Ermenistan, Nahçıvan, İran, Irak, Suriye
            </div>
          </div>

          <CueCard visible={lenT > 0.08} t={lenT}>
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Sınır Uzunlukları</div>
              <div className="text-[14px] font-black text-slate-900 mt-0.5">
                En uzun: Suriye • En kısa: Nahçıvan
              </div>
            </div>
          </CueCard>

          <CueCard visible={edirneT > 0.08} t={edirneT}>
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm space-y-1">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Çok Komşulu İller</div>
              <div className="text-[13px] font-bold text-slate-900">• Edirne: Bulgaristan ve Yunanistan</div>
              <div className="text-[13px] font-bold text-slate-900" style={{ opacity: r2(hakT) }}>• Hakkâri: İran ve Irak</div>
              <div className="text-[13px] font-bold text-slate-900" style={{ opacity: r2(igdirT) }}>• Iğdır: Ermenistan, Nahçıvan, İran</div>
            </div>
          </CueCard>

          <CueCard visible={resT > 0.08} t={resT}>
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm">
              <div className="text-[13px] font-black text-emerald-950">
                Araştırma Akışı: Kaynak Seç → Karşılaştır → Doğrula → Kaydet
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 24 — ÇÖZÜMLÜ KONTROL: KOMŞUYU BUL */
export function UkdScene24CheckNeighbor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const qT = easeOutCubic(cueProgress(props, 'hangi komşu ülke bulunur?', 0.05, 0.35, 0.7));
  const remSec = Math.ceil(cueRemainingSec(props, 'Bulgaristan yer alır', 0.68));
  const isThinking = hasReachedCue(props, 'kuzeybatı yönünü bul', 0.42) && !hasReachedCue(props, 'Bulgaristan yer alır', 0.75);
  const locRevealed = hasReachedCue(props, 'Bulgaristan yer alır', 0.75);
  const ansRevealed = hasReachedCue(props, 'Doğru cevap Bulgaristan', 0.86);

  useSceneSfx(ansRevealed, props.isPlaying, 'correct', 0.16);

  const cLon = 28.5;
  const cLat = 41.2;
  const zoom = lerp(4.2, 5.1, locRevealed ? 1 : 0);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Soru 1: Kuzeybatı Komşumuz" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Kuzeybatıdaki Komşumuz?</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Haritada Kuzeybatı Komşumuzu Bulma Sorusu"
      eyebrow="Çözümlü Kontrol • Soru 1"
      title="Haritada Komşuyu Bul"
      rightTag="Yön Sorusu"
      caption={ansRevealed ? 'Doğru cevap: Türkiye’nin kuzeybatısında Bulgaristan yer alır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-3 min-h-0">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0 overflow-hidden items-stretch">
          <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
              <MapPin lon={30.0} lat={40.2} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Türkiye" t={1} color="#0F766E" />
              <MapBorderLine from={[28.5, 41.0]} to={[25.6, 42.4]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={qT} color="#B45309" strokeWidth={4} dashed />
              {locRevealed && (
                <MapPin lon={25.4} lat={42.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Bulgaristan" t={1} color="#059669" pulse />
              )}
            </NeighborAtlasMap>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
            <div className="p-4 rounded-2xl bg-white border border-amber-300 shadow-sm">
              <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-amber-800">
                <HelpCircle className="w-4 h-4" />
                Soru 1
              </div>
              <div className="text-[20px] font-black text-slate-900 mt-1">
                Türkiye’nin kuzeybatısında hangi komşu ülke bulunur?
              </div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1.5">
                İpucu: Önce haritada Türkiye’nin kuzeybatı yönünü bul.
              </div>
            </div>

            {ansRevealed && (
              <CueCard visible={ansRevealed} t={1}>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-400 shadow-sm flex items-center gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-wider text-emerald-800">Doğru Cevap</div>
                    <div className="text-[22px] font-black text-emerald-950">Bulgaristan</div>
                  </div>
                </div>
              </CueCard>
            )}
          </div>
        </div>

        <div className="h-[46px] flex items-center justify-center shrink-0">
          {isThinking && (
            <ThinkTimerPill label="Düşünme Süresi" value={Math.max(1, remSec)} progress={1 - remSec / 4} />
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 25 — ÇÖZÜMLÜ KONTROL: EN KISA SINIR */
export function UkdScene25CheckShortestBorder(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const remSec = Math.ceil(cueRemainingSec(props, 'Nahçıvan Özerk Cumhuriyeti', 0.62));
  const isThinking = hasReachedCue(props, 'Biraz düşün', 0.40) && !hasReachedCue(props, 'Nahçıvan Özerk Cumhuriyeti', 0.73);
  const locRevealed = hasReachedCue(props, 'Nahçıvan Özerk Cumhuriyeti', 0.73);
  const ansRevealed = hasReachedCue(props, 'Cevabımız Nahçıvan', 0.88);

  useSceneSfx(ansRevealed, props.isPlaying, 'correct', 0.16);

  const cLon = 44.6;
  const cLat = 39.6;
  const zoom = lerp(4.8, 5.9, locRevealed ? 1 : 0);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Soru 2: En Kısa Sınır" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">En Kısa Sınır: Nahçıvan</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="En Kısa Kara Sınırı Kontrol Sorusu"
      eyebrow="Çözümlü Kontrol • Soru 2"
      title="En Kısa Kara Sınırımız Hangisi?"
      rightTag="Sınır Uzunluğu"
      caption={ansRevealed ? 'Doğru cevap: Türkiye’nin en kısa kara sınırı Nahçıvan iledir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-3 min-h-0">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0 overflow-hidden items-stretch">
          <div className="col-span-7 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
              <MapPin lon={43.0} lat={39.7} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Doğu Sınırı" t={1} color="#0F766E" />
              {locRevealed && (
                <>
                  <MapBorderLine from={[44.78, 39.67]} to={[44.95, 39.62]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={1} color="#DC2626" strokeWidth={6} />
                  <MapPin lon={45.3} lat={39.2} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Nahçıvan" t={1} color="#059669" pulse />
                </>
              )}
            </NeighborAtlasMap>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
            <div className="p-4 rounded-2xl bg-white border border-amber-300 shadow-sm">
              <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-amber-800">
                <HelpCircle className="w-4 h-4" />
                Soru 2
              </div>
              <div className="text-[20px] font-black text-slate-900 mt-1">
                Türkiye’nin en kısa kara sınırı hangi komşusuyla paylaşılır?
              </div>
            </div>

            {ansRevealed && (
              <CueCard visible={ansRevealed} t={1}>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-400 shadow-sm flex items-center gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-wider text-emerald-800">Cevabımız</div>
                    <div className="text-[20px] font-black text-emerald-950">Nahçıvan (Azerbaycan’a bağlı)</div>
                  </div>
                </div>
              </CueCard>
            )}
          </div>
        </div>

        <div className="h-[46px] flex items-center justify-center shrink-0">
          {isThinking && (
            <ThinkTimerPill label="Düşünme Süresi" value={Math.max(1, remSec)} progress={1 - remSec / 5} />
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 26 — ÇÖZÜMLÜ KONTROL: BİLGİYİ DOĞRULAMA */
export function UkdScene26CheckVerification(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoT = easeOutCubic(cueProgress(props, 'iki farklı bilgi bulursan', 0.05, 0.25, 0.7));
  const doubtT = easeOutCubic(cueProgress(props, 'hemen doğru kabul etmezsin', 0.26, 0.48, 0.7));
  const officialT = hasReachedCue(props, 'Resmî kurumların bilgilerini kontrol', 0.52);
  const atlasT = hasReachedCue(props, 'atlas ve ansiklopedilerle karşılaştırırsın', 0.68);
  const saveT = hasReachedCue(props, 'not eder ve kaynağını yazarsın', 0.86);

  useSceneSfx(saveT, props.isPlaying, 'correct', 0.16);

  const cursorX = lerp(280, 920, officialT ? (saveT ? 0.95 : 0.65) : 0.25);
  const cursorY = lerp(260, 420, saveT ? 0.9 : 0.4);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Soru 3: Bilgiyi Doğrulama" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Kontrol et • Karşılaştır • Kaydet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bilgiyi Doğrulama Adımları Kontrol Sorusu"
      eyebrow="Çözümlü Kontrol • Soru 3"
      title="Bilgiyi Nasıl Doğrularız?"
      rightTag="Kontrol • Karşılaştır • Kaydet"
      caption={saveT ? 'Resmî kurumlar, atlas ve ansiklopedilerle doğrulanan bilgi kaynakçasıyla kaydedilir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-amber-300 shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Soru 3</div>
            <div className="text-[18px] font-black text-slate-900 mt-1">
              İki farklı para birimi bilgisi bulursan ne yapmalısın?
            </div>
          </div>

          <CueCard visible={twoT > 0.08} t={twoT}>
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm">
              <div className="text-[14px] font-black text-rose-950">
                {doubtT > 0.2 ? '✗ İlk gördüğün bilgiyi hemen doğru kabul etmezsin.' : 'İki farklı sonuç karşılaştırılıyor...'}
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={officialT} t={1}>
            <div className="p-4 rounded-2xl bg-white border border-teal-300 shadow-sm flex items-center gap-3">
              <Landmark className="w-6 h-6 text-teal-700 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">1. Adım</div>
                <div className="text-[17px] font-black text-slate-900">Resmî kurumların bilgilerini kontrol et</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={atlasT} t={1}>
            <div className="p-4 rounded-2xl bg-white border border-sky-300 shadow-sm flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-sky-700 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-sky-800">2. Adım</div>
                <div className="text-[17px] font-black text-slate-900">Güvenilir atlas ve ansiklopedilerle karşılaştır</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={saveT} t={1}>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-400 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-emerald-800">3. Adım</div>
                <div className="text-[17px] font-black text-emerald-950">Doğruladığın bilgiyi not et ve kaynağını yaz</div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>

      <StagePointerCursor x={cursorX} y={cursorY} clicking={officialT && !saveT} opacity={officialT ? 1 : 0} />
    </VideoStageFrame>
  );
}

/** SAHNE 27 — KAPANIŞ DÜŞÜNME ETKİNLİĞİ */
export function UkdScene27ClosingReflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mapT = easeOutCubic(cueProgress(props, 'sekiz farklı devletle kara sınırına sahip olması', 0.04, 0.34, 0.8));
  const remSec = Math.ceil(cueRemainingSec(props, 'Farklı ürünlerin taşınması', 0.48));
  const isThinking = mapT > 0.3 && !hasReachedCue(props, 'Farklı ürünlerin taşınması', 0.52);
  const tradeT = hasReachedCue(props, 'Farklı ürünlerin taşınması', 0.52);
  const cultureT = hasReachedCue(props, 'kültürlerin paylaşılması', 0.68);
  const finalT = hasReachedCue(props, 'Kendi fikrini', 0.88);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Komşularımız Neden Önemlidir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <div className="text-[30px] font-black text-slate-900">Sen olsan nasıl açıklardın?</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapanış Düşünme Etkinliği"
      eyebrow="Düşün ve Yorumla"
      title="Komşularımız Neden Önemlidir?"
      rightTag="Sen olsan nasıl açıklardın?"
      caption={finalT ? 'Kendi fikrini bir veya iki cümleyle ifade etmeyi dene!' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-3 min-h-0">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0 overflow-hidden items-stretch">
          <div className="col-span-6 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <NeighborAtlasMap centerLon={35.6} centerLat={39.2} zoom={3.85}>
              <MapPin lon={34.0} lat={39.3} centerLon={35.6} centerLat={39.2} zoom={3.85} label="TÜRKİYE • 8 Komşu" t={1} color="#0F766E" pulse />
              <MapPin lon={25.3} lat={42.5} centerLon={35.6} centerLat={39.2} zoom={3.85} label="Batı" t={mapT} color="#B45309" />
              <MapPin lon={44.5} lat={41.0} centerLon={35.6} centerLat={39.2} zoom={3.85} label="Doğu" t={mapT} color="#B45309" />
              <MapPin lon={39.0} lat={35.6} centerLon={35.6} centerLat={39.2} zoom={3.85} label="Güney" t={mapT} color="#B45309" dyLabel={20} />
            </NeighborAtlasMap>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-3 min-h-0">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-amber-800">
                <Sparkles className="w-4 h-4" />
                Düşünme Sorusu
              </div>
              <div className="text-[18px] font-black text-slate-900 mt-1 leading-snug">
                Sekiz devletle kara sınırına sahip olmak, kültürel ve ticari ilişkilere nasıl katkı sağlar?
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 min-h-0">
              <CueCard visible={tradeT} t={1}>
                <PhotoFrame
                  file="gate-kapikule.jpg"
                  alt="Ticari ürünlerin sınır kapısından taşınması"
                  badge="Ticari İlişkiler"
                  caption="Farklı ürünlerin karşılıklı taşınması"
                  imgHeightClass="h-[115px]"
                />
              </CueCard>

              <CueCard visible={cultureT} t={1}>
                <div className="rounded-2xl bg-white border border-teal-300 shadow-sm p-3.5 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-teal-800">
                    <Users className="w-4 h-4" />
                    Kültürel Paylaşım
                  </div>
                  <div className="text-[15px] font-black text-slate-900 mt-1.5">
                    İnsanların Birbirini Tanıması
                  </div>
                  <div className="text-[13px] font-semibold text-slate-600 mt-1">
                    Ortak değerler, gelenekler ve kültürler karşılıklı paylaşılır.
                  </div>
                </div>
              </CueCard>
            </div>
          </div>
        </div>

        <div className="h-[46px] flex items-center justify-center shrink-0">
          {isThinking && (
            <ThinkTimerPill label="Düşünme Süresi" value={Math.max(1, remSec)} progress={1 - remSec / 6} />
          )}
          {finalT && (
            <div className="px-5 py-2 rounded-full bg-teal-700 text-white text-[15px] font-black shadow-sm flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Kendi fikrini 1–2 cümleyle anlat!
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
