'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Flame,
  Leaf,
  Wind,
} from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  FkdStage,
  PhotoCard,
  r2,
  useFkdSfx,
} from './shared';

/** SAHNE 08 — KİMYASAL DEĞİŞİM NEDİR? (macro-focus) */
export function FkdScene08ChemicalDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const burnT = easeInOutCubic(cueProgress(props, 'kâğıt yandığında', 0.16, 0.45, 1.2));
  const newMatter = hasReachedCue(props, 'yeni maddeler oluşur', 0.45);
  const lostProps = hasReachedCue(props, 'özelliklerini kaybetmesi', 0.65);
  const defShow = hasReachedCue(props, 'kimyasal değişim denir', 0.84);

  useFkdSfx(newMatter, props.isPlaying, 'soft-alert', 0.15);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Kimyasal Değişim Nedir?" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[28px] font-black text-slate-800">
            Başlangıç Kâğıdı
          </div>
          <PhotoCard src={`${ASSET_BASE}/burnt-paper.jpg`} alt="Yanmış kâğıt" label="Kül ve Duman" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Yeni Bir Madde Oluşuyor"
      eyebrow="Temel Kavram • Kimyasal Değişim"
      title="Yeni Bir Madde Oluşuyor"
      tag="Kimyasal Değişim"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 gap-6 items-stretch">
        {/* Sol: Temiz Kâğıt -> Yanma -> Kül Dönüşümü */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col gap-4 overflow-hidden">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[16px] font-bold">
              Yanma Dönüşümü
            </span>
            <span className="text-[16px] font-semibold text-slate-600">
              {newMatter ? 'Kül ve gaz oluştu' : 'Başlangıç maddesi: Kâğıt'}
            </span>
          </div>

          <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center">
            {/* Temiz kâğıt katmanı */}
            <div
              className="absolute inset-4 rounded-xl bg-white border-2 border-slate-300 shadow-inner flex flex-col items-center justify-center gap-2"
              style={{ opacity: r2(lerp(1, 0.08, burnT)) }}
            >
              <div className="text-[28px] font-black text-slate-800">Beyaz Kâğıt</div>
              <div className="text-[17px] font-medium text-slate-500">Başlangıçtaki madde</div>
            </div>

            {/* Yanmış kâğıt ve kül fotoğrafı */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ASSET_BASE}/burnt-paper.jpg`}
              alt="Yanmış kâğıt ve kül"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: r2(burnT),
                clipPath: `inset(0 ${r2(lerp(100, 0, burnT))}% 0 0)`,
              }}
            />
          </div>
        </div>

        {/* Sağ: Sıralı Açıklama Kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={newMatter}>
            <div className="rounded-2xl bg-white border-l-4 border-amber-600 border border-slate-200 p-5 shadow-sm">
              <div className="text-[20px] font-extrabold text-slate-900">1. İç Yapı Değişir</div>
              <p className="text-[17px] text-slate-600 mt-1">
                Kâğıt yandığında yalnızca şekli değil, iç yapısı da değişir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={lostProps}>
            <div className="rounded-2xl bg-white border-l-4 border-rose-600 border border-slate-200 p-5 shadow-sm">
              <div className="text-[20px] font-extrabold text-slate-900">2. Eski Özellikler Kaybolur</div>
              <p className="text-[17px] text-slate-600 mt-1">
                Kül ve duman, başlangıçtaki kâğıdın özelliklerini taşımaz.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={defShow}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-[22px] font-black text-amber-950">
                <Flame className="w-6 h-6 text-amber-700" />
                <span>Kimyasal Değişim</span>
              </div>
              <p className="text-[18px] font-bold text-amber-900 mt-1">
                Maddenin kimliği değişir ve yeni maddeler oluşur.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 09 — KİMYASAL DEĞİŞİMDE TANECİK YAPISI (spatial-transformation) */
export function FkdScene09ChemicalParticles(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const physicalHint = hasReachedCue(props, 'taneciklerin kimliği korunuyordu', 0.08);
  const switchState = hasReachedCue(props, 'durum farklıdır', 0.28);
  const rearrangeT = easeInOutCubic(cueProgress(props, 'taneciklerin yapısı değişir', 0.36, 0.72, 1.3));
  const newProductShow = hasReachedCue(props, 'yeni maddeler meydana gelir', 0.65);
  const innerShow = hasReachedCue(props, 'iç yapısı da değişmiştir', 0.84);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Tanecikler Yeniden Düzenlenir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-amber-700">Bağlar Kopar • Yeni Moleküller Oluşur</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Tanecikler Yeniden Düzenlenir"
      eyebrow="Tanecik Modeli • Bağların Yeniden Düzenlenmesi"
      title="Tanecikler Yeniden Düzenlenir"
      tag="Kimyasal değişim = Yeni madde"
      caption={innerShow ? 'Atomlar yok olmaz; yeniden düzenlenerek yeni maddeler oluşturur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-8 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[16px] font-bold">
              {rearrangeT < 0.4 ? 'Başlangıç Tanecikleri (A₂ + B₂)' : 'Yeni Ürün Tanecikleri (2 AB)'}
            </span>
            <span className="text-[16px] font-bold text-slate-600">
              {physicalHint && !switchState ? 'Fizikselden farklı olarak...' : 'Atom sayısı korunur'}
            </span>
          </div>

          <svg viewBox="0 0 720 300" className="w-full h-[280px]">
            <rect x="16" y="16" width="688" height="268" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />

            {/* Üst molekül çifti: Mavi-Mavi -> Mavi-Turuncu */}
            {/* Mavi atom 1 */}
            <circle cx={r2(lerp(180, 260, rearrangeT))} cy={r2(lerp(100, 95, rearrangeT))} r="24" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
            {/* Mavi atom 2 */}
            <circle cx={r2(lerp(228, 260, rearrangeT))} cy={r2(lerp(100, 205, rearrangeT))} r="24" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />

            {/* Turuncu atom 1 */}
            <circle cx={r2(lerp(490, 310, rearrangeT))} cy={r2(lerp(100, 95, rearrangeT))} r="22" fill="#D97706" stroke="#B45309" strokeWidth="3" />
            {/* Turuncu atom 2 */}
            <circle cx={r2(lerp(534, 310, rearrangeT))} cy={r2(lerp(100, 205, rearrangeT))} r="22" fill="#D97706" stroke="#B45309" strokeWidth="3" />

            {/* Bağ etiketi */}
            <text x="360" y="258" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="700">
              {rearrangeT < 0.45 ? 'Mevcut bağlar kopuyor...' : 'Yeni bağlar kuruldu → Yeni özellikte madde!'}
            </text>
          </svg>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4">
          <CueReveal visible={switchState}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="text-[19px] font-extrabold text-slate-900">1. Bağlar Değişir</div>
              <p className="text-[16px] text-slate-600 mt-1">
                Başlangıç tanecikleri arasındaki bağlar kopar, atomlar yeniden düzenlenir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={newProductShow}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-5 shadow-sm">
              <div className="text-[19px] font-extrabold text-amber-950">2. Yeni Ürünler Oluşur</div>
              <p className="text-[16px] text-amber-900 mt-1">
                Oluşan yeni tanecikler, başlangıçtaki maddeden farklı özellikler taşır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 10 — KİMYASAL DEĞİŞİMİN BELİRTİLERİ (process-flow) */
export function FkdScene10Indicators(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const colorShow = hasReachedCue(props, 'renk değişimidir', 0.14);
  const caramelShow = hasReachedCue(props, 'şeker zamanla kararır', 0.28);
  const gasShow = hasReachedCue(props, 'gaz çıkışıdır', 0.42);
  const heatLightShow = hasReachedCue(props, 'ısı veya ışık', 0.68);
  const warningShow = hasReachedCue(props, 'kesin kanıt değildir', 0.84);

  useFkdSfx(colorShow, props.isPlaying, 'soft-pop', 0.14);
  useFkdSfx(gasShow, props.isPlaying, 'soft-pop', 0.14);
  useFkdSfx(heatLightShow, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Kimyasal Değişim Belirtileri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <PhotoCard src={`${ASSET_BASE}/caramelized-sugar.jpg`} alt="Kararmış şeker" label="Renk Değişimi" />
          <PhotoCard src={`${ASSET_BASE}/gas-bubbles-reaction.jpg`} alt="Gaz kabarcıkları" label="Gaz Çıkışı" />
          <PhotoCard src={`${ASSET_BASE}/wood-flame.jpg`} alt="Isı ve ışık" label="Isı & Işık" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Değişimi Nasıl Anlarız?"
      eyebrow="Gözlemlenebilir İpuçları"
      title="Değişimi Nasıl Anlarız?"
      tag="Renk • Gaz • Isı • Işık"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 gap-5 items-stretch">
          <PhotoCard
            src={`${ASSET_BASE}/caramelized-sugar.jpg`}
            alt="Isıtılarak karartılmış şeker"
            label="1. Renk Değişimi"
            sublabel={caramelShow ? 'Isıtılan şeker kararır' : 'Belirti 1'}
            className={`col-span-4 ${colorShow ? 'border-2 border-amber-400' : ''}`}
          />

          <CueReveal visible={gasShow} className="col-span-4 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/gas-bubbles-reaction.jpg`}
              alt="Kimyasal tepkimede gaz kabarcıkları"
              label="2. Gaz Çıkışı"
              sublabel="Tepkimede kabarcıklar oluşur"
              className="w-full border-2 border-sky-400"
            />
          </CueReveal>

          <CueReveal visible={heatLightShow} className="col-span-4 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/wood-flame.jpg`}
              alt="Yanma sırasında ısı ve ışık"
              label="3. Isı ve Işık Yayılması"
              sublabel="Alev ve enerji açığa çıkar"
              className="w-full border-2 border-rose-400"
            />
          </CueReveal>
        </div>

        <CueReveal visible={warningShow} className="shrink-0">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 px-6 py-3 flex items-center justify-center gap-3 shadow-sm">
            <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />
            <span className="text-[19px] font-extrabold text-amber-950">
              Unutma: Bu belirtiler ipucu verir; tek başlarına her durumda kesin kanıt değildir!
            </span>
          </div>
        </CueReveal>
      </div>
    </FkdStage>
  );
}

/** SAHNE 11 — PASLANMA: YENİ MADDE OLUŞUMU (before-after) */
export function FkdScene11Rusting(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rustShow = hasReachedCue(props, 'kahverengi bir tabaka', 0.16);
  const oxygenShow = hasReachedCue(props, 'oksijenle ve nemin etkisiyle', 0.46);
  const newMatter = hasReachedCue(props, 'yeni maddeler oluşur', 0.65);
  const conclusion = hasReachedCue(props, 'paslanma kimyasal değişimdir', 0.85);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Paslanma = Kimyasal Değişim" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/clean-iron.jpg`} alt="Temiz demir" label="Temiz Demir" />
          <PhotoCard src={`${ASSET_BASE}/rusty-iron.jpg`} alt="Paslı demir" label="Paslanmış Demir" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Demir Neden Paslanır?"
      eyebrow="Günlük Yaşamdan Örnek • Paslanma"
      title="Demir Neden Paslanır?"
      tag="Paslanma = Kimyasal Değişim"
      caption={conclusion ? 'Demirin yalnızca görünüşü değil, kimliği de değişir — paslanma kimyasal değişimdir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/clean-iron.jpg`}
          alt="Temiz demir yüzeyi"
          label="Öncesi: Temiz Demir"
          sublabel="Parlak metalik yapı"
          className="col-span-4 border-2 border-slate-300"
        />

        <div className="col-span-4 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-center items-center gap-4">
          <div className="px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[16px] font-bold">
            Hava (O₂) + Nem (H₂O)
          </div>
          <ArrowRight className="w-10 h-10 text-amber-600" />
          <CueReveal visible={oxygenShow}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 text-center">
              <div className="text-[19px] font-black text-amber-950">Yavaş Oksidasyon</div>
              <p className="text-[16px] text-amber-900 mt-1">
                {newMatter ? 'Pas adı verilen yeni maddeler oluşur.' : 'Demir oksijenle tepkimeye girer.'}
              </p>
            </div>
          </CueReveal>
        </div>

        <div className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${rustShow ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/rusty-iron.jpg`}
            alt="Paslanmış demir yüzeyi"
            label="Sonrası: Paslı Demir"
            sublabel="Kahverengi yeni madde tabakası"
            className="w-full border-2 border-amber-400"
          />
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 12 — YANMA: ISI VE IŞIK AÇIĞA ÇIKAR (macro-focus) */
export function FkdScene12Combustion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const newMatter = hasReachedCue(props, 'yeni maddeler oluşur', 0.25);
  const heatLight = hasReachedCue(props, 'ısı ve ışık yayılır', 0.45);
  const lostProps = hasReachedCue(props, 'eski özelliklerini korumaz', 0.68);
  const conclusion = hasReachedCue(props, 'kimyasal değişim örneğidir', 0.85);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Yanma Bir Kimyasal Değişimdir" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/wood-flame.jpg`} alt="Yanan odun" label="Isı ve Işık" />
          <PhotoCard src={`${ASSET_BASE}/burning-wood-charcoal.jpg`} alt="Kömürleşmiş odun" label="Kömür ve Kül" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Yanma Bir Kimyasal Değişimdir"
      eyebrow="Kimyasal Değişim • Yanma"
      title="Yanma Bir Kimyasal Değişimdir"
      tag="Yeni maddeler + Isı + Işık"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/wood-flame.jpg`}
          alt="Yanan odun ve alevler"
          label="Yanma Süreci"
          sublabel={heatLight ? 'Çevreye ısı ve ışık yayılır' : 'Alev oluşumu'}
          className="col-span-5 border-2 border-rose-300"
        />

        <CueReveal visible={newMatter} className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/burning-wood-charcoal.jpg`}
            alt="Kömürleşmiş odun"
            label="Yanma Sonrası Ürünler"
            sublabel="Kömür, kül ve gazlar"
            className="w-full border-2 border-amber-300"
          />
        </CueReveal>

        <div className="col-span-3 flex flex-col justify-center gap-4">
          <CueReveal visible={lostProps}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="text-[19px] font-extrabold text-slate-900">Eski Özellik Kalmaz</div>
              <p className="text-[16px] text-slate-600 mt-1">
                Kül ve kömür, başlangıçtaki odun ya da kâğıttan tamamen farklıdır.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={conclusion}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-400 p-5 shadow-sm">
              <div className="text-[20px] font-black text-rose-950">Kimyasal Değişimdir</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 13 — ÇÜRÜME, KÜFLENME VE YAPRAKLARIN SARARMASI (timeline-map) */
export function FkdScene13Decay(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rotShow = hasReachedCue(props, 'meyve çürüyebilir', 0.36);
  const leafShow = hasReachedCue(props, 'yaprakları sonbaharda sararabilir', 0.54);
  const newMatter = hasReachedCue(props, 'yeni maddeler oluşur', 0.72);
  const conclusion = hasReachedCue(props, 'kimyasal değişim örnekleridir', 0.86);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Doğada Gerçekleşen Değişimler" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <PhotoCard src={`${ASSET_BASE}/moldy-bread.jpg`} alt="Küflü ekmek" label="Küflenme" />
          <PhotoCard src={`${ASSET_BASE}/rotting-fruit.jpg`} alt="Çürük meyve" label="Çürüme" />
          <PhotoCard src={`${ASSET_BASE}/autumn-leaf.jpg`} alt="Sarı yaprak" label="Sararma" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Doğada Gerçekleşen Değişimler"
      eyebrow="Doğal Süreçler • Zaman Çizgisi"
      title="Doğada Gerçekleşen Değişimler"
      tag="Küflenme • Çürüme • Sararma"
      caption={conclusion ? 'Küflenme, çürüme ve yaprak sararması kimyasal değişim örnekleridir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/moldy-bread.jpg`}
            alt="Küflenmiş ekmek"
            label="1. Ekmeğin Küflenmesi"
            sublabel={newMatter ? 'Yapısı değişti, yeni maddeler oluştu' : 'Küf mantarları yapıyı değiştirir'}
            className="w-full border-2 border-emerald-300"
          />
        </div>

        <CueReveal visible={rotShow} className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/rotting-fruit.jpg`}
            alt="Çürüyen meyve"
            label="2. Meyvenin Çürümesi"
            sublabel="İç yapı bozulur, koku ve renk değişir"
            className="w-full border-2 border-amber-300"
          />
        </CueReveal>

        <CueReveal visible={leafShow} className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/autumn-leaf.jpg`}
            alt="Sonbaharda sararan yaprak"
            label="3. Yaprağın Sararması"
            sublabel="Klorofil parçalanır, kimliği değişir"
            className="w-full border-2 border-yellow-400"
          >
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 border border-yellow-400 text-amber-900 text-[14px] font-bold flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-amber-600" />
              <span>Sonbahar</span>
            </div>
          </PhotoCard>
        </CueReveal>
      </div>
    </FkdStage>
  );
}

/** SAHNE 14 — PİŞME VE MAYALANMA (process-flow) */
export function FkdScene14CookingFermentation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rawShow = hasReachedCue(props, 'Çiğ yumurta ısıtıldığında', 0.16);
  const cookedShow = hasReachedCue(props, 'pişerek farklı özellikler', 0.34);
  const yeastShow = hasReachedCue(props, 'Hamura maya eklendiğinde', 0.52);
  const riseT = easeOutCubic(cueProgress(props, 'yapısı değişerek kabarır', 0.6, 0.82, 1.0));
  const conclusion = hasReachedCue(props, 'kimyasal değişimdir', 0.86);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Pişme ve Mayalanma" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/cooked-egg.jpg`} alt="Pişmiş yumurta" label="Pişme" />
          <PhotoCard src={`${ASSET_BASE}/fermenting-dough.jpg`} alt="Mayalanmış hamur" label="Mayalanma" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Mutfakta Kimyasal Değişim"
      eyebrow="Günlük Yaşam • Mutfak Kimyası"
      title="Mutfakta Kimyasal Değişim"
      tag="Pişme ve Mayalanma"
      caption={conclusion ? 'Yumurtanın pişmesi ve hamurun mayalanması kimyasal değişimdir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 gap-6 items-stretch">
        {/* Sol: Çiğ -> Pişmiş Yumurta */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col gap-3 min-h-0 overflow-hidden">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[16px] font-bold">
              1. Yumurtanın Pişmesi
            </span>
            <span className="text-[15px] font-semibold text-slate-600">
              {cookedShow ? 'Isıyla protein yapısı değişti' : rawShow ? 'Çiğ yumurta ısıtılıyor' : 'Mutfak örneği'}
            </span>
          </div>
          <div className="flex-1 min-h-0 grid grid-cols-2 gap-3">
            <PhotoCard src={`${ASSET_BASE}/raw-egg.jpg`} alt="Çiğ yumurta" label="Çiğ" />
            <CueReveal visible={cookedShow} className="min-h-0 flex">
              <PhotoCard src={`${ASSET_BASE}/cooked-egg.jpg`} alt="Pişmiş yumurta" label="Pişmiş" className="w-full border-2 border-amber-400" />
            </CueReveal>
          </div>
        </div>

        {/* Sağ: Hamurun Mayalanması */}
        <CueReveal visible={yeastShow} className="col-span-6 min-h-0 flex">
          <div className="w-full rounded-2xl bg-white border-2 border-teal-300 shadow-sm p-5 flex flex-col gap-3 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[16px] font-bold">
                2. Hamurun Mayalanması
              </span>
              <span className="text-[15px] font-semibold text-teal-700 flex items-center gap-1">
                <Wind className="w-4 h-4" />
                <span>Gaz kabarcıklarıyla kabarır</span>
              </span>
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${ASSET_BASE}/fermenting-dough.jpg`}
                alt="Mayalanarak kabaran hamur"
                className="w-full h-full object-cover"
                style={{ transform: `scale(${r2(lerp(1.0, 1.08, riseT))})` }}
              />
            </div>
            <div className="text-[17px] font-bold text-slate-800 text-center shrink-0">
              Maya + Şeker → Gaz çıkışı ve yeni yapı
            </div>
          </div>
        </CueReveal>
      </div>
    </FkdStage>
  );
}
