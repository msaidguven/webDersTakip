'use client';

import React from 'react';
import {
  AlarmClock,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Languages,
  Mic,
  Music,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, CueReveal, r2, useSceneSfx, VIBRANT_TONES, VibrantCard } from './shared';

/** SAHNE 07 — Önce İhtiyacını Belirle (Doğru Aracı Seçme) */
export function Scene07ToolSelection(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'bilgi edinmek', fallbackProgress: 0.08 },
    { phrase: 'hangi aracı', fallbackProgress: 0.24 },
    { phrase: 'Bir metin üretici', fallbackProgress: 0.44 },
    { phrase: 'doğa resmi', fallbackProgress: 0.6 },
    { phrase: 'görsel üretici', fallbackProgress: 0.82 },
  ]);

  const trackT = easeInOutCubic(cueProgress(props, 'doğa resmi', 0.55, 0.9, 1.0));
  useSceneSfx(stage === 3 || stage === 5, props.isPlaying, 'correct', 0.16);

  return (
    <BilisimStage
      ariaLabel="Önce İhtiyacını Belirle"
      title="Önce İhtiyacını Belirle"
      rightTag="Amaç → Araç Eşleşmesi"
      caption={stage >= 5 ? 'Araç seçerken önce yapmak istediğin işi belirlemelisin.' : undefined}
      cameraPreset="tracking"
      cameraProgress={trackT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Görev 1: Bilgi Edinmek → Metin Üretici */}
        <VibrantCard tone="cyan" className="p-6 pt-7 flex flex-col justify-between">
          <div>
            <span
              className="px-3.5 py-1 rounded-full text-[15px] font-black text-white shadow-sm"
              style={{ background: VIBRANT_TONES.cyan.iconBg }}
            >
              1. Pano İhtiyacı
            </span>
            <h3 className="text-[24px] font-black text-slate-900 mt-3">
              Çevre kirliliği hakkında bilgi edinmek
            </h3>
            <div className="mt-3 rounded-xl bg-white/90 border border-cyan-200 px-4 py-3 text-[16px] font-bold text-cyan-950">
              Hedef: Açıklayıcı yazı, başlık ve özet maddeler hazırlamak
            </div>
          </div>

          <div className="my-2 flex flex-col items-center justify-center gap-1">
            <div className="w-1 h-5 rounded-full bg-cyan-400" />
            <ArrowRight className="w-7 h-7 text-cyan-700 rotate-90" />
          </div>

          <CueReveal visible={stage >= 3}>
            <div
              className="rounded-2xl border-2 p-5 flex items-center justify-between shadow-sm"
              style={{
                background: VIBRANT_TONES.emerald.cardBg,
                borderColor: VIBRANT_TONES.emerald.border,
              }}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                  style={{ background: VIBRANT_TONES.emerald.iconBg }}
                >
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[21px] font-black text-emerald-950">Metin Üretici</div>
                  <div className="text-[16px] font-extrabold text-emerald-800">Doğru Araç Seçimi</div>
                </div>
              </div>
              <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
            </div>
          </CueReveal>
        </VibrantCard>

        {/* Görev 2: Doğa Resmi → Görsel Üretici */}
        <CueReveal visible={stage >= 4} className="h-full min-h-0">
          <VibrantCard tone="violet" className="w-full h-full p-6 pt-7 flex flex-col justify-between">
            <div>
              <span
                className="px-3.5 py-1 rounded-full text-[15px] font-black text-white shadow-sm"
                style={{ background: VIBRANT_TONES.violet.iconBg }}
              >
                2. Pano İhtiyacı
              </span>
              <h3 className="text-[24px] font-black text-slate-900 mt-3">
                Panoya özgün bir doğa resmi eklemek
              </h3>
              <div className="mt-3 rounded-xl bg-white/90 border border-violet-200 px-4 py-3 text-[16px] font-bold text-violet-950">
                Hedef: Dikkat çekici, konuya uygun özgün bir görsel üretmek
              </div>
            </div>

            <div className="my-2 flex flex-col items-center justify-center gap-1">
              <div className="w-1 h-5 rounded-full bg-violet-400" />
              <ArrowRight className="w-7 h-7 text-violet-700 rotate-90" />
            </div>

            <CueReveal visible={stage >= 5}>
              <div
                className="rounded-2xl border-2 p-5 flex items-center justify-between shadow-sm"
                style={{
                  background: VIBRANT_TONES.orange.cardBg,
                  borderColor: VIBRANT_TONES.orange.border,
                }}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                    style={{ background: VIBRANT_TONES.orange.iconBg }}
                  >
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[21px] font-black text-orange-950">Görsel Üretici</div>
                    <div className="text-[16px] font-extrabold text-orange-800">Doğru Araç Seçimi</div>
                  </div>
                </div>
                <CheckCircle2 className="w-7 h-7 text-orange-600 shrink-0" />
              </div>
            </CueReveal>
          </VibrantCard>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 08 — Konuşarak Komut Ver (Sesli Asistanlar) */
export function Scene08VoiceAssistants(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'konuşarak alarm', fallbackProgress: 0.1 },
    { phrase: 'komutu algılar', fallbackProgress: 0.35 },
    { phrase: 'istenen işlemi', fallbackProgress: 0.6 },
    { phrase: 'kolaylaştırır', fallbackProgress: 0.82 },
  ]);

  const waveT = cueProgress(props, 'komutu algılar', 0.25, 0.9, 1.0);

  return (
    <BilisimStage
      ariaLabel="Sesli Asistanlar"
      title="Konuşarak Komut Ver"
      rightTag="Sesli Asistanlar"
      caption={stage >= 4 ? 'Sesli asistanlar konuşarak verilen komutlarla günlük dijital işlemleri kolaylaştırır.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={waveT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Sol: Sözlü Komut ve Ses Dalgaları (t=0 görünür) */}
        <VibrantCard tone="cyan" className="col-span-6 p-6 pt-7 flex flex-col gap-5">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
              style={{ background: VIBRANT_TONES.cyan.iconBg }}
            >
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[16px] font-bold text-cyan-900">Kullanıcı Komutu</div>
              <div className="text-[22px] font-black text-slate-900">&ldquo;Yarın saat 07.30’a alarm kur.&rdquo;</div>
            </div>
          </div>

          {/* Deterministik Ses Dalgaları */}
          <div className="h-[110px] rounded-xl bg-white/95 border-2 border-cyan-200 flex items-center justify-center gap-2 px-6">
            {Array.from({ length: 18 }).map((_, i) => {
              const sVal = Number(Math.abs(Math.sin(waveT * 8 + i * 0.6)).toFixed(2));
              const amp = stage >= 2 ? 22 + sVal * 56 : 16;
              return (
                <div
                  key={i}
                  className="w-2.5 rounded-full"
                  style={{
                    height: `${r2(amp)}px`,
                    background: i % 2 === 0 ? '#06B6D4' : '#2563EB',
                  }}
                />
              );
            })}
          </div>

          <div className="text-[17px] font-black text-cyan-900 text-center">
            {stage >= 2 ? 'Ses dalgaları algılandı ve metne çözümlendi' : 'Mikrofon dinlemede...'}
          </div>
        </VibrantCard>

        {/* Sağ: Telefon Alarm Ekranı */}
        <div className="col-span-6 flex justify-center">
          <CueReveal visible={stage >= 3} className="w-[340px]">
            <div className="rounded-[28px] bg-white border-4 border-slate-800 shadow-xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-[17px] font-extrabold text-slate-700">Akıllı Telefon</span>
                <AlarmClock className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 flex items-center justify-between">
                <div>
                  <div className="text-[36px] font-black text-slate-900 leading-none">07:30</div>
                  <div className="text-[16px] font-bold text-emerald-800 mt-1">Okul Sabahı Alarmı</div>
                </div>
                <div
                  className="w-14 h-8 rounded-full p-1 flex items-center transition-colors"
                  style={{
                    backgroundColor: stage >= 4 ? '#059669' : '#CBD5E1',
                    justifyContent: stage >= 4 ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div className="w-6 h-6 rounded-full bg-white shadow" />
                </div>
              </div>
              <div className="text-[16px] font-extrabold text-emerald-700 text-center">
                {stage >= 4 ? 'Alarm Başarıyla Kuruldu' : 'İşlem Hazırlanıyor...'}
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 09 — Sana Neler Öneriliyor? (Öneri Sistemleri) */
export function Scene09RecommendationSystems(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'izlediğin içerikleri', fallbackProgress: 0.1 },
    { phrase: 'tercihlerine bakarak', fallbackProgress: 0.35 },
    { phrase: 'başka videolar', fallbackProgress: 0.6 },
    { phrase: 'içerik listeleri', fallbackProgress: 0.82 },
  ]);

  const panT = easeInOutCubic(cueProgress(props, 'tercihlerine bakarak', 0.25, 0.88, 1.0));

  const watched = ['Geri Dönüşüm Nedir?', 'Temiz Enerji Kaynakları'];
  const recs = ['Su Tasarrufu Yöntemleri', 'Ormanları Koruma Projesi', 'Doğa Dostu Okul Panosu'];

  return (
    <BilisimStage
      ariaLabel="Öneri Sistemleri"
      title="Sana Neler Öneriliyor?"
      rightTag="Öneri Sistemleri"
      caption={stage >= 4 ? 'Öneri sistemleri, geçmiş tercihleri analiz ederek yeni içerik listeleri sunar.' : undefined}
      cameraPreset="pan-right"
      cameraProgress={panT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: İzleme Geçmişi (t=0 görünür) */}
        <VibrantCard tone="navy" className="col-span-5 p-5 pt-6 flex flex-col justify-center gap-4">
          <div className="text-[20px] font-black text-slate-900">İzleme Geçmişin</div>
          {watched.map((w) => (
            <div key={w} className="rounded-xl bg-white/95 border-2 border-blue-200 p-4 flex items-center gap-3 shadow-sm">
              <Play className="w-5 h-5 text-blue-700 shrink-0" />
              <span className="text-[18px] font-extrabold text-slate-900">{w}</span>
            </div>
          ))}
          <CueReveal visible={stage >= 2}>
            <div className="px-4 py-2.5 rounded-xl bg-orange-500 text-white text-[16px] font-black text-center shadow-sm">
              Ortak Tercih: Çevre ve Doğa
            </div>
          </CueReveal>
        </VibrantCard>

        {/* Orta Ok */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <ArrowRight className="w-10 h-10 text-cyan-600" />
          <span className="text-[16px] font-black text-slate-800 text-center">Tercih Analizi</span>
        </div>

        {/* Sağ: Yeni Öneri Listesi */}
        <VibrantCard tone="emerald" className="col-span-5 p-5 pt-6 flex flex-col justify-center gap-3.5">
          <div className="text-[20px] font-black text-emerald-950">Önerilen Videolar</div>
          {recs.map((r, i) => (
            <CueReveal key={r} visible={stage >= (i === 0 ? 3 : 4)}>
              <div className="rounded-xl bg-white/95 border-2 border-emerald-300 p-4 flex items-center justify-between shadow-sm">
                <span className="text-[18px] font-extrabold text-slate-900">{r}</span>
                <Sparkles className="w-5 h-5 text-emerald-700 shrink-0" />
              </div>
            </CueReveal>
          ))}
        </VibrantCard>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 10 — Yazı mı, Görsel mi? (Metin ve Görsel Üreticiler) */
export function Scene10TextImageGenerators(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'bir açıklama yazdırmak', fallbackProgress: 0.1 },
    { phrase: 'metin üretici', fallbackProgress: 0.35 },
    { phrase: 'özgün bir doğa resmi', fallbackProgress: 0.62 },
    { phrase: 'görsel üretici', fallbackProgress: 0.85 },
  ]);

  const shiftT = easeInOutCubic(cueProgress(props, 'özgün bir doğa resmi', 0.45, 0.9, 1.0));

  return (
    <BilisimStage
      ariaLabel="Metin ve Görsel Üreticiler"
      title="Yazı mı, Görsel mi?"
      rightTag="İçerik Türüne Göre Araç"
      caption={stage >= 4 ? 'Aynı konu için metin gerekiyorsa metin üretici, resim gerekiyorsa görsel üretici seçilir.' : undefined}
      cameraPreset="perspective-shift"
      cameraProgress={shiftT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Metin Üretici */}
        <VibrantCard tone="cyan" className="p-6 pt-7 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-cyan-200/80 pb-3">
            <span className="text-[21px] font-black text-slate-900">Metin Üretici</span>
            <span
              className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
              style={{ background: VIBRANT_TONES.cyan.iconBg }}
            >
              Yazı
            </span>
          </div>
          <div className="my-4 rounded-xl bg-white/95 border-2 border-cyan-200 p-5 flex-1 flex flex-col justify-center gap-2.5">
            <div className="text-[18px] font-black text-cyan-900">Çevre Kirliliği Nedir?</div>
            <p className="text-[17px] font-semibold text-slate-800 leading-relaxed">
              Hava, su ve toprağın zararlı atıklarla kirlenmesi canlı yaşamını olumsuz etkiler. Geri dönüşüm bu etkiyi azaltır.
            </p>
          </div>
          <div className="text-[16px] font-black text-cyan-900">
            Amaç: Bilgilendirici açıklama yazmak
          </div>
        </VibrantCard>

        {/* Sağ: Görsel Üretici (before-after uyumlu önizleme → tam açılış) */}
        <VibrantCard
          tone="emerald"
          className="p-6 pt-7 flex flex-col justify-between transition-opacity duration-300"
          style={{ opacity: stage >= 3 ? 1 : 0.35 }}
        >
          <div className="flex items-center justify-between border-b border-emerald-200/80 pb-3">
            <span className="text-[21px] font-black text-slate-900">Görsel Üretici</span>
            <span
              className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
              style={{ background: VIBRANT_TONES.emerald.iconBg }}
            >
              Görsel
            </span>
          </div>
          <div className="my-4 rounded-xl bg-gradient-to-b from-sky-100 to-emerald-100 border border-teal-200 flex-1 flex items-center justify-center p-4">
            <svg viewBox="0 0 360 170" className="w-full h-[160px]" aria-label="Temiz doğa illüstrasyonu">
              <circle cx="290" cy="42" r="24" fill="#F59E0B" />
              <path d="M 0 135 Q 90 95 180 128 T 360 115 L 360 170 L 0 170 Z" fill="#10B981" />
              <path d="M 0 148 Q 110 122 230 146 T 360 138 L 360 170 L 0 170 Z" fill="#059669" />
              <rect x="64" y="92" width="12" height="44" rx="4" fill="#78350F" />
              <circle cx="70" cy="82" r="26" fill="#047857" />
            </svg>
          </div>
          <div className="text-[16px] font-black text-emerald-900">
            Amaç: Okul panosu için özgün doğa resmi
          </div>
        </VibrantCard>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 11 — Diller Arasında Köprü (Çeviri Araçları) */
export function Scene11TranslationTools(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'İngilizce metni', fallbackProgress: 0.1 },
    { phrase: 'Türkçeye çevirmek', fallbackProgress: 0.32 },
    { phrase: 'anlamını kaybedebilir', fallbackProgress: 0.58 },
    { phrase: 'mutlaka kontrol', fallbackProgress: 0.82 },
  ]);

  const trackT = easeOutCubic(cueProgress(props, 'Türkçeye çevirmek', 0.2, 0.85));

  return (
    <BilisimStage
      ariaLabel="Çeviri Araçları"
      title="Diller Arasında Köprü"
      rightTag="Çeviri ve Kontrol"
      caption={stage >= 4 ? 'Çeviri araçları deyimlerde hata yapabilir; sonucu mutlaka kontrol etmelisin.' : undefined}
      cameraPreset="tracking"
      cameraProgress={trackT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-5">
        <div className="grid grid-cols-11 gap-4 items-center">
          <VibrantCard tone="cyan" className="col-span-5 p-6 pt-7">
            <div className="flex items-center gap-2 text-cyan-900 font-black text-[16px]">
              <Languages className="w-5 h-5" /> Kaynak Metin (İngilizce)
            </div>
            <div className="text-[24px] font-black text-slate-900 mt-3">
              &ldquo;It is raining cats and dogs.&rdquo;
            </div>
          </VibrantCard>

          <div className="col-span-1 flex justify-center">
            <ArrowRight className="w-8 h-8 text-cyan-600" />
          </div>

          <VibrantCard tone="orange" className="col-span-5 p-6 pt-7">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-black text-orange-900">Kelimesi Kelimesine Çeviri</span>
              {stage >= 3 && <AlertTriangle className="w-5 h-5 text-orange-600" />}
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-3">
              {stage >= 2 ? '“Kediler ve köpekler yağıyor.”' : 'Çevriliyor...'}
            </div>
          </VibrantCard>
        </div>

        <CueReveal visible={stage >= 4}>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-sm p-5 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <div className="text-[16px] font-extrabold text-emerald-900">İnsan Kontrolü Sonrası Doğru Anlam</div>
                <div className="text-[22px] font-black text-slate-900">&ldquo;Bardaktan boşanırcasına yağmur yağıyor.&rdquo;</div>
              </div>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-[16px] font-black">
              Kontrol Edildi
            </span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 12 — Metin Sese Dönüşüyor (Seslendirme ve Müzik Araçları) */
export function Scene12AudioMusicTools(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'seslendirme araçları', fallbackProgress: 0.1 },
    { phrase: 'konuşmaya dönüştürebilir', fallbackProgress: 0.35 },
    { phrase: 'melodi veya şarkı taslağı', fallbackProgress: 0.62 },
    { phrase: 'müzik fikri geliştirmek', fallbackProgress: 0.84 },
  ]);

  const waveT = cueProgress(props, 'konuşmaya dönüştürebilir', 0.25, 0.95);

  return (
    <BilisimStage
      ariaLabel="Seslendirme ve Müzik Araçları"
      title="Metin Sese Dönüşüyor"
      rightTag="Ses & Müzik"
      caption={stage >= 3 ? 'Seslendirme araçları metni konuşmaya, müzik araçları ise melodi taslağına dönüştürür.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={waveT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-5">
        {/* Üst Kanal: Seslendirme */}
        <VibrantCard tone="cyan" className="p-5 pt-6 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-md"
              style={{ background: VIBRANT_TONES.cyan.iconBg }}
            >
              <Volume2 className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[20px] font-black text-slate-900">Seslendirme Aracı</div>
              <div className="text-[16px] font-bold text-slate-700">Yazılı metni doğal konuşmaya dönüştürür</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 h-[64px] px-4 rounded-xl bg-white/95 border-2 border-cyan-200">
            {Array.from({ length: 16 }).map((_, i) => {
              const sVal = Number(Math.abs(Math.sin(waveT * 10 + i * 0.5)).toFixed(2));
              const h = stage >= 2 ? 14 + sVal * 38 : 12;
              return <div key={i} className="w-2 rounded-full bg-cyan-600" style={{ height: `${r2(h)}px` }} />;
            })}
          </div>
        </VibrantCard>

        {/* Alt Kanal: Müzik Üretimi */}
        <CueReveal visible={stage >= 3}>
          <VibrantCard tone="orange" className="p-5 pt-6 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4 min-w-0">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-md"
                style={{ background: VIBRANT_TONES.orange.iconBg }}
              >
                <Music className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">Müzik Aracı</div>
                <div className="text-[16px] font-bold text-slate-700">Melodi ve şarkı taslağı oluşturur</div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/95 border-2 border-orange-200">
              {[0, 1, 2, 3].map((n) => {
                const dy = Number((Math.sin(waveT * 8 + n) * 5).toFixed(2));
                return (
                  <Music
                    key={n}
                    className="w-6 h-6 text-orange-600"
                    style={{ transform: `translateY(${dy}px)` }}
                  />
                );
              })}
              <span className="text-[16px] font-black text-orange-950 ml-1">Melodi Taslağı</span>
            </div>
          </VibrantCard>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 13 — Sayıların Anlattıkları (Veri Analizi Araçları) */
export function Scene13DataAnalysisTools(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'ankette', fallbackProgress: 0.1 },
    { phrase: 'sayıları', fallbackProgress: 0.3 },
    { phrase: 'ilişkileri bulabilir', fallbackProgress: 0.55 },
    { phrase: 'grafiklerle', fallbackProgress: 0.78 },
  ]);

  const barT = easeOutCubic(cueProgress(props, 'grafiklerle', 0.65, 0.95));

  const data = [
    { label: 'Bilim Kurgu', count: 42, color: '#0284C7' },
    { label: 'Macera', count: 28, color: '#0D9488' },
    { label: 'Tarih', count: 18, color: '#D97706' },
  ];

  return (
    <BilisimStage
      ariaLabel="Veri Analizi Araçları"
      title="Sayıların Anlattıkları"
      rightTag="Veri Analizi"
      caption={stage >= 4 ? 'Veri analizi araçları sayılar arasındaki ilişkileri bulur ve grafiklerle görünür kılar.' : undefined}
      cameraPreset="zoom-out"
      cameraProgress={barT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Ham Anket Sayıları */}
        <VibrantCard tone="violet" className="col-span-5 p-5 pt-6 flex flex-col justify-center gap-3.5">
          <div className="text-[20px] font-black text-slate-900">Okul Kitap Anketi</div>
          {data.map((d) => (
            <div key={d.label} className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/95 border-2 border-violet-200 shadow-sm">
              <span className="text-[18px] font-extrabold text-slate-900">{d.label}</span>
              <span className="text-[20px] font-black" style={{ color: d.color }}>{d.count} oy</span>
            </div>
          ))}
        </VibrantCard>

        {/* Sağ: Büyüyen Sütun Grafiği */}
        <VibrantCard tone="cyan" className="col-span-7 p-6 pt-7 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Grafik Görünümü</span>
            <BarChart3 className="w-6 h-6 text-cyan-700" />
          </div>

          <div className="flex-1 flex items-end justify-around gap-6 pt-6 pb-2 border-b-2 border-slate-200">
            {data.map((d) => {
              const heightPx = stage >= 3 ? lerp(28, d.count * 4.2, stage >= 4 ? barT : 0.35) : 28;
              return (
                <div key={d.label} className="flex flex-col items-center gap-2 w-[120px]">
                  <span className="text-[18px] font-black text-slate-900">{d.count}</span>
                  <div
                    className="w-16 rounded-t-xl"
                    style={{ height: `${r2(heightPx)}px`, backgroundColor: d.color }}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex justify-around pt-2 text-[16px] font-black text-slate-900">
            {data.map((d) => (
              <span key={d.label}>{d.label}</span>
            ))}
          </div>
        </VibrantCard>
      </div>
    </BilisimStage>
  );
}
