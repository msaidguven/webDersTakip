'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { PeriodicTableDiagram } from './PeriodicTableDiagram';
import { ASSET_BASE, CueReveal, PhotoCard, PsStage, ThinkTimerPill, usePsSfx } from './shared';

/** SAHNE 27 — YARI METALLER (macro-focus) */
export function PsScene27Metalloids(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const borShow = hasReachedCue(props, 'Bor', 0.2);
  const silisyumShow = hasReachedCue(props, 'silisyum', 0.26);
  const solidShow = hasReachedCue(props, 'katı hâlde', 0.42);
  const surfaceShow = hasReachedCue(props, 'parlak veya mat', 0.56);
  const workableShow = hasReachedCue(props, 'işlenebilirler', 0.72);

  usePsSfx(workableShow, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Yarı Metaller" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/boron.jpg`} alt="Bor" label="Bor (B)" />
          <PhotoCard src={`${ASSET_BASE}/silicon.jpg`} alt="Silisyum" label="Silisyum (Si)" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Yarı Metaller"
      eyebrow="Element Sınıfları • Yarı Metaller"
      title="İki Dünya Arasında"
      tag="Yarı Metaller: Bor • Silisyum"
      caption={workableShow ? 'Yarı metaller katıdır, kırılgan değildir ve işlenebilirler.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col gap-3">
          <div className="flex-1 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-2.5 flex items-center justify-center">
            <PeriodicTableDiagram highlightCategory="yarimetal" highlightSymbols={['B', 'Si']} />
          </div>
          <div className="shrink-0 rounded-xl bg-purple-50 border border-purple-300 px-3.5 py-2.5 text-[14px] font-bold text-purple-950">
            {workableShow
              ? 'Kırılgan değil → İşlenebilir'
              : surfaceShow
                ? 'Görünüş: Parlak veya mat'
                : solidShow
                  ? 'Oda sıcaklığında katı'
                  : 'Metaller ile ametaller arasında'}
          </div>
        </div>

        <div className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${borShow ? 'opacity-100' : 'opacity-100'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/boron.jpg`}
            alt="Bor elementi örneği"
            headerTag="Yarı Metal Örneği"
            label="Bor (B)"
            sublabel="Atom No: 5 • Katı"
            className="w-full border-2 border-purple-300"
          />
        </div>

        <div className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${silisyumShow ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/silicon.jpg`}
            alt="Silisyum kristali"
            headerTag="Yarı Metal Örneği"
            label="Silisyum (Si)"
            sublabel="Atom No: 14 • Parlak Katı"
            className={`w-full ${silisyumShow ? 'border-2 border-purple-400' : ''}`}
          />
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 28 — YARI İLETKEN TEKNOLOJİSİ (process-flow) */
export function PsScene28Semiconductor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const chipShow = hasReachedCue(props, 'çiplerin üretiminde', 0.36);
  const borGlassShow = hasReachedCue(props, 'borosilikat cam', 0.68);

  usePsSfx(chipShow, props.isPlaying, 'soft-pop', 0.15);
  usePsSfx(borGlassShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Silisyumun Teknolojik Gücü" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/silicon-chip.jpg`} alt="Mikroçip" label="Silisyum → Çip" />
          <PhotoCard src={`${ASSET_BASE}/borosilicate-glass.jpg`} alt="Borosilikat cam" label="Bor → Borosilikat Cam" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Silisyumun Teknolojik Gücü"
      eyebrow="Teknoloji ve Endüstri"
      title="Silisyumun Teknolojik Gücü"
      tag="Silisyum → Çip • Bor → Cam"
      caption={borGlassShow ? 'Silisyum mikroçip üretiminde, bor ise borosilikat cam yapımında kullanılır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Silisyum -> Çip */}
        <div className="min-h-0 rounded-2xl bg-white border-2 border-purple-300 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-950 text-[15px] font-black">
              Silisyum → Mikroçip
            </span>
            <Cpu className="w-6 h-6 text-purple-700" />
          </div>
          <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-2 items-stretch">
            <div className="col-span-5 min-h-0 flex">
              <PhotoCard src={`${ASSET_BASE}/silicon.jpg`} alt="Silisyum kristali" label="Silisyum (Si)" className="w-full" />
            </div>
            <div className="col-span-1 flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-purple-600" />
            </div>
            <div className={`col-span-5 min-h-0 flex transition-opacity duration-500 ${chipShow ? 'opacity-100' : 'opacity-30'}`}>
              <PhotoCard src={`${ASSET_BASE}/silicon-chip.jpg`} alt="Yarı iletken mikroçip" label="Elektronik Çip" className="w-full" />
            </div>
          </div>
        </div>

        {/* Sağ: Bor -> Borosilikat Cam */}
        <div className={`min-h-0 rounded-2xl bg-white border-2 shadow-sm p-4 flex flex-col gap-3 transition-opacity duration-500 ${borGlassShow ? 'opacity-100 border-teal-400' : 'opacity-35 border-slate-200'}`}>
          <div className="shrink-0 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[15px] font-black">
              Bor → Borosilikat Cam
            </span>
            <FlaskConical className="w-6 h-6 text-teal-700" />
          </div>
          <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-2 items-stretch">
            <div className="col-span-5 min-h-0 flex">
              <PhotoCard src={`${ASSET_BASE}/boron.jpg`} alt="Bor elementi" label="Bor (B)" className="w-full" />
            </div>
            <div className="col-span-1 flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-teal-600" />
            </div>
            <div className="col-span-5 min-h-0 flex">
              <PhotoCard src={`${ASSET_BASE}/borosilicate-glass.jpg`} alt="Borosilikat cam" label="Isıya Dayanıklı Cam" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 29 — DÖRT ELEMENT SINIFININ KARŞILAŞTIRILMASI (data-visualization) */
export function PsScene29FourClasses(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const metalShow = hasReachedCue(props, 'Metaller', 0.16);
  const ametalShow = hasReachedCue(props, 'Ametaller', 0.38);
  const semiShow = hasReachedCue(props, 'Yarı metaller', 0.58);
  const nobleShow = hasReachedCue(props, 'Soygazlar', 0.78);

  const activeCat = nobleShow
    ? 'soygaz'
    : semiShow
      ? 'yarimetal'
      : ametalShow
        ? 'ametal'
        : metalShow
          ? 'metal'
          : 'all';

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Dört Element Sınıfı" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram highlightCategory="all" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Dört Element Sınıfı"
      eyebrow="Bütüncül Karşılaştırma"
      title="Dört Element Sınıfı"
      tag="Metal • Ametal • Yarı Metal • Soygaz"
      caption={nobleShow ? 'Her element sınıfı tabloda belirli bir bölgede yer alır ve özgün özellikler taşır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram highlightCategory={activeCat} />
        </div>

        <div className="col-span-6 min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3.5 items-stretch">
          <PhotoCard
            src={`${ASSET_BASE}/copper-metal.jpg`}
            alt="Bakır metali"
            headerTag="Mavi • Metaller"
            label="Parlak & İyi İletken"
            sublabel="Tel ve levha olur"
            className="border-2 border-sky-400"
          />
          <CueReveal visible={ametalShow} className="min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/sulfur.jpg`}
              alt="Kükürt ametali"
              headerTag="Turuncu • Ametaller"
              label="Mat & Kırılgan"
              sublabel="Katı, sıvı veya gaz"
              className="w-full border-2 border-orange-400"
            />
          </CueReveal>
          <CueReveal visible={semiShow} className="min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/silicon.jpg`}
              alt="Silisyum yarı metali"
              headerTag="Mor • Yarı Metaller"
              label="Yarı İletken Özellik"
              sublabel="İki grup arasında"
              className="w-full border-2 border-purple-400"
            />
          </CueReveal>
          <CueReveal visible={nobleShow} className="min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/noble-gases.jpg`}
              alt="Soygazlar"
              headerTag="Yeşil • Soygazlar"
              label="8A Kararlı Gazlar"
              sublabel="Tek atomlu, tepkisiz"
              className="w-full border-2 border-emerald-400"
            />
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 30 — DİKKAT: HİDROJEN VE SOYGAZLAR (knowledge-challenge) */
export function PsScene30Attention(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hFocus = hasReachedCue(props, 'hidrojen', 0.2);
  const nobleFocus = hasReachedCue(props, 'soygazlar', 0.52);
  const ruleFocus = hasReachedCue(props, 'fiziksel ve kimyasal özelliklerini', 0.78);

  usePsSfx(hFocus, props.isPlaying, 'soft-alert', 0.14);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Karıştırılan İki Önemli Bilgi" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center text-[24px] font-black text-orange-900">
          Hidrojen = Ametal • Soygazlar = Özel Ametal Grubu
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Karıştırılan İki Önemli Bilgi"
      eyebrow="Dikkat Edilecek Noktalar"
      title="Karıştırılan İki Önemli Bilgi"
      tag="Hidrojen & Soygazlar"
      caption={ruleFocus ? 'Konumun yanında elementin fiziksel ve kimyasal özelliklerini de dikkate almalıyız.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            highlightGroups={nobleFocus ? [18] : undefined}
            highlightSymbols={['H', ...(nobleFocus ? ['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'] : [])]}
          />
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={hFocus}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-orange-900 font-black text-[19px]">
                <AlertTriangle className="w-6 h-6 text-orange-600 shrink-0" />
                1. Hidrojen = Ametal
              </div>
              <p className="text-[16px] font-semibold text-orange-950 mt-1.5">
                1. grupta bulunmasına rağmen metal değil, <strong>ametaldir</strong>.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={nobleFocus}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-emerald-900 font-black text-[19px]">
                <AlertTriangle className="w-6 h-6 text-emerald-600 shrink-0" />
                2. Soygazlar = Özel Ametal Grubu
              </div>
              <p className="text-[16px] font-semibold text-emerald-950 mt-1.5">
                8A grubunda yer alan özel bir <strong>ametal sınıfıdır</strong>.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 31 — ÇÖZÜMLÜ KONTROL SORUSU 1: TARİHSEL GELİŞİM (knowledge-challenge) */
export function PsScene31Quiz1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const thinkStart = hasReachedCue(props, 'Biraz düşünelim', 0.36);
  const answerReveal = hasReachedCue(props, "Doğru cevap Henry Moseley'dir", 0.56);
  const reasonReveal = hasReachedCue(props, 'Mendeleyev ise', 0.84);
  const timerRem = cueRemainingSec(props, "Doğru cevap Henry Moseley'dir", 0.56);

  usePsSfx(answerReveal, props.isPlaying, 'correct', 0.18);

  const options = [
    { key: 'A', label: 'Johann Döbereiner', correct: false },
    { key: 'B', label: 'Dmitri Mendeleyev', correct: false },
    { key: 'C', label: 'Henry Moseley', correct: true },
    { key: 'D', label: 'John Newlands', correct: false },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Bilgimizi Sınayalım" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-center text-[28px] font-black text-slate-900 text-center">
          Soru 1: Atom numarasına göre sıralayan kimdir?
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Bilgimizi Sınayalım"
      eyebrow="Kontrol Sorusu • 1"
      title="Bilgimizi Sınayalım"
      tag="Tarihsel Gelişim"
      caption={reasonReveal ? 'Moseley atom numarasını (proton sayısını), Mendeleyev atom ağırlığını esas aldı.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white border-2 border-teal-400 p-5 shadow-sm flex items-center gap-4">
          <HelpCircle className="w-9 h-9 text-teal-600 shrink-0" />
          <div className="text-[22px] font-black text-slate-900">
            Elementleri artan atom numaralarına göre sıralayarak modern periyodik sistemin temelini atan bilim insanı kimdir?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {options.map((opt) => {
            const isWin = answerReveal && opt.correct;
            const isDim = answerReveal && !opt.correct;
            return (
              <div
                key={opt.key}
                className={`rounded-2xl border-2 px-5 py-4 flex items-center justify-between transition-all ${
                  isWin
                    ? 'bg-emerald-50 border-emerald-500 shadow-md'
                    : isDim
                      ? 'bg-slate-50 border-slate-200 opacity-50'
                      : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-[18px] ${
                      isWin ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[20px] font-extrabold text-slate-900">{opt.label}</span>
                </div>
                {isWin && <CheckCircle2 className="w-7 h-7 text-emerald-600" />}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center min-h-[52px]">
          <ThinkTimerPill active={thinkStart && !answerReveal} remainingSec={timerRem} />
          {answerReveal && (
            <div className="px-5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-[17px] font-bold">
              Atom numarası = Proton sayısı (Moseley). Mendeleyev ise atom ağırlığına göre sıralamıştı.
            </div>
          )}
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 32 — ÇÖZÜMLÜ KONTROL SORUSU 2: GRUP VE PERİYOT (interface-simulation) */
export function PsScene32Quiz2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const thinkStart = hasReachedCue(props, 'Biraz düşünelim', 0.34);
  const answerReveal = hasReachedCue(props, 'Doğru cevap gruptur', 0.54);
  const periodCompare = hasReachedCue(props, 'Yatay sıralara ise periyot', 0.72);
  const timerRem = cueRemainingSec(props, 'Doğru cevap gruptur', 0.54);
  const sweepT = easeInOutCubic(cueProgress(props, 'Doğru cevap gruptur', 0.54, 0.8, 0.9));

  usePsSfx(answerReveal, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Yatay mı, Dikey mi?" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-center text-[28px] font-black text-slate-900">
          Grup = Dikey • Periyot = Yatay
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Yatay mı, Dikey mi?"
      eyebrow="Kontrol Sorusu • 2"
      title="Yatay mı, Dikey mi?"
      tag="Grup = Dikey • Periyot = Yatay"
      caption={periodCompare ? 'Unutma: Grup dikey sütun, periyot yatay sıradır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            showGroupLabels
            showPeriodLabels
            highlightGroups={answerReveal ? [1] : undefined}
            highlightPeriods={periodCompare ? [2] : undefined}
            sweepGroup={answerReveal ? { group: 1, progress: sweepT } : null}
            sweepPeriod={periodCompare ? { period: 2, progress: 1 } : null}
            dimNonHighlighted={answerReveal}
          />
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-sky-400 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase text-sky-800">Soru</div>
            <div className="text-[22px] font-black text-slate-900 mt-1">
              Periyodik tablodaki dikey sütunlara ne ad verilir?
            </div>
          </div>

          <ThinkTimerPill active={thinkStart && !answerReveal} remainingSec={timerRem} />

          <CueReveal visible={answerReveal}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <div className="text-[22px] font-black text-emerald-950">Doğru Cevap: Grup</div>
                <div className="text-[15px] font-semibold text-emerald-900">Dikey sütunlar grup olarak adlandırılır.</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={periodCompare}>
            <div className="rounded-xl bg-teal-50 border border-teal-300 p-3.5 text-[16px] font-extrabold text-teal-950">
              Yatay sıralar = Periyot • Dikey sütunlar = Grup
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 33 — ÇÖZÜMLÜ KONTROL SORUSU 3: ELEMENT SINIFLANDIRMASI (knowledge-challenge) */
export function PsScene33Quiz3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const thinkStart = hasReachedCue(props, 'Düşünmek için birkaç saniyen var', 0.36);
  const answerReveal = hasReachedCue(props, 'Doğru cevap hidrojendir', 0.56);
  const graphiteReveal = hasReachedCue(props, 'grafittir', 0.76);
  const timerRem = cueRemainingSec(props, 'Doğru cevap hidrojendir', 0.56);

  usePsSfx(answerReveal, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Hidrojenin Sınıfı Ne?" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-center text-[28px] font-black text-orange-900">
          Hidrojen: Ametal • Grafit: İletken Ametal
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Hidrojenin Sınıfı Ne?"
      eyebrow="Kontrol Sorusu • 3"
      title="Hidrojenin Sınıfı Ne?"
      tag="Hidrojen: Ametal • Grafit: İletken"
      caption={graphiteReveal ? 'Ametaller genellikle elektriği iletmez; ancak grafit elektriği iletebilir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border-2 border-orange-400 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase text-orange-800">Son Soru</div>
            <div className="text-[21px] font-black text-slate-900 mt-1">
              Periyodik tablonun 1. grubunda bulunmasına rağmen ametal özellik gösteren element hangisidir?
            </div>
          </div>

          <div className="flex-1 min-h-0 rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-center">
            <PeriodicTableDiagram
              highlightGroups={[1]}
              highlightSymbols={answerReveal ? ['H'] : undefined}
            />
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <ThinkTimerPill active={thinkStart && !answerReveal} remainingSec={timerRem} />

          <CueReveal visible={answerReveal}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <div className="text-[22px] font-black text-emerald-950">Doğru Cevap: Hidrojen (H)</div>
                <div className="text-[15px] font-semibold text-emerald-900">1. grupta yer alır ama ametaldir.</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={graphiteReveal} className="flex-1 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/graphite.jpg`}
              alt="Grafit örneği"
              headerTag="İkinci İstisna"
              label="Grafit (Karbon)"
              sublabel="Elektriği ileten tek ametal formu"
              className="w-full"
            />
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 34 — GENEL ÖZET VE BİLİMSEL DÜŞÜNME (timeline-map) */
export function PsScene34Closing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const groupsCue = hasReachedCue(props, 'grup ve periyotların', 0.18);
  const classesCue = hasReachedCue(props, 'elementlerin nasıl sınıflandırıldığını', 0.34);
  const questionCue = hasReachedCue(props, 'bilimsel bilgi hakkında ne gösterir', 0.62);
  const answerCue = hasReachedCue(props, 'Bilimsel bilginin yeni bulgularla gelişebildiğini', 0.85);
  const timerRem = cueRemainingSec(props, 'Bilimsel bilginin yeni bulgularla gelişebildiğini', 0.85);

  usePsSfx(answerCue, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Bilimsel Bilgi Sürekli Gelişir" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center text-[28px] font-black text-teal-900">
          Bilimsel Bilgi Sürekli Gelişir
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Bilimsel Bilgi Sürekli Gelişir"
      eyebrow="Genel Özet ve Bilimsel Düşünme"
      title="Bilimsel Bilgi Sürekli Gelişir"
      tag="Keşifler Yeni Sorular Doğurur"
      caption={answerCue ? 'Bilimsel bilgi yeni bulgularla gelişebilir ve değişebilir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            showGroupLabels={groupsCue}
            showPeriodLabels={groupsCue}
            highlightCategory={classesCue ? 'all' : 'none'}
          />
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold text-teal-800 uppercase">Öğrendiklerimiz</div>
            <ul className="mt-1.5 space-y-1 text-[15px] font-bold text-slate-800">
              <li>• Döbereiner’den Seaborg’a tarihsel gelişim</li>
              <li>• Artan atom numarasına göre 7 periyot, 18 grup</li>
              <li>• Metal, ametal, yarı metal ve soygazlar</li>
            </ul>
          </div>

          <ThinkTimerPill active={questionCue && !answerCue} remainingSec={timerRem} />

          <CueReveal visible={answerCue}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm flex items-start gap-3">
              <Sparkles className="w-7 h-7 text-teal-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[18px] font-black text-teal-950">Bilimsel Bilgi Gelişir</div>
                <p className="text-[15px] font-semibold text-teal-900 mt-0.5">
                  Yeni keşifler ve kanıtlar mevcut bilimsel bilgileri geliştirir ve güncelleyebilir.
                </p>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}
