'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { StagePointerCursor, VideoStageFrame } from '../../kit';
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

/** SAHNE 19 — SEVR MİLLÎ MÜCADELE'Yİ NASIL ETKİLEDİ? */
export function SevrScene19NationalImpact(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const heavyT = easeOutCubic(cueProgress(props, 'ağır hükümleri', 0.04, 0.22, 0.7));
  const istT = easeOutCubic(cueProgress(props, 'İstanbul Hükûmetine olan son inancı sarstı', 0.2, 0.42, 0.7));
  const willT = easeOutCubic(cueProgress(props, 'millî iradeyle korunabileceği', 0.42, 0.64, 0.7));
  const azimT = easeOutCubic(cueProgress(props, "Anadolu'daki kurtuluş azmi arttı", 0.64, 0.82, 0.7));
  const bondT = easeOutBack(cueProgress(props, "Millî Mücadele'ye bağlılık güçlendi", 0.8, 0.96, 0.7));

  useSceneSfx(azimT > 0.25, props.isPlaying, 'pop', 0.15);

  const cLon = 34.5;
  const cLat = 39.2;
  const zoom = 4.3;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sevr Millî Mücadeleyi Nasıl Etkiledi" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Anadolu Direnişi" color="#0F766E" pulse />
        </AnatoliaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sevr Antlaşmasının Millî Mücadele Azmine Etkisi"
      eyebrow="19 • Toplumsal ve Siyasi Etki"
      title="Sevr Millî Mücadele’yi Nasıl Etkiledi?"
      rightTag="Direniş Azmi Arttı"
      caption="Ağır hükümler, halkın millî iradeye ve Millî Mücadele’ye bağlılığını güçlendirdi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">Etken</div>
            <div className="text-[18px] font-black text-slate-900 mt-0.5">
              {heavyT > 0.1 ? 'Sevr Antlaşması’nın Ağır Hükümleri' : 'Antlaşma Şartları'}
            </div>
          </div>

          <CueCard visible={istT > 0.05} t={istT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">İstanbul</div>
              <div className="text-[18px] font-black text-slate-900 mt-0.5">
                İstanbul Hükûmetine olan son inanç sarsıldı
              </div>
            </div>
          </CueCard>

          <CueCard visible={willT > 0.05} t={willT}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Millî İrade</div>
              <div className="text-[18px] font-black text-slate-900 mt-0.5">
                Bağımsızlığın ancak millî iradeyle korunabileceği anlaşıldı
              </div>
            </div>
          </CueCard>

          <CueCard visible={bondT > 0.05} t={bondT}>
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 shadow-sm flex items-center gap-3">
              <Flame className="w-6 h-6 text-amber-700 shrink-0" />
              <div className="text-[17px] font-black text-amber-950">
                Kurtuluş azmi arttı, Millî Mücadele’ye bağlılık güçlendi
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-6 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[28.97, 41.01]} to={[32.86, 39.93]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={willT} color="#0F766E" strokeWidth={4.5} arcLift={-20} />
            <MapPin lon={28.97} lat={41.01} centerLon={cLon} centerLat={cLat} zoom={zoom} label="İstanbul Hükûmeti" t={Math.max(0.85, istT)} color="#991B1B" dyLabel={-20} />
            <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Ankara • Millî İrade" t={azimT} color="#0F766E" pulse={bondT > 0.1} dyLabel={22} />
          </AnatoliaAtlasMap>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 — KONU ÖZETİ: SEVR'İN HAZIRLANMASI VE İMZALANMASI */
export function SevrScene20SummaryPrep(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1T = easeOutCubic(cueProgress(props, '18 ile 26 Nisan 1920', 0.04, 0.28, 0.6));
  const s2T = easeOutCubic(cueProgress(props, '22 Haziran 1920', 0.28, 0.52, 0.6));
  const s3T = easeOutCubic(cueProgress(props, 'Saltanat Şurası', 0.52, 0.74, 0.6));
  const s4T = easeOutBack(cueProgress(props, '10 Ağustos 1920', 0.74, 0.96, 0.6));

  useSceneSfx(s4T > 0.25, props.isPlaying, 'pop', 0.14);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Özet: Hazırlanma ve İmzalanma" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[34px] font-black text-slate-900">San Remo → İşgaller → Şura → İmza</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kronolojik Özet: San Remo'dan Sevr'in İmzalanmasına"
      eyebrow="20 • Kronolojik Özet"
      title="Konu Özeti: Sevr’in Hazırlanması ve İmzalanması"
      rightTag="4 Aşama"
      caption="San Remo → Milne Hattı İşgalleri → Saltanat Şurası → 10 Ağustos 1920 İmza"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-4">
        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-teal-700 rounded-full"
            style={{ width: `${r2(lerp(25, 100, s4T))}%` }}
          />
        </div>

        <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
          <div className="min-h-0">
            <PhotoFrame
              file="san-remo-konferansi.jpg"
              alt="San Remo Konferansı"
              badge="18–26 Nisan 1920"
              caption="San Remo’da Taslak Hazırlandı"
              zoomT={s1T}
              imgHeightClass="h-[220px]"
            />
          </div>

          <CueCard visible={s2T > 0.05} t={s2T} className="min-h-0">
            <PhotoFrame
              file="milne-hatti-haritasi.jpg"
              alt="Batı Anadolu işgalleri"
              badge="22 Haziran 1920"
              caption="Milne Hattı’ndan Saldırı Başladı"
              imgHeightClass="h-[220px]"
            />
          </CueCard>

          <CueCard visible={s3T > 0.05} t={s3T} className="min-h-0">
            <PhotoFrame
              file="tevfik-pasa.jpg"
              alt="Osmanlı heyeti ve Saltanat Şurası süreci"
              badge="Saltanat Şurası"
              caption="Rıza Paşa Dışında Kabul Edildi"
              imgHeightClass="h-[220px]"
            />
          </CueCard>

          <CueCard visible={s4T > 0.05} t={s4T} className="min-h-0">
            <PhotoFrame
              file="sevr-antlasmasi-belgesi.jpg"
              alt="Sevr Antlaşması imza töreni"
              badge="10 Ağustos 1920"
              caption="Sevr Antlaşması İmzalandı"
              imgHeightClass="h-[220px]"
            />
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 21 — KONU ÖZETİ: HUKUKİ DURUM VE TEPKİLER */
export function SevrScene21SummaryLegal(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1T = easeOutCubic(cueProgress(props, 'Mebusan Meclisi onayından geçemedi', 0.04, 0.2, 0.6));
  const s2T = easeOutCubic(cueProgress(props, 'meclis kapatılmıştı', 0.2, 0.36, 0.6));
  const s3T = easeOutCubic(cueProgress(props, 'hukuken yürürlüğe giremedi', 0.34, 0.5, 0.6));
  const s4T = easeOutCubic(cueProgress(props, "19 Ağustos 1920'de", 0.5, 0.66, 0.6));
  const s5T = easeOutCubic(cueProgress(props, 'vatan haini ilan etti', 0.64, 0.78, 0.6));
  const s6T = easeOutCubic(cueProgress(props, "Sevr'i tanımadı", 0.78, 0.9, 0.6));
  const s7T = easeOutBack(cueProgress(props, 'Bağımsızlık mücadelesini sürdürdü', 0.88, 0.99, 0.6));

  useSceneSfx(s7T > 0.25, props.isPlaying, 'victory', 0.14);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Özet: Hukuki Durum ve Tepkiler" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[34px] font-black text-slate-900">İmza Var, Hukuki Yürürlük Yok</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hukuki Durum ve Millî Tepkiler Özeti"
      eyebrow="21 • Kavramsal Özet"
      title="Konu Özeti: Hukuki Durum ve Tepkiler"
      rightTag="İmza Var, Yürürlük Yok"
      caption="Mebusan onayı olmadığı için Sevr hukuken geçersiz kaldı; TBMM ve millet reddetti"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">1. Hukuki Eksiklik</div>
            <div className="text-[19px] font-black text-slate-900 mt-1">
              Mebusan Meclisi Onayından Geçemedi
            </div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">
              {s2T > 0.1 ? 'İstanbul’un işgali sonrasında meclis kapatılmıştı.' : 'Anayasal onay süreci tamamlanamadı.'}
            </div>
          </div>

          <CueCard visible={s3T > 0.05} t={s3T}>
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">2. Hukuki Sonuç</div>
              <div className="text-[19px] font-black text-slate-900 mt-1">
                Sevr Hukuken Yürürlüğe Giremedi
              </div>
            </div>
          </CueCard>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0">
          <CueCard visible={s4T > 0.05} t={Math.max(s4T, s5T)}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-900">
                3. TBMM Kararı (19 Ağustos 1920)
              </div>
              <div className="text-[19px] font-black text-slate-900 mt-1">
                İmzalayanlar ve Onaylayanlar Vatan Haini İlan Edildi
              </div>
            </div>
          </CueCard>

          <CueCard visible={s6T > 0.05} t={Math.max(s6T, s7T)}>
            <div className="p-4 rounded-2xl bg-teal-50 border-2 border-teal-400 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-teal-800 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">
                  4. Mustafa Kemal ve Türk Milleti
                </div>
                <div className="text-[18px] font-black text-slate-900 mt-0.5">
                  Sevr’i tanımadı, bağımsızlık mücadelesini sürdürdü
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 22 — ADIM ADIM ÇÖZÜMLÜ KONTROL SORUSU */
export function SevrScene22SolvedQuestion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const qT = easeOutCubic(cueProgress(props, 'temel nedeni hangisidir', 0.04, 0.16, 0.6));
  const wrongAT = easeOutCubic(cueProgress(props, 'A seçeneği doğru değil', 0.34, 0.46, 0.5));
  const wrongCT = easeOutCubic(cueProgress(props, 'C de doğru değil', 0.48, 0.6, 0.5));
  const wrongDT = easeOutCubic(cueProgress(props, '433 maddeden oluşması', 0.62, 0.74, 0.5));
  const rightBT = easeOutCubic(cueProgress(props, 'Mebusan Meclisinin antlaşmayı onaylamamış olmasıdır', 0.80, 0.91, 0.5));
  const answerDone = hasReachedCue(props, 'Doğru cevap B', 0.94);

  const remSec = Math.ceil(cueRemainingSec(props, 'A seçeneği doğru değil', 0.34));
  const thinkActive = qT > 0.4 && !hasReachedCue(props, 'A seçeneği doğru değil', 0.34);

  useSceneSfx(answerDone, props.isPlaying, 'victory', 0.18);

  // Pointer target coordinates on 1280x720 stage
  const cursorX = wrongDT > 0.2 ? (rightBT > 0.2 ? 320 : 880) : wrongCT > 0.2 ? 320 : wrongAT > 0.2 ? 320 : 640;
  const cursorY = rightBT > 0.2 ? 375 : wrongDT > 0.2 ? 495 : wrongCT > 0.2 ? 495 : wrongAT > 0.2 ? 375 : 230;
  const pointerVisible = !thumbnail && (wrongAT > 0.05 || answerDone);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Çözümlü Kontrol Sorusu" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Kontrol Sorusu: Sevr neden yürürlüğe giremedi?</div>
        </div>
      </VideoStageFrame>
    );
  }

  const options = [
    { key: 'A', text: 'Saltanat Şurası’nın toplanmamış olması.', state: wrongAT > 0.2 ? 'wrong' : 'neutral' },
    { key: 'B', text: 'Mebusan Meclisinin antlaşmayı onaylamamış olması.', state: answerDone || rightBT > 0.4 ? 'victory' : 'neutral' },
    { key: 'C', text: 'San Remo Konferansı’nın yapılmamış olması.', state: wrongCT > 0.2 ? 'wrong' : 'neutral' },
    { key: 'D', text: 'Antlaşmanın 433 maddeden oluşması.', state: wrongDT > 0.2 ? 'wrong' : 'neutral' },
  ] as const;

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Adım Adım Çözümlü Kontrol Sorusu"
      eyebrow="22 • Ölçme ve Değerlendirme"
      title="Adım Adım Çözümlü Kontrol Sorusu"
      rightTag="Soru Çözümü"
      caption={answerDone ? 'Doğru cevap B: Mebusan Meclisi onayı olmadığı için antlaşma yürürlüğe giremedi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-4">
        <div className="p-5 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm">
          <div className="text-[21px] font-black text-slate-900 leading-snug">
            Sevr Antlaşması’nın hukuken yürürlüğe girememesinin temel nedeni aşağıdakilerden hangisidir?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {options.map((opt) => {
            const isCorrect = opt.state === 'victory';
            const isWrong = opt.state === 'wrong';
            return (
              <div
                key={opt.key}
                className="p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3"
                style={{
                  backgroundColor: isCorrect ? '#ECFDF5' : isWrong ? '#FFF1F2' : '#FFFFFF',
                  borderColor: isCorrect ? '#059669' : isWrong ? '#E11D48' : '#CBD5E1',
                  opacity: isWrong ? 0.68 : 1,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-xl font-black text-[16px] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: isCorrect ? '#059669' : isWrong ? '#E11D48' : '#E2E8F0',
                      color: isCorrect || isWrong ? '#FFFFFF' : '#0F172A',
                    }}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[16px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />}
                {isWrong && <XCircle className="w-6 h-6 text-rose-600 shrink-0" />}
              </div>
            );
          })}
        </div>

        {thinkActive && (
          <div className="flex justify-center">
            <ThinkTimerPill label="Düşün ve Seçenekleri İncele" value={Math.max(1, remSec)} progress={clamp01(1 - remSec / 3)} />
          </div>
        )}
      </div>

      <StagePointerCursor x={cursorX} y={cursorY} clicking={answerDone} opacity={pointerVisible ? 1 : 0} />
    </VideoStageFrame>
  );
}

/** SAHNE 23 — KAPANIŞ: SEVR TÜRK MİLLETİNİ NASIL ETKİLEDİ? */
export function SevrScene23Closing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const qT = easeOutCubic(cueProgress(props, 'nasıl etkilemiş olabilir', 0.04, 0.25, 0.7));
  const ans1T = easeOutCubic(cueProgress(props, 'bağımsızlık isteğini ortadan kaldırmadı', 0.5, 0.65, 0.7));
  const ans2T = easeOutCubic(cueProgress(props, 'Millî birlik ve beraberlik', 0.65, 0.8, 0.7));
  const ans3T = easeOutCubic(cueProgress(props, 'kararlılığı artırdı', 0.78, 0.9, 0.7));
  const finalT = easeOutBack(cueProgress(props, 'bağımsızlık iradesi', 0.88, 0.99, 0.7));

  const remSec = Math.ceil(cueRemainingSec(props, 'bağımsızlık isteğini ortadan kaldırmadı', 0.5));
  const thinkActive = qT > 0.3 && !hasReachedCue(props, 'bağımsızlık isteğini ortadan kaldırmadı', 0.5);

  useSceneSfx(finalT > 0.25, props.isPlaying, 'victory', 0.16);

  const cLon = 35.0;
  const cLat = 39.0;
  const zoom = lerp(4.1, 4.5, clamp01(ans3T));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bağımsızlık İradesi Teslim Alınamaz" thumbnail>
        <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={4.2} />
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapanış: Sevr'in Türk Milletinin Bağımsızlık İradesine Etkisi"
      eyebrow="23 • Kapanış ve Değerlendirme"
      title="Kapanış: Sevr Türk Milletini Nasıl Etkiledi?"
      rightTag="İTA.8.2.8"
      caption={finalT > 0.15 ? 'Bir milletin bağımsızlık iradesi, bir antlaşmayla ortadan kaldırılamaz' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <MapRouteArc from={[32.86, 39.93]} to={[27.14, 38.42]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={ans3T} color="#0F766E" strokeWidth={4} arcLift={-18} />
            <MapRouteArc from={[32.86, 39.93]} to={[41.27, 39.9]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={ans3T} color="#0F766E" strokeWidth={4} arcLift={-18} />
            <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Millî Birlik ve Bağımsızlık" t={1} color="#0F766E" pulse={finalT > 0.15} dyLabel={-22} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">Son Soru</div>
            <div className="text-[18px] font-black text-slate-900 mt-0.5">
              Sevr’in uygulanmak istenmesi, bağımsızlık azmini nasıl etkilemiş olabilir?
            </div>
            {thinkActive && (
              <div className="mt-3 flex justify-center">
                <ThinkTimerPill label="Biraz Düşün" value={Math.max(1, remSec)} progress={clamp01(1 - remSec / 4)} />
              </div>
            )}
          </div>

          <CueCard visible={ans1T > 0.05} t={Math.max(ans1T, ans2T)}>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm">
              <div className="text-[17px] font-black text-slate-900">
                Bağımsızlık isteğini ortadan kaldırmadı; millî birlik ve beraberliği güçlendirdi
              </div>
            </div>
          </CueCard>

          <CueCard visible={finalT > 0.05} t={Math.max(ans3T, finalT)}>
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 shadow-sm flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-amber-700 shrink-0" />
              <div className="text-[18px] font-black text-amber-950">
                Bağımsızlık iradesi teslim alınamaz
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
