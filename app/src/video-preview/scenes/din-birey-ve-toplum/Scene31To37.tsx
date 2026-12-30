'use client';

import React from 'react';
import {
  CheckCircle2,
  Compass,
  HeartHandshake,
  Home,
  Scale,
  Sparkles,
  Users,
} from 'lucide-react';
import { CinematicCameraLayer, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, MultipleChoiceStage, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 31: KONU ÖZETİ VE KAVRAM HARİTASI */
export function Scene31Summary(props: PreviewSceneProps) {
  const concepts = [
    { name: 'Din', desc: 'İyiye ve doğruya yönelten ilahi kurallar', phrase: 'Din, insanı iyiye', fb: 0.14, color: 'border-amber-500 bg-amber-50' },
    { name: 'Tevhit', desc: 'Allah’ın birliğine inanmak', phrase: 'Tevhit, Allah’ın', fb: 0.30, color: 'border-teal-600 bg-teal-50' },
    { name: 'Birey', desc: 'Toplumu oluşturan her insan', phrase: 'Birey, toplumu', fb: 0.44, color: 'border-sky-600 bg-sky-50' },
    { name: 'Toplum', desc: 'Ortak kültür ve sosyal ilişkiler', phrase: 'Toplum, ortak kültür', fb: 0.58, color: 'border-[#1E3A5F] bg-indigo-50' },
    { name: 'Helal Kazanç', desc: 'Emek ve dürüstlükle meşru gelir', phrase: 'Helal kazanç ise', fb: 0.72, color: 'border-emerald-600 bg-emerald-50' },
  ];
  const allShow = hasReachedCue(props, 'huzurlu bir yaşam', 0.86);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konu özeti kavram haritası"
      eyebrow="Kavram Sentezi"
      title="Öğrendiklerimizi birleştirelim"
      rightTag="5 Ana Kavram"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-4">
        <div className="grid grid-cols-5 gap-3.5">
          {concepts.map((c, idx) => {
            const show = idx === 0 || hasReachedCue(props, c.phrase, c.fb);
            return (
              <CueReveal key={c.name} visible={show} progress={idx === 0 ? 1 : cueProgress(props, c.phrase, c.fb, c.fb + 0.14, 0.5)}>
                <div className={`h-full rounded-2xl border-2 p-5 text-center shadow-sm flex flex-col justify-center gap-2 ${c.color}`}>
                  <div className="text-[22px] font-black text-slate-900">{c.name}</div>
                  <div className="text-[18px] font-semibold text-slate-700 leading-snug">{c.desc}</div>
                </div>
              </CueReveal>
            );
          })}
        </div>

        <CueReveal visible={allShow} progress={cueProgress(props, 'huzurlu bir yaşam', 0.86, 0.98, 0.5)} className="flex justify-center mt-2">
          <div className="px-9 py-4 rounded-2xl bg-[#1E3A5F] text-white text-[22px] font-black shadow-md">
            Hepsi bireyin ve toplumun huzurlu yaşamıyla ilişkilidir.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 32: DÜŞÜN VE YORUMLA (5 sn düşünme süresi!) */
export function Scene32Reflection(props: PreviewSceneProps) {
  const conceptsShow = hasReachedCue(props, 'dürüstlük ve adalet', 0.16);
  const thinkStarted = hasReachedCue(props, 'Bir düşün', 0.48, 1, 0.1);
  const answerShow = hasReachedCue(props, 'haklarına güvenmek ister', 0.78, 1, 0.1);
  const remaining = cueRemainingSec(props, 'haklarına güvenmek ister', 0.78, 1, 0.1);
  const showTimer = thinkStarted && !answerShow && remaining > 0.1;
  useSceneSfx(answerShow, props.isPlaying, 'victory', 0.16);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Düşün ve yorumla"
      eyebrow="Yorumlama Zamanı"
      title="Sen ne düşünüyorsun?"
      rightTag="5 sn Düşün"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center items-center gap-6">
        <div className="w-full max-w-[960px] rounded-3xl bg-white border-2 border-[#D6CCB8] px-10 py-8 shadow-sm text-center">
          <div className="text-[28px] font-black text-slate-900 leading-snug">
            Toplumsal hayatta dürüstlük ve adalet ilkeleri zayıflarsa insanlar birbirine daha fazla mı güvenir, yoksa güven azalır mı?
          </div>
          {conceptsShow && (
            <div className="mt-5 inline-flex items-center gap-3">
              <span className="px-5 py-1.5 rounded-full bg-amber-100 border border-amber-400 text-[19px] font-black text-amber-950">Dürüstlük</span>
              <span className="text-[20px] font-black text-slate-400">+</span>
              <span className="px-5 py-1.5 rounded-full bg-teal-100 border border-teal-500 text-[19px] font-black text-teal-950">Adalet</span>
            </div>
          )}
        </div>

        <div className="h-[52px] flex items-center justify-center">
          {showTimer && (
            <ThinkTimerPill
              label="Bir düşün..."
              secondsLeft={Math.ceil(remaining)}
              progress={clamp01(1 - remaining / 5)}
            />
          )}
          {answerShow && (
            <div className="inline-flex items-center gap-3 px-8 h-[52px] rounded-full bg-emerald-600 text-white text-[20px] font-black shadow-md">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              Güven azalır; çünkü insanlar haklarının korunacağını bilmek ister.
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 33: KONTROL SORUSU 1 — DİNİN TANIMI */
export function Scene33QuestionReligion(props: PreviewSceneProps) {
  const _showAnswer = hasReachedCue(props, 'doğru cevap B', 0.93, 1, 0.08);
  void _showAnswer;
  return (
    <MultipleChoiceStage
      props={props}
      eyebrow="Kontrol Sorusu 1"
      title="Din kavramını hatırlayalım"
      rightTag="Pekiştirme"
      question="Din aşağıdakilerden hangisidir?"
      options={[
        { letter: 'A', text: 'İnsanların zaman içinde oluşturduğu gelenekler bütünü.', phrase: 'A seçeneği', fallbackProgress: 0.14 },
        { letter: 'B', text: 'Akıl sahibi bireyleri özgür iradeleriyle iyiye ve doğruya yönelten ilahi kurallar bütünü.', phrase: 'B seçeneği', fallbackProgress: 0.28 },
        { letter: 'C', text: 'Yalnızca toplumsal ilişkileri düzenleyen kurallar.', phrase: 'C seçeneği', fallbackProgress: 0.48 },
        { letter: 'D', text: 'Kişilerin kendi isteklerine göre oluşturduğu alışkanlıklar.', phrase: 'D seçeneği', fallbackProgress: 0.62 },
      ]}
      correctLetter="B"
      thinkFallback={0.72}
      answerPhrase="doğru cevap B"
      answerFallback={0.93}
      visualSlot={<Compass className="w-10 h-10 text-teal-700" />}
    />
  );
}

/** SAHNE 34: KONTROL SORUSU 2 — TEVHİT VE ŞİRK */
export function Scene34QuestionTawhid(props: PreviewSceneProps) {
  const _showAnswer = hasReachedCue(props, 'Doğru cevap C', 0.90, 1, 0.08);
  void _showAnswer;
  return (
    <MultipleChoiceStage
      props={props}
      eyebrow="Kontrol Sorusu 2"
      title="Tevhit ve şirk"
      rightTag="Pekiştirme"
      question="Allah’ın birliğine inanmak ve kulluğu yalnızca O’na sunmak hangi kavramdır?"
      options={[
        { letter: 'A', text: 'Şirk', phrase: 'A seçeneği', fallbackProgress: 0.26 },
        { letter: 'B', text: 'Gıybet', phrase: 'B seçeneği', fallbackProgress: 0.38 },
        { letter: 'C', text: 'Tevhit', phrase: 'C seçeneği', fallbackProgress: 0.50 },
        { letter: 'D', text: 'Haset', phrase: 'D seçeneği', fallbackProgress: 0.62 },
      ]}
      correctLetter="C"
      thinkFallback={0.72}
      answerPhrase="Doğru cevap C"
      answerFallback={0.90}
      visualSlot={<Sparkles className="w-10 h-10 text-amber-600" />}
    />
  );
}

/** SAHNE 35: KONTROL SORUSU 3 — BİREY VE TOPLUM */
export function Scene35QuestionSociety(props: PreviewSceneProps) {
  const _showAnswer = hasReachedCue(props, 'Doğru cevap A', 0.95, 1, 0.08);
  void _showAnswer;
  return (
    <MultipleChoiceStage
      props={props}
      eyebrow="Kontrol Sorusu 3"
      title="Birey ve toplum ilişkisi"
      rightTag="Pekiştirme"
      question="Bir öğrencinin arkadaşına yardım etmesi ve bu davranışın sınıftaki diğer öğrencileri de olumlu etkilemesi hangi düşünceyi destekler?"
      options={[
        { letter: 'A', text: 'Bireysel davranışların toplumu etkilediğini.', phrase: 'A seçeneği', fallbackProgress: 0.28 },
        { letter: 'B', text: 'Toplumun bireylerden bağımsız olduğunu.', phrase: 'B seçeneği', fallbackProgress: 0.42 },
        { letter: 'C', text: 'Aile değerlerinin önemsiz olduğunu.', phrase: 'C seçeneği', fallbackProgress: 0.54 },
        { letter: 'D', text: 'Dinî ilkelerin yalnızca ekonomik hayatı düzenlediğini.', phrase: 'D seçeneği', fallbackProgress: 0.66 },
      ]}
      correctLetter="A"
      thinkFallback={0.76}
      answerPhrase="Doğru cevap A"
      answerFallback={0.95}
      visualSlot={<Users className="w-10 h-10 text-sky-700" />}
    />
  );
}

/** SAHNE 36: KONTROL SORUSU 4 — HELAL KAZANÇ */
export function Scene36QuestionHalal(props: PreviewSceneProps) {
  const _showAnswer = hasReachedCue(props, 'Doğru cevap C', 0.91, 1, 0.08);
  void _showAnswer;
  return (
    <MultipleChoiceStage
      props={props}
      eyebrow="Kontrol Sorusu 4"
      title="Helal kazanç ve adalet"
      rightTag="Pekiştirme"
      question="Aşağıdaki davranışlardan hangisi iktisadi hayatta dinin öngördüğü adalet ilkelerine uygundur?"
      options={[
        { letter: 'A', text: 'Ölçü ve tartıda eksik vermek.', phrase: 'A seçeneği', fallbackProgress: 0.24 },
        { letter: 'B', text: 'Haksız kazanç elde etmek için rüşvet vermek.', phrase: 'B seçeneği', fallbackProgress: 0.38 },
        { letter: 'C', text: 'Çalışanın emeğinin karşılığını zamanında ödemek.', phrase: 'C seçeneği', fallbackProgress: 0.52 },
        { letter: 'D', text: 'Borçlu kişiyi ödeme güçlüğüne rağmen zorlamak.', phrase: 'D seçeneği', fallbackProgress: 0.66 },
      ]}
      correctLetter="C"
      thinkFallback={0.76}
      answerPhrase="Doğru cevap C"
      answerFallback={0.95}
      visualSlot={<Scale className="w-10 h-10 text-emerald-700" />}
    />
  );
}

/** SAHNE 37: FİNAL — DİN, BİREY VE TOPLUM */
export function Scene37Final(props: PreviewSceneProps) {
  const f1 = hasReachedCue(props, 'anlam arayışına', 0.14);
  const f2 = hasReachedCue(props, 'İbadetler', 0.26);
  const f3 = hasReachedCue(props, 'Aile', 0.40);
  const f4 = hasReachedCue(props, 'dürüstlük ve adalet', 0.58);
  const finalShow = hasReachedCue(props, 'huzurlu bir toplum', 0.78);

  const pillars = [
    { label: 'Anlam Arayışı', desc: 'Din insana rehberlik eder.', icon: Compass, color: 'border-amber-500 bg-amber-50 text-amber-800', show: f1 || props.progress >= 0, p: Math.max(0.5, cueProgress(props, 'anlam arayışına', 0.14, 0.28, 0.5)) },
    { label: 'İbadet ve Ahlak', desc: 'Davranışları güzelleştirir.', icon: HeartHandshake, color: 'border-teal-600 bg-teal-50 text-teal-800', show: f2, p: cueProgress(props, 'İbadetler', 0.26, 0.42, 0.5) },
    { label: 'Aile', desc: 'Değerlerin ilk okuludur.', icon: Home, color: 'border-sky-600 bg-sky-50 text-sky-800', show: f3, p: cueProgress(props, 'Aile', 0.40, 0.56, 0.5) },
    { label: 'Adalet ve Dürüstlük', desc: 'Toplumsal güveni korur.', icon: Scale, color: 'border-emerald-600 bg-emerald-50 text-emerald-800', show: f4, p: cueProgress(props, 'dürüstlük ve adalet', 0.58, 0.74, 0.5) },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Din, birey ve toplum final sentezi"
      eyebrow="Kapanış Sentezi"
      title="Din hayatımıza nasıl yön verir?"
      rightTag="8.3.1"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <CinematicCameraLayer progress={props.progress} preset="zoom-out" zoomFrom={1.03} zoomTo={1.0} className="w-full">
          <div className="grid grid-cols-4 gap-5">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <CueReveal key={p.label} visible={p.show} progress={p.p}>
                  <div className={`h-full rounded-3xl border-2 p-6 text-center shadow-sm flex flex-col items-center gap-3 ${p.color}`}>
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="text-[22px] font-black text-slate-900">{p.label}</div>
                    <div className="text-[19px] font-semibold text-slate-700 leading-snug">{p.desc}</div>
                  </div>
                </CueReveal>
              );
            })}
          </div>
        </CinematicCameraLayer>

        <CueReveal visible={finalShow} progress={cueProgress(props, 'huzurlu bir toplum', 0.78, 0.96, 0.7)} className="flex justify-center">
          <div className="rounded-2xl bg-[#1E3A5F] text-white px-10 py-5 text-center shadow-lg max-w-[960px]">
            <div className="text-[26px] font-black">Din, birey ve toplum hayatına rehberlik eder.</div>
            <div className="text-[19px] font-semibold text-sky-200 mt-1">
              Sorumluluk sahibi bireyler • Güçlü aile bağları • Adaletli ilişkiler
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}
