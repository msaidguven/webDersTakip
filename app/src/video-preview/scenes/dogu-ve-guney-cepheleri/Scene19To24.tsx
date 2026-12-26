'use client';

import React from 'react';
import { CheckCircle2, HelpCircle, Sparkles } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, cueRemainingSec, easeOutBack, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnatoliaAtlasMap,
  CueCard,
  MapPin,
  MapRouteArc,
  PhotoFrame,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 19 — HIZLI KONU ÖZETİ: DOĞU CEPHESİ */
export function DgcScene19OzetDogu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1T = easeOutCubic(cueProgress(props, '15. Kolordu mücadele etti', 0.08, 0.34, 0.8));
  const s2T = easeOutCubic(cueProgress(props, 'General Harbord Raporu', 0.34, 0.62, 0.8));
  const s3T = easeOutCubic(cueProgress(props, '3 Aralık 1920', 0.6, 0.8, 0.8));
  const s4T = easeOutBack(cueProgress(props, 'ilk askerî ve siyasi başarısı', 0.78, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Doğu Cephesi Özeti" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Doğu Cephesi • 3 Temel Bilgi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hızlı Konu Özeti Doğu Cephesi"
      eyebrow="Hızlı Konu Özeti • 1"
      title="Doğu Cephesi: 3 Temel Bilgi"
      rightTag="Tekrar"
      caption={s4T > 0.2 ? '15. Kolordu • General Harbord Raporu • Gümrü Antlaşması' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="15-kolordu.webp"
            alt="15. Kolordu"
            badge="Doğu Cephesi"
            caption="Düzenli ordu ile kazanılan zafer"
            zoomT={Math.max(s1T * 0.4, s4T)}
            imgHeightClass="h-[325px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">1. Askerî Güç</div>
            <div className="text-[18px] font-black text-slate-900 mt-1">
              Kâzım Karabekir Paşa ve 15. Kolordu mücadele etti.
            </div>
          </div>

          <CueCard visible={s2T > 0.05} t={s2T}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-900">2. Uluslararası Rapor</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">
                General Harbord Raporu bölgedeki nüfus gerçeğini ortaya koydu.
              </div>
            </div>
          </CueCard>

          <CueCard visible={s3T > 0.05} t={s3T}>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-emerald-900">3. Diplomatik Sonuç</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">
                3 Aralık 1920 Gümrü Antlaşması, BMM’nin ilk askerî ve siyasi başarısı oldu.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 — HIZLI KONU ÖZETİ: GÜNEY CEPHESİ */
export function DgcScene20OzetGuney(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s2T = easeOutCubic(cueProgress(props, "Maraş, Urfa ve Antep'te", 0.34, 0.6, 0.8));
  const s3T = easeOutCubic(cueProgress(props, 'yerel önderler direnişe öncülük etti', 0.54, 0.76, 0.8));
  const s4T = easeOutBack(cueProgress(props, '20 Ekim 1921 tarihli Ankara Antlaşması', 0.76, 0.96, 0.8));

  const cLon = 37.9;
  const cLat = 37.3;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Güney Cephesi Özeti" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Güney Cephesi • 3 Temel Bilgi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hızlı Konu Özeti Güney Cephesi"
      eyebrow="Hızlı Konu Özeti • 2"
      title="Güney Cephesi: 3 Temel Bilgi"
      rightTag="Tekrar"
      caption={s4T > 0.2 ? 'Kuvâ-yı Millîye • Yerel Önderler • Ankara Antlaşması' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.2}>
            <MapPin lon={36.93} lat={37.58} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Maraş" t={Math.max(0.6, s2T)} color="#991B1B" dyLabel={-20} />
            <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Antep" t={Math.max(0.6, s2T)} color="#991B1B" dyLabel={22} />
            <MapPin lon={38.79} lat={37.16} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Urfa" t={Math.max(0.6, s2T)} color="#991B1B" pulse={s4T > 0.2} dyLabel={-20} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#991B1B]">1. Savunma Gücü</div>
            <div className="text-[18px] font-black text-slate-900 mt-1">
              Düzenli ordu yerine halkın kurduğu Kuvâ-yı Millîye mücadele etti.
            </div>
          </div>

          <CueCard visible={s2T > 0.05 || s3T > 0.05} t={Math.max(s2T, s3T)}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-900">2. Yerel Önderler</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">
                Maraş, Urfa ve Antep’te yerel önderler halk direnişine öncülük etti.
              </div>
            </div>
          </CueCard>

          <CueCard visible={s4T > 0.05} t={s4T}>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-emerald-900">3. Kapanış Antlaşması</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">
                20 Ekim 1921 Ankara Antlaşması ile Güney Cephesi resmen kapandı.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 21 — KONTROL SORUSU 1 */
export function DgcScene21Soru1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerShown = hasReachedCue(props, 'Doğru cevap B', 0.48);
  const timerStart = hasReachedCue(props, 'birkaç saniyen var', 0.2);
  const showTimer = timerStart && !answerShown;
  const rem = Math.ceil(cueRemainingSec(props, 'Doğru cevap B', 0.48));
  const proofT = easeOutCubic(cueProgress(props, 'Kâzım Karabekir Paşa', 0.56, 0.85, 0.8));

  useSceneSfx(answerShown, props.isPlaying, 'victory', 0.2);

  const options = [
    { key: 'A', text: 'Kuvâ-yı Millîye' },
    { key: 'B', text: '15. Kolordu', correct: true },
    { key: 'C', text: 'Onikiler grubu' },
    { key: 'D', text: 'TBMM Hükûmeti' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[32px] font-black text-teal-900">
          Kontrol Sorusu 1 • Doğu Cephesi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 1"
      eyebrow="Çözümlü Kontrol Sorusu • 1"
      title="Doğu Cephesi’ndeki Düzenli Birlik"
      rightTag="Soru 1"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[18px] font-black text-slate-900 leading-snug">
              Doğu Cephesi’nde Ermeni kuvvetlerine karşı mücadeleyi yürüten düzenli ordu birliği aşağıdakilerden hangisidir?
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {options.map((opt) => {
              const isCorrect = answerShown && opt.correct;
              return (
                <div
                  key={opt.key}
                  className={`p-3.5 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-600 shadow-md'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-black text-[15px] flex items-center justify-center shrink-0 ${
                      isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[16px] font-extrabold text-slate-900">{opt.text}</span>
                </div>
              );
            })}
          </div>

          {showTimer && (
            <div className="pt-1 flex justify-center">
              <ThinkTimerPill value={Math.max(1, Math.min(4, rem))} progress={1 - Math.min(4, rem) / 4} />
            </div>
          )}
        </div>

        <div className="col-span-5 flex flex-col justify-center min-h-0">
          {answerShown ? (
            <CueCard visible={answerShown} t={Math.max(0.4, proofT)} className="flex flex-col gap-3 min-h-0">
              <PhotoFrame
                file="kazim-karabekir.webp"
                alt="Kâzım Karabekir Paşa"
                badge="Doğru Cevap: B"
                caption="Kâzım Karabekir Paşa komutasındaki 15. Kolordu"
                imgHeightClass="h-[225px]"
              />
            </CueCard>
          ) : (
            <div className="p-6 rounded-2xl bg-white/85 border border-[#D6CCB8] flex flex-col items-center justify-center text-center gap-3 h-full">
              <HelpCircle className="w-12 h-12 text-amber-700" />
              <div className="text-[18px] font-black text-slate-900">Düzenli ordu birliğini hatırla</div>
              <div className="text-[14px] font-semibold text-slate-600">
                Cevabını düşünmek için süren başladı.
              </div>
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 22 — KONTROL SORUSU 2 */
export function DgcScene22Soru2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerShown = hasReachedCue(props, 'Doğru cevap B', 0.56);
  const timerStart = hasReachedCue(props, 'hangi devletle yapıldığını hatırla', 0.24);
  const showTimer = timerStart && !answerShown;
  const rem = Math.ceil(cueRemainingSec(props, 'Doğru cevap B', 0.56));
  const proofT = easeOutCubic(cueProgress(props, 'ilk askerî ve siyasi başarısıdır', 0.65, 0.9, 0.8));

  useSceneSfx(answerShown, props.isPlaying, 'victory', 0.2);

  const options = [
    { key: 'A', text: 'Güney Cephesi’ni kapatması.' },
    { key: 'B', text: 'BMM’nin ilk askerî ve siyasi başarısı olması.', correct: true },
    { key: 'C', text: 'İngilizlerle imzalanması.' },
    { key: 'D', text: 'Kuvâ-yı Millîye’yi dağıtması.' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[32px] font-black text-teal-900">
          Kontrol Sorusu 2 • Gümrü Antlaşması
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 2"
      eyebrow="Çözümlü Kontrol Sorusu • 2"
      title="Gümrü Antlaşması’nın Önemi"
      rightTag="Soru 2"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[18px] font-black text-slate-900 leading-snug">
              Gümrü Antlaşması’nın Millî Mücadele açısından en önemli özelliği aşağıdakilerden hangisidir?
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {options.map((opt) => {
              const isCorrect = answerShown && opt.correct;
              return (
                <div
                  key={opt.key}
                  className={`p-3 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-600 shadow-md'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-black text-[15px] flex items-center justify-center shrink-0 ${
                      isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[15px] font-extrabold text-slate-900">{opt.text}</span>
                </div>
              );
            })}
          </div>

          {showTimer && (
            <div className="pt-1 flex justify-center">
              <ThinkTimerPill value={Math.max(1, Math.min(4, rem))} progress={1 - Math.min(4, rem) / 4} />
            </div>
          )}
        </div>

        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="gumru-antlasmasi.webp"
            alt="Gümrü Antlaşması"
            badge={answerShown ? 'Doğru Cevap: B' : 'Gümrü Antlaşması'}
            caption={answerShown ? 'BMM Hükûmetinin ilk askerî ve siyasi başarısı' : 'Hangi cephede ve hangi devletle imzalandı?'}
            zoomT={proofT}
            imgHeightClass="h-[250px]"
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 23 — KONTROL SORUSU 3 */
export function DgcScene23Soru3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerShown = hasReachedCue(props, 'Doğru cevap B', 0.54);
  const timerStart = hasReachedCue(props, 'Doğru seçeneği bul', 0.34);
  const showTimer = timerStart && !answerShown;
  const rem = Math.ceil(cueRemainingSec(props, 'Doğru cevap B', 0.54));
  const proofT = easeOutCubic(cueProgress(props, 'Kuvâ-yı Millîye birlikleri savunmayı üstlenmiştir', 0.66, 0.92, 0.8));

  useSceneSfx(answerShown, props.isPlaying, 'victory', 0.2);

  const options = [
    { key: 'A', text: 'Yalnızca diplomatik görüşmeler yapılması.' },
    { key: 'B', text: 'Mücadelenin halkın oluşturduğu Kuvâ-yı Millîye birlikleriyle yürütülmesi.', correct: true },
    { key: 'C', text: 'Sadece deniz kuvvetlerinin görev alması.' },
    { key: 'D', text: 'Gümrü Antlaşması’nın imzalanması.' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 3" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[32px] font-black text-teal-900">
          Kontrol Sorusu 3 • İki Cephenin Farkı
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 3"
      eyebrow="Çözümlü Kontrol Sorusu • 3"
      title="Güney Cephesi’nin Temel Farkı"
      rightTag="Soru 3"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[18px] font-black text-slate-900 leading-snug">
              Güney Cephesi’ni Doğu Cephesi’nden ayıran en önemli özellik aşağıdakilerden hangisidir?
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {options.map((opt) => {
              const isCorrect = answerShown && opt.correct;
              return (
                <div
                  key={opt.key}
                  className={`p-3 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-600 shadow-md'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-black text-[15px] flex items-center justify-center shrink-0 ${
                      isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[14.5px] font-extrabold text-slate-900">{opt.text}</span>
                </div>
              );
            })}
          </div>

          {showTimer && (
            <div className="pt-1 flex justify-center">
              <ThinkTimerPill value={Math.max(1, Math.min(4, rem))} progress={1 - Math.min(4, rem) / 4} />
            </div>
          )}
        </div>

        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file={answerShown ? 'kuvay-i-milliye.webp' : '15-kolordu.webp'}
            alt={answerShown ? 'Kuvâ-yı Millîye birlikleri' : '15. Kolordu'}
            badge={answerShown ? 'Doğru Cevap: B' : 'Doğu: 15. Kolordu'}
            caption={answerShown ? 'Güney Cephesi’nde halkın Kuvâ-yı Millîye direnişi' : 'Güney Cephesi’nde savunmayı kim üstlendi?'}
            zoomT={proofT}
            imgHeightClass="h-[250px]"
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 24 — DÜŞÜN VE YORUMLA: DİRENİŞİN GÜCÜ */
export function DgcScene24DusunYorumla(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const promptStarted = hasReachedCue(props, 'temel etken sence neydi', 0.18);
  const leadersDone = hasReachedCue(props, 'Yerel önderleri', 0.56);
  const showTimer = promptStarted && !leadersDone;
  const rem = Math.ceil(cueRemainingSec(props, 'Yerel önderleri', 0.56));

  const leadersT = easeOutCubic(cueProgress(props, 'Yerel önderleri', 0.56, 0.72, 0.8));
  const solT = easeOutCubic(cueProgress(props, 'dayanışmayı', 0.7, 0.84, 0.8));
  const kuvaT = easeOutBack(cueProgress(props, 'Kuvâ-yı Millîye ruhu', 0.82, 0.96, 0.8));

  useSceneSfx(kuvaT > 0.3, props.isPlaying, 'victory', 0.18);

  const cLon = 37.9;
  const cLat = 37.3;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Düşün ve Yorumla" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[32px] font-black text-teal-900">
          Düşün ve Yorumla • Direnişin Gücü
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Düşün ve Yorumla Direnişin Gücü"
      eyebrow="Düşün ve Yorumla"
      title="Direnişin Gücü: Dayanışma ve İrade"
      rightTag="Sentez"
      caption={kuvaT > 0.2 ? 'Başarının temelinde halkın birlikte hareket etmesi ve Kuvâ-yı Millîye ruhu vardı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={5.2}>
            <MapRouteArc from={[36.93, 37.58]} to={[37.38, 37.06]} centerLon={cLon} centerLat={cLat} zoom={5.2} t={solT} color="#0F766E" strokeWidth={4} />
            <MapRouteArc from={[37.38, 37.06]} to={[38.79, 37.16]} centerLon={cLon} centerLat={cLat} zoom={5.2} t={solT} color="#0F766E" strokeWidth={4} />
            <MapPin lon={36.93} lat={37.58} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Maraş" t={1} color="#991B1B" dyLabel={-20} />
            <MapPin lon={37.38} lat={37.06} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Antep" t={1} color="#991B1B" dyLabel={22} />
            <MapPin lon={38.79} lat={37.16} centerLon={cLon} centerLat={cLat} zoom={5.2} label="Urfa" t={1} color="#991B1B" pulse={kuvaT > 0.2} dyLabel={-20} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">Yorum Sorusu</div>
            <div className="text-[17px] font-black text-slate-900 mt-1 leading-snug">
              Düzenli ordu olmadan halkın büyük devletlere karşı başarı kazanmasını sağlayan temel etken sence neydi?
            </div>
          </div>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill value={Math.max(1, Math.min(5, rem))} progress={1 - Math.min(5, rem) / 5} />
            </div>
          )}

          <CueCard visible={leadersT > 0.05} t={leadersT}>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm text-[15px] font-black text-amber-950 flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-700 shrink-0" />
              Yerel önderlik, toplumsal dayanışma ve ortak mücadele iradesi
            </div>
          </CueCard>

          <CueCard visible={kuvaT > 0.05} t={kuvaT}>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-sm text-[15px] font-black text-emerald-950 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              Halkın birlikte hareket etmesi ve Kuvâ-yı Millîye ruhu
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
