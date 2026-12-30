'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  FileText,
  Image as ImageIcon,
  Languages,
  Layers,
  MessageSquare,
  Volume2,
} from 'lucide-react';
import { ParallaxDepthLayer, SceneRevealMask } from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, CueReveal, PortraitCard, r2, useSceneSfx, VIBRANT_TONES, VibrantCard } from './shared';

/** SAHNE 01 — Bir Fikir, Birçok Araç (Okul Panosu + Dijital Dönüşüm) */
export function Scene01AiToolsIntro(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Okul panosuna', fallbackProgress: 0.05 },
    { phrase: 'doğru bilgiler', fallbackProgress: 0.28 },
    { phrase: 'dikkat çekici bir görsel', fallbackProgress: 0.45 },
    { phrase: 'farklı görevler', fallbackProgress: 0.82 },
  ]);

  const expandT = easeInOutCubic(cueProgress(props, 'doğru bilgiler', 0.25, 0.72, 1.4));
  useSceneSfx(stage >= 4, props.isPlaying, 'whoosh', 0.16);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Bir Fikir, Birçok Araç" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-lg text-center">
            <div className="text-[30px] font-black text-slate-900">Yapay Zekâ Araçları</div>
            <div className="text-[18px] font-bold text-sky-700 mt-1">Bir Amaç, Farklı Araçlar</div>
          </div>
        </div>
      </BilisimStage>
    );
  }

  const tools = [
    { label: 'Metin Aracı', desc: 'Güvenilir bilgi taslağı', Icon: FileText, tone: 'cyan' as const, minStage: 2 },
    { label: 'Görsel Aracı', desc: 'Özgün doğa görseli', Icon: ImageIcon, tone: 'emerald' as const, minStage: 3 },
    { label: 'Ses Aracı', desc: 'Sesli sunum desteği', Icon: Volume2, tone: 'orange' as const, minStage: 4 },
    { label: 'Veri Aracı', desc: 'Çevre verisi grafiği', Icon: BarChart3, tone: 'violet' as const, minStage: 4 },
  ];

  return (
    <BilisimStage
      ariaLabel="Bir Fikir, Birçok Araç"
      title="Bir Fikir, Birçok Araç"
      rightTag="BTY.6.5.2 • Okul Panosu"
      caption={stage >= 4 ? 'Bir amaç için farklı görevlerde uzmanlaşmış yapay zekâ araçları kullanılır.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={expandT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Okul Panosu Taslağı (t=0 tam görünür, dijital yüzeye dönüşür) */}
        <ParallaxDepthLayer progress={expandT} depth={-0.3} className="col-span-6 h-full min-h-0">
          <VibrantCard tone="navy" className="w-full h-full p-5 pt-6 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-blue-200/80 pb-3 shrink-0">
              <span className="text-[20px] font-black text-slate-900">Okul Panosu Taslağı</span>
              <span className="px-3.5 py-1 rounded-full bg-emerald-500 text-white text-[15px] font-extrabold shadow-sm">
                Çevre Kirliliği
              </span>
            </div>

            <div className="flex-1 min-h-0 mt-3 rounded-xl border-2 border-dashed border-cyan-400 bg-white/90 p-4 flex flex-col justify-center gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[18px] font-extrabold text-slate-900">1. Bilgi Alanı</span>
                <span
                  className="px-3.5 py-1 rounded-lg text-[15px] font-extrabold"
                  style={{
                    backgroundColor: stage >= 2 ? '#0284C7' : '#E2E8F0',
                    color: stage >= 2 ? '#FFFFFF' : '#334155',
                  }}
                >
                  {stage >= 2 ? 'Metin Aracı Hazır' : 'Taslak Bekliyor'}
                </span>
              </div>
              <div className="h-[1px] bg-blue-100" />
              <div className="flex items-center justify-between">
                <span className="text-[18px] font-extrabold text-slate-900">2. Görsel Alanı</span>
                <span
                  className="px-3.5 py-1 rounded-lg text-[15px] font-extrabold"
                  style={{
                    backgroundColor: stage >= 3 ? '#059669' : '#E2E8F0',
                    color: stage >= 3 ? '#FFFFFF' : '#334155',
                  }}
                >
                  {stage >= 3 ? 'Görsel Aracı Hazır' : 'Taslak Bekliyor'}
                </span>
              </div>
            </div>

            <div className="mt-3 text-[16px] font-extrabold text-blue-950 text-center shrink-0">
              Tek program mı, yoksa uzman araçlar mı?
            </div>
          </VibrantCard>
        </ParallaxDepthLayer>

        {/* Sağ: Dijital Çalışma Alanına Akan Uzman Araçlar */}
        <ParallaxDepthLayer progress={expandT} depth={0.25} className="col-span-6 h-full min-h-0 flex flex-col justify-center gap-3">
          {tools.map((t) => {
            const Icon = t.Icon;
            const palette = VIBRANT_TONES[t.tone];
            return (
              <CueReveal key={t.label} visible={stage >= t.minStage}>
                <VibrantCard tone={t.tone} className="px-5 py-3.5 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
                      style={{ background: palette.iconBg }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[19px] font-black text-slate-900">{t.label}</div>
                      <div className="text-[15px] font-bold text-slate-700">{t.desc}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 shrink-0" style={{ color: palette.accentText }} />
                </VibrantCard>
              </CueReveal>
            );
          })}
        </ParallaxDepthLayer>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 02 — Her Aracın Bir Görevi Var (5 Görev Akış Diyagramı) */
export function Scene02AiToolsDefinition(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'dijital uygulamalardır', fallbackProgress: 0.08 },
    { phrase: 'metin yazar', fallbackProgress: 0.28 },
    { phrase: 'resim oluşturur', fallbackProgress: 0.42 },
    { phrase: 'ses üretir', fallbackProgress: 0.56 },
    { phrase: 'çeviri yapar', fallbackProgress: 0.7 },
    { phrase: 'Veri analizi', fallbackProgress: 0.84 },
  ]);

  const flowT = easeOutCubic(cueProgress(props, 'metin yazar', 0.24, 0.9, 1.1));
  useSceneSfx(stage >= 2, props.isPlaying, 'soft-pop', 0.14);

  const outputs = [
    { label: 'Metin Yazar', Icon: FileText, tone: 'cyan' as const, minStage: 2 },
    { label: 'Resim Oluşturur', Icon: ImageIcon, tone: 'emerald' as const, minStage: 3 },
    { label: 'Ses Üretir', Icon: Volume2, tone: 'orange' as const, minStage: 4 },
    { label: 'Çeviri Yapar', Icon: Languages, tone: 'navy' as const, minStage: 5 },
    { label: 'Veri Analizi', Icon: BarChart3, tone: 'violet' as const, minStage: 6 },
  ];

  return (
    <BilisimStage
      ariaLabel="Her Aracın Bir Görevi Var"
      title="Her Aracın Bir Görevi Var"
      rightTag="Yapay Zekâ Araçları"
      caption={stage >= 5 ? 'Her araç, belirli bir dijital görevi yerine getirmek için geliştirilir.' : undefined}
      cameraPreset="tracking"
      cameraProgress={flowT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-6">
        {/* Merkez Platform (t=0 görünür) */}
        <VibrantCard tone="navy" className="mx-auto px-8 py-4 pt-5 flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
            style={{ background: VIBRANT_TONES.navy.iconBg }}
          >
            <Cpu className="w-7 h-7" />
          </div>
          <div>
            <div className="text-[22px] font-black text-slate-900">Yapay Zekâ Araçları</div>
            <div className="text-[16px] font-extrabold text-blue-800">Belirli işler için dijital uygulamalar</div>
          </div>
        </VibrantCard>

        {/* SVG Akış Çizgileri */}
        <svg viewBox="0 0 1120 72" className="w-full h-[64px] shrink-0" aria-hidden="true">
          {[112, 336, 560, 784, 1008].map((tx, idx) => {
            const active = stage >= idx + 2;
            const strokeColors = ['#06B6D4', '#10B981', '#F97316', '#2563EB', '#8B5CF6'];
            return (
              <path
                key={tx}
                d={`M 560 4 C 560 36, ${tx} 28, ${tx} 68`}
                fill="none"
                stroke={active ? strokeColors[idx] : '#CBD5E1'}
                strokeWidth={active ? 4 : 2}
                strokeDasharray="160"
                strokeDashoffset={active ? 0 : 160}
                style={{ transition: 'stroke-dashoffset 450ms ease-out, stroke 300ms ease-out' }}
              />
            );
          })}
        </svg>

        {/* 5 Uzman Çıktı Kartı */}
        <div className="grid grid-cols-5 gap-4">
          {outputs.map((item) => {
            const Icon = item.Icon;
            const palette = VIBRANT_TONES[item.tone];
            return (
              <CueReveal key={item.label} visible={stage >= item.minStage}>
                <VibrantCard tone={item.tone} className="p-4 pt-5 flex flex-col items-center text-center gap-3">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md"
                    style={{ background: palette.iconBg }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="text-[18px] font-black text-slate-900 leading-snug">
                    {item.label}
                  </div>
                </VibrantCard>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 03 — Altyapı Başka, Araç Başka (Elektrik Şebekesi ↔ Yapay Zekâ) */
export function Scene03TechnologyVsTool(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'elektrik şebekesini', fallbackProgress: 0.08 },
    { phrase: 'elektrik altyapısı', fallbackProgress: 0.25 },
    { phrase: 'tost makinesi', fallbackProgress: 0.45 },
    { phrase: 'temel altyapıya', fallbackProgress: 0.65 },
    { phrase: 'belirli işleri yapan uygulamalar', fallbackProgress: 0.85 },
  ]);

  const pulseT = cueProgress(props, 'elektrik altyapısı', 0.2, 0.9, 1.0);

  return (
    <BilisimStage
      ariaLabel="Altyapı Başka, Araç Başka"
      title="Altyapı Başka, Araç Başka"
      rightTag="Teknoloji vs Araç"
      caption={stage >= 4 ? 'Yapay zekâ teknolojisi temel altyapıdır; araç ise bu altyapıyı kullanan uygulamadır.' : undefined}
      cameraPreset="perspective-shift"
      cameraProgress={pulseT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol Düzlem: Elektrik Altyapısı → Tost Makinesi (t=0 görünür) */}
        <VibrantCard tone="orange" className="p-5 pt-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-orange-200/80 pb-2.5">
            <span className="text-[20px] font-black text-slate-900">Günlük Hayat Örneği</span>
            <span
              className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
              style={{ background: VIBRANT_TONES.orange.iconBg }}
            >
              Enerji
            </span>
          </div>

          <svg viewBox="0 0 500 240" className="w-full h-[220px]" aria-label="Elektrik şebekesi ve cihaz ilişkisi">
            {/* Santral / Şebeke */}
            <rect x="24" y="50" width="160" height="130" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
            <text x="104" y="102" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="800">Elektrik</text>
            <text x="104" y="128" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="800">Şebekesi</text>
            <text x="104" y="156" textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="700">(Altyapı)</text>

            {/* Enerji Akış Hattı */}
            <line x1="184" y1="115" x2="310" y2="115" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
            <line
              x1="184"
              y1="115"
              x2="310"
              y2="115"
              stroke="#F59E0B"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="130"
              strokeDashoffset={stage >= 2 ? 0 : 130}
              style={{ transition: 'stroke-dashoffset 600ms ease-out' }}
            />
            {stage >= 2 && (
              <circle cx={r2(lerp(196, 298, (pulseT * 1.6) % 1))} cy="115" r="7" fill="#D97706" />
            )}

            {/* Tost Makinesi */}
            <rect
              x="310"
              y="58"
              width="166"
              height="114"
              rx="16"
              fill={stage >= 3 ? '#ECFDF5' : '#F8FAFC'}
              stroke={stage >= 3 ? '#059669' : '#94A3B8'}
              strokeWidth="2.5"
            />
            <text x="393" y="104" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">Tost Makinesi</text>
            <text x="393" y="130" textAnchor="middle" fill={stage >= 3 ? '#047857' : '#475569'} fontSize="15" fontWeight="700">
              {stage >= 3 ? 'Cihaz Çalışıyor' : 'Beklemede'}
            </text>
          </svg>

          <div className="text-[17px] font-extrabold text-orange-950 text-center">
            Şebeke enerjiyi sağlar; cihaz belirli işi yapar.
          </div>
        </VibrantCard>

        {/* Sağ Düzlem: Yapay Zekâ Teknolojisi → Yapay Zekâ Araçları */}
        <CueReveal visible={stage >= 4} className="h-full min-h-0">
          <VibrantCard tone="cyan" className="w-full h-full p-5 pt-6 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-cyan-200/80 pb-2.5">
              <span className="text-[20px] font-black text-slate-900">Dijital Karşılığı</span>
              <span
                className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
                style={{ background: VIBRANT_TONES.cyan.iconBg }}
              >
                Yapay Zekâ
              </span>
            </div>

            <svg viewBox="0 0 500 240" className="w-full h-[220px]" aria-label="Yapay zekâ altyapısı ve araçları">
              <rect x="24" y="50" width="166" height="130" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <text x="107" y="102" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="800">Yapay Zekâ</text>
              <text x="107" y="128" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="800">Teknolojisi</text>
              <text x="107" y="156" textAnchor="middle" fill="#0284C7" fontSize="15" fontWeight="700">(Temel Altyapı)</text>

              <line
                x1="190"
                y1="115"
                x2="310"
                y2="115"
                stroke="#0284C7"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="130"
                strokeDashoffset={stage >= 5 ? 0 : 130}
                style={{ transition: 'stroke-dashoffset 500ms ease-out' }}
              />

              <rect
                x="310"
                y="50"
                width="166"
                height="130"
                rx="16"
                fill={stage >= 5 ? '#CCFBF1' : '#F8FAFC'}
                stroke={stage >= 5 ? '#0D9488' : '#94A3B8'}
                strokeWidth="2.5"
              />
              <text x="393" y="102" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">YZ Araçları</text>
              <text x="393" y="128" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">Metin • Görsel</text>
              <text x="393" y="152" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">Ses • Çeviri</text>
            </svg>

            <div className="text-[17px] font-extrabold text-cyan-950 text-center">
              Altyapı teknolojidir; araç ise uygulamadır.
            </div>
          </VibrantCard>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 04 — Alan Turing (1950 & Taklit Oyunu) */
export function Scene04AlanTuring(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: '1950 yılında', fallbackProgress: 0.1 },
    { phrase: 'Alan Turing', fallbackProgress: 0.25 },
    { phrase: 'makinelerin düşünüp', fallbackProgress: 0.48 },
    { phrase: 'taklit oyunu', fallbackProgress: 0.72 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'Alan Turing', 0.18, 0.78, 1.2));

  return (
    <BilisimStage
      ariaLabel="Alan Turing ve Taklit Oyunu"
      title="Makineler Düşünebilir mi?"
      rightTag="Tarihçe • 1950"
      caption={stage >= 3 ? 'Alan Turing, 1950 yılında Taklit Oyunu ile makinelerin düşünme ölçütünü tartıştı.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Doğrulanmış Wikimedia Portresi (t=0 görünür) */}
        <div className="col-span-5 h-full min-h-0">
          <PortraitCard
            src={videoAssetUrl('yapay-zeka-araclari/alan-turing.jpg')}
            alt="Alan Turing 1951 portresi"
            name="Alan Turing"
            yearBadge="1950"
            subtitle="Bilgisayar Biliminin Öncüsü"
          />
        </div>

        {/* Sağ: Taklit Oyunu İletişim Şeması */}
        <div className="col-span-7 h-full min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={stage >= 3}>
            <VibrantCard tone="cyan" className="p-5 pt-6">
              <div className="text-[16px] font-black uppercase tracking-wider text-cyan-800">
                Temel Soru (1950)
              </div>
              <div className="text-[24px] font-black text-slate-900 mt-1">
                &ldquo;Makineler düşünebilir mi?&rdquo;
              </div>
            </VibrantCard>
          </CueReveal>

          <CueReveal visible={stage >= 4}>
            <VibrantCard tone="violet" className="p-5 pt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[19px] font-black text-slate-900">Taklit Oyunu (Turing Testi)</span>
                <span
                  className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
                  style={{ background: VIBRANT_TONES.violet.iconBg }}
                >
                  Yazılı İletişim
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 items-center">
                <div className="rounded-xl bg-white/95 border-2 border-cyan-300 p-3 text-center">
                  <MessageSquare className="w-6 h-6 text-cyan-700 mx-auto" />
                  <div className="text-[17px] font-black text-slate-900 mt-1">Değerlendirici</div>
                  <div className="text-[14px] font-bold text-slate-600">Sorular sorar</div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="w-6 h-6 text-violet-600" />
                  <span className="text-[14px] font-black text-violet-950">Cevapları Ayırt Et</span>
                  <ArrowRight className="w-6 h-6 text-emerald-600 rotate-180" />
                </div>
                <div className="rounded-xl bg-white/95 border-2 border-emerald-300 p-3 text-center">
                  <Cpu className="w-6 h-6 text-emerald-700 mx-auto" />
                  <div className="text-[17px] font-black text-slate-900 mt-1">İnsan / Makine</div>
                  <div className="text-[14px] font-bold text-slate-600">Benzer cevaplar</div>
                </div>
              </div>
            </VibrantCard>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 05 — John McCarthy (1956 Dartmouth Konferansı) */
export function Scene05JohnMcCarthy(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: '1956 yılına', fallbackProgress: 0.1 },
    { phrase: 'John McCarthy', fallbackProgress: 0.3 },
    { phrase: 'Dartmouth Konferansı', fallbackProgress: 0.52 },
    { phrase: 'yapay zekâ terimini', fallbackProgress: 0.72 },
  ]);

  const trackT = easeInOutCubic(cueProgress(props, '1956 yılına', 0.05, 0.85, 1.0));

  return (
    <BilisimStage
      ariaLabel="John McCarthy ve Yapay Zekâ Terimi"
      title="Yapay Zekâ Adını Alıyor"
      rightTag="Tarihçe • 1956"
      caption={stage >= 4 ? 'John McCarthy, 1956 Dartmouth Konferansı sürecinde "Yapay Zekâ" terimini kullandı.' : undefined}
      cameraPreset="tracking"
      cameraProgress={trackT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Doğrulanmış Portre */}
        <div className="col-span-5 h-full min-h-0">
          <PortraitCard
            src={videoAssetUrl('yapay-zeka-araclari/john-mccarthy.jpg')}
            alt="John McCarthy Stanford portresi"
            name="John McCarthy"
            yearBadge="1956"
            subtitle="Yapay Zekâ Teriminin Öncüsü"
          />
        </div>

        {/* Sağ: Zaman Çizgisi 1950 → 1956 ve Terim Doğuşu */}
        <div className="col-span-7 h-full min-h-0 flex flex-col justify-center gap-4">
          <VibrantCard tone="cyan" className="p-5 pt-6">
            <div className="flex items-center justify-between text-[18px] font-black text-slate-900 mb-3">
              <span>1950 (Alan Turing)</span>
              <span className="text-cyan-800">1956 (John McCarthy)</span>
            </div>
            <div className="w-full">
              <svg viewBox="0 0 520 18" className="w-full h-[18px]" aria-label="1950-1956 zaman çizelgesi">
                <rect x="0" y="5" width="520" height="8" rx="4" fill="#E2E8F0" />
                <rect x="0" y="5" width={r2(lerp(140, 520, trackT))} height="8" rx="4" fill="#0284C7" />
              </svg>
            </div>
          </VibrantCard>

          <CueReveal visible={stage >= 3}>
            <VibrantCard tone="orange" className="p-5 pt-6">
              <div className="text-[16px] font-black uppercase tracking-wider text-orange-800">
                Tarihî Dönüm Noktası
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                Dartmouth Konferansı (1956)
              </div>
              <div className="text-[17px] font-bold text-slate-700 mt-1">
                Makinelerin zekâ benzeri davranışları ilk kez ortak bir adla anıldı.
              </div>
            </VibrantCard>
          </CueReveal>

          <CueReveal visible={stage >= 4}>
            <SceneRevealMask progress={cueProgress(props, 'yapay zekâ terimini', 0.65, 0.92)} mode="wipe-right">
              <div className="rounded-2xl bg-sky-600 text-white p-5 shadow-md flex items-center justify-between">
                <span className="text-[18px] font-bold">İlk Kez Kullanılan Terim:</span>
                <span className="text-[28px] font-black tracking-tight">&ldquo;Yapay Zekâ&rdquo;</span>
              </div>
            </SceneRevealMask>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 06 — Fei-Fei Li ve ImageNet (Görsel Veri Kümeleri) */
export function Scene06FeiFeiLi(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'çok sayıda görsel örneğe', fallbackProgress: 0.1 },
    { phrase: 'Fei-Fei Li', fallbackProgress: 0.32 },
    { phrase: 'ImageNet', fallbackProgress: 0.54 },
    { phrase: 'görüntüleri tanıma', fallbackProgress: 0.76 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'ImageNet', 0.4, 0.9, 1.0));

  return (
    <BilisimStage
      ariaLabel="Fei-Fei Li ve ImageNet"
      title="Bilgisayarlar Görmeyi Öğreniyor"
      rightTag="Veri Kümeleri • ImageNet"
      caption={stage >= 3 ? 'Fei-Fei Li, ImageNet gibi büyük görsel veri kümeleriyle görüntü tanımanın gelişmesine öncülük etti.' : undefined}
      cameraPreset="zoom-in"
      cameraProgress={zoomT}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Fei-Fei Li Portresi */}
        <div className="col-span-5 h-full min-h-0">
          <PortraitCard
            src={videoAssetUrl('yapay-zeka-araclari/fei-fei-li.jpg')}
            alt="Fei-Fei Li AI for Good 2017 portresi"
            name="Fei-Fei Li"
            yearBadge="ImageNet"
            subtitle="Görsel Veri Kümelerinin Öncüsü"
          />
        </div>

        {/* Sağ: Çoklu Örnekler → ImageNet Havuzu → Sınıflandırma */}
        <div className="col-span-7 h-full min-h-0 flex flex-col justify-center gap-4">
          <VibrantCard tone="violet" className="p-5 pt-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[19px] font-black text-slate-900">1. Çok Sayıda Görsel Örnek</span>
              <span
                className="px-3.5 py-1 rounded-full text-white text-[15px] font-black shadow-sm"
                style={{ background: VIBRANT_TONES.violet.iconBg }}
              >
                Eğitim Verisi
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {['Kedi #1', 'Köpek #1', 'Kedi #2', 'Köpek #2'].map((item, i) => (
                <div
                  key={item}
                  className="rounded-xl px-3 py-2.5 text-center border-2 font-black text-[16px]"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#CFFAFE' : '#FFEDD5',
                    borderColor: i % 2 === 0 ? '#22D3EE' : '#FB923C',
                    color: '#0F172A',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </VibrantCard>

          <CueReveal visible={stage >= 3}>
            <VibrantCard tone="cyan" className="p-5 pt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
                  style={{ background: VIBRANT_TONES.cyan.iconBg }}
                >
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[20px] font-black text-slate-900">ImageNet Veri Havuzu</div>
                  <div className="text-[16px] font-bold text-slate-700">Milyonlarca etiketli görüntü örneği</div>
                </div>
              </div>
              <Layers className="w-7 h-7 text-cyan-700 shrink-0" />
            </VibrantCard>
          </CueReveal>

          <CueReveal visible={stage >= 4}>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-center">
                <div className="text-[19px] font-black text-emerald-950">Kedi Sınıfı</div>
                <div className="text-[15px] font-bold text-emerald-800 mt-0.5">Doğru Tanındı</div>
              </div>
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-4 text-center">
                <div className="text-[19px] font-black text-teal-950">Köpek Sınıfı</div>
                <div className="text-[15px] font-bold text-teal-800 mt-0.5">Doğru Tanındı</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}
