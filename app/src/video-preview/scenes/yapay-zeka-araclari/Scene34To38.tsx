'use client';

import React from 'react';
import {
  Building2,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, CueReveal, ThinkTimer, useSceneSfx, VIBRANT_TONES, VibrantCard } from './shared';

/** SAHNE 34 — Pekiştirme 1: Hangi Aracı Seçmelisin? */
export function Scene34QuizToolSelection(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'bilgilendirici bir yazı', fallbackProgress: 0.1 },
    { phrase: 'Hangi yapay zekâ aracı', fallbackProgress: 0.3 },
    { phrase: 'Doğru cevap', fallbackProgress: 0.68 },
    { phrase: 'yazı yazma', fallbackProgress: 0.82 },
  ]);

  const remSec = cueRemainingSec(props, 'Doğru cevap', 0.68);
  const thinkP = clamp01(1 - remSec / 5);
  const answerShown = stage >= 3;
  useSceneSfx(stage === 3, props.isPlaying, 'correct', 0.16);

  const options = [
    { label: 'Metin Üretici Araç', Icon: FileText, tone: 'cyan' as const, isCorrect: true },
    { label: 'Görsel Üretici Araç', Icon: ImageIcon, tone: 'violet' as const, isCorrect: false },
    { label: 'Ses Üretici Araç', Icon: Volume2, tone: 'orange' as const, isCorrect: false },
  ];

  return (
    <BilisimStage
      ariaLabel="Araç Seçimi Kontrol Sorusu"
      title="Hangi Aracı Seçmelisin?"
      rightTag="Kontrol Sorusu 1"
      caption={answerShown ? 'Doğru cevap: Metin üretici araç. Yazı yazma ve özet çıkarma için kullanılır.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={easeOutCubic(thinkP)}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between items-center py-2">
        <VibrantCard tone="navy" className="w-full px-6 py-4 pt-5 text-center">
          <div className="text-[22px] font-black text-slate-900">
            Çevre kirliliği hakkında bilgilendirici bir yazı hazırlamak için hangi araç uygundur?
          </div>
        </VibrantCard>

        <div className="w-full grid grid-cols-3 gap-5">
          {options.map((opt) => {
            const Icon = opt.Icon;
            const highlight = answerShown && opt.isCorrect;
            const dim = answerShown && !opt.isCorrect;
            const palette = VIBRANT_TONES[highlight ? 'emerald' : opt.tone];
            return (
              <VibrantCard
                key={opt.label}
                tone={highlight ? 'emerald' : opt.tone}
                className="p-5 pt-6 flex flex-col items-center text-center gap-3 transition-all"
                style={{ opacity: dim ? 0.45 : 1 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
                  style={{ background: palette.iconBg }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-[19px] font-black text-slate-900">{opt.label}</div>
                {highlight && (
                  <span className="px-3.5 py-0.5 rounded-full bg-emerald-600 text-white text-[14px] font-black shadow-sm">
                    Doğru Cevap
                  </span>
                )}
              </VibrantCard>
            );
          })}
        </div>

        {!answerShown && (
          <div className="mt-2">
            <ThinkTimer active={stage >= 2} progress={thinkP} remainingSec={remSec} seconds={5} />
          </div>
        )}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 35 — Pekiştirme 2: Hangi Komut Daha İyi? */
export function Scene35QuizPrompt(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Uzay manzarası', fallbackProgress: 0.1 },
    { phrase: 'Uzay çiz', fallbackProgress: 0.28 },
    { phrase: 'Halkalı bir gezegeni', fallbackProgress: 0.44 },
    { phrase: 'İkinci komut', fallbackProgress: 0.72 },
    { phrase: 'konu, nesne ve renk', fallbackProgress: 0.86 },
  ]);

  const remSec = cueRemainingSec(props, 'İkinci komut', 0.72);
  const thinkP = clamp01(1 - remSec / 5);
  const answerShown = stage >= 4;
  useSceneSfx(stage === 4, props.isPlaying, 'correct', 0.16);

  return (
    <BilisimStage
      ariaLabel="Prompt Kalitesi Kontrol Sorusu"
      title="Hangi Komut Daha İyi?"
      rightTag="Kontrol Sorusu 2"
      caption={answerShown ? 'İkinci komut konu, nesne ve renk bilgilerini içerdiği için daha açıklayıcıdır.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={easeOutCubic(thinkP)}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between items-center py-2">
        <div className="w-full grid grid-cols-2 gap-6">
          <VibrantCard
            tone="orange"
            className="p-6 pt-7 transition-opacity"
            style={{ opacity: answerShown ? 0.5 : 1 }}
          >
            <div className="text-[16px] font-black text-orange-900">1. Komut</div>
            <div className="text-[24px] font-black text-slate-900 mt-2">&ldquo;Uzay çiz.&rdquo;</div>
          </VibrantCard>

          <VibrantCard
            tone={answerShown ? 'emerald' : 'violet'}
            className="p-6 pt-7 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-black text-violet-900">2. Komut</span>
              {answerShown && (
                <span className="px-3.5 py-0.5 rounded-full bg-emerald-600 text-white text-[14px] font-black shadow-sm">
                  Daha Açıklayıcı
                </span>
              )}
            </div>
            <div className="text-[21px] font-black text-slate-900 mt-2">
              &ldquo;Halkalı bir gezegeni mor ve turuncu gökyüzü altında göster.&rdquo;
            </div>
          </VibrantCard>
        </div>

        <CueReveal visible={stage >= 5} className="w-full">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 flex items-center justify-center gap-3 text-[19px] font-black text-sky-950">
            <Sparkles className="w-6 h-6 text-sky-600" />
            Konu (uzay) + Nesne (halkalı gezegen) + Renk (mor ve turuncu)
          </div>
        </CueReveal>

        {!answerShown && (
          <div className="mt-2">
            <ThinkTimer active={stage >= 3} progress={thinkP} remainingSec={remSec} seconds={5} />
          </div>
        )}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 36 — Pekiştirme 3: Hangi Araç Daha Verimli? */
export function Scene36QuizEfficiency(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'çok hızlı', fallbackProgress: 0.1 },
    { phrase: 'birçok hata', fallbackProgress: 0.24 },
    { phrase: 'daha yavaş', fallbackProgress: 0.36 },
    { phrase: 'verimli olabilir', fallbackProgress: 0.48 },
    { phrase: 'İkinci araç', fallbackProgress: 0.7 },
    { phrase: 'az düzeltmeyle ulaşmaktır', fallbackProgress: 0.85 },
  ]);

  const remSec = cueRemainingSec(props, 'İkinci araç', 0.7);
  const thinkP = clamp01(1 - remSec / 5);
  const answerShown = stage >= 5;
  useSceneSfx(stage === 5, props.isPlaying, 'correct', 0.16);

  return (
    <BilisimStage
      ariaLabel="Verimlilik Kontrol Sorusu"
      title="Hangi Araç Daha Verimli?"
      rightTag="Kontrol Sorusu 3"
      caption={answerShown ? 'Verimlilik yalnızca hız değil; doğru sonuca az düzeltmeyle ulaşmaktır.' : undefined}
      cameraPreset="perspective-shift"
      cameraProgress={easeInOutCubic(thinkP)}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between items-center py-2">
        <div className="w-full grid grid-cols-2 gap-6">
          <VibrantCard
            tone="rose"
            className="p-6 pt-7"
            style={{ opacity: answerShown ? 0.55 : 1 }}
          >
            <div className="text-[21px] font-black text-slate-900">1. Araç</div>
            <div className="mt-3 space-y-2 text-[18px] font-extrabold text-slate-800">
              <div>• Çok hızlı cevap verir</div>
              <div className="text-rose-800">• Birçok hata içerir</div>
            </div>
          </VibrantCard>

          <VibrantCard
            tone={answerShown ? 'emerald' : 'cyan'}
            className="p-6 pt-7"
          >
            <div className="flex items-center justify-between">
              <span className="text-[21px] font-black text-slate-900">2. Araç</span>
              {answerShown && (
                <span className="px-3.5 py-0.5 rounded-full bg-emerald-600 text-white text-[14px] font-black shadow-sm">
                  Daha Verimli
                </span>
              )}
            </div>
            <div className="mt-3 space-y-2 text-[18px] font-extrabold text-slate-800">
              <div>• Biraz daha yavaş çalışır</div>
              <div className="text-emerald-800">• Doğru ve az düzeltme gerektirir</div>
            </div>
          </VibrantCard>
        </div>

        <CueReveal visible={stage >= 6} className="w-full">
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-center text-[19px] font-black text-emerald-950">
            Verimlilik = Doğru ve işe yarar sonuca az düzeltmeyle ulaşmak
          </div>
        </CueReveal>

        {!answerShown && (
          <div className="mt-2">
            <ThinkTimer active={stage >= 4} progress={thinkP} remainingSec={remSec} seconds={5} />
          </div>
        )}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 37 — Pekiştirme 4: Şüpheli Bir Video Gördüğünde */
export function Scene37QuizEthics(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'yüzünün ve sesinin', fallbackProgress: 0.1 },
    { phrase: 'şüpheli bir video', fallbackProgress: 0.25 },
    { phrase: 'hemen arkadaşlarına', fallbackProgress: 0.4 },
    { phrase: 'güvenilir kaynaklardan', fallbackProgress: 0.54 },
    { phrase: 'Doğru davranış', fallbackProgress: 0.72 },
  ]);

  const remSec = cueRemainingSec(props, 'Doğru davranış', 0.72);
  const thinkP = clamp01(1 - remSec / 5);
  const answerShown = stage >= 5;
  useSceneSfx(stage === 5, props.isPlaying, 'correct', 0.16);

  return (
    <BilisimStage
      ariaLabel="Etik ve Deepfake Kontrol Sorusu"
      title="Şüpheli Bir Video Gördüğünde"
      rightTag="Kontrol Sorusu 4"
      caption={answerShown ? 'Doğru davranış: Şüpheli videoyu paylaşmadan önce güvenilir kaynaklardan doğrulamaktır.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={easeOutCubic(thinkP)}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between items-center py-2">
        <VibrantCard tone="orange" className="w-full px-6 py-4 pt-5 text-center text-[21px] font-black text-slate-900">
          Yüz ve ses taklidi içeren şüpheli bir video gördüğünde ne yapmalısın?
        </VibrantCard>

        <div className="w-full grid grid-cols-2 gap-6">
          <VibrantCard
            tone="rose"
            className="p-6 pt-7 flex items-center gap-4"
            style={{ opacity: answerShown ? 0.45 : 1 }}
          >
            <XCircle className="w-8 h-8 text-rose-700 shrink-0" />
            <span className="text-[19px] font-black text-slate-900">
              Hemen arkadaşlarına göndermek
            </span>
          </VibrantCard>

          <VibrantCard
            tone={answerShown ? 'emerald' : 'cyan'}
            className="p-6 pt-7 flex items-center gap-4"
          >
            <ShieldCheck className="w-8 h-8 text-emerald-700 shrink-0" />
            <span className="text-[19px] font-black text-slate-900">
              Paylaşmadan önce güvenilir kaynaklardan doğrulamak
            </span>
          </VibrantCard>
        </div>

        {!answerShown && (
          <div className="mt-2">
            <ThinkTimer active={stage >= 4} progress={thinkP} remainingSec={remSec} seconds={5} />
          </div>
        )}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 38 — Kapanış Etkinliği: Sorumluluk Kimin? */
export function Scene38FinalDiscussion(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'düşünme sorusu', fallbackProgress: 0.08 },
    { phrase: 'aracı geliştiren şirkete', fallbackProgress: 0.28 },
    { phrase: 'kullanıcıya mı', fallbackProgress: 0.45 },
    { phrase: 'olayın koşullarına', fallbackProgress: 0.72 },
    { phrase: 'sonuçlarını kontrol etmektir', fallbackProgress: 0.88 },
  ]);

  const remSec = cueRemainingSec(props, 'olayın koşullarına', 0.72);
  const thinkP = clamp01(1 - remSec / 6);
  const answerShown = stage >= 4;

  return (
    <BilisimStage
      ariaLabel="Sorumluluk Tartışması ve Kapanış"
      title="Sorumluluk Kimin?"
      rightTag="Düşün ve Yorumla"
      caption={stage >= 5 ? 'Yapay zekâ araçlarını bilinçli kullan ve sonuçlarını mutlaka kontrol et.' : undefined}
      cameraPreset="zoom-out"
      cameraProgress={easeOutCubic(cueProgress(props, 'olayın koşullarına', 0.65, 0.96))}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between items-center py-2">
        <VibrantCard tone="navy" className="w-full px-6 py-4 pt-5 text-center text-[20px] font-black text-slate-900">
          Bir yapay zekâ önerisiyle mağduriyet oluşursa en büyük sorumluluk kime aittir?
        </VibrantCard>

        <div className="w-full grid grid-cols-3 gap-5">
          <VibrantCard tone="navy" className="p-5 pt-6 flex flex-col items-center text-center gap-2">
            <Building2 className="w-8 h-8 text-blue-700" />
            <div className="text-[19px] font-black text-slate-900">Geliştirici Şirket</div>
          </VibrantCard>

          <VibrantCard tone="cyan" className="p-5 pt-6 flex flex-col items-center text-center gap-2">
            <Users className="w-8 h-8 text-cyan-700" />
            <div className="text-[19px] font-black text-slate-900">Kullanıcı</div>
          </VibrantCard>

          <CueReveal visible={answerShown}>
            <VibrantCard tone="violet" className="p-5 pt-6 flex flex-col items-center text-center gap-2 h-full">
              <Scale className="w-8 h-8 text-violet-700" />
              <div className="text-[19px] font-black text-violet-950">Olayın Koşulları</div>
            </VibrantCard>
          </CueReveal>
        </div>

        {!answerShown ? (
          <div className="mt-2">
            <ThinkTimer active={stage >= 3} progress={thinkP} remainingSec={remSec} seconds={6} />
          </div>
        ) : (
          <CueReveal visible={stage >= 5} className="w-full">
            <div className="rounded-2xl bg-emerald-600 text-white p-4 shadow-md flex items-center justify-center gap-3 text-[20px] font-black">
              <CheckCircle2 className="w-7 h-7 shrink-0" />
              Önemli olan, yapay zekâyı bilinçli kullanmak ve sonuçları kontrol etmektir.
            </div>
          </CueReveal>
        )}
      </div>
    </BilisimStage>
  );
}
