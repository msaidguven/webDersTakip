'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTER_SUBTITLES, CHAPTERS, VIDEO_META } from '../data';
import { easeOutCubic, wave } from '../sceneUtils';
import { PhysicsBackdrop } from './PhysicsBackdrop';

/** Tam ekran animasyonlu açılış sahnesi — dönen enerji halkası + 4 bölüm yol haritası. */
export function IntroScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const p = frame.sentence?.id === 'intro-2' ? 0.55 + 0.45 * frame.sentenceProgress : 0.55 * frame.sentenceProgress;
  const reveal = easeOutCubic(Math.min(1, p * 1.6));
  const rot = (t * 18) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 72% 40%, #E8EEF5 0%, #D9E2EC 52%, #C5D1E0 100%)',
        padding: '3.6cqw 4.5cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      {/* Sağda çok katmanlı çalışan enerji çarkı illüstrasyonu */}
      <svg
        viewBox="0 0 560 560"
        className="pointer-events-none"
        style={{
          position: 'absolute',
          right: '2.5cqw',
          top: '48%',
          transform: 'translateY(-50%)',
          width: '38cqw',
          height: '38cqw',
          opacity: 0.96,
        }}
      >
        <defs>
          <radialGradient id="introSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Dış teknik halka */}
        <circle cx="280" cy="280" r="236" fill="none" stroke="#1E3A5F" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="10 10" />
        <g transform={`translate(280 280) rotate(${rot})`}>
          <path d="M 0 -212 A 212 212 0 0 1 183 -106" fill="none" stroke="#059669" strokeWidth="10" strokeLinecap="round" />
          <path d="M 183 106 A 212 212 0 0 1 0 212" fill="none" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" />
          <path d="M -183 106 A 212 212 0 0 1 -183 -106" fill="none" stroke="#D97706" strokeWidth="10" strokeLinecap="round" />
          <circle cx="0" cy="-212" r="10" fill="#059669" />
          <circle cx="183" cy="106" r="10" fill="#0284C7" />
          <circle cx="-183" cy="106" r="10" fill="#D97706" />
        </g>

        {/* Merkez Güneş çekirdeği */}
        <circle cx="280" cy="280" r={126 + wave(t, 0.35) * 6} fill="url(#introSunGlow)" />
        <circle cx="280" cy="280" r="76" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2.5" />
        <circle cx="280" cy="280" r="52" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <circle cx="280" cy="280" r="34" fill="#FDE68A" />

        {/* 4 enerji ikonu düğümü */}
        {/* Üst: Güneş ışınları */}
        <g transform="translate(280 68)">
          <rect x="-56" y="-22" width="112" height="44" rx="22" fill="#F8FAFC" stroke="#D97706" strokeWidth="2.2" />
          <text y="6" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="800">Güneş</text>
        </g>
        {/* Sağ: Rüzgâr */}
        <g transform="translate(476 280)">
          <rect x="-58" y="-22" width="116" height="44" rx="22" fill="#F8FAFC" stroke="#059669" strokeWidth="2.2" />
          <text y="6" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="800">Rüzgâr</text>
        </g>
        {/* Alt: Elektrik / Verim */}
        <g transform="translate(280 492)">
          <rect x="-66" y="-22" width="132" height="44" rx="22" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="2.2" />
          <text y="6" textAnchor="middle" fill="#1E3A8A" fontSize="15" fontWeight="800">Verimlilik</text>
        </g>
        {/* Sol: Fosil */}
        <g transform="translate(84 280)">
          <rect x="-54" y="-22" width="108" height="44" rx="22" fill="#F8FAFC" stroke="#475569" strokeWidth="2.2" />
          <text y="6" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="800">Fosil</text>
        </g>
      </svg>

      {/* Üst başlık bloğu */}
      <div className="relative z-10" style={{ maxWidth: '52cqw' }}>
        <div
          className="inline-flex items-center rounded-full font-extrabold uppercase tracking-[0.14em]"
          style={{
            fontSize: 'clamp(7px, 1.05cqw, 13px)',
            padding: '0.45cqw 1.15cqw',
            gap: '0.55cqw',
            backgroundColor: 'rgba(248, 250, 252, 0.94)',
            border: '1px solid rgba(29, 78, 216, 0.25)',
            color: '#1D4ED8',
            borderRadius: '9999px',
          }}
        >
          <span
            className="rounded-full"
            style={{ width: '0.5cqw', height: '0.5cqw', backgroundColor: '#1D4ED8', borderRadius: '9999px' }}
          />
          {VIDEO_META.grade} · {VIDEO_META.lesson}
        </div>
        <h1
          className="font-black tracking-tight leading-[1.05]"
          style={{
            fontSize: 'clamp(16px, 4.7cqw, 62px)',
            marginTop: '1.6cqw',
            color: '#0F172A',
          }}
        >
          {VIDEO_META.title}
        </h1>
        <p
          className="font-semibold leading-snug"
          style={{
            fontSize: 'clamp(8px, 1.55cqw, 20px)',
            marginTop: '1.2cqw',
            maxWidth: '46cqw',
            color: '#334155',
          }}
        >
          Tükenen kaynaklardan doğanın sürekli akışına, santral türbinlerinden günlük yaşam verimliliğine uzanan keşif.
        </p>
      </div>

      {/* Alt bölüm yol haritası */}
      <div
        className="relative z-10"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '1.1cqw',
          maxWidth: '90cqw',
          opacity: 0.85 + 0.15 * reveal,
        }}
      >
        {CHAPTERS.map((ch) => (
          <div
            key={ch.id}
            style={{
              padding: '1cqw 1.25cqw',
              backgroundColor: 'rgba(248, 250, 252, 0.94)',
              border: '1px solid rgba(15, 23, 42, 0.12)',
              borderRadius: '0.9cqw',
              boxShadow: '0 2px 6px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              className="font-black"
              style={{ fontSize: 'clamp(7px, 0.95cqw, 12px)', color: '#1D4ED8' }}
            >
              0{ch.id}
            </div>
            <div
              className="font-extrabold leading-tight"
              style={{ fontSize: 'clamp(7px, 1.2cqw, 15px)', marginTop: '0.25cqw', color: '#0F172A' }}
            >
              {ch.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tam ekran bölüm geçiş kartı (`bumper`). */
export function BumperScene({ frame }: { frame: VideoFrameContext }) {
  const chapter = CHAPTERS.find((c) => c.id === frame.chapterId) ?? CHAPTERS[0];
  const subtitle = CHAPTER_SUBTITLES[chapter.id] ?? '';
  const colors: Record<number, { accent: string; soft: string }> = {
    1: { accent: '#B45309', soft: '#FEF3C7' },
    2: { accent: '#047857', soft: '#D1FAE5' },
    3: { accent: '#1D4ED8', soft: '#DBEAFE' },
    4: { accent: '#0F766E', soft: '#CCFBF1' },
  };
  const pal = colors[chapter.id] ?? colors[1];
  const prog = easeOutCubic(Math.min(1, frame.sentenceProgress * 1.35));

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at 50% 45%, #E7EDF4 0%, #D5DFEA 58%, #C4D0DF 100%)',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      {/* Arka dev bölüm numarası filigranı */}
      <div
        className="pointer-events-none absolute font-black select-none"
        style={{
          fontSize: 'clamp(80px, 30cqw, 380px)',
          color: pal.accent,
          opacity: 0.08,
          right: '6cqw',
          bottom: '-5cqw',
          lineHeight: 0.9,
        }}
      >
        0{chapter.id}
      </div>

      <div
        className="relative z-10 text-center flex flex-col items-center"
        style={{
          maxWidth: '78cqw',
          padding: '0 3cqw',
        }}
      >
        <div
          className="inline-flex items-center rounded-full border font-extrabold uppercase tracking-[0.18em]"
          style={{
            backgroundColor: pal.soft,
            borderColor: `${pal.accent}55`,
            color: pal.accent,
            fontSize: 'clamp(7px, 1.15cqw, 14px)',
            padding: '0.45cqw 1.35cqw',
          }}
        >
          Bölüm {chapter.id} / {CHAPTERS.length}
        </div>

        <h2
          className="font-black text-[#0F172A] tracking-tight leading-tight"
          style={{
            fontSize: 'clamp(16px, 4.4cqw, 56px)',
            marginTop: '1.5cqw',
          }}
        >
          {chapter.title}
        </h2>

        <p
          className="font-semibold text-[#334155]"
          style={{
            fontSize: 'clamp(8px, 1.7cqw, 22px)',
            marginTop: '1cqw',
          }}
        >
          {subtitle}
        </p>

        {/* İlerleme çizgisi */}
        <div
          className="overflow-hidden rounded-full bg-[#0F172A]/12"
          style={{ width: '24cqw', height: '0.48cqw', marginTop: '2.2cqw' }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.round(30 + prog * 70)}%`,
              backgroundColor: pal.accent,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/** Tüm konuyu tek bir büyük resimde birleştiren görsel final (`outro`). */
export function OutroScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const p = easeOutCubic(Math.min(1, frame.sentenceProgress * 1.3));
  const rot = (t * 48) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #E8EFF6 0%, #D4DFEC 58%, #C0CEE0 100%)',
        padding: '3cqw 4cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 text-center">
        <div
          className="font-extrabold uppercase tracking-[0.18em] text-[#047857]"
          style={{ fontSize: 'clamp(7px, 1.05cqw, 13px)' }}
        >
          Büyük Resim
        </div>
        <h2
          className="font-black text-[#0F172A] tracking-tight"
          style={{ fontSize: 'clamp(14px, 3.2cqw, 42px)', marginTop: '0.4cqw' }}
        >
          Sürdürülebilir Enerji Dengesi
        </h2>
      </div>

      {/* Merkez tam SVG bağlantı şeması */}
      <svg viewBox="0 0 1200 420" className="relative z-10 w-full flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        {/* Bağlantı yolları */}
        <path
          d="M 290 210 L 500 210"
          stroke="#B45309"
          strokeWidth="5"
          strokeDasharray="10 8"
          strokeDashoffset={-t * 42}
        />
        <path
          d="M 700 210 L 910 210"
          stroke="#059669"
          strokeWidth="5"
          strokeDasharray="10 8"
          strokeDashoffset={-t * 50}
        />

        {/* Sol: Yenilenemeyen */}
        <g transform="translate(175 210)">
          <rect x="-140" y="-128" width="280" height="256" rx="22" fill="#F8FAFC" stroke="#B45309" strokeWidth="3" />
          <text y="-82" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">SINIRLI REZERV</text>
          <text y="-50" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Yenilenemeyen</text>
          {/* Kömür & duman minyatürü */}
          <path d="M -55 32 L -32 -12 L 0 -22 L 36 -8 L 56 32 Z" fill="#475569" stroke="#1E293B" strokeWidth="2" />
          <circle cx="-18" cy="10" r="14" fill="#334155" />
          <circle cx="16" cy="14" r="11" fill="#64748B" />
          <rect x="-104" y="62" width="208" height="40" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text y="87" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">Fosil + Nükleer · CO₂</text>
        </g>

        {/* Orta: Güneş + Türbin */}
        <g transform="translate(600 210)">
          <circle r="118" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="3" />
          <g transform={`rotate(${rot})`}>
            <path d="M 0 -92 L 10 -14 L -10 -14 Z" fill="#0284C7" />
            <path d="M 80 46 L 8 15 L 17 -2 Z" fill="#0284C7" />
            <path d="M -80 46 L -17 -2 L -8 15 Z" fill="#0284C7" />
          </g>
          <circle r="28" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <rect x="-98" y="138" width="196" height="40" rx="12" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <text y="163" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="800">Güneş &amp; Dönüşüm</text>
        </g>

        {/* Sağ: Yenilenebilen + Verimlilik */}
        <g transform="translate(1025 210)">
          <rect x="-140" y="-128" width="280" height="256" rx="22" fill="#F8FAFC" stroke="#059669" strokeWidth="3" />
          <text y="-82" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">SÜREKLİ &amp; TEMİZ</text>
          <text y="-50" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Verimli Gelecek</text>
          {/* A sınıfı etiket + LED simgesi */}
          <rect x="-74" y="-18" width="76" height="58" rx="10" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
          <text x="-36" y="21" textAnchor="middle" fill="#065F46" fontSize="30" fontWeight="900">A</text>
          <circle cx="48" cy="4" r="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <rect x="37" y="26" width="22" height="12" rx="4" fill="#64748B" />
          <rect x="-104" y="62" width="208" height="40" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
          <text y="87" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="800">Yalıtım · LED · Rejen.</text>
        </g>
      </svg>

      <div
        className="relative z-10 text-center font-bold text-[#334155]"
        style={{
          fontSize: 'clamp(7px, 1.3cqw, 17px)',
          opacity: 0.72 + 0.28 * p,
        }}
      >
        Bilinçli tüketim + yenilenebilen kaynaklar = Daha düşük karbon ayak izi
      </div>
    </div>
  );
}
