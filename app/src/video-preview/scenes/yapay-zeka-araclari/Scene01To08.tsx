'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  FileText,
  Image as ImageIcon,
  Languages,
  Laptop,
  Mic,
  Smartphone,
  Sparkles,
  Tablet,
  Zap,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx, YZ_COLORS } from './shared';

/** SAHNE 01 — Her Yapay Zekâ Her İşi Yapabilir mi? (knowledge-challenge + Cold Open) */
export function Scene01AiToolsIntro(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'resim çizmesini', fallbackProgress: 0.22 },
    { phrase: 'aynı şekilde yapmaz', fallbackProgress: 0.48 },
    { phrase: 'hangi aracı seçmeliyiz', fallbackProgress: 0.78 },
  ]);

  const splitT = easeInOutCubic(cueProgress(props, 'aynı şekilde yapmaz', 0.42, 0.72, 1.1));
  const titleBandT = easeOutCubic(segment(progress, 0.14, 0.34));
  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.18);

  const tasks = [
    { id: 'text', label: 'Metin Yaz', app: 'Metin Üreticisi', Icon: FileText, color: '#0284C7', bg: '#E0F2FE' },
    { id: 'img', label: 'Resim Çiz', app: 'Görsel Üreticisi', Icon: ImageIcon, color: '#0D9488', bg: '#CCFBF1' },
    { id: 'audio', label: 'Sesi Yazıya Çevir', app: 'Ses Aracı', Icon: Mic, color: '#D97706', bg: '#FEF3C7' },
    { id: 'trans', label: 'Metni Çevir', app: 'Çeviri Aracı', Icon: Languages, color: '#2563EB', bg: '#DBEAFE' },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Her Yapay Zekâ Her İşi Yapabilir mi?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-lg text-center">
            <div className="text-[28px] font-black text-slate-900">Yapay Zekâ Araçları</div>
            <div className="text-[18px] font-bold text-sky-700 mt-1">Hangi iş için hangi araç?</div>
          </div>
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Her Yapay Zekâ Her İşi Yapabilir mi?"
      title="Her Yapay Zekâ Her İşi Yapabilir mi?"
      rightTag="BTY.6.5.2"
      caption={stage >= 2 ? 'Her görev için uzmanlaşmış ayrı bir yapay zekâ aracı geliştirilir.' : undefined}
    >
      {/* Left: Single General Request Screen */}
      <div
        className="absolute left-[64px] top-[146px] w-[420px] h-[416px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-5 flex flex-col justify-between overflow-hidden"
        style={{ transform: `translateX(${r2(lerp(0, -10, splitT))}px)` }}
      >
        <div className="min-h-0">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2.5">
              <Laptop className="w-6 h-6 text-sky-700" />
              <span className="text-[19px] font-extrabold text-slate-900">Kullanıcı İstekleri</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[13px] font-extrabold">
              Tek Araç?
            </span>
          </div>

          <div className="mt-3 space-y-2.5">
            {tasks.map((t, idx) => {
              const itemShift = clamp01((splitT - idx * 0.12) * 2.2);
              const Icon = t.Icon;
              return (
                <div
                  key={t.id}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  style={{
                    transform: `translateX(${r2(lerp(0, 14, itemShift))}px)`,
                    borderColor: itemShift > 0.3 ? t.color : '#E2E8F0',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: t.bg }}>
                      <Icon className="w-4.5 h-4.5" style={{ color: t.color }} />
                    </div>
                    <span className="text-[17px] font-bold text-slate-900">{t.label}</span>
                  </div>
                  <ArrowRight className="w-5 h-5" style={{ color: itemShift > 0.3 ? t.color : '#94A3B8' }} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Brief lower-third subject ribbon */}
        <div
          className="px-4 py-2 rounded-xl bg-sky-50 border border-sky-200 text-[14px] font-bold text-sky-900 shrink-0"
          style={{ opacity: r2(0.75 + 0.25 * titleBandT) }}
        >
          6. Sınıf • Yapay Zekâ Araçları
        </div>
      </div>

      {/* Center animated routing lines */}
      <svg className="absolute left-[484px] top-[146px] w-[176px] h-[400px]" viewBox="0 0 176 400" aria-hidden="true">
        {tasks.map((t, idx) => {
          const y = 92 + idx * 72;
          const lineT = clamp01((splitT - idx * 0.12) * 2.1);
          const dashLen = 190;
          return (
            <g key={t.id}>
              <path
                d={`M 0 ${y} C 75 ${y}, 100 ${y}, 176 ${y}`}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="3"
              />
              <path
                d={`M 0 ${y} C 75 ${y}, 100 ${y}, 176 ${y}`}
                fill="none"
                stroke={t.color}
                strokeWidth="4"
                strokeDasharray={dashLen}
                strokeDashoffset={r2(dashLen * (1 - lineT))}
              />
              {lineT > 0.08 && (
                <circle
                  cx={r2(lerp(8, 168, lineT))}
                  cy={y}
                  r="6"
                  fill={t.color}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Right: 4 Specialized AI Tool Interfaces */}
      <div className="absolute right-[64px] top-[146px] w-[556px] h-[400px] grid grid-cols-2 gap-4">
        {tasks.map((t, idx) => {
          const activeT = clamp01((splitT - idx * 0.12) * 2.1);
          const Icon = t.Icon;
          return (
            <div
              key={t.id}
              className="rounded-2xl bg-white border-2 p-5 flex flex-col justify-between shadow-sm"
              style={{
                borderColor: activeT > 0.4 ? t.color : '#CBD5E1',
                transform: `translateY(${r2(lerp(6, 0, activeT))}px)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: t.bg }}>
                  <Icon className="w-6 h-6" style={{ color: t.color }} />
                </div>
                <span
                  className="px-3 py-1 rounded-full text-[13px] font-extrabold"
                  style={{
                    backgroundColor: activeT > 0.5 ? t.bg : '#F1F5F9',
                    color: activeT > 0.5 ? '#0F172A' : '#475569',
                  }}
                >
                  {activeT > 0.5 ? 'Eşleşti' : 'Uzman Araç'}
                </span>
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">{t.app}</div>
                <div className="text-[15px] font-semibold text-slate-600 mt-1">Görev: {t.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 02 — Yapay Zekâ Araçları Nedir? (macro-focus) */
export function Scene02AiToolsDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const focusT = easeInOutCubic(cueProgress(props, 'belirli görevleri', 0.25, 0.55, 1.0));
  const devicesT = easeOutCubic(cueProgress(props, 'bilgisayar, tablet veya telefon', 0.58, 0.85, 0.9));
  useSceneSfx(focusT > 0.4, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Yapay Zekâ Araçları Nedir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Yapay Zekâ Araçları Nedir?
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Yapay Zekâ Araçları Nedir?"
      title="Yapay Zekâ Araçları Nedir?"
      rightTag="Tanım"
      caption="Belirli görevleri gerçekleştirmek için geliştirilen dijital uygulamalardır."
    >
      {/* Macro-focused Tablet Frame */}
      <div
        className="absolute left-[72px] top-[146px] w-[700px] h-[410px] rounded-[28px] bg-white border-[3px] border-slate-300 shadow-lg p-6 flex flex-col justify-between"
        style={{
          transform: `scale(${r2(lerp(0.97, 1.02, focusT))})`,
          transformOrigin: 'center center',
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Tablet className="w-6 h-6 text-sky-700" />
            <span className="text-[19px] font-black text-slate-900">Tablet Uygulama Ekranı</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[14px] font-extrabold">
            Belirli Görev Odaklı
          </span>
        </div>

        {/* App grid inside tablet */}
        <div className="grid grid-cols-3 gap-4 my-3">
          <div
            className="rounded-xl p-4 border-2 flex flex-col gap-2"
            style={{
              backgroundColor: focusT > 0.35 ? '#E0F2FE' : '#F8FAFC',
              borderColor: focusT > 0.35 ? '#0284C7' : '#CBD5E1',
            }}
          >
            <FileText className="w-7 h-7 text-sky-700" />
            <div className="text-[18px] font-black text-slate-900">Metin Aracı</div>
            <div className="text-[14px] font-semibold text-slate-700">Özet ve yazı üretir</div>
          </div>

          <div className="rounded-xl p-4 border border-slate-200 bg-slate-50 flex flex-col gap-2">
            <ImageIcon className="w-7 h-7 text-teal-700" />
            <div className="text-[18px] font-black text-slate-900">Görsel Aracı</div>
            <div className="text-[14px] font-semibold text-slate-600">Tariften resim çizer</div>
          </div>

          <div className="rounded-xl p-4 border border-slate-200 bg-slate-50 flex flex-col gap-2">
            <Mic className="w-7 h-7 text-amber-700" />
            <div className="text-[18px] font-black text-slate-900">Ses Aracı</div>
            <div className="text-[14px] font-semibold text-slate-600">Sesi algılar ve üretir</div>
          </div>
        </div>

        {/* Live output strip */}
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-emerald-700" />
            <span className="text-[17px] font-bold text-slate-900">
              Seçili Çıktı: &ldquo;Güneş Sistemi hakkında kısa özet hazırlandı.&rdquo;
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[13px] font-extrabold">
            Aktif
          </span>
        </div>

        <StagePointerCursor
          x={lerp(320, 175, focusT)}
          y={lerp(290, 210, focusT)}
          clicking={focusT > 0.45 && focusT < 0.75}
        />
      </div>

      {/* Right: Multi-device support */}
      <div className="absolute right-[68px] top-[146px] w-[410px] h-[410px] flex flex-col justify-between gap-4">
        {[
          { label: 'Bilgisayar', desc: 'Tarayıcı ve masaüstü araçlar', Icon: Laptop, color: '#0284C7' },
          { label: 'Tablet', desc: 'Dokunmatik çizim ve not araçları', Icon: Tablet, color: '#0D9488' },
          { label: 'Telefon', desc: 'Sesli asistan ve çeviri uygulamaları', Icon: Smartphone, color: '#2563EB' },
        ].map((d, idx) => {
          const Icon = d.Icon;
          const active = devicesT > idx * 0.25;
          return (
            <div
              key={d.label}
              className="flex-1 rounded-2xl bg-white border-2 px-5 py-4 flex items-center gap-4 shadow-sm"
              style={{
                borderColor: active ? d.color : '#CBD5E1',
                transform: `translateX(${r2(lerp(18, 0, clamp01(devicesT * 1.4 - idx * 0.2)))}px)`,
              }}
            >
              <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                <Icon className="w-7 h-7" style={{ color: d.color }} />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">{d.label}</div>
                <div className="text-[15px] font-semibold text-slate-600">{d.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 03 — Teknoloji ile Araç Arasındaki Fark (spatial-transformation) */
export function Scene03TechnologyVsTool(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gridFlowT = easeInOutCubic(cueProgress(props, 'elektrik şebekesine', 0.2, 0.5, 1.2));
  const homeActiveT = easeOutCubic(cueProgress(props, 'tost makinesi', 0.45, 0.7, 0.9));
  const transformT = easeInOutCubic(cueProgress(props, 'temel teknolojiyi kullanarak', 0.7, 0.92, 1.0));
  useSceneSfx(transformT > 0.35, props.isPlaying, 'whoosh', 0.2);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Teknoloji ve Araç Farkı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Elektrik Şebekesi ↔ Yapay Zekâ Teknolojisi
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Teknoloji ile Araç Arasındaki Fark"
      title="Teknoloji ile Araç Arasındaki Fark"
      rightTag="Analoji → Kavram"
      caption="Teknoloji temel altyapıdır; araç ise bu altyapıyı kullanarak iş yapan uygulamadır."
    >
      {/* Top Analogy Row: Power Grid -> Home Appliances */}
      <div className="absolute left-[64px] right-[64px] top-[142px] h-[185px] rounded-2xl bg-white border-2 border-amber-200 shadow-sm px-8 flex items-center justify-between">
        <div className="flex items-center gap-4 w-[350px]">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0">
            <Zap className="w-8 h-8 text-amber-700" />
          </div>
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">Altyapı Benzetmesi</div>
            <div className="text-[22px] font-black text-slate-900">Elektrik Şebekesi</div>
            <div className="text-[15px] font-semibold text-slate-600">Enerjiyi üreten ve taşıyan sistem</div>
          </div>
        </div>

        {/* Animated Power Flow Line */}
        <div className="flex-1 mx-6 relative h-4 rounded-full bg-amber-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-amber-500"
            style={{ width: `${r2(Math.max(15, gridFlowT * 100))}%` }}
          />
        </div>

        <div className="w-[410px] grid grid-cols-2 gap-3">
          <div
            className="rounded-xl p-3.5 border-2"
            style={{
              backgroundColor: homeActiveT > 0.3 ? '#FEF3C7' : '#F8FAFC',
              borderColor: homeActiveT > 0.3 ? '#D97706' : '#CBD5E1',
            }}
          >
            <div className="text-[17px] font-black text-slate-900">Tost Makinesi</div>
            <div className="text-[14px] font-semibold text-slate-700">Ekmek kızartır</div>
          </div>
          <div
            className="rounded-xl p-3.5 border-2"
            style={{
              backgroundColor: homeActiveT > 0.5 ? '#FEF3C7' : '#F8FAFC',
              borderColor: homeActiveT > 0.5 ? '#D97706' : '#CBD5E1',
            }}
          >
            <div className="text-[17px] font-black text-slate-900">Elektrik Süpürgesi</div>
            <div className="text-[14px] font-semibold text-slate-700">Evi temizler</div>
          </div>
        </div>
      </div>

      {/* Transformation Arrow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[342px] px-5 py-1.5 rounded-full bg-sky-100 border border-sky-300 text-[15px] font-black text-sky-900"
        style={{ transform: `translate(-50%, ${r2(lerp(-6, 0, transformT))}px)` }}
      >
        Dijital Ortama Dönüşüm ↓
      </div>

      {/* Bottom Digital Layer: AI Technology -> AI Tools */}
      <div
        className="absolute left-[64px] right-[64px] top-[388px] h-[180px] rounded-2xl bg-white border-2 shadow-md px-8 flex items-center justify-between"
        style={{
          borderColor: transformT > 0.3 ? YZ_COLORS.blue : '#CBD5E1',
          transform: `translateY(${r2(lerp(8, 0, transformT))}px)`,
        }}
      >
        <div className="flex items-center gap-4 w-[350px]">
          <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center shrink-0">
            <Cpu className="w-8 h-8 text-sky-700" />
          </div>
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-800">Temel Altyapı</div>
            <div className="text-[22px] font-black text-slate-900">Yapay Zekâ Teknolojisi</div>
            <div className="text-[15px] font-semibold text-slate-600">Modeller ve algoritmalar</div>
          </div>
        </div>

        <div className="flex-1 mx-6 relative h-4 rounded-full bg-sky-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-sky-600"
            style={{ width: `${r2(Math.max(12, transformT * 100))}%` }}
          />
        </div>

        <div className="w-[410px] grid grid-cols-2 gap-3">
          <div className="rounded-xl p-3.5 border-2 border-sky-300 bg-sky-50">
            <div className="text-[17px] font-black text-slate-900">Metin Üreticisi</div>
            <div className="text-[14px] font-semibold text-slate-700">Yazı ve özet hazırlar</div>
          </div>
          <div className="rounded-xl p-3.5 border-2 border-teal-300 bg-teal-50">
            <div className="text-[17px] font-black text-slate-900">Çeviri Aracı</div>
            <div className="text-[14px] font-semibold text-slate-700">Diller arası aktarır</div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 04 — Yapay Zekânın Gelişiminde İnsan Emeği (process-flow) */
export function Scene04AiDevelopmentHumanWork(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'verileri seçer', fallbackProgress: 0.2 },
    { phrase: 'eğitir ve sınar', fallbackProgress: 0.55 },
    { phrase: 'mühendislerin çalışmaları', fallbackProgress: 0.8 },
  ]);
  const flowT = easeOutCubic(cueProgress(props, 'verileri seçer', 0.18, 0.85, 2.2));
  useSceneSfx(stage >= 2, props.isPlaying, 'correct', 0.18);

  const steps = [
    { num: '1', title: 'Veri Seçimi', desc: 'İnsanlar doğru verileri toplar', Icon: Database, color: '#0284C7' },
    { num: '2', title: 'Model Tasarımı', desc: 'Mühendisler yapıyı kurar', Icon: Cpu, color: '#2563EB' },
    { num: '3', title: 'Eğitim ve Sınama', desc: 'Örneklerle test edilir', Icon: Sparkles, color: '#0D9488' },
    { num: '4', title: 'Çalışan Sistem', desc: 'Günlük hayatta kullanılır', Icon: Laptop, color: '#059669' },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Yapay Zekânın Gelişiminde İnsan Emeği" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          İnsan Emeği ve Geliştirme Süreci
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Yapay Zekânın Gelişiminde İnsan Emeği"
      title="Yapay Zekânın Gelişiminde İnsan Emeği"
      rightTag="Süreç Akışı"
      caption="Yapay zekâ kendiliğinden oluşmaz; bilim insanları ve mühendisler geliştirir."
    >
      {/* Continuous progress track */}
      <div className="absolute left-[110px] right-[110px] top-[292px] rounded-full bg-slate-200 overflow-hidden" style={{ height: 12 }}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-600 via-blue-600 to-emerald-600"
          style={{ width: `${r2(Math.max(10, flowT * 100))}%` }}
        />
      </div>

      {/* 4 process cards */}
      <div className="absolute left-[64px] right-[64px] top-[170px] grid grid-cols-4 gap-5">
        {steps.map((s, idx) => {
          const Icon = s.Icon;
          const active = flowT >= idx * 0.25;
          return (
            <div
              key={s.num}
              className="rounded-2xl bg-white border-2 p-5 shadow-md flex flex-col justify-between h-[280px] overflow-hidden"
              style={{
                borderColor: active ? s.color : '#CBD5E1',
                transform: `translateY(${r2(active ? -6 : 0)}px)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[17px] font-black text-white"
                  style={{ backgroundColor: s.color }}
                >
                  {s.num}
                </span>
                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                  <Icon className="w-6 h-6" style={{ color: s.color }} />
                </div>
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">{s.title}</div>
                <div className="text-[16px] font-semibold text-slate-600 mt-2 leading-snug">{s.desc}</div>
              </div>
              <div
                className="px-3 py-1.5 rounded-lg text-[14px] font-extrabold text-center"
                style={{
                  backgroundColor: active ? '#ECFDF5' : '#F1F5F9',
                  color: active ? '#047857' : '#475569',
                }}
              >
                {active ? 'Tamamlandı' : 'Sırada'}
              </div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 05 — Alan Turing ve Taklit Oyunu (timeline-map + Wikimedia portrait) */
export function Scene05AlanTuring(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const year1950T = easeOutCubic(cueProgress(props, '1950 yılında', 0.25, 0.52, 0.9));
  const gameT = easeInOutCubic(cueProgress(props, 'taklit oyunu', 0.55, 0.85, 1.0));
  useSceneSfx(gameT > 0.3, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Alan Turing ve Taklit Oyunu" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Alan Turing (1950) • Taklit Oyunu
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Alan Turing ve Taklit Oyunu"
      title="Alan Turing ve Taklit Oyunu"
      rightTag="1950 • Tarihçe"
      caption="Alan Turing, 1950 yılında makinelerin düşünüp düşünemeyeceğini sorguladı."
    >
      {/* Left: Verified Wikimedia Portrait (object-contain, aspect-[3/4] + fixed height) */}
      <div className="absolute left-[64px] top-[142px] w-[320px] h-[418px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-4 flex flex-col min-h-0 overflow-hidden">
        <div className="h-[290px] w-full shrink-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
          <img
            src={videoAssetUrl('yapay-zeka-araclari/alan-turing.jpg')}
            alt="Alan Turing (1951)"
            className="w-full h-full object-contain"
            style={{ transform: `scale(${r2(lerp(1, 1.05, year1950T))})` }}
          />
        </div>
        <div className="mt-3">
          <div className="text-[20px] font-black text-slate-900">Alan Turing</div>
          <div className="text-[14px] font-bold text-sky-800">Matematikçi & Bilgisayar Bilimcisi</div>
        </div>
      </div>

      {/* Right: 1950 Historical Question + Imitation Game Flow */}
      <div className="absolute left-[408px] right-[64px] top-[142px] h-[418px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between">
        {/* Timeline bar */}
        <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
          <span className="px-4 py-1.5 rounded-full bg-sky-700 text-white text-[18px] font-black">
            1950
          </span>
          <div className="flex-1 rounded-full bg-slate-100 overflow-hidden" style={{ height: 10 }}>
            <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(Math.max(20, year1950T * 100))}%` }} />
          </div>
          <span className="text-[18px] font-extrabold text-slate-800">
            &ldquo;Makineler düşünebilir mi?&rdquo;
          </span>
        </div>

        {/* Imitation Game Diagram */}
        <div className="grid grid-cols-3 gap-4 items-center my-2">
          <div className="rounded-xl bg-sky-50 border-2 border-sky-200 p-4 text-center">
            <div className="text-[15px] font-extrabold text-sky-900">Sorgulayıcı</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">İnsan</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">Metin soruları gönderir</div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-[14px] font-extrabold text-amber-950">
              Taklit Oyunu
            </div>
            <div className="w-full rounded-full bg-slate-100 overflow-hidden" style={{ height: 10 }}>
              <div
                className="h-full bg-teal-600 rounded-full"
                style={{ width: `${r2(Math.max(15, gameT * 100))}%` }}
              />
            </div>
            <div className="text-[13px] font-bold text-slate-600">Yalnızca yazılı iletişim</div>
          </div>

          <div className="rounded-xl bg-teal-50 border-2 border-teal-200 p-4 text-center">
            <div className="text-[15px] font-extrabold text-teal-900">Yanıtlayan</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">Makine / İnsan</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">Yanıtlar ayırt edilir mi?</div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-3 text-[16px] font-bold text-slate-800">
          Bu düşünce deneyi, günümüzde <span className="text-sky-800 font-black">Turing Testi</span> olarak bilinir.
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 06 — John McCarthy ve Yapay Zekâ Kavramı (macro-focus + Wikimedia photos) */
export function Scene06JohnMcCarthy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dartmouthT = easeOutCubic(cueProgress(props, 'Dartmouth Konferansı', 0.28, 0.58, 0.9));
  const termT = easeInOutCubic(cueProgress(props, 'yapay zekâ terimini', 0.56, 0.85, 0.9));
  useSceneSfx(termT > 0.35, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="John McCarthy ve Yapay Zekâ Kavramı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          John McCarthy (1956) • Dartmouth
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="John McCarthy ve Yapay Zekâ Kavramı"
      title="John McCarthy ve Yapay Zekâ Kavramı"
      rightTag="1956 • Dartmouth"
      caption="1956 Dartmouth Konferansı hazırlıklarında 'Yapay Zekâ' terimi ilk kez kullanıldı."
    >
      {/* Left: John McCarthy Portrait */}
      <div className="absolute left-[64px] top-[142px] w-[320px] h-[418px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-4 flex flex-col min-h-0 overflow-hidden">
        <div className="h-[290px] w-full shrink-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
          <img
            src={videoAssetUrl('yapay-zeka-araclari/john-mccarthy.jpg')}
            alt="John McCarthy"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="mt-3">
          <div className="text-[20px] font-black text-slate-900">John McCarthy</div>
          <div className="text-[14px] font-bold text-sky-800">Bilgisayar Bilimcisi</div>
        </div>
      </div>

      {/* Right: Dartmouth College + 1956 Document */}
      <div className="absolute left-[408px] right-[64px] top-[142px] h-[418px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white border-2 border-slate-200 shadow-md p-4 flex items-center gap-5 h-[225px] min-h-0 overflow-hidden">
          <div className="w-[310px] h-[185px] shrink-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
            <img
              src={videoAssetUrl('yapay-zeka-araclari/dartmouth-college.jpg')}
              alt="Dartmouth College"
              className="w-full h-full object-contain"
              style={{ transform: `scale(${r2(lerp(1, 1.06, dartmouthT))})` }}
            />
          </div>
          <div>
            <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-950 text-[15px] font-black">
              1956
            </span>
            <div className="text-[22px] font-black text-slate-900 mt-2">Dartmouth Konferansı</div>
            <div className="text-[15px] font-semibold text-slate-600 mt-1 leading-snug">
              Yapay zekâ çalışmalarının bağımsız bir araştırma alanı olarak doğduğu tarihî buluşma.
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl bg-white border-2 p-5 shadow-md flex items-center justify-between flex-1"
          style={{
            borderColor: termT > 0.3 ? YZ_COLORS.blue : '#CBD5E1',
            transform: `translateY(${r2(lerp(6, 0, termT))}px)`,
          }}
        >
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-800">
              İlk Kez Kullanılan Terim
            </div>
            <div className="text-[28px] font-black text-slate-900 mt-1">
              &ldquo;Artificial Intelligence&rdquo;
            </div>
          </div>
          <div className="px-5 py-3 rounded-xl bg-sky-100 border border-sky-300 text-[20px] font-black text-sky-950">
            Yapay Zekâ
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 07 — Fei-Fei Li ve ImageNet (data-visualization + Wikimedia images) */
export function Scene07FeiFeiLiImageNet(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const imagenetT = easeOutCubic(cueProgress(props, 'ImageNet', 0.2, 0.55, 1.0));
  const recogT = easeInOutCubic(cueProgress(props, 'nesneleri tanıma', 0.55, 0.88, 1.0));
  useSceneSfx(recogT > 0.35, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Fei-Fei Li ve ImageNet" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Fei-Fei Li ve ImageNet
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Fei-Fei Li ve ImageNet"
      title="Fei-Fei Li ve ImageNet"
      rightTag="Görsel Veri Kümesi"
      caption="Büyük görsel veri kümeleri, bilgisayarların nesneleri tanımasını güçlendirdi."
    >
      {/* Left: Fei-Fei Li Photo */}
      <div className="absolute left-[64px] top-[142px] w-[300px] h-[418px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-4 flex flex-col min-h-0 overflow-hidden">
        <div className="h-[290px] w-full shrink-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
          <img
            src={videoAssetUrl('yapay-zeka-araclari/fei-fei-li.jpg')}
            alt="Fei-Fei Li"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="mt-3">
          <div className="text-[20px] font-black text-slate-900">Fei-Fei Li</div>
          <div className="text-[14px] font-bold text-sky-800">ImageNet Öncüsü</div>
        </div>
      </div>

      {/* Center: ImageNet Categorization */}
      <div className="absolute left-[386px] top-[142px] w-[420px] h-[418px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="text-[19px] font-black text-slate-900">ImageNet Veri Kümesi</span>
          <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[13px] font-extrabold">
            Etiketli Sınıflar
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-2">
          {[
            { cat: 'Kuşlar', count: '1.000+ görsel', color: '#0284C7' },
            { cat: 'Taşıtlar', count: '1.000+ görsel', color: '#0D9488' },
            { cat: 'Bitkiler', count: '1.000+ görsel', color: '#059669' },
            { cat: 'Eşyalar', count: '1.000+ görsel', color: '#2563EB' },
          ].map((c, idx) => (
            <div
              key={c.cat}
              className="rounded-xl border-2 p-3.5 bg-slate-50"
              style={{
                borderColor: imagenetT > idx * 0.2 ? c.color : '#CBD5E1',
                transform: `translateY(${r2(lerp(6, 0, clamp01(imagenetT * 1.4 - idx * 0.15)))}px)`,
              }}
            >
              <div className="text-[18px] font-black text-slate-900">{c.cat}</div>
              <div className="text-[14px] font-semibold text-slate-600">{c.count}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-[15px] font-bold text-emerald-950">
          Nesne Tanıma Doğruluğu: %{r2(lerp(72, 96, recogT))}
        </div>
      </div>

      {/* Right: Wikimedia ImageNet error rate chart */}
      <div className="absolute right-[64px] top-[142px] w-[386px] h-[418px] rounded-2xl bg-white border-2 border-slate-200 shadow-md p-4 flex flex-col min-h-0 overflow-hidden">
        <div className="text-[17px] font-black text-slate-900 mb-2">Hata Oranının Düşüşü</div>
        <div className="h-[310px] w-full shrink-0 rounded-xl bg-slate-50 overflow-hidden flex items-center justify-center p-2">
          <img
            src={videoAssetUrl('yapay-zeka-araclari/imagenet-history.svg')}
            alt="ImageNet hata oranı tarihçesi"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-[13px] font-semibold text-slate-600 mt-2">
          Kaynak: Wikimedia Commons (CC BY-SA 4.0)
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 08 — İlk Bölümün Kontrolü (before-after) */
export function Scene08TechnologyToolCheck(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const techT = easeOutCubic(cueProgress(props, 'sağlayan altyapıdır', 0.25, 0.55, 0.9));
  const toolT = easeOutCubic(cueProgress(props, 'gerçekleştiren uygulamadır', 0.55, 0.85, 0.9));
  useSceneSfx(toolT > 0.35, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Teknoloji ve Araç Karşılaştırması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Teknoloji ↔ Araç
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="İlk Bölümün Kontrolü"
      title="Teknoloji ve Araç Ayrımı"
      rightTag="1. Bölüm Kontrolü"
      caption="Bağlantılıdırlar ancak aynı anlama gelmezler."
    >
      <div className="absolute left-[64px] right-[64px] top-[150px] h-[406px] grid grid-cols-2 gap-8">
        {/* Left column: Technology */}
        <div
          className="rounded-2xl bg-white border-2 p-7 shadow-md flex flex-col justify-between"
          style={{
            borderColor: techT > 0.25 ? '#0284C7' : '#CBD5E1',
            transform: `translateX(${r2(lerp(-14, 0, techT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-900 text-[15px] font-black">
              Altyapı
            </span>
            <Cpu className="w-8 h-8 text-sky-700" />
          </div>
          <div>
            <div className="text-[28px] font-black text-slate-900">Yapay Zekâ Teknolojisi</div>
            <div className="text-[18px] font-semibold text-slate-700 mt-3 leading-relaxed">
              Uygulamaların üzerinde çalıştığı temel sistemdir.
            </div>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[16px] font-bold text-amber-950">
            Benzetme: Şehirdeki Elektrik Şebekesi
          </div>
        </div>

        {/* Right column: Tool */}
        <div
          className="rounded-2xl bg-white border-2 p-7 shadow-md flex flex-col justify-between"
          style={{
            borderColor: toolT > 0.25 ? '#0D9488' : '#CBD5E1',
            transform: `translateX(${r2(lerp(14, 0, toolT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-900 text-[15px] font-black">
              Uygulama
            </span>
            <Laptop className="w-8 h-8 text-teal-700" />
          </div>
          <div>
            <div className="text-[28px] font-black text-slate-900">Yapay Zekâ Aracı</div>
            <div className="text-[18px] font-semibold text-slate-700 mt-3 leading-relaxed">
              Temel teknolojiyi kullanarak belirli bir işi doğrudan yapan yazılımdır.
            </div>
          </div>
          <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-[16px] font-bold text-teal-950">
            Benzetme: Tost Makinesi veya Süpürge
          </div>
        </div>
      </div>

      {/* Center connector */}
      <div className="absolute left-1/2 top-[332px] -translate-x-1/2 w-12 h-12 rounded-full bg-white border-2 border-sky-400 shadow-md flex items-center justify-center">
        <ArrowRight className="w-6 h-6 text-sky-700" />
      </div>
    </BilisimStage>
  );
}
