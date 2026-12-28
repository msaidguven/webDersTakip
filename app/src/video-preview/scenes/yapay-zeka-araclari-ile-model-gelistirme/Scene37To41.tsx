'use client';

import React from 'react';
import {
  Award,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Scale,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  cueRemainingSec,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSETS,
  CueReveal,
  ModelStage,
  ThinkTimerPill,
  useModelSfx,
} from './shared';

/** SAHNE 37 – Konu özeti */
export function Scene37LessonSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'veri toplama ile başlar', 0.28);
  const s2 = hasReachedCue(props, 'test yapılır', 0.5);
  const s3 = hasReachedCue(props, 'robotik sistemlerde', 0.7);
  const s4 = hasReachedCue(props, 'gizlilik ve telif', 0.85);

  const items = [
    { id: '1', title: '1. Problem & Veri', sub: 'Veri toplama ve etiketleme', active: s1, Icon: Database, color: '#0284C7', bg: '#E0F2FE' },
    { id: '2', title: '2. Eğitim & Test', sub: 'Öğrenme, test ve iyileştirme', active: s2, Icon: Cpu, color: '#2563EB', bg: '#DBEAFE' },
    { id: '3', title: '3. Uygulama', sub: 'Çevrim içi ve robotik sistemler', active: s3, Icon: Bot, color: '#0D9488', bg: '#CCFBF1' },
    { id: '4', title: '4. Değerlendirme', sub: 'Fayda, doğruluk, gizlilik, telif', active: s4, Icon: ShieldCheck, color: '#059669', bg: '#ECFDF5' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Neler Öğrendik?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Neler Öğrendik?</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Neler Öğrendik?"
      title="Neler Öğrendik?"
      rightTag="Konu Özeti"
      caption="Problem → Veri → Eğitim → Test → Uygulama → Değerlendirme"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-4 gap-5 items-center">
        {items.map((it, idx) => {
          const Icon = it.Icon;
          return (
            <div
              key={it.id}
              className="rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col items-center text-center gap-3"
              style={{
                borderColor: it.active ? it.color : '#CBD5E1',
                opacity: idx === 0 || it.active ? 1 : 0.28,
                transform: `translateY(${it.active ? 0 : 10}px)`,
                transition: 'all 320ms ease',
              }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: it.bg }}>
                <Icon className="w-8 h-8" style={{ color: it.color }} />
              </div>
              <div className="text-[20px] font-black text-slate-900">{it.title}</div>
              <div className="text-[15px] font-semibold text-slate-600">{it.sub}</div>
            </div>
          );
        })}
      </div>
    </ModelStage>
  );
}

/** SAHNE 38 – Kontrol sorusu 1 (pauseAfterSec: 4) */
export function Scene38Quiz1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerHit = hasReachedCue(props, 'doğru cevap B', 0.68);
  const rem = cueRemainingSec(props, 'doğru cevap B', 0.68);
  useModelSfx(answerHit, props.isPlaying, 'correct', 0.16);

  const options = [
    { key: 'A', text: 'Veri toplama', correct: false },
    { key: 'B', text: 'Veri etiketleme', correct: true },
    { key: 'C', text: 'Model testi', correct: false },
    { key: 'D', text: 'Donanım entegrasyonu', correct: false },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Kontrol Sorusu 1</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Kontrol Sorusu 1: Veri Etiketleme"
      title="Kontrol Sorusu 1"
      rightTag="Veri Etiketleme"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[96px] flex flex-col justify-between">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch flex-1 min-h-0 overflow-hidden">
          <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm flex flex-col justify-between">
            <div className="text-[19px] font-black text-slate-900 leading-snug">
              Kedi ve köpek fotoğraflarının üzerine KEDİ ve KÖPEK ifadelerinin yazılması hangi işlemdir?
            </div>
            <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-3 my-2 h-[155px] shrink-0 min-h-0 overflow-hidden">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
                <img src={ASSETS.kedi} alt="Kedi" className="w-full h-full object-contain rounded" />
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
                <img src={ASSETS.kopek} alt="Köpek" className="w-full h-full object-contain rounded" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-[14px] font-bold text-sky-900">
              <Tag className="w-4 h-4" /> Sınıflandırma için isimlendirme
            </div>
          </div>

          <div className="col-span-7 flex flex-col justify-center gap-3">
            {options.map((opt) => {
              const isWin = answerHit && opt.correct;
              return (
                <div
                  key={opt.key}
                  className="rounded-2xl border-2 px-5 py-3.5 shadow-sm flex items-center justify-between transition-all"
                  style={{
                    backgroundColor: isWin ? '#ECFDF5' : '#FFFFFF',
                    borderColor: isWin ? '#059669' : '#CBD5E1',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-[17px]"
                      style={{
                        backgroundColor: isWin ? '#059669' : '#F1F5F9',
                        color: isWin ? '#FFFFFF' : '#0F172A',
                      }}
                    >
                      {opt.key}
                    </span>
                    <span className="text-[19px] font-extrabold text-slate-900">{opt.text}</span>
                  </div>
                  {isWin && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex justify-center shrink-0">
          <ThinkTimerPill active={!answerHit} remainingSec={rem} />
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 39 – Kontrol sorusu 2 (pauseAfterSec: 4) */
export function Scene39Quiz2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerHit = hasReachedCue(props, 'doğru cevap C', 0.68);
  const rem = cueRemainingSec(props, 'doğru cevap C', 0.68);
  useModelSfx(answerHit, props.isPlaying, 'correct', 0.16);

  const options = [
    { key: 'A', text: 'Veri toplamak', correct: false },
    { key: 'B', text: 'Fotoğrafları etiketlemek', correct: false },
    { key: 'C', text: 'Modelin başarısını ölçmek', correct: true },
    { key: 'D', text: 'Motoru çalıştırmak', correct: false },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Kontrol Sorusu 2</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Kontrol Sorusu 2: Eğitim ve Test Verisi"
      title="Kontrol Sorusu 2"
      rightTag="Eğitim ve Test"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[96px] flex flex-col justify-between">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch flex-1 min-h-0 overflow-hidden">
          <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm flex flex-col justify-between">
            <div className="text-[19px] font-black text-slate-900 leading-snug">
              Eğitilen bir modelin daha önce görmediği yeni fotoğraflarla denenmesinin amacı nedir?
            </div>
            <div className="h-[165px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
              <img src={ASSETS.camSise} alt="Yeni test verisi" className="w-full h-full object-contain rounded" />
            </div>
          </div>

          <div className="col-span-7 flex flex-col justify-center gap-3">
            {options.map((opt) => {
              const isWin = answerHit && opt.correct;
              return (
                <div
                  key={opt.key}
                  className="rounded-2xl border-2 px-5 py-3.5 shadow-sm flex items-center justify-between transition-all"
                  style={{
                    backgroundColor: isWin ? '#ECFDF5' : '#FFFFFF',
                    borderColor: isWin ? '#059669' : '#CBD5E1',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-[17px]"
                      style={{
                        backgroundColor: isWin ? '#059669' : '#F1F5F9',
                        color: isWin ? '#FFFFFF' : '#0F172A',
                      }}
                    >
                      {opt.key}
                    </span>
                    <span className="text-[19px] font-extrabold text-slate-900">{opt.text}</span>
                  </div>
                  {isWin && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex justify-center shrink-0">
          <ThinkTimerPill active={!answerHit} remainingSec={rem} />
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 40 – Kontrol sorusu 3 (pauseAfterSec: 4) */
export function Scene40Quiz3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerHit = hasReachedCue(props, 'doğru cevap C', 0.68);
  const rem = cueRemainingSec(props, 'doğru cevap C', 0.68);
  useModelSfx(answerHit, props.isPlaying, 'correct', 0.16);

  const options = [
    { key: 'A', text: 'Servo motor', correct: false },
    { key: 'B', text: 'LED', correct: false },
    { key: 'C', text: 'Yapay zekâ modeli', correct: true },
    { key: 'D', text: 'Atık kutusu kapağı', correct: false },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Kontrol Sorusu 3" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Kontrol Sorusu 3</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Kontrol Sorusu 3: Robotik Sistemler"
      title="Kontrol Sorusu 3"
      rightTag="Robotik Sistemler"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[96px] flex flex-col justify-between">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch flex-1 min-h-0 overflow-hidden">
          <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm flex flex-col justify-between">
            <div className="text-[19px] font-black text-slate-900 leading-snug">
              Akıllı çöp kutusunda pet şişeyi tanıyan ve plastik sınıfını belirleyen bileşen hangisidir?
            </div>
            <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-3 my-2 h-[155px] shrink-0 min-h-0 overflow-hidden">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
                <img src={ASSETS.petSise} alt="Pet şişe" className="w-full h-full object-contain rounded" />
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
                <img src={ASSETS.servoMotor} alt="Servo motor" className="w-full h-full object-contain rounded" />
              </div>
            </div>
          </div>

          <div className="col-span-7 flex flex-col justify-center gap-3">
            {options.map((opt) => {
              const isWin = answerHit && opt.correct;
              return (
                <div
                  key={opt.key}
                  className="rounded-2xl border-2 px-5 py-3.5 shadow-sm flex items-center justify-between transition-all"
                  style={{
                    backgroundColor: isWin ? '#ECFDF5' : '#FFFFFF',
                    borderColor: isWin ? '#059669' : '#CBD5E1',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-[17px]"
                      style={{
                        backgroundColor: isWin ? '#059669' : '#F1F5F9',
                        color: isWin ? '#FFFFFF' : '#0F172A',
                      }}
                    >
                      {opt.key}
                    </span>
                    <span className="text-[19px] font-extrabold text-slate-900">{opt.text}</span>
                  </div>
                  {isWin && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex justify-center shrink-0">
          <ThinkTimerPill active={!answerHit} remainingSec={rem} />
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 41 – Kapanış etkinliği (pauseAfterSec: 5) */
export function Scene41ClosingReflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerHit = hasReachedCue(props, 'iyi bir model', 0.68);
  const rem = cueRemainingSec(props, 'iyi bir model', 0.68);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Bir Modeli Başarılı Yapan Nedir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">İyi Model = Doğru + Güvenilir + Faydalı</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Bir Modeli Başarılı Yapan Nedir?"
      title="Bir Modeli Başarılı Yapan Nedir?"
      rightTag="Kapanış"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[96px] flex flex-col justify-between">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center flex-1 min-h-0">
          <div className="col-span-4 rounded-2xl bg-white border-2 border-sky-300 p-6 shadow-sm text-center flex flex-col items-center gap-3">
            <Sparkles className="w-10 h-10 text-sky-700" />
            <div className="text-[22px] font-black text-slate-900">Hızlı Çalışma</div>
            <div className="text-[15px] font-semibold text-slate-600">Sistemin hızlı karar vermesi</div>
          </div>

          <div className="col-span-4 flex flex-col items-center justify-center gap-3">
            <Scale className="w-12 h-12 text-amber-600" />
            <CueReveal visible={answerHit}>
              <div className="rounded-2xl bg-emerald-600 text-white px-5 py-3 text-center font-black text-[18px] shadow-md">
                Doğru + Güvenilir + Faydalı
              </div>
            </CueReveal>
          </div>

          <div className="col-span-4 rounded-2xl bg-white border-2 border-emerald-300 p-6 shadow-sm text-center flex flex-col items-center gap-3">
            <Award className="w-10 h-10 text-emerald-700" />
            <div className="text-[22px] font-black text-slate-900">Toplumsal Fayda</div>
            <div className="text-[15px] font-semibold text-slate-600">İnsanların yaşamına katkı sağlaması</div>
          </div>
        </div>

        <div className="mt-4 flex justify-center shrink-0">
          <ThinkTimerPill active={!answerHit} remainingSec={rem} label="Son Düşünce" />
        </div>
      </div>
    </ModelStage>
  );
}
