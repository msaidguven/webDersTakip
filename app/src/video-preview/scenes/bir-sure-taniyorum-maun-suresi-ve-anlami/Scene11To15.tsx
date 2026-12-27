'use client';

import React from 'react';
import {
  Award,
  CheckCircle2,
  Eye,
  Heart,
  HeartHandshake,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, r2, useSceneSfx } from './shared';

/** SAHNE 11 — KÜÇÜK YARDIMLARI ENGELLEMEK (spatial-transformation) */
export function MaunScene11KucukYardimlar(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const blocked = hasReachedCue(props, 'küçük yardımlara bile engel olan', 0.14) && !hasReachedCue(props, 'ödünç verilmesi', 0.48);
  const resolved = hasReachedCue(props, 'ödünç verilmesi', 0.48);
  const showFinal = hasReachedCue(props, 'küçük iyiliklerle güçlenir.', 0.72);
  const itemT = easeInOutCubic(cueProgress(props, 'ödünç verilmesi', 0.48, 0.8, 1.4));

  useSceneSfx(blocked, props.isPlaying, 'impact', 0.16, 0.7);
  useSceneSfx(resolved, props.isPlaying, 'victory', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Küçük Yardımları Engellemek" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">Küçük İyiliklere Engel Olmamak</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Küçük Yardımları Engellemek"
      eyebrow="11 • Toplumsal Dayanışma"
      title="Küçük Yardımları Engellememek"
      rightTag="Maun Bilinci"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Item transfer with temporary barrier */}
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-stone-300 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Paylaşım Hattı</span>
            <span
              className={`px-3.5 py-1 rounded-full text-[14px] font-bold border ${
                blocked
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-900'
              }`}
            >
              {blocked ? 'Engel Oluştu' : resolved ? 'Engel Kalktı • Paylaşıldı' : 'Hazırlanıyor'}
            </span>
          </div>

          <div className="relative h-[180px] rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between px-8 overflow-hidden">
            <div className="px-4 py-2 rounded-xl bg-white border border-stone-300 font-bold text-slate-800 shadow-sm z-10">
              1. Arkadaş
            </div>

            {/* Track */}
            <div className="absolute left-28 right-28 h-2 rounded-full bg-stone-200" />

            {/* Moving item */}
            <div
              className="absolute top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-500 shadow-md z-20"
              style={{
                left: `${r2(blocked ? 38 : resolved ? lerp(42, 68, itemT) : 26)}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <Wrench className="w-5 h-5 text-amber-800" />
              <span className="text-[15px] font-black text-amber-950">Ders Eşyası</span>
            </div>

            {/* Barrier */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-3 rounded-full bg-rose-600 transition-all duration-400 z-10"
              style={{
                height: blocked ? 130 : 0,
                opacity: blocked ? 1 : 0,
              }}
            />

            <div className="px-4 py-2 rounded-xl bg-white border border-stone-300 font-bold text-slate-800 shadow-sm z-10">
              2. Arkadaş
            </div>
          </div>

          <div className="text-[17px] font-semibold text-slate-700">
            Küçük bir ihtiyacın karşılanmasına engel olmak surede eleştirilir.
          </div>
        </div>

        {/* Right: Solidarity photo */}
        <CueReveal visible={showFinal} className="col-span-5 min-h-0 flex">
          <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-stone-200 bg-stone-50">
              <img src={`${ASSET_BASE}/students-helping.jpg`} alt="Güçlenen dayanışma" className="w-full h-full object-contain" />
            </div>
            <div className="mt-3 px-4 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 text-[18px] font-black flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-teal-700 shrink-0" />
              <span>Dayanışma Küçük İyiliklerle Güçlenir</span>
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — RİYA NEDİR? (before-after) */
export function MaunScene12RiyaNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const arrowT = easeInOutCubic(cueProgress(props, 'dışarıdan nasıl göründüğünden çok', 0.36, 0.68, 1.2));
  const showRight = hasReachedCue(props, 'hangi niyetle gerçekleştirildiğidir.', 0.65);

  useSceneSfx(showRight, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Riya Nedir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Riya: Gösteriş İçin Yapmak</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Riya Nedir"
      eyebrow="12 • Kavram Öğretimi"
      title="Riya Nedir?"
      rightTag="Niyet Ölçütü"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Gösteriş odaklı yardım (t=0) */}
        <div className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-rose-300 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-[14px] font-bold">
              Riya (Gösteriş)
            </span>
            <Eye className="w-6 h-6 text-rose-700" />
          </div>
          <div className="my-auto space-y-3 text-center">
            <div className="w-16 h-16 rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8 text-rose-700" />
            </div>
            <div className="text-[24px] font-black text-slate-900">İnsanların Takdirini Beklemek</div>
            <div className="text-[16px] font-medium text-slate-600">
              İbadet ve iyilikleri övgü kazanmak için sergilemek
            </div>
          </div>
          <div className="text-[15px] font-bold text-rose-800 text-center">Dış görünüş ve beğeni odaklı</div>
        </div>

        {/* Center: Niyet Merceği */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <div className="w-full h-1.5 rounded-full bg-stone-300 overflow-hidden">
            <div className="h-full bg-teal-700" style={{ width: `${Math.round(arrowT * 100)}%` }} />
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-400 text-amber-950 text-[15px] font-black text-center">
            Ölçüt: Niyet
          </div>
        </div>

        {/* Right: Samimi niyet + photo */}
        <div
          className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden transition-all duration-500"
          style={{ opacity: showRight ? 1 : 0.35 }}
        >
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
              Samimi Niyet
            </span>
            <Heart className="w-6 h-6 text-teal-700" />
          </div>
          <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-stone-200">
            <img src={`${ASSET_BASE}/food-sharing.jpg`} alt="Gösterişsiz yardımlaşma" className="w-full h-full object-cover" />
          </div>
          <div className="mt-3 text-[18px] font-black text-slate-900 text-center">
            Belirleyici olan kalpteki niyettir
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — İBADETLERDE GÖSTERİŞ (process-flow) */
export function MaunScene13IbadetlerdeGosteris(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const showOuter = hasReachedCue(props, 'gösteriş yapmak amacıyla', 0.12);
  const retractT = easeInOutCubic(cueProgress(props, 'yalnızca dış görünüşüyle değil', 0.42, 0.72, 1.2));
  const showCore = hasReachedCue(props, 'samimiyet ve sorumluluk bilinciyle', 0.7);

  useSceneSfx(showCore, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İbadetlerde Gösteriş" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">İbadette Samimiyet ve Sorumluluk</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İbadetlerde Gösteriş"
      eyebrow="13 • İbadet Bilinci"
      title="İbadetlerde Gösterişten Uzak Durmak"
      rightTag="Öz ve Samimiyet"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl bg-white border border-stone-300 shadow-lg p-8 flex items-center justify-between gap-8 overflow-hidden">
        {/* Left: Geometric architectural prayer space (no holy figures) */}
        <div className="w-[460px] h-full rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center relative overflow-hidden shrink-0">
          {/* Outer attention rings that retract */}
          <div
            className="absolute w-[320px] h-[320px] rounded-full border-2 border-dashed border-rose-400 transition-all duration-300"
            style={{
              opacity: showOuter ? Math.max(0.08, 1 - retractT * 0.92) : 0.4,
              transform: `scale(${r2(lerp(1.0, 0.65, retractT))})`,
            }}
          />
          <div
            className="absolute w-[240px] h-[240px] rounded-full border-2 border-amber-400 transition-all duration-300"
            style={{
              opacity: showOuter ? Math.max(0.1, 1 - retractT * 0.9) : 0.45,
              transform: `scale(${r2(lerp(1.0, 0.72, retractT))})`,
            }}
          />

          {/* Center geometric arch */}
          <div className="w-[170px] h-[200px] rounded-t-full bg-white border-4 border-teal-700 shadow-md flex flex-col items-center justify-center p-4 z-10 text-center">
            <Sparkles className="w-9 h-9 text-teal-700 mb-2" />
            <div className="text-[20px] font-black text-slate-900">Samimiyet</div>
            <div className="text-[14px] font-bold text-teal-800 mt-1">İbadetin Özü</div>
          </div>
        </div>

        {/* Right: Flow steps */}
        <div className="flex-1 flex flex-col justify-center gap-4">
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200">
            <div className="text-[18px] font-black text-rose-950">Dışsal Gösteriş (Kınanan)</div>
            <div className="text-[16px] font-medium text-rose-800 mt-1">
              Namazı ciddiye almayıp yalnızca başkalarına göstermek
            </div>
          </div>

          <CueReveal visible={showCore}>
            <div className="p-5 rounded-2xl bg-teal-50 border-2 border-teal-600 shadow-sm">
              <div className="text-[20px] font-black text-teal-950">Samimiyet ve Sorumluluk Bilinci</div>
              <div className="text-[16px] font-medium text-teal-800 mt-1">
                İbadete değer katan, kalpteki içtenlik ve bilinçtir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — İHLAS NEDİR? (macro-focus) */
export function MaunScene14IhlasNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const zoomT = easeOutCubic(cueProgress(props, "Allah'ın rızasını gözetmektir.", 0.08, 0.42, 1.0));
  const retractT = easeInOutCubic(cueProgress(props, 'çıkar sağlamak veya insanların övgüsünü', 0.42, 0.72, 1.2));
  const showSamimiyet = hasReachedCue(props, 'samimiyetle gerçekleştirir.', 0.72);

  useSceneSfx(showSamimiyet, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İhlas Nedir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[40px] font-black text-teal-900">İhlas</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İhlas Nedir"
      eyebrow="14 • Temel Kavram"
      title="İhlas Nedir?"
      rightTag="Yalnızca Allah Rızası"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Calligraphy visual */}
        <div className="col-span-4 min-h-0 rounded-2xl bg-white border border-stone-300 shadow-lg p-4 flex flex-col overflow-hidden">
          <div className="flex-1 min-h-0 rounded-xl overflow-hidden bg-stone-50 border border-stone-200 flex items-center justify-center">
            <img src={`${ASSET_BASE}/quran-calligraphy.jpg`} alt="Kur'an hat sanatı" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Right: Central İhlas macro focus with retracting distractors */}
        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-stone-300 shadow-lg p-6 relative flex flex-col items-center justify-center overflow-hidden">
          {/* Retracting distractor pills */}
          <div
            className="absolute top-8 left-10 px-4 py-2 rounded-full bg-rose-50 border border-rose-300 text-rose-900 text-[16px] font-bold"
            style={{
              opacity: Math.max(0.15, 1 - retractT * 0.85),
              transform: `translate(${r2(-retractT * 30)}px, ${r2(-retractT * 16)}px)`,
            }}
          >
            Çıkar Beklentisi
          </div>
          <div
            className="absolute top-8 right-10 px-4 py-2 rounded-full bg-rose-50 border border-rose-300 text-rose-900 text-[16px] font-bold"
            style={{
              opacity: Math.max(0.15, 1 - retractT * 0.85),
              transform: `translate(${r2(retractT * 30)}px, ${r2(-retractT * 16)}px)`,
            }}
          >
            İnsan Övgüsü
          </div>

          {/* Center İhlas medallion */}
          <div
            className="px-12 py-8 rounded-3xl bg-teal-700 text-white text-center shadow-xl"
            style={{ transform: `scale(${r2(lerp(0.95, 1.06, zoomT))})` }}
          >
            <div className="text-[48px] font-black tracking-tight">İhlas</div>
            <div className="text-[19px] font-bold text-teal-100 mt-1">
              Yalnızca Allah&apos;ın Rızasını Gözetmek
            </div>
          </div>

          <CueReveal visible={showSamimiyet}>
            <div className="mt-6 px-6 py-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-[20px] font-bold flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              <span>İyilikleri çıkar gözetmeden, samimiyetle gerçekleştirmek</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — RİYA VE İHLAS ARASINDAKİ FARK (data-visualization) */
export function MaunScene15RiyaVeIhlasFarki(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const dividerT = easeInOutCubic(cueProgress(props, 'temel fark niyettir.', 0.08, 0.36, 1.0));
  const showRiya = hasReachedCue(props, 'gösteriş amacıyla yapmaktır.', 0.38);
  const showIhlas = hasReachedCue(props, "Allah'ın rızasını gözeterek samimiyetle", 0.68);

  useSceneSfx(showIhlas, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Riya ve İhlas Farkı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">Riya ve İhlas • Temel Fark: Niyet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Riya ve İhlas Arasındaki Fark"
      eyebrow="15 • Kavram Karşılaştırması"
      title="Riya ve İhlas Arasındaki Fark"
      rightTag="Temel Fark: Niyet"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Top Axis */}
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-3 text-center shrink-0">
          <span className="text-[22px] font-black text-amber-950">Temel Fark: Niyet</span>
        </div>

        <div className="grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-4 flex-1 min-h-0 items-stretch">
          {/* Left: Riya */}
          <div className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-rose-400 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
            <div className="text-[28px] font-black text-rose-900">Riya</div>
            <CueReveal visible={showRiya}>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-[18px] font-bold text-rose-950">
                  Gösteriş ve insanların takdirini kazanma isteği
                </div>
                <div className="text-[16px] font-medium text-slate-600">
                  Davranışın amacı başkalarının övgüsünü almaktır.
                </div>
              </div>
            </CueReveal>
            <div className="text-[15px] font-bold text-rose-700">Odak: İnsanların bakışı</div>
          </div>

          {/* Center vertical divider drawing */}
          <div className="col-span-1 flex items-center justify-center">
            <div className="w-1.5 h-full rounded-full bg-stone-200 overflow-hidden flex items-start">
              <div className="w-full bg-teal-700" style={{ height: `${Math.round(dividerT * 100)}%` }} />
            </div>
          </div>

          {/* Right: İhlas */}
          <div className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
            <div className="text-[28px] font-black text-teal-900">İhlas</div>
            <CueReveal visible={showIhlas}>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-[18px] font-bold text-teal-950">
                  Samimiyet ve Allah&apos;ın rızasını gözetme
                </div>
                <div className="text-[16px] font-medium text-slate-600">
                  Yardım açık da olsa gizli de olsa esas olan samimi niyettir.
                </div>
              </div>
            </CueReveal>
            <div className="text-[15px] font-bold text-teal-700">Odak: Kalpteki samimi niyet</div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
