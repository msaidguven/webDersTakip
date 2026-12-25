'use client';

import React from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Image as ImageIcon,
  Languages,
  Lock,
  Mic,
  Music,
  ShieldCheck,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx } from './shared';

/** SAHNE 09 — Sesli Asistanlar (interface-simulation) */
export function Scene09VoiceAssistants(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const waveT = easeOutCubic(cueProgress(props, 'saat yedide', 0.3, 0.62, 1.0));
  const alarmT = easeInOutCubic(cueProgress(props, 'ilgili işlemi gerçekleştirir', 0.65, 0.92, 0.9));
  useSceneSfx(alarmT > 0.4, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Sesli Asistanlar" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Sesli Asistanlar
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Sesli Asistanlar"
      title="Sesli Asistanlar"
      rightTag="Araç Türü 1"
      caption="Konuşarak verilen komutları algılar ve ilgili işlemi gerçekleştirir."
    >
      {/* Left: Sound Wave Input */}
      <div className="absolute left-[72px] top-[156px] w-[480px] h-[396px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center">
            <Mic className="w-6 h-6 text-sky-700" />
          </div>
          <div>
            <div className="text-[20px] font-black text-slate-900">Sesli Komut Algılama</div>
            <div className="text-[14px] font-semibold text-slate-600">Mikrofon girişi</div>
          </div>
        </div>

        {/* Live deterministic waveform */}
        <div className="h-[130px] rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center gap-2 px-6">
          {Array.from({ length: 18 }).map((_, i) => {
            const h = Number((20 + Math.abs(Math.sin(i * 0.65 + waveT * 6)) * 68).toFixed(2));
            return (
              <div
                key={i}
                className="w-2.5 rounded-full bg-sky-600"
                style={{ height: `${r2(h)}px` }}
              />
            );
          })}
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-[17px] font-bold text-slate-900">
          &ldquo;Yarın sabah saat <span className="text-sky-700 font-black">07:00</span>&apos;ye alarm kur.&rdquo;
        </div>
      </div>

      {/* Right: Phone Interface Result */}
      <div className="absolute right-[72px] top-[148px] w-[580px] h-[412px] rounded-[28px] bg-white border-[3px] border-slate-300 shadow-lg p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="text-[19px] font-black text-slate-900">Telefon Asistanı</span>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-extrabold">
            {alarmT > 0.35 ? 'İşlem Tamamlandı' : 'Dinliyor'}
          </span>
        </div>

        <div className="rounded-xl bg-sky-50 border border-sky-200 p-4">
          <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-800">Algılanan Komut</div>
          <div className="text-[20px] font-black text-slate-900 mt-1">
            Alarm Kur → Yarın 07:00
          </div>
        </div>

        <div
          className="rounded-2xl border-2 p-5 flex items-center justify-between"
          style={{
            backgroundColor: alarmT > 0.35 ? '#ECFDF5' : '#F8FAFC',
            borderColor: alarmT > 0.35 ? '#059669' : '#CBD5E1',
          }}
        >
          <div className="flex items-center gap-4">
            <Clock className="w-9 h-9 text-emerald-700" />
            <div>
              <div className="text-[32px] font-black text-slate-900 leading-none">07:00</div>
              <div className="text-[15px] font-bold text-slate-600 mt-1">Sabah Alarmı</div>
            </div>
          </div>
          <div
            className="w-16 h-9 rounded-full p-1 flex items-center"
            style={{
              backgroundColor: alarmT > 0.35 ? '#059669' : '#CBD5E1',
              justifyContent: alarmT > 0.35 ? 'flex-end' : 'flex-start',
            }}
          >
            <div className="w-7 h-7 rounded-full bg-white shadow" />
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 10 — Öneri Sistemleri (data-visualization) */
export function Scene10RecommendationSystems(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dataT = easeOutCubic(cueProgress(props, 'izlediğimiz veya dinlediğimiz', 0.25, 0.58, 1.0));
  const recT = easeInOutCubic(cueProgress(props, 'benzer parçalar', 0.58, 0.88, 0.9));
  useSceneSfx(recT > 0.35, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Öneri Sistemleri" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Öneri Sistemleri
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Öneri Sistemleri"
      title="Öneri Sistemleri"
      rightTag="Araç Türü 2"
      caption="Geçmiş tercihlerden yararlanarak benzer içerikler önerir."
    >
      {/* Left: Past History */}
      <div className="absolute left-[64px] top-[150px] w-[360px] h-[406px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-5 flex flex-col justify-between">
        <div className="text-[19px] font-black text-slate-900 border-b border-slate-200 pb-3">
          Geçmiş Tercihler
        </div>
        <div className="space-y-3">
          {[
            'Bilim Belgeseli • Bölüm 1',
            'Akustik Müzik Listesi',
            'Uzay Keşifleri Videosu',
          ].map((item, idx) => (
            <div
              key={item}
              className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-[16px] font-bold text-slate-900"
              style={{ transform: `translateX(${r2(lerp(0, 8, clamp01(dataT * 1.4 - idx * 0.2)))}px)` }}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="text-[14px] font-bold text-sky-800">Tercihler veri noktasına dönüşür →</div>
      </div>

      {/* Center: Cluster Data Visualization SVG */}
      <svg className="absolute left-[436px] top-[150px] w-[408px] h-[406px]" viewBox="0 0 408 406" aria-hidden="true">
        <rect x="0" y="0" width="408" height="406" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <text x="204" y="38" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
          Benzerlik Kümesi
        </text>
        <circle
          cx="204"
          cy="210"
          r={r2(lerp(64, 118, dataT))}
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        {[
          { x: 145, y: 165, c: '#0284C7' },
          { x: 245, y: 175, c: '#0D9488' },
          { x: 185, y: 245, c: '#2563EB' },
          { x: 260, y: 240, c: '#0284C7' },
          { x: 155, y: 215, c: '#0D9488' },
        ].map((pt, i) => (
          <circle
            key={i}
            cx={r2(lerp(60, pt.x, dataT))}
            cy={r2(lerp(200, pt.y, dataT))}
            r="10"
            fill={pt.c}
          />
        ))}
        <text x="204" y="370" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">
          Ortak Özellikler Eşleştiriliyor
        </text>
      </svg>

      {/* Right: Recommended List */}
      <div className="absolute right-[64px] top-[150px] w-[360px] h-[406px] rounded-2xl bg-white border-2 border-teal-200 shadow-md p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="text-[19px] font-black text-slate-900">Yeni Öneriler</span>
          <Sparkles className="w-5 h-5 text-teal-700" />
        </div>
        <div className="space-y-3">
          {[
            'Benzer: Gezegenler Belgeseli',
            'Benzer: Enstrümantal Parça',
            'Benzer: Yıldızlar ve Galaksiler',
          ].map((item, idx) => {
            const active = recT > idx * 0.25;
            return (
              <div
                key={item}
                className="rounded-xl border-2 px-4 py-3 text-[16px] font-bold text-slate-900"
                style={{
                  backgroundColor: active ? '#CCFBF1' : '#F8FAFC',
                  borderColor: active ? '#0D9488' : '#CBD5E1',
                }}
              >
                {item}
              </div>
            );
          })}
        </div>
        <div className="text-[14px] font-bold text-teal-900">İlgi alanına göre sıralandı</div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 11 — Metin Üreticiler (interface-simulation) */
export function Scene11TextGenerators(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const writeT = easeOutCubic(cueProgress(props, 'özet çıkarma', 0.25, 0.55, 0.9));
  const summaryT = easeInOutCubic(cueProgress(props, 'Güneş Sistemi', 0.55, 0.88, 1.0));
  useSceneSfx(summaryT > 0.35, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Metin Üreticiler" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Metin Üreticiler
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Metin Üreticiler"
      title="Metin Üreticiler"
      rightTag="Araç Türü 3"
      caption="Yazı yazma, özet çıkarma ve fikir geliştirme görevlerinde kullanılır."
    >
      <div className="absolute left-[90px] right-[90px] top-[148px] h-[412px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-6 flex flex-col justify-between">
        {/* Prompt input bar */}
        <div className="rounded-xl bg-sky-50 border-2 border-sky-200 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-sky-700" />
            <span className="text-[18px] font-extrabold text-slate-900">
              Konu: &ldquo;Güneş Sistemi hakkında 6. sınıf düzeyinde kısa özet hazırla.&rdquo;
            </span>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-sky-700 text-white text-[14px] font-bold">
            {summaryT > 0.4 ? 'Özetlendi' : 'Hazırlanıyor'}
          </span>
        </div>

        {/* Generated text transforming into concise summary */}
        <div className="grid grid-cols-2 gap-6 my-2 flex-1">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col justify-between">
            <div className="text-[15px] font-extrabold text-sky-900">1. Oluşturulan Açıklama</div>
            <p className="text-[16px] font-semibold text-slate-800 leading-relaxed">
              Güneş Sistemi; merkezdeki Güneş ile onun etrafında dönen sekiz gezegen, uydular ve küçük gök
              cisimlerinden oluşur.
            </p>
            <div className="h-2 rounded-full bg-sky-200 overflow-hidden">
              <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(Math.max(20, writeT * 100))}%` }} />
            </div>
          </div>

          <div
            className="rounded-xl border-2 p-5 flex flex-col justify-between"
            style={{
              backgroundColor: summaryT > 0.35 ? '#ECFDF5' : '#F8FAFC',
              borderColor: summaryT > 0.35 ? '#059669' : '#CBD5E1',
            }}
          >
            <div className="text-[15px] font-extrabold text-emerald-900">2. Düzenlenmiş Özet</div>
            <ul className="text-[16px] font-bold text-slate-900 space-y-2">
              <li>• Merkez: Güneş</li>
              <li>• 8 Gezegen ve uyduları</li>
              <li>• Düzenli yörünge hareketi</li>
            </ul>
            <div className="text-[14px] font-bold text-emerald-800">Öğrenci çalışması için hazır</div>
          </div>
        </div>

        <StagePointerCursor
          x={lerp(240, 820, summaryT)}
          y={lerp(80, 220, summaryT)}
          clicking={summaryT > 0.45 && summaryT < 0.75}
        />
      </div>
    </BilisimStage>
  );
}

/** SAHNE 12 — Görsel Üreticiler (before-after) */
export function Scene12ImageGenerators(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const promptT = easeOutCubic(cueProgress(props, 'yazıyla tarif', 0.2, 0.48, 0.9));
  const cityT = easeInOutCubic(cueProgress(props, 'yüksek binalar ve uçan araçlarla', 0.48, 0.9, 1.2));
  useSceneSfx(cityT > 0.4, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Görsel Üreticiler" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Görsel Üreticiler
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Görsel Üreticiler"
      title="Görsel Üreticiler"
      rightTag="Araç Türü 4"
      caption="Yazıyla tarif edilen özelliklere göre dijital resimler oluşturur."
    >
      {/* Left: Text Prompt */}
      <div className="absolute left-[64px] top-[150px] w-[420px] h-[406px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5 text-[18px] font-black text-slate-900">
            <ImageIcon className="w-6 h-6 text-teal-700" />
            <span>Metin Tarifi (Girdi)</span>
          </div>
          <div className="mt-4 rounded-xl bg-teal-50 border-2 border-teal-200 p-4 text-[18px] font-bold text-slate-900 leading-relaxed">
            &ldquo;Gelecekteki bir şehri <span className="text-teal-800 font-black">yüksek binalar</span> ve{' '}
            <span className="text-sky-800 font-black">uçan araçlarla</span> tasvir et.&rdquo;
          </div>
        </div>

        <div className="space-y-2.5">
          {[
            { label: '1. Katman: Gökdelen siluetleri', done: cityT > 0.2 },
            { label: '2. Katman: Aydınlık gökyüzü', done: cityT > 0.45 },
            { label: '3. Katman: Uçan araçlar', done: cityT > 0.7 },
          ].map((layer) => (
            <div
              key={layer.label}
              className="px-4 py-2.5 rounded-xl border text-[15px] font-bold"
              style={{
                backgroundColor: layer.done ? '#ECFDF5' : '#F8FAFC',
                borderColor: layer.done ? '#059669' : '#CBD5E1',
                color: '#0F172A',
              }}
            >
              {layer.label}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Progressive Digital Canvas */}
      <div className="absolute right-[64px] top-[150px] w-[696px] h-[406px] rounded-2xl bg-white border-2 border-sky-200 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[18px] font-black text-slate-900">Dijital Tuval Çıktısı</span>
          <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
            {cityT > 0.75 ? 'Görsel Tamamlandı' : 'Katmanlar Oluşuyor'}
          </span>
        </div>

        <div
          className="relative flex-1 mt-3 rounded-xl overflow-hidden border border-sky-200"
          style={{
            background: `linear-gradient(180deg, rgba(14,165,233,${r2(0.15 + 0.25 * cityT)}) 0%, rgba(224,242,254,0.95) 100%)`,
          }}
        >
          {/* Futuristic geometric skyline blocks growing upward */}
          {[
            { left: 40, w: 72, h: 175, color: '#0284C7' },
            { left: 132, w: 88, h: 235, color: '#0369A1' },
            { left: 242, w: 68, h: 195, color: '#0D9488' },
            { left: 332, w: 96, h: 255, color: '#2563EB' },
            { left: 452, w: 76, h: 205, color: '#0284C7' },
            { left: 548, w: 84, h: 165, color: '#0F766E' },
          ].map((b, i) => {
            const grow = clamp01(cityT * 1.4 - i * 0.08);
            const curH = Math.max(28, b.h * grow);
            return (
              <div
                key={i}
                className="absolute bottom-0 rounded-t-xl border-t-4 border-white/80"
                style={{
                  left: b.left,
                  width: b.w,
                  height: `${r2(curH)}px`,
                  backgroundColor: b.color,
                  opacity: r2(0.4 + 0.55 * promptT),
                }}
              />
            );
          })}

          {/* Flying vehicles moving across sky */}
          {cityT > 0.35 && (
            <>
              <div
                className="absolute top-[52px] w-16 h-6 rounded-full bg-amber-400 border-2 border-white shadow-md"
                style={{ left: `${r2(lerp(60, 520, cityT))}px` }}
              />
              <div
                className="absolute top-[98px] w-14 h-5 rounded-full bg-teal-400 border-2 border-white shadow-md"
                style={{ left: `${r2(lerp(480, 120, cityT))}px` }}
              />
            </>
          )}
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 13 — Çeviri Araçları (spatial-transformation) */
export function Scene13TranslationTools(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const transT = easeOutCubic(cueProgress(props, 'başka bir dile aktarır', 0.2, 0.55, 0.9));
  const idiomT = easeInOutCubic(cueProgress(props, 'deyimlerde', 0.55, 0.88, 1.0));
  useSceneSfx(idiomT > 0.35, props.isPlaying, 'wrong', 0.16);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Çeviri Araçları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Çeviri Araçları
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Çeviri Araçları"
      title="Çeviri Araçları"
      rightTag="Araç Türü 5"
      caption="Metinleri başka dile aktarır; ancak deyim ve özel ifadeler kontrol edilmelidir."
    >
      {/* Top: Normal sentence translation */}
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[165px] rounded-2xl bg-white border-2 border-slate-200 shadow-sm px-7 flex items-center justify-between">
        <div className="w-[410px]">
          <div className="text-[14px] font-extrabold text-sky-800">Kaynak Metin (İngilizce)</div>
          <div className="text-[22px] font-black text-slate-900 mt-1">&ldquo;Artificial intelligence helps us.&rdquo;</div>
        </div>
        <div className="px-4 py-2 rounded-full bg-sky-100 text-sky-900 font-black flex items-center gap-2">
          <Languages className="w-5 h-5" />
          <span>Çeviri</span>
        </div>
        <div className="w-[410px] text-right">
          <div className="text-[14px] font-extrabold text-emerald-800">Hedef Metin (Türkçe)</div>
          <div
            className="text-[22px] font-black text-slate-900 mt-1"
            style={{ transform: `translateX(${r2(lerp(12, 0, transT))}px)` }}
          >
            &ldquo;Yapay zekâ bize yardımcı olur.&rdquo;
          </div>
        </div>
      </div>

      {/* Bottom: Idiom comparison requiring human check */}
      <div
        className="absolute left-[64px] right-[64px] top-[336px] h-[222px] rounded-2xl bg-white border-2 p-6 shadow-md flex flex-col justify-between"
        style={{ borderColor: idiomT > 0.3 ? '#D97706' : '#CBD5E1' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-6 h-6 text-amber-700" />
            <span className="text-[20px] font-black text-slate-900">
              Deyim Örneği: &ldquo;It&apos;s a piece of cake.&rdquo;
            </span>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-950 text-[14px] font-extrabold">
            Kontrol Gerekli
          </span>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-2">
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
            <div className="text-[14px] font-extrabold text-rose-900">Kelime Kelime Hatalı Çeviri</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">&ldquo;Bu bir parça kek.&rdquo;</div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
            <div className="text-[14px] font-extrabold text-emerald-900">Kontrol Edilmiş Doğru Anlam</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">&ldquo;Bu çok kolay.&rdquo;</div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 14 — Seslendirme Araçları (macro-focus) */
export function Scene14VoiceGenerationTools(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ttsT = easeInOutCubic(cueProgress(props, 'yazılı metinleri sese dönüştürür', 0.2, 0.65, 1.1));
  const listenT = easeOutCubic(cueProgress(props, 'sesli olarak dinleyebiliriz', 0.62, 0.92, 0.9));

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Seslendirme Araçları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Seslendirme Araçları
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Seslendirme Araçları"
      title="Seslendirme Araçları"
      rightTag="Araç Türü 6"
      caption="Yazılı metinleri sese dönüştürerek dinlenebilir hâle getirir."
    >
      <div className="absolute left-[72px] right-[72px] top-[156px] h-[394px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-7 flex items-center justify-between gap-6">
        <div className="w-[430px] rounded-2xl bg-sky-50 border-2 border-sky-200 p-6">
          <div className="text-[15px] font-extrabold text-sky-900">Yazılı Metin</div>
          <div className="text-[22px] font-black text-slate-900 mt-3 leading-snug">
            &ldquo;Yapay zekâ araçları metinleri akıcı biçimde seslendirebilir.&rdquo;
          </div>
          <div className="mt-5 h-2.5 rounded-full bg-sky-200 overflow-hidden">
            <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(Math.max(15, ttsT * 100))}%` }} />
          </div>
        </div>

        {/* Animated wave bridge */}
        <div className="flex items-center gap-1.5 h-[140px]">
          {Array.from({ length: 12 }).map((_, i) => {
            const h = Number((24 + Math.abs(Math.cos(i * 0.6 + ttsT * 6)) * 78).toFixed(2));
            return (
              <div
                key={i}
                className="w-3 rounded-full bg-teal-600"
                style={{ height: `${r2(h)}px` }}
              />
            );
          })}
        </div>

        <div
          className="w-[360px] rounded-2xl border-2 p-6 flex flex-col items-center text-center"
          style={{
            backgroundColor: listenT > 0.35 ? '#CCFBF1' : '#F8FAFC',
            borderColor: listenT > 0.35 ? '#0D9488' : '#CBD5E1',
          }}
        >
          <div className="w-16 h-16 rounded-full bg-teal-600 text-white flex items-center justify-center shadow">
            <Volume2 className="w-8 h-8" />
          </div>
          <div className="text-[22px] font-black text-slate-900 mt-4">Sesli Çıktı</div>
          <div className="text-[16px] font-semibold text-slate-700 mt-1">
            Okumak yerine dinleyebiliriz
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 15 — Müzik Araçları (process-flow) */
export function Scene15MusicTools(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const noteT = easeOutCubic(cueProgress(props, 'melodi ve şarkı taslakları', 0.2, 0.6, 1.0));
  const ideaT = easeInOutCubic(cueProgress(props, 'fikir geliştirmek', 0.58, 0.92, 1.0));

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Müzik Araçları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Müzik Üretim Araçları
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Müzik Araçları"
      title="Müzik Üretim Araçları"
      rightTag="Araç Türü 7"
      caption="Melodi ve şarkı taslakları hazırlayarak fikir geliştirmeye yardımcı olur."
    >
      <div className="absolute left-[72px] right-[72px] top-[154px] h-[400px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-3">
            <Music className="w-6 h-6 text-indigo-700" />
            <span className="text-[20px] font-black text-slate-900">Dijital Müzik Zaman Çizelgesi</span>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-indigo-100 text-indigo-900 text-[14px] font-extrabold">
            Taslak Oluşturuluyor
          </span>
        </div>

        {/* Timeline tracks */}
        <div className="relative space-y-5 my-3">
          {/* Playhead */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-rose-500 z-10 rounded-full"
            style={{ left: `${r2(lerp(18, 96, ideaT))}%` }}
          />

          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-4">
            <span className="w-[140px] text-[16px] font-black text-sky-900">Melodi Kanalı</span>
            <div className="flex-1 grid grid-cols-6 gap-2.5">
              {['Do', 'Mi', 'Sol', 'La', 'Sol', 'Do'].map((n, i) => (
                <div
                  key={`${n}-${i}`}
                  className="py-2.5 rounded-lg text-center font-black text-white text-[15px]"
                  style={{
                    backgroundColor: noteT > i * 0.14 ? '#0284C7' : '#94A3B8',
                  }}
                >
                  {n}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-teal-50 border border-teal-200 p-4 flex items-center gap-4">
            <span className="w-[140px] text-[16px] font-black text-teal-900">Ritim Kanalı</span>
            <div className="flex-1 grid grid-cols-8 gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-9 rounded-lg"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#0D9488' : '#5EEAD4',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-3 text-[16px] font-bold text-slate-800">
          Sonuç: Müzik üretim sürecinde başlangıç fikirleri için hızlı taslaklar sunar.
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 16 — Veri Analizi Araçları (data-visualization) */
export function Scene16DataAnalysisTools(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const chartT = easeOutCubic(cueProgress(props, 'sayısal veriler', 0.2, 0.6, 1.0));
  const peakT = easeInOutCubic(cueProgress(props, 'dikkat çekici sonuçları', 0.58, 0.9, 0.9));
  useSceneSfx(peakT > 0.4, props.isPlaying, 'correct', 0.18);

  const bars = [
    { label: 'Pzt', val: 42 },
    { label: 'Sal', val: 58 },
    { label: 'Çar', val: 51 },
    { label: 'Per', val: 88 },
    { label: 'Cum', val: 72 },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Veri Analizi Araçları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Veri Analizi Araçları
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Veri Analizi Araçları"
      title="Veri Analizi Araçları"
      rightTag="Araç Türü 8"
      caption="Sayısal veriler arasındaki ilişkileri inceleyerek anlamlı sonuçlar çıkarır."
    >
      {/* Left: Numeric Table */}
      <div className="absolute left-[64px] top-[150px] w-[390px] h-[406px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-5 flex flex-col justify-between">
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
          <BarChart3 className="w-6 h-6 text-sky-700" />
          <span className="text-[19px] font-black text-slate-900">Sayısal Veri Tablosu</span>
        </div>
        <div className="space-y-2.5">
          {bars.map((b) => (
            <div
              key={b.label}
              className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[17px] font-bold text-slate-900"
            >
              <span>{b.label}</span>
              <span className="text-sky-800 font-black">{b.val} Okuma</span>
            </div>
          ))}
        </div>
        <div className="text-[14px] font-bold text-slate-600">Ham sayılar grafiğe dönüştürülüyor →</div>
      </div>

      {/* Right: Live Growing Bar Chart */}
      <div className="absolute right-[64px] top-[150px] w-[736px] h-[406px] rounded-2xl bg-white border-2 border-sky-200 shadow-lg p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[20px] font-black text-slate-900">Eğilim Grafiği</span>
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[14px] font-extrabold">
            {peakT > 0.35 ? 'En Yüksek Artış: Perşembe (88)' : 'Veri İşleniyor'}
          </span>
        </div>

        <div className="flex items-end justify-around h-[260px] border-b-2 border-slate-300 pb-3 px-6">
          {bars.map((b) => {
            const h = b.val * 2.4 * Math.max(0.2, chartT);
            const isPeak = b.label === 'Per' && peakT > 0.35;
            return (
              <div key={b.label} className="flex flex-col items-center gap-2">
                <span className="text-[16px] font-black text-slate-900">{b.val}</span>
                <div
                  className="w-16 rounded-t-xl"
                  style={{
                    height: `${r2(h)}px`,
                    backgroundColor: isPeak ? '#059669' : '#0284C7',
                  }}
                />
                <span className="text-[16px] font-bold text-slate-700">{b.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 17 — İhtiyaca Uygun Araç Seçimi (knowledge-challenge) */
export function Scene17ToolSelection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const textMatchT = easeOutCubic(cueProgress(props, 'bilgi edinmek için', 0.25, 0.55, 0.9));
  const imgMatchT = easeOutCubic(cueProgress(props, 'afiş hazırlamak istiyorsak', 0.55, 0.85, 0.9));
  useSceneSfx(imgMatchT > 0.35, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="İhtiyaca Uygun Araç Seçimi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          İhtiyaca Uygun Araç Seçimi
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="İhtiyaca Uygun Araç Seçimi"
      title="İhtiyaca Uygun Araç Seçimi"
      rightTag="BTY.6.5.2.a"
      caption="En popüler araç değil, görevin amacına uygun araç seçilir."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] flex flex-col justify-between gap-5">
        {/* Row 1: Information Need -> Text Generator */}
        <div className="flex-1 rounded-2xl bg-white border-2 border-sky-200 shadow-md px-7 flex items-center justify-between">
          <div className="w-[460px]">
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              1. İhtiyaç
            </span>
            <div className="text-[22px] font-black text-slate-900 mt-1.5">
              Güneş Sistemi hakkında bilgi edinmek
            </div>
          </div>
          <div className="w-[140px] h-3 rounded-full bg-sky-100 overflow-hidden">
            <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(Math.max(20, textMatchT * 100))}%` }} />
          </div>
          <div className="w-[380px] rounded-xl bg-sky-50 border-2 border-sky-300 px-5 py-4 flex items-center gap-3">
            <FileText className="w-7 h-7 text-sky-700" />
            <div>
              <div className="text-[19px] font-black text-slate-900">Metin Üreticisi</div>
              <div className="text-[14px] font-bold text-sky-900">Doğru eşleşme</div>
            </div>
          </div>
        </div>

        {/* Row 2: Poster Need -> Image Generator */}
        <div className="flex-1 rounded-2xl bg-white border-2 border-teal-200 shadow-md px-7 flex items-center justify-between">
          <div className="w-[460px]">
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[13px] font-extrabold">
              2. İhtiyaç
            </span>
            <div className="text-[22px] font-black text-slate-900 mt-1.5">
              Dikkat çekici bir afiş hazırlamak
            </div>
          </div>
          <div className="w-[140px] h-3 rounded-full bg-teal-100 overflow-hidden">
            <div className="h-full bg-teal-600 rounded-full" style={{ width: `${r2(Math.max(20, imgMatchT * 100))}%` }} />
          </div>
          <div className="w-[380px] rounded-xl bg-teal-50 border-2 border-teal-300 px-5 py-4 flex items-center gap-3">
            <ImageIcon className="w-7 h-7 text-teal-700" />
            <div>
              <div className="text-[19px] font-black text-slate-900">Görsel Üreticisi</div>
              <div className="text-[14px] font-bold text-teal-900">Doğru eşleşme</div>
            </div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 18 — Araç Seçiminde Dikkat Edilecekler (interface-simulation) */
export function Scene18ToolSelectionCriteria(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'kolay olup olmadığını', fallbackProgress: 0.3 },
    { phrase: 'Desteklediği dilleri', fallbackProgress: 0.65 },
  ]);
  const scanT = easeOutCubic(cueProgress(props, 'kolay olup olmadığını', 0.25, 0.9, 2.0));
  useSceneSfx(stage >= 2, props.isPlaying, 'correct', 0.18);

  const criteria = [
    { title: '1. Kullanım Kolaylığı', desc: 'Arayüz anlaşılır mı?', Icon: Sparkles },
    { title: '2. Hız', desc: 'Makul sürede yanıt veriyor mu?', Icon: Clock },
    { title: '3. Doğruluk', desc: 'Güvenilir sonuç üretiyor mu?', Icon: CheckCircle2 },
    { title: '4. Dil Desteği', desc: 'Türkçe desteği var mı?', Icon: Globe },
    { title: '5. Yaş Sınırı', desc: '6. sınıf için uygun mu?', Icon: ShieldCheck },
    { title: '6. Veri Saklama', desc: 'Verilerimizi nasıl koruyor?', Icon: Lock },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Araç Seçiminde Dikkat Edilecekler" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          6 Araç Seçim Ölçütü
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Araç Seçiminde Dikkat Edilecekler"
      title="Araç Seçiminde 6 Ölçüt"
      rightTag="Değerlendirme"
      caption="Popülerliğe değil; kolaylık, hız, doğruluk, dil, yaş sınırı ve veri güvenliğine bakarız."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-3 gap-5">
        {criteria.map((c, idx) => {
          const Icon = c.Icon;
          const active = scanT >= idx * 0.15;
          return (
            <div
              key={c.title}
              className="rounded-2xl bg-white border-2 p-5 shadow-md flex flex-col justify-between"
              style={{
                borderColor: active ? '#0284C7' : '#CBD5E1',
                transform: `translateY(${r2(active ? -4 : 0)}px)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-sky-50 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-sky-700" />
                </div>
                <span
                  className="px-3 py-1 rounded-full text-[13px] font-extrabold"
                  style={{
                    backgroundColor: active ? '#ECFDF5' : '#F1F5F9',
                    color: active ? '#047857' : '#475569',
                  }}
                >
                  {active ? 'İncelendi' : 'Bekliyor'}
                </span>
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">{c.title}</div>
                <div className="text-[15px] font-semibold text-slate-600 mt-1">{c.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}
