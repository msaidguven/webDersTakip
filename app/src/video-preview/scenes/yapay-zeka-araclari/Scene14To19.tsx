'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  Gauge,
  Globe,
  Image as ImageIcon,
  Lock,
  Mic,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, CueReveal, useSceneSfx, VIBRANT_TONES, VibrantCard } from './shared';

/** SAHNE 14 — En Popüler Olan Her Zaman En İyisi Değil (Seçim Ölçütleri) */
export function Scene14SelectionCriteria(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'çok popüler olması', fallbackProgress: 0.08 },
    { phrase: 'kullanım kolaylığına', fallbackProgress: 0.28 },
    { phrase: 'işlem hızına', fallbackProgress: 0.42 },
    { phrase: 'doğruluğuna', fallbackProgress: 0.56 },
    { phrase: 'hangi dilleri', fallbackProgress: 0.7 },
    { phrase: 'yaş sınırını', fallbackProgress: 0.82 },
    { phrase: 'verilerini nasıl sakladığını', fallbackProgress: 0.92 },
  ]);

  const panT = easeInOutCubic(cueProgress(props, 'kullanım kolaylığına', 0.22, 0.92));

  const criteria = [
    { label: 'Kullanım Kolaylığı', Icon: Sparkles, tone: 'cyan' as const, minStage: 2 },
    { label: 'İşlem Hızı', Icon: Gauge, tone: 'emerald' as const, minStage: 3 },
    { label: 'Doğruluk', Icon: CheckCircle2, tone: 'navy' as const, minStage: 4 },
    { label: 'Dil Desteği', Icon: Globe, tone: 'violet' as const, minStage: 5 },
    { label: 'Yaş Sınırı', Icon: UserCheck, tone: 'orange' as const, minStage: 6 },
    { label: 'Veri Gizliliği', Icon: Lock, tone: 'rose' as const, minStage: 7 },
  ];

  return (
    <BilisimStage
      ariaLabel="Araç Seçim Ölçütleri"
      title="En Popüler Olan Her Zaman En İyisi Değil"
      rightTag="6 Seçim Ölçütü"
      caption={stage >= 4 ? 'Araç seçerken popülerlik yerine kolaylık, hız, doğruluk, dil, yaş sınırı ve gizliliğe bakılır.' : undefined}
      cameraPreset="pan-right"
      cameraProgress={panT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Popülerlik Yanılgısı Kartı */}
        <VibrantCard tone="orange" className="col-span-4 p-6 pt-7 flex flex-col justify-between">
          <div>
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
              style={{ background: VIBRANT_TONES.orange.iconBg }}
            >
              <Star className="w-7 h-7" />
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-4">Popüler Araç</div>
            <div className="text-[17px] font-bold text-slate-700 mt-2">
              Çok kişi kullanıyor olması, senin ihtiyacına uygun olduğu anlamına gelmez.
            </div>
          </div>
          <div className="rounded-xl bg-orange-500 text-white p-3.5 text-[16px] font-black text-center shadow-sm">
            Tek Ölçüt Popülerlik Değildir
          </div>
        </VibrantCard>

        {/* Sağ: 6 Değerlendirme Ölçütü */}
        <div className="col-span-8 grid grid-cols-2 gap-4 content-center">
          {criteria.map((c) => {
            const Icon = c.Icon;
            const palette = VIBRANT_TONES[c.tone];
            return (
              <CueReveal key={c.label} visible={stage >= c.minStage}>
                <VibrantCard tone={c.tone} className="p-4 pt-5 flex items-center gap-3.5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
                    style={{ background: palette.iconBg }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[19px] font-black text-slate-900">{c.label}</span>
                </VibrantCard>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 15 — Girdi Ne, Çıktı Ne? (Girdi → İşlem → Çıktı) */
export function Scene15InputOutput(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'girdiyi işleyerek', fallbackProgress: 0.1 },
    { phrase: 'metin, görsel veya ses', fallbackProgress: 0.32 },
    { phrase: 'Çıktı ise', fallbackProgress: 0.6 },
    { phrase: 'amacına o kadar yaklaşabilir', fallbackProgress: 0.82 },
  ]);

  const flowT = cueProgress(props, 'girdiyi işleyerek', 0.1, 0.92);

  return (
    <BilisimStage
      ariaLabel="Girdi ve Çıktı İlişkisi"
      title="Girdi Ne, Çıktı Ne?"
      rightTag="Girdi → İşlem → Çıktı"
      caption={stage >= 3 ? 'Girdi ne kadar açık ve anlaşılır olursa çıktı da amacına o kadar yaklaşır.' : undefined}
      cameraPreset="tracking"
      cameraProgress={flowT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-center">
        {/* Girdi */}
        <VibrantCard tone="cyan" className="col-span-4 p-5 pt-6 flex flex-col gap-3">
          <div className="text-[20px] font-black text-cyan-900">1. Girdi</div>
          <div className="text-[16px] font-bold text-slate-700">Araca verdiğin bilgiler:</div>
          <div className="space-y-2 mt-1">
            {[
              { label: 'Metin / Komut', Icon: FileText },
              { label: 'Görsel', Icon: ImageIcon },
              { label: 'Ses', Icon: Mic },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <CueReveal key={item.label} visible={stage >= 2 || item.label === 'Metin / Komut'}>
                  <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/95 border-2 border-cyan-200 shadow-sm">
                    <Icon className="w-5 h-5 text-cyan-700" />
                    <span className="text-[17px] font-black text-slate-900">{item.label}</span>
                  </div>
                </CueReveal>
              );
            })}
          </div>
        </VibrantCard>

        {/* İşlem */}
        <div className="col-span-4 flex flex-col items-center gap-3">
          <div className="flex items-center w-full justify-center gap-2">
            <ArrowRight className="w-7 h-7 text-cyan-600" />
            <div
              className="px-6 py-5 rounded-2xl text-white shadow-lg flex flex-col items-center gap-2"
              style={{ background: VIBRANT_TONES.violet.iconBg }}
            >
              <Cpu className="w-8 h-8" />
              <span className="text-[19px] font-black">Yapay Zekâ İşlemi</span>
            </div>
            <ArrowRight className="w-7 h-7 text-emerald-600" />
          </div>
        </div>

        {/* Çıktı */}
        <div className="col-span-4">
          <CueReveal visible={stage >= 3}>
            <VibrantCard tone="emerald" className="p-5 pt-6 flex flex-col gap-3">
              <div className="text-[20px] font-black text-emerald-900">2. Çıktı</div>
              <div className="rounded-xl bg-white/95 border-2 border-emerald-300 p-4 shadow-sm">
                <div className="text-[18px] font-black text-slate-900">İşlenmiş Sonuç</div>
                <div className="text-[16px] font-extrabold text-emerald-800 mt-1">
                  Açık girdi → Amaca yakın çıktı
                </div>
              </div>
            </VibrantCard>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 16 — Yapay Zekâya Ne Söylüyorsun? (Prompt Tanımı) */
export function Scene16PromptDefinition(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'yalnızca bir kelime', fallbackProgress: 0.08 },
    { phrase: 'ne istediğini', fallbackProgress: 0.25 },
    { phrase: 'yönlendirme metnidir', fallbackProgress: 0.48 },
    { phrase: 'açık ve tanımlayıcı', fallbackProgress: 0.68 },
    { phrase: 'istediğin amaca', fallbackProgress: 0.85 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'açık ve tanımlayıcı', 0.55, 0.92));

  return (
    <BilisimStage
      ariaLabel="Prompt Nedir?"
      title="Yapay Zekâya Ne Söylüyorsun?"
      rightTag="Komut (Prompt)"
      caption={stage >= 3 ? 'Prompt, yapay zekâ aracına istediğin sonucu tarif eden yönlendirme metnidir.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Belirsiz Kısa Komut */}
        <VibrantCard tone="orange" className="p-6 pt-7 flex flex-col justify-between">
          <div>
            <span
              className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
              style={{ background: VIBRANT_TONES.orange.iconBg }}
            >
              Belirsiz Komut
            </span>
            <div className="mt-4 rounded-xl bg-white/95 border-2 border-orange-200 p-4 text-[22px] font-black text-slate-900">
              &ldquo;Şehir çiz.&rdquo;
            </div>
          </div>
          <div className="my-4 rounded-xl bg-white/90 border-2 border-dashed border-orange-300 p-5 text-center text-[17px] font-bold text-orange-950">
            Hangi şehir? Nasıl binalar? Hangi renkler? Sonuç belirsiz.
          </div>
          <div className="text-[16px] font-black text-orange-900">
            Yönlendirme yetersiz
          </div>
        </VibrantCard>

        {/* Sağ: Ayrıntılı Prompt ve Sonuç */}
        <VibrantCard
          tone="cyan"
          className="p-6 pt-7 flex flex-col justify-between transition-opacity duration-300"
          style={{ opacity: stage >= 2 ? 1 : 0.35 }}
        >
          <div>
            <span
              className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
              style={{ background: VIBRANT_TONES.cyan.iconBg }}
            >
              Açık ve Tanımlayıcı Prompt
            </span>
            <div className="mt-4 rounded-xl bg-white/95 border-2 border-cyan-200 p-4 text-[18px] font-black text-slate-900 leading-snug">
              &ldquo;Gelecekteki şehri yüksek binalar ve uçan araçlarla parlak renklerde tasvir et.&rdquo;
            </div>
          </div>

          <CueReveal visible={stage >= 4}>
            <div className="my-3 rounded-xl bg-gradient-to-r from-sky-100 via-indigo-100 to-amber-100 border border-sky-200 p-4 flex items-center justify-around">
              <svg viewBox="0 0 260 90" className="w-[240px] h-[84px]" aria-label="Gelecekteki şehir çizimi">
                <rect x="20" y="25" width="32" height="60" rx="4" fill="#0284C7" />
                <rect x="64" y="12" width="38" height="73" rx="4" fill="#4F46E5" />
                <rect x="114" y="30" width="30" height="55" rx="4" fill="#0D9488" />
                <rect x="156" y="18" width="36" height="67" rx="4" fill="#7C3AED" />
                <ellipse cx="222" cy="28" rx="22" ry="8" fill="#F59E0B" />
              </svg>
            </div>
          </CueReveal>

          <div className="text-[16px] font-black text-cyan-900">
            Amaçla uyumlu net sonuç
          </div>
        </VibrantCard>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 17 — Komutunu Nasıl Geliştirirsin? (4 Unsur) */
export function Scene17PromptStructure(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'konuyu', fallbackProgress: 0.1 },
    { phrase: 'hangi nesnelerin', fallbackProgress: 0.3 },
    { phrase: 'Renkleri', fallbackProgress: 0.5 },
    { phrase: 'tarzı', fallbackProgress: 0.68 },
    { phrase: 'sınırlamaları', fallbackProgress: 0.84 },
  ]);

  const trackT = easeInOutCubic(cueProgress(props, 'konuyu', 0.1, 0.92));

  const parts = [
    { tag: '1. Konu', text: 'Temiz doğa ve çevre koruma afişi', tone: 'cyan' as const, minStage: 1 },
    { tag: '2. Nesneler', text: 'Yeşil ağaçlar, temiz dere ve güneş', tone: 'emerald' as const, minStage: 2 },
    { tag: '3. Renk & Tarz', text: 'Parlak pastel tonlar, sade illüstrasyon', tone: 'violet' as const, minStage: 3 },
    { tag: '4. Sınırlama', text: 'Yazı ve karmaşık arka plan ekleme', tone: 'orange' as const, minStage: 5 },
  ];

  return (
    <BilisimStage
      ariaLabel="İyi Prompt Oluşturma"
      title="Komutunu Nasıl Geliştirirsin?"
      rightTag="Konu + Nesne + Biçim + Sınır"
      caption={stage >= 4 ? 'Konu, nesne, renk-tarz ve sınırlama belirtildiğinde yapay zekâ seni daha iyi anlar.' : undefined}
      cameraPreset="tracking"
      cameraProgress={trackT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Aşamalı Komut Oluşturucu */}
        <div className="col-span-7 flex flex-col justify-center gap-3">
          {parts.map((p) => {
            const palette = VIBRANT_TONES[p.tone];
            return (
              <CueReveal key={p.tag} visible={stage >= p.minStage}>
                <VibrantCard tone={p.tone} className="px-5 py-3.5 pt-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[15px] font-black uppercase tracking-wider" style={{ color: palette.accentText }}>
                      {p.tag}
                    </div>
                    <div className="text-[19px] font-black text-slate-900 mt-0.5">{p.text}</div>
                  </div>
                  <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: palette.accentText }} />
                </VibrantCard>
              </CueReveal>
            );
          })}
        </div>

        {/* Sağ: Komutla Şekillenen Canlı Önizleme */}
        <VibrantCard tone="emerald" className="col-span-5 p-5 pt-6 flex flex-col justify-between">
          <div className="text-[19px] font-black text-slate-900">Canlı Görsel Önizleme</div>
          <div className="flex-1 my-3 rounded-xl bg-gradient-to-b from-sky-100 to-emerald-100 border border-teal-200 flex items-center justify-center p-4">
            <svg viewBox="0 0 280 200" className="w-full h-[190px]" aria-label="Prompt ile oluşan doğa afişi">
              {stage >= 3 && <circle cx="225" cy="44" r="24" fill="#F59E0B" />}
              <path d="M 0 155 Q 80 120 160 148 T 280 135 L 280 200 L 0 200 Z" fill="#10B981" />
              {stage >= 2 && (
                <>
                  <rect x="64" y="102" width="12" height="44" rx="4" fill="#78350F" />
                  <circle cx="70" cy="90" r="28" fill="#059669" />
                  <path d="M 130 165 Q 170 150 220 170 T 280 162 L 280 200 L 110 200 Z" fill="#0284C7" opacity="0.75" />
                </>
              )}
            </svg>
          </div>
          <div className="text-[16px] font-black text-emerald-900 text-center">
            {stage >= 5 ? 'Sade, yazısız ve net afiş hazır' : 'Komut eklendikçe şekilleniyor'}
          </div>
        </VibrantCard>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 18 — İlk Sonuç Son Sonuç Değildir (Aşamalı Geliştirme) */
export function Scene18PromptRefinement(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'ilk denemede', fallbackProgress: 0.08 },
    { phrase: 'incele', fallbackProgress: 0.28 },
    { phrase: 'yeni bir komut', fallbackProgress: 0.48 },
    { phrase: 'Metni yarıya indir', fallbackProgress: 0.68 },
    { phrase: 'adım adım geliştirebilirsin', fallbackProgress: 0.86 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'Metni yarıya indir', 0.55, 0.92));

  return (
    <BilisimStage
      ariaLabel="Komutu Aşamalı Geliştirme"
      title="İlk Sonuç Son Sonuç Değildir"
      rightTag="İncele → Düzelt"
      caption={stage >= 4 ? 'İlk çıktıyı inceleyip düzeltme komutları vererek sonucu adım adım iyileştirebilirsin.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: İlk Uzun Çıktı */}
        <VibrantCard tone="orange" className="col-span-5 p-5 pt-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[19px] font-black text-slate-900">1. İlk Çıktı (Çok Uzun)</span>
            {stage >= 2 && <Search className="w-5 h-5 text-orange-600" />}
          </div>
          <div className="my-3 rounded-xl bg-white/95 border-2 border-orange-200 p-4 text-[16px] font-semibold text-slate-800 leading-relaxed">
            Çevre kirliliği sanayi, ulaşım ve evsel atıklar nedeniyle ortaya çıkan, toprağı, suyu ve havayı etkileyen çok kapsamlı bir sorundur. Panoya sığdırmak için daha kısa ve net özetlemek gerekir...
          </div>
          <div className="text-[16px] font-black text-orange-900">
            Sorun: Okul panosu için fazla uzun
          </div>
        </VibrantCard>

        {/* Orta: Düzeltme Komutu */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <CueReveal visible={stage >= 3}>
            <div
              className="rounded-xl text-white px-3.5 py-3 text-center shadow-md"
              style={{ background: VIBRANT_TONES.violet.iconBg }}
            >
              <div className="text-[14px] font-bold opacity-90">Yeni Komut</div>
              <div className="text-[17px] font-black mt-1">&ldquo;Metni yarıya indir.&rdquo;</div>
            </div>
          </CueReveal>
          <ArrowRight className="w-8 h-8 text-violet-600" />
        </div>

        {/* Sağ: Geliştirilmiş Özlü Çıktı */}
        <div className="col-span-5">
          <CueReveal visible={stage >= 4} className="h-full min-h-0">
            <VibrantCard tone="emerald" className="w-full h-full p-5 pt-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[19px] font-black text-emerald-950">2. Geliştirilmiş Çıktı</span>
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="my-3 rounded-xl bg-white/95 border-2 border-emerald-200 p-4 text-[18px] font-extrabold text-slate-900 leading-relaxed">
                Çevre kirliliği hava, su ve toprağı etkiler. Geri dönüşüm ve tasarrufla doğamızı koruyabiliriz.
              </div>
              <div className="text-[16px] font-black text-emerald-900">
                Pano için kısa, net ve amaca uygun
              </div>
            </VibrantCard>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 19 — Komut Yazarken Gizliliğini Koru (Kişisel Veri Uyarısı) */
export function Scene19PromptPrivacy(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'özel bilgilerini', fallbackProgress: 0.1 },
    { phrase: 'Adresin', fallbackProgress: 0.3 },
    { phrase: 'telefon numaran', fallbackProgress: 0.48 },
    { phrase: 'şifrelerin', fallbackProgress: 0.66 },
    { phrase: 'sisteme vermek', fallbackProgress: 0.85 },
  ]);

  const shieldT = easeOutCubic(cueProgress(props, 'özel bilgilerini', 0.15, 0.9));
  useSceneSfx(stage === 2, props.isPlaying, 'wrong', 0.15);

  const items = [
    { label: 'Ev Adresi', minStage: 2 },
    { label: 'Telefon Numarası', minStage: 3 },
    { label: 'Kişisel Fotoğraf & Şifre', minStage: 4 },
  ];

  return (
    <BilisimStage
      ariaLabel="Komut Yazarken Gizlilik"
      title="Komut Yazarken Gizliliğini Koru"
      rightTag="Kişisel Veri Güvenliği"
      caption={stage >= 4 ? 'İyi bir komut yazmak için kişisel bilgilerini yapay zekâ sistemine girmemelisin.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={shieldT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Sol: Engellenen Kişisel Veriler */}
        <VibrantCard tone="rose" className="col-span-6 p-6 pt-7 flex flex-col gap-3.5">
          <div className="flex items-center gap-2.5 text-rose-800 font-black text-[20px]">
            <ShieldAlert className="w-6 h-6" /> Komuta Eklenmemeli
          </div>
          {items.map((it) => (
            <CueReveal key={it.label} visible={stage >= it.minStage}>
              <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/95 border-2 border-rose-200 shadow-sm">
                <span className="text-[18px] font-black text-slate-900">{it.label}</span>
                <span className="px-3.5 py-0.5 rounded-full bg-rose-600 text-white text-[14px] font-black shadow-sm">
                  Paylaşma
                </span>
              </div>
            </CueReveal>
          ))}
        </VibrantCard>

        {/* Sağ: Güvenli Komut Alanı */}
        <div className="col-span-6">
          <CueReveal visible={stage >= 5}>
            <VibrantCard tone="emerald" className="p-6 pt-7 flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-emerald-900 font-black text-[20px]">
                <ShieldCheck className="w-6 h-6 text-emerald-600" /> Güvenli Komut
              </div>
              <div className="rounded-xl bg-white/95 border-2 border-emerald-200 p-4 text-[18px] font-extrabold text-slate-900">
                &ldquo;6. sınıf çevre koruma panosu için kısa ve anlaşılır bir giriş paragrafı yaz.&rdquo;
              </div>
              <div className="text-[16px] font-black text-emerald-900">
                Kişisel veri olmadan da net komut yazılabilir.
              </div>
            </VibrantCard>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}
