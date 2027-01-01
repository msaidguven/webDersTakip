'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { BUMPER_SUBTITLES, CHAPTERS } from '../data';
import { pop, seeded, wave } from '../sceneUtils';

const ROADMAP = [
  { id: 1, label: 'Enerji & ATP', color: '#B45309' },
  { id: 2, label: 'Işığa Bağımlı', color: '#0369A1' },
  { id: 3, label: 'Calvin Döngüsü', color: '#047857' },
  { id: 4, label: 'Hız & Minimum', color: '#6D28D9' },
];

export function IntroScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const p = frame.sentence?.id === 'intro-1' ? frame.sentenceProgress * 0.5 : 0.5 + frame.sentenceProgress * 0.5;
  const photonShift = (t * 48) % 260;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 18% 12%, #F3EFE2 0%, #DCE6DF 46%, #CBDAD0 100%)' }}
    >
      {/* Fullscreen daylight botanical atmosphere */}
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="introSun" cx="14%" cy="14%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.92" />
            <stop offset="22%" stopColor="#F59E0B" stopOpacity="0.34" />
            <stop offset="56%" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#CBDAD0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#059669" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="leafBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.44" />
            <stop offset="55%" stopColor="#047857" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#065F46" stopOpacity="0.26" />
          </linearGradient>
        </defs>

        <rect width="1280" height="720" fill="url(#introSun)" />

        {/* Diagonal warm sunbeams */}
        <polygon points={`-40,0 240,0 ${760 + wave(t, 0.35) * 28},720 ${280 + wave(t, 0.35) * 20},720`} fill="url(#beamGrad)" />
        <polygon points={`180,0 380,0 ${1080 + wave(t, 0.28, 1) * 24},720 ${680 + wave(t, 0.28, 1) * 18},720`} fill="url(#beamGrad)" opacity="0.65" />

        {/* Botanical leaf silhouette on the right */}
        <g transform={`translate(${885 - p * 22} ${365 + wave(t, 0.6) * 5}) rotate(${-14 + wave(t, 0.35) * 1.4})`}>
          <path
            d="M -40 185 C -175 75, -180 -120, 45 -245 C 185 -110, 195 95, -40 185 Z"
            fill="url(#leafBody)"
            stroke="#047857"
            strokeOpacity="0.62"
            strokeWidth="3"
          />
          <path d="M -38 180 Q 10 -20 42 -232" fill="none" stroke="#065F46" strokeOpacity="0.72" strokeWidth="3.2" />
          {[-140, -70, 0, 70].map((y, idx) => (
            <g key={y} stroke="#065F46" strokeOpacity={0.42 + (idx === 1 ? 0.18 : 0)} strokeWidth="1.8" fill="none">
              <path d={`M ${-8 + idx * -6} ${y} Q ${48 - idx * 4} ${y - 26} ${98 - idx * 14} ${y - 52}`} />
              <path d={`M ${-8 + idx * -6} ${y} Q ${-68 + idx * 4} ${y - 18} ${-110 + idx * 12} ${y - 44}`} />
            </g>
          ))}
          {Array.from({ length: 12 }).map((_, i) => {
            const cx = (seeded(i + 1) - 0.5) * 180;
            const cy = (seeded(i + 20) - 0.55) * 260;
            const pulse = 0.45 + 0.55 * Math.sin(t * 2.2 + i * 1.3);
            return (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx={11 + pulse * 3}
                ry={6 + pulse * 1.5}
                transform={`rotate(${seeded(i + 40) * 140} ${cx} ${cy})`}
                fill="#059669"
                fillOpacity={0.28 + pulse * 0.25}
                stroke="#064E3B"
                strokeOpacity={0.35 + pulse * 0.25}
                strokeWidth="1.2"
              />
            );
          })}
        </g>

        {/* Moving golden photon streams entering the leaf */}
        {Array.from({ length: 9 }).map((_, i) => {
          const offset = ((photonShift + i * 44) % 260) / 260;
          const x = 140 + offset * 690;
          const y = 70 + i * 44 + offset * 170;
          const alpha = Math.sin(offset * Math.PI) * 0.85;
          return (
            <g key={i} opacity={alpha}>
              <line x1={x - 36} y1={y - 12} x2={x} y2={y} stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx={x} cy={y} r="4.8" fill="#F59E0B" />
            </g>
          );
        })}

        {/* Sun core */}
        <circle cx="118" cy="96" r="46" fill="#F59E0B" opacity="0.92" />
        <circle cx="118" cy="96" r="32" fill="#FDE68A" opacity="0.95" />
        <circle cx="118" cy="96" r={66 + wave(t, 1.5) * 6} fill="#F59E0B" opacity="0.2" />
      </svg>

      {/* Crisp dark-ink typography on daylight matte botanical canvas */}
      <div
        className="relative z-10 flex flex-col justify-center h-full"
        style={{ paddingLeft: '6.2cqw', paddingRight: '6.2cqw', maxWidth: '66cqw' }}
      >
        <div
          className="inline-flex items-center self-start rounded-full border border-[#0E241E]/18 bg-[#F5F8F6]/92 shadow-sm"
          style={{ gap: '0.6cqw', padding: '0.45cqw 1.3cqw', marginBottom: '1.8cqw' }}
        >
          <span className="rounded-full bg-[#D97706]" style={{ width: '0.65cqw', height: '0.65cqw' }} />
          <span
            className="font-extrabold tracking-wider uppercase text-[#0E241E]"
            style={{ fontSize: 'clamp(7px, 1.15cqw, 15px)' }}
          >
            12. Sınıf · Biyoloji
          </span>
        </div>

        <h1
          className="font-extrabold tracking-tight text-[#0E241E] leading-[1.06]"
          style={{ fontSize: 'clamp(22px, 5.8cqw, 76px)' }}
        >
          Fotosentez
        </h1>

        <p
          className="text-[#234137] font-medium leading-relaxed"
          style={{ marginTop: '1.3cqw', fontSize: 'clamp(9px, 1.6cqw, 21px)', maxWidth: '48cqw' }}
        >
          Güneş ışığının kloroplast içinde ATP, organik besin ve oksijene dönüşen sessiz mühendisliği.
        </p>

        {/* Chapter roadmap */}
        <div
          className="grid grid-cols-4"
          style={{ marginTop: '2.6cqw', gap: '0.9cqw', maxWidth: '58cqw' }}
        >
          {ROADMAP.map((item, idx) => {
            const appear = 0.78 + 0.22 * pop(p, idx * 0.14, idx * 0.14 + 0.35);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#0E241E]/15 bg-[#F5F8F6]/95 shadow-sm"
                style={{ opacity: appear, padding: '0.85cqw 1.05cqw', borderTop: `3px solid ${item.color}` }}
              >
                <div
                  className="font-extrabold tracking-widest uppercase"
                  style={{ color: item.color, fontSize: 'clamp(6px, 0.9cqw, 12px)' }}
                >
                  0{item.id}
                </div>
                <div
                  className="font-bold text-[#0E241E] leading-tight"
                  style={{ marginTop: '0.2cqw', fontSize: 'clamp(7px, 1.15cqw, 15px)' }}
                >
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const DAYLIGHT_ACCENTS: Record<number, { accent: string; soft: string }> = {
  1: { accent: '#B45309', soft: '#FEF3C7' },
  2: { accent: '#0369A1', soft: '#E0F2FE' },
  3: { accent: '#047857', soft: '#D1FAE5' },
  4: { accent: '#6D28D9', soft: '#EDE9FE' },
};

export function BumperScene({ frame }: { frame: VideoFrameContext }) {
  const ch = CHAPTERS.find((c) => c.id === frame.chapterId);
  const meta = BUMPER_SUBTITLES[frame.chapterId] ?? {
    eyebrow: `Bölüm 0${frame.chapterId}`,
    subtitle: '',
    accent: '#047857',
  };
  const palette = DAYLIGHT_ACCENTS[frame.chapterId] ?? { accent: '#047857', soft: '#D1FAE5' };
  const p = frame.sentenceProgress;
  const t = frame.currentTimeSec;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{
        background: `radial-gradient(circle at 50% 45%, ${palette.soft} 0%, #DCE6DF 55%, #CAD9CF 100%)`,
      }}
    >
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {[180, 290, 410, 540].map((r, i) => (
          <circle
            key={r}
            cx="640"
            cy="360"
            r={r + p * 26 + wave(t, 0.8, i) * 6}
            fill="none"
            stroke={palette.accent}
            strokeOpacity={0.28 - i * 0.05}
            strokeWidth={i === 0 ? 2.5 : 1.5}
            strokeDasharray={i % 2 === 1 ? '10 14' : undefined}
          />
        ))}
        <line
          x1={640 - 180 - p * 240}
          y1="360"
          x2={640 + 180 + p * 240}
          y2="360"
          stroke={palette.accent}
          strokeOpacity="0.28"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 text-center" style={{ padding: '0 6cqw', maxWidth: '72cqw' }}>
        <div
          className="inline-flex items-center gap-2 rounded-full border font-extrabold uppercase tracking-[0.2em]"
          style={{
            borderColor: `${palette.accent}55`,
            backgroundColor: '#F5F8F6',
            color: palette.accent,
            padding: '0.45cqw 1.4cqw',
            marginBottom: '1.6cqw',
            fontSize: 'clamp(7px, 1.1cqw, 14px)',
          }}
        >
          {meta.eyebrow}
        </div>
        <h2
          className="font-extrabold tracking-tight text-[#0E241E] leading-tight"
          style={{ fontSize: 'clamp(16px, 4.4cqw, 56px)' }}
        >
          {ch?.title}
        </h2>
        {meta.subtitle && (
          <p
            className="text-[#234137] font-semibold mx-auto leading-relaxed"
            style={{ marginTop: '1.2cqw', fontSize: 'clamp(9px, 1.5cqw, 20px)', maxWidth: '52cqw' }}
          >
            {meta.subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function OutroScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const flowDash = -(t * 52);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at 50% 35%, #EAF2EC 0%, #D7E3DB 56%, #C5D6CB 100%)',
      }}
    >
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="outroRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        <circle cx="640" cy="360" r="215" fill="none" stroke="url(#outroRing)" strokeWidth="5" strokeOpacity="0.28" />
        <circle
          cx="640"
          cy="360"
          r="215"
          fill="none"
          stroke="url(#outroRing)"
          strokeWidth="5"
          strokeDasharray="18 22"
          strokeDashoffset={flowDash}
          strokeLinecap="round"
        />

        {[
          { x: 640, y: 145, label: 'Güneş Enerjisi', sub: 'Işık → Kimyasal Bağ', color: '#B45309' },
          { x: 855, y: 360, label: 'Tilakoit (Granum)', sub: 'ATP · NADPH · O₂', color: '#0369A1' },
          { x: 640, y: 575, label: 'Calvin (Stroma)', sub: 'CO₂ → 2 PGAL → Besin', color: '#047857' },
          { x: 425, y: 360, label: 'Minimum Kuralı', sub: 'En Sınırlı Faktör', color: '#6D28D9' },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="14" fill="#F5F8F6" stroke={n.color} strokeWidth="4" />
            <circle cx={n.x} cy={n.y} r={22 + wave(t, 1.8, n.x) * 3} fill={n.color} fillOpacity="0.16" />
            <rect
              x={n.x - 108}
              y={n.y + (n.y < 200 ? -74 : n.y > 500 ? 28 : 26)}
              width="216"
              height="52"
              rx="14"
              fill="#F5F8F6"
              stroke={n.color}
              strokeWidth="2.5"
            />
            <text x={n.x} y={n.y + (n.y < 200 ? -50 : n.y > 500 ? 51 : 49)} textAnchor="middle" fill="#0E241E" fontSize="15.5" fontWeight="800">
              {n.label}
            </text>
            <text x={n.x} y={n.y + (n.y < 200 ? -31 : n.y > 500 ? 70 : 68)} textAnchor="middle" fill={n.color} fontSize="12.5" fontWeight="700">
              {n.sub}
            </text>
          </g>
        ))}

        {/* Center message */}
        <circle cx="640" cy="360" r="112" fill="#F5F8F6" stroke="#059669" strokeWidth="3.5" />
        <text x="640" y="332" textAnchor="middle" fill="#B45309" fontSize="13.5" fontWeight="800" letterSpacing="2">
          12. SINIF BİYOLOJİ
        </text>
        <text x="640" y="376" textAnchor="middle" fill="#0E241E" fontSize="34" fontWeight="900">
          Fotosentez
        </text>
        <text x="640" y="408" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="700">
          Yaşamın Enerji Temeli
        </text>
      </svg>
    </div>
  );
}
