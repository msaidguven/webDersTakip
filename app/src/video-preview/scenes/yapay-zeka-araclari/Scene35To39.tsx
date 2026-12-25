'use client';

import React from 'react';
import {
  CheckCircle2,
  Cpu,
  FileText,
  Image as ImageIcon,
  Scale,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  clamp01,
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, ThinkTimer, useSceneSfx } from './shared';

/** SAHNE 35 — Konu Özeti (spatial-transformation) */
export function Scene35AiToolsSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1T = easeOutCubic(cueProgress(props, 'uygun aracı seçmeliyiz', 0.15, 0.45, 0.9));
  const s2T = easeOutCubic(cueProgress(props, 'mutlaka kontrol etmeliyiz', 0.45, 0.75, 0.9));
  const s3T = easeInOutCubic(cueProgress(props, 'sorumlu kullanmalıyız', 0.72, 0.95, 0.9));
  useSceneSfx(s3T > 0.35, props.isPlaying, 'correct', 0.18);

  const cycleSteps = [
    { num: '1', title: 'Teknoloji vs Araç', desc: 'Altyapı ve uygulamayı ayırt et', active: s1T > 0.1 },
    { num: '2', title: 'Doğru Araç Seçimi', desc: 'Amaca uygun aracı belirle', active: s1T > 0.45 },
    { num: '3', title: 'Açık Komut Yazımı', desc: 'Konu, biçim ve sınırı belirt', active: s2T > 0.1 },
    { num: '4', title: 'Çıktı Kontrolü', desc: 'Güvenilir kaynaktan doğrula', active: s2T > 0.5 },
    { num: '5', title: 'Etik & Sorumluluk', desc: 'Veri, telif ve mahremiyeti koru', active: s3T > 0.25 },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Konu Özeti" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Konu Özeti • 5 Temel Adım
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Konu Özeti"
      title="Konu Özeti: Bilinçli Kullanım Döngüsü"
      rightTag="Sentez"
      caption="Seçim, açık komut, kontrol ve sorumluluk birbirini tamamlar."
    >
      {/* Animated progress ring / connecting bar */}
      <div className="absolute left-[84px] right-[84px] top-[312px] rounded-full bg-slate-200 overflow-hidden" style={{ height: 12 }}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600"
          style={{ width: `${r2(Math.max(15, (s1T * 0.4 + s2T * 0.35 + s3T * 0.25) * 100))}%` }}
        />
      </div>

      <div className="absolute left-[64px] right-[64px] top-[170px] grid grid-cols-5 gap-4">
        {cycleSteps.map((step) => (
          <div
            key={step.num}
            className="rounded-2xl bg-white border-2 p-5 shadow-md h-[290px] flex flex-col justify-between overflow-hidden"
            style={{
              borderColor: step.active ? '#0284C7' : '#CBD5E1',
              transform: `translateY(${r2(step.active ? -6 : 0)}px)`,
            }}
          >
            <span
              className="w-10 h-10 rounded-full text-white font-black text-[18px] flex items-center justify-center"
              style={{ backgroundColor: step.active ? '#0284C7' : '#64748B' }}
            >
              {step.num}
            </span>
            <div>
              <div className="text-[20px] font-black text-slate-900 leading-snug">{step.title}</div>
              <div className="text-[15px] font-semibold text-slate-600 mt-2">{step.desc}</div>
            </div>
            <div className="text-[13px] font-extrabold text-sky-900">
              {step.active ? 'Bağlandı ✓' : 'Sırada'}
            </div>
          </div>
        ))}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 36 — Kontrol Sorusu 1: Araç Seçimi (knowledge-challenge) */
export function Scene36QuizToolSelection(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const thinkingStarted = hasReachedCue(props, 'Biraz düşünelim', 0.45);
  const answerRevealed = hasReachedCue(props, 'Yazıyı hazırlamak', 0.68);
  const timerP = thinkingStarted && !answerRevealed ? segment(progress, 0.45, 0.68) : answerRevealed ? 1 : 0;
  useSceneSfx(answerRevealed, props.isPlaying, 'correct', 0.2);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Kontrol Sorusu 1 • Araç Seçimi
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Kontrol Sorusu 1: Araç Seçimi"
      title="Kontrol Sorusu 1: Araç Seçimi"
      rightTag="Soru 1"
      caption={answerRevealed ? 'Her araç farklı bir görevi yerine getirir.' : undefined}
    >
      {/* Question Box: y 142..282 */}
      <div className="absolute left-[72px] right-[72px] top-[142px] h-[140px] rounded-2xl bg-white border-2 border-sky-200 shadow-md px-7 py-5 flex flex-col justify-center">
        <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-800">Okul Panosu Görevi</div>
        <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
          Çevre kirliliği hakkında hem bilgilendirici yazı hem de dikkat çekici resim üretmek isteyen öğrenci
          hangi araç türlerini seçmelidir?
        </div>
      </div>

      {/* ThinkTimer: y 334..382 (52px below question box) */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[334px]">
        <ThinkTimer active={thinkingStarted && !answerRevealed} progress={timerP} seconds={4} />
      </div>

      {/* Answer Reveal: y 402..562 */}
      {answerRevealed ? (
        <div className="absolute left-[72px] right-[72px] top-[402px] h-[156px] grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-md px-6 py-4 flex items-center gap-4">
            <FileText className="w-10 h-10 text-emerald-700 shrink-0" />
            <div>
              <div className="text-[14px] font-extrabold text-emerald-900">Bilgilendirici Yazı İçin</div>
              <div className="text-[23px] font-black text-slate-900">Metin Üreticisi ✓</div>
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-md px-6 py-4 flex items-center gap-4">
            <ImageIcon className="w-10 h-10 text-emerald-700 shrink-0" />
            <div>
              <div className="text-[14px] font-extrabold text-emerald-900">Dikkat Çekici Resim İçin</div>
              <div className="text-[23px] font-black text-slate-900">Görsel Üreticisi ✓</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="absolute left-[72px] right-[72px] top-[402px] h-[156px] grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center gap-4">
            <FileText className="w-9 h-9 text-sky-700 shrink-0" />
            <div className="text-[20px] font-black text-slate-800">1. İhtiyaç: Bilgilendirici Yazı</div>
          </div>
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center gap-4">
            <ImageIcon className="w-9 h-9 text-teal-700 shrink-0" />
            <div className="text-[20px] font-black text-slate-800">2. İhtiyaç: Dikkat Çekici Resim</div>
          </div>
        </div>
      )}
    </BilisimStage>
  );
}

/** SAHNE 37 — Kontrol Sorusu 2: Verimlilik (before-after) */
export function Scene37QuizEfficiency(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const thinkingStarted = hasReachedCue(props, 'Düşünelim', 0.42);
  const answerRevealed = hasReachedCue(props, 'Hayır', 0.65);
  const timerP = thinkingStarted && !answerRevealed ? segment(progress, 0.42, 0.65) : answerRevealed ? 1 : 0;
  useSceneSfx(answerRevealed, props.isPlaying, 'wrong', 0.16);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Kontrol Sorusu 2 • Verimlilik
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Kontrol Sorusu 2: Verimlilik"
      title="Kontrol Sorusu 2: Verimlilik"
      rightTag="Soru 2"
      caption={answerRevealed ? 'Verimlilik yalnızca hız değil; doğru sonuca az düzeltmeyle ulaşmaktır.' : undefined}
    >
      {/* Question Box: y 142..282 */}
      <div className="absolute left-[72px] right-[72px] top-[142px] h-[140px] rounded-2xl bg-white border-2 border-amber-200 shadow-md px-7 py-5 flex flex-col justify-center">
        <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">Durum İncelemesi</div>
        <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
          Bir yapay zekâ aracı fen ödevini 10 saniyede hazırladı; ancak metinde birçok bilimsel hata var. Bu araç
          kesinlikle verimli çalışmış mıdır?
        </div>
      </div>

      {/* ThinkTimer: y 334..382 */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[334px]">
        <ThinkTimer active={thinkingStarted && !answerRevealed} progress={timerP} seconds={4} />
      </div>

      {/* Answer Reveal: y 402..562 */}
      {answerRevealed ? (
        <div className="absolute left-[72px] right-[72px] top-[402px] h-[156px] rounded-2xl bg-rose-50 border-2 border-rose-400 shadow-md px-7 py-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <XCircle className="w-11 h-11 text-rose-700 shrink-0" />
            <div>
              <div className="text-[24px] font-black text-rose-950">Hayır, verimli değildir.</div>
              <div className="text-[17px] font-bold text-slate-800 mt-1">
                Hataları bulmak ve düzeltmek uzun zaman alır; toplam emek artar.
              </div>
            </div>
          </div>
          <div className="px-5 py-3 rounded-xl bg-white border border-rose-200 text-[16px] font-black text-slate-900 shrink-0">
            10 sn Üretim + Uzun Düzeltme
          </div>
        </div>
      ) : (
        <div className="absolute left-[72px] right-[72px] top-[402px] h-[156px] grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-800">Hız: 10 Saniye</span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[14px] font-black">Hızlı</span>
          </div>
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-800">Doğruluk: Birçok Hata</span>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[14px] font-black">Sorunlu</span>
          </div>
        </div>
      )}
    </BilisimStage>
  );
}

/** SAHNE 38 — Kontrol Sorusu 3: Sorumluluk (knowledge-challenge) */
export function Scene38QuizResponsibility(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const thinkingStarted = hasReachedCue(props, 'Siz ne düşünüyorsunuz', 0.45);
  const answerRevealed = hasReachedCue(props, 'Bu tür durumlarda', 0.68);
  const timerP = thinkingStarted && !answerRevealed ? segment(progress, 0.45, 0.68) : answerRevealed ? 1 : 0;
  useSceneSfx(answerRevealed, props.isPlaying, 'correct', 0.2);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Kontrol Sorusu 3" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Kontrol Sorusu 3 • Sorumluluk
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Kontrol Sorusu 3: Sorumluluk"
      title="Kontrol Sorusu 3: Hukuki Sorumluluk"
      rightTag="Soru 3"
      caption={answerRevealed ? 'Yapay zekâ çıktısını sorgulamadan uygulamak doğru değildir.' : undefined}
    >
      {/* Question Box: y 142..282 */}
      <div className="absolute left-[72px] right-[72px] top-[142px] h-[140px] rounded-2xl bg-white border-2 border-indigo-200 shadow-md px-7 py-5 flex flex-col justify-center">
        <div className="text-[14px] font-extrabold uppercase tracking-wider text-indigo-800">Etik & Hukuk Sorusu</div>
        <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
          Bir yapay zekâ önerisi nedeniyle bir kişi mağdur oldu. Sorumluluk yalnızca şirkete mi aittir, yoksa
          çıktıyı kontrol etmeden uygulayan kullanıcının da sorumluluğu var mıdır?
        </div>
      </div>

      {/* ThinkTimer: y 334..382 */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[334px]">
        <ThinkTimer active={thinkingStarted && !answerRevealed} progress={timerP} seconds={5} />
      </div>

      {/* Answer Reveal: y 402..562 */}
      {answerRevealed ? (
        <div className="absolute left-[72px] right-[72px] top-[402px] h-[156px] grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-md px-6 py-4 flex items-center gap-4">
            <Cpu className="w-10 h-10 text-emerald-700 shrink-0" />
            <div>
              <div className="text-[14px] font-extrabold text-emerald-900">Teknoloji Şirketi</div>
              <div className="text-[20px] font-black text-slate-900">Güvenli sistem geliştirme sorumluluğu</div>
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-md px-6 py-4 flex items-center gap-4">
            <ShieldCheck className="w-10 h-10 text-emerald-700 shrink-0" />
            <div>
              <div className="text-[14px] font-extrabold text-emerald-900">Kullanıcı</div>
              <div className="text-[20px] font-black text-slate-900">Önerileri kontrol etme sorumluluğu ✓</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="absolute left-[72px] right-[72px] top-[402px] h-[156px] grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center gap-4">
            <Scale className="w-9 h-9 text-sky-700 shrink-0" />
            <div className="text-[20px] font-black text-slate-800">Yalnızca Şirket mi?</div>
          </div>
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-6 py-4 flex items-center gap-4">
            <Scale className="w-9 h-9 text-teal-700 shrink-0" />
            <div className="text-[20px] font-black text-slate-800">Yoksa Kullanıcı da mı Sorumlu?</div>
          </div>
        </div>
      )}
    </BilisimStage>
  );
}

/** SAHNE 39 — Son Mesaj (macro-focus) */
export function Scene39AiToolsFinal(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stepsT = easeOutCubic(cueProgress(props, 'doğru aracı seçmekten', 0.15, 0.55, 0.9));
  const msgT = easeInOutCubic(cueProgress(props, 'bilinçli ve sorumlu', 0.55, 0.9, 0.9));
  useSceneSfx(msgT > 0.35, props.isPlaying, 'correct', 0.2);

  const pillars = ['Doğru aracı seç.', 'Açık komut ver.', 'Sonucu kontrol et.', 'Sorumlu kullan.'];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Son Mesaj" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[26px] font-black text-slate-900">
          Doğru aracı seç. Açık komut ver. Sonucu kontrol et. Sorumlu kullan.
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Son Mesaj"
      title="Bilinçli ve Sorumlu Kullanım"
      rightTag="Kapanış"
      caption="Teknolojiyi bilinçli ve sorumlu kullanan kişi, yapay zekâdan daha iyi yararlanır."
    >
      <div className="absolute left-[72px] right-[72px] top-[156px] h-[396px] rounded-3xl bg-white border-2 border-sky-200 shadow-lg p-8 flex flex-col justify-between">
        <div className="grid grid-cols-4 gap-4">
          {pillars.map((p, idx) => {
            const active = clamp01(stepsT * 1.4 - idx * 0.2) > 0.25;
            return (
              <div
                key={p}
                className="rounded-2xl border-2 p-4 flex flex-col justify-between h-[135px] overflow-hidden"
                style={{
                  backgroundColor: active ? '#E0F2FE' : '#F8FAFC',
                  borderColor: active ? '#0284C7' : '#CBD5E1',
                }}
              >
                <CheckCircle2 className="w-6 h-6 text-sky-700" />
                <div className="text-[19px] font-black text-slate-900">{p}</div>
              </div>
            );
          })}
        </div>

        <div
          className="rounded-2xl bg-gradient-to-r from-sky-700 to-teal-700 px-8 py-6 text-center shadow-md"
          style={{ transform: `scale(${r2(lerp(0.97, 1.02, msgT))})` }}
        >
          <div className="flex items-center justify-center gap-3 text-white text-[26px] font-black tracking-tight">
            <Sparkles className="w-7 h-7" />
            <span>Doğru aracı seç. Açık komut ver. Sonucu kontrol et. Sorumlu kullan.</span>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}
