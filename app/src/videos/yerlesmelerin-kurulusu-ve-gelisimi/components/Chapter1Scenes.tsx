'use client';

import React from 'react';
import { CinematicCameraLayer, hasReachedPhrase, phraseProgress } from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { easeOutCubic, segProgress, wave } from '../sceneUtils';

function SceneHeader({ eyebrow, title, accent = '#B45309' }: { eyebrow: string; title: string; accent?: string }) {
  return (
    <div className="relative z-10 shrink-0" style={{ marginBottom: '0.5cqw' }}>
      <div
        className="font-extrabold uppercase"
        style={{ color: accent, fontSize: '0.95cqw', letterSpacing: '0.16em' }}
      >
        {eyebrow}
      </div>
      <h3
        className="font-black text-[#0F2620]"
        style={{ fontSize: '2.25cqw', lineHeight: 1.15, marginTop: '0.15cqw' }}
      >
        {title}
      </h3>
    </div>
  );
}

/** 1.1 Yerleşme Kavramı: Barınma, Korunma ve Sosyoekonomik Yaşam kesiti */
function ConceptScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const pShield = hasReachedPhrase(frame, 'korunma', 0.2) ? 1 : easeOutCubic(segProgress(progress, 0.15, 0.45));
  const pEcon = hasReachedPhrase(frame, 'sosyoekonomik', 0.4) ? 1 : easeOutCubic(segProgress(progress, 0.35, 0.7));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 25% 22%, #EFEADF 0%, #DCE6DF 55%, #CCDAD0 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Bölüm 01 · Temel Kavram" title="Yerleşme Nedir?" accent="#B45309" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="c1ValleySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6EFE9" />
              <stop offset="100%" stopColor="#C9DBCF" />
            </linearGradient>
          </defs>

          {/* Landscape backdrop */}
          <rect x="30" y="18" width="1220" height="494" rx="26" fill="url(#c1ValleySky)" stroke="#0F2620" strokeOpacity="0.16" strokeWidth="2" />
          <circle cx="1095" cy="96" r="42" fill="#F59E0B" fillOpacity="0.72" />
          <circle cx="1095" cy="96" r="28" fill="#FDE68A" />
          <path d="M 30 330 Q 260 220, 520 300 T 980 265 T 1250 310 L 1250 512 L 30 512 Z" fill="#A5C0AE" />
          <path d="M 30 370 Q 320 320, 640 365 T 1250 350 L 1250 512 L 30 512 Z" fill="#7DA189" />
          {/* Winding blue river */}
          <path d="M 430 512 C 470 430, 610 420, 680 355 C 720 320, 770 300, 820 278" fill="none" stroke="#0284C7" strokeWidth="28" strokeLinecap="round" opacity="0.65" />
          <path d="M 430 512 C 470 430, 610 420, 680 355 C 720 320, 770 300, 820 278" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeDasharray="14 12" strokeDashoffset={-t * 28} />

          {/* Connecting flow arcs drawn first */}
          <path d="M 340 285 Q 490 190, 625 250" fill="none" stroke="#B45309" strokeWidth="3.5" strokeDasharray="9 8" strokeDashoffset={-t * 32} />
          <path d="M 730 270 Q 860 195, 965 265" fill="none" stroke="#047857" strokeWidth="3.5" strokeDasharray="9 8" strokeDashoffset={-t * 32} />

          {/* 1. Barınma: Detailed house cutaway */}
          <g transform="translate(230 305)">
            <ellipse cx="0" cy="78" rx="125" ry="20" fill="#0F2620" fillOpacity="0.16" />
            {/* House body */}
            <rect x="-86" y="-26" width="172" height="102" rx="6" fill="#F4EFE4" stroke="#78350F" strokeWidth="3" />
            <polygon points="-102,-24 0,-94 102,-24" fill="#B45309" stroke="#78350F" strokeWidth="3" />
            {/* Chimney with rising smoke */}
            <rect x="44" y="-82" width="22" height="44" fill="#78350F" />
            <circle cx={55 + wave(t, 1.4) * 6} cy={-96 - ((t * 14) % 24)} r="7" fill="#E7E5E4" opacity="0.7" />
            {/* Interior cutaway hint: hearth + window */}
            <rect x="-56" y="4" width="38" height="36" rx="4" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
            <line x1="-37" y1="4" x2="-37" y2="40" stroke="#78350F" strokeWidth="2" />
            <rect x="14" y="16" width="38" height="60" rx="4" fill="#78350F" />
            <circle cx="44" cy="48" r="3.5" fill="#FDE68A" />
            {/* Pill label */}
            <rect x="-112" y="102" width="224" height="46" rx="14" fill="#EDF2EE" stroke="#B45309" strokeWidth="2.4" />
            <text y="123" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="900">1. Barınma</text>
            <text y="140" textAnchor="middle" fill="#1F3A32" fontSize="12.5" fontWeight="700">Sürekli yaşam alanı</text>
          </g>

          {/* 2. Korunma: Stone terrace / protective wall + shield crest */}
          <g transform="translate(640 270)" opacity={0.7 + 0.3 * pShield}>
            <ellipse cx="0" cy="108" rx="120" ry="18" fill="#0F2620" fillOpacity="0.16" />
            {/* Protective hillside wall */}
            <path d="M -88 104 L -88 18 L -62 18 L -62 34 L -34 34 L -34 18 L -8 18 L -8 34 L 20 34 L 20 18 L 48 18 L 48 34 L 74 34 L 74 18 L 90 18 L 90 104 Z" fill="#D6D3D1" stroke="#44403C" strokeWidth="2.8" />
            {/* Arch gate */}
            <path d="M -22 104 L -22 66 Q 0 46, 22 66 L 22 104 Z" fill="#44403C" />
            {/* Shield badge above wall */}
            <path d="M 0 -58 L 34 -44 L 30 -8 Q 18 14, 0 24 Q -18 14, -30 -8 L -34 -44 Z" fill="#0369A1" stroke="#EDF2EE" strokeWidth="3" />
            <path d="M -10 -18 L -2 -10 L 14 -28" fill="none" stroke="#EDF2EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-118" y="128" width="236" height="46" rx="14" fill="#EDF2EE" stroke="#0369A1" strokeWidth="2.4" />
            <text y="149" textAnchor="middle" fill="#0C4A6E" fontSize="16" fontWeight="900">2. Korunma</text>
            <text y="166" textAnchor="middle" fill="#1F3A32" fontSize="12.5" fontWeight="700">İklim ve tehlikelere karşı</text>
          </g>

          {/* 3. Sosyoekonomik Yaşam: Fields + market stall */}
          <g transform="translate(1035 305)" opacity={0.7 + 0.3 * pEcon}>
            <ellipse cx="0" cy="78" rx="130" ry="20" fill="#0F2620" fillOpacity="0.16" />
            {/* Furrowed field */}
            <path d="M -112 42 L 10 -4 L 116 42 L 0 80 Z" fill="#D9F99D" stroke="#047857" strokeWidth="2" />
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1={-84 + i * 24} y1={32 + i * 8} x2={-10 + i * 24} y2={4 + i * 8} stroke="#65A30D" strokeWidth="3" />
            ))}
            {/* Workshop / Market canopy */}
            <rect x="-48" y="-34" width="96" height="58" rx="5" fill="#F4EFE4" stroke="#047857" strokeWidth="2.5" />
            <path d="M -58 -34 L 58 -34 L 46 -60 L -46 -60 Z" fill="#047857" />
            <rect x="-18" y="-12" width="36" height="36" fill="#065F46" />
            <circle cx="28" cy="-4" r="8" fill="#F59E0B" />
            <rect x="-132" y="102" width="264" height="46" rx="14" fill="#EDF2EE" stroke="#047857" strokeWidth="2.4" />
            <text y="123" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">3. Sosyoekonomik Yaşam</text>
            <text y="140" textAnchor="middle" fill="#1F3A32" fontSize="12.5" fontWeight="700">Üretim, iş birliği, geçim</text>
          </g>

          {/* Bottom synthesis ribbon */}
          <rect x="290" y="452" width="700" height="42" rx="21" fill="#0F2620" />
          <text x="640" y="479" textAnchor="middle" fill="#EDF2EE" fontSize="15.5" fontWeight="800">
            Doğal koşullar ve ekonomik faaliyetler yerleşme biçimini birlikte belirler
          </text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 1.2 Paleolitik Çağ: Mağara, kaya oyuğu, ağaç kovuğu ve göçebe yaşam */
function PaleolithicScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const fireFlicker = 0.85 + 0.15 * Math.sin(t * 7.5);
  const rainShift = (t * 140) % 90;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #E5DDD0 0%, #D4CFC2 54%, #C2C8BE 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Tarihsel Süreç · 1. Dönem" title="Paleolitik Çağ: Göçebe Barınma" accent="#78350F" />
      <CinematicCameraLayer progress={progress} preset="pan-right" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Sky & harsh wind/rain on left outside cave */}
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#CBD5C8" stroke="#44403C" strokeOpacity="0.22" strokeWidth="2" />
          <g stroke="#475569" strokeWidth="2.4" strokeOpacity="0.55" strokeLinecap="round">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1={90 + i * 52 - rainShift * 0.4}
                y1={40 + (rainShift + i * 28) % 180}
                x2={72 + i * 52 - rainShift * 0.4}
                y2={72 + (rainShift + i * 28) % 180}
              />
            ))}
          </g>
          {/* Wind ribbon pill */}
          <rect x="64" y="46" width="234" height="42" rx="14" fill="#EDF2EE" stroke="#475569" strokeWidth="2" />
          <text x="181" y="72" textAnchor="middle" fill="#1E293B" fontSize="14.5" fontWeight="800">Olumsuz İklim ve Tehlikeler</text>

          {/* Ground */}
          <rect x="28" y="428" width="1224" height="82" fill="#8C8375" />
          <path d="M 28 428 Q 360 410, 680 426 T 1252 418 L 1252 452 L 28 452 Z" fill="#6E7A65" />

          {/* Main Cliff Cutaway with Cave */}
          <path
            d="M 260 434 L 280 220 L 360 112 L 540 88 L 690 128 L 760 270 L 790 434 Z"
            fill="#78716C"
            stroke="#44403C"
            strokeWidth="3"
          />
          {/* Rock strata lines */}
          <path d="M 295 215 Q 510 175, 725 225" fill="none" stroke="#57534E" strokeWidth="2.5" />
          <path d="M 320 155 Q 515 125, 685 162" fill="none" stroke="#A8A29E" strokeWidth="2" />
          {/* Cave interior dark warm alcove */}
          <path
            d="M 355 434 Q 355 245, 515 240 Q 655 240, 668 434 Z"
            fill="#292524"
          />
          {/* Campfire inside cave */}
          <g transform="translate(508 422)">
            <ellipse cx="0" cy="-12" rx={58 * fireFlicker} ry={34 * fireFlicker} fill="#F59E0B" opacity="0.22" />
            <rect x="-24" y="-4" width="48" height="10" rx="4" fill="#57534E" />
            <path
              d={`M -16 -2 Q -4 -44, 0 -54 Q 10 -34, 18 -2 Z`}
              fill="#F59E0B"
            />
            <path d="M -8 -2 Q 0 -30, 8 -2 Z" fill="#FDE68A" />
          </g>
          {/* Silhouetted hunter-gatherer figure inside */}
          <g transform="translate(432 356)">
            <circle cx="0" cy="-18" r="12" fill="#D6D3D1" />
            <path d="M -14 38 L -8 -4 L 10 -4 L 16 38 Z" fill="#A8A29E" />
            <line x1="12" y1="-8" x2="26" y2="56" stroke="#D6D3D1" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Cave label pill */}
          <rect x="385" y="135" width="236" height="48" rx="14" fill="#F4EFE4" stroke="#78350F" strokeWidth="2.4" />
          <text x="503" y="157" textAnchor="middle" fill="#78350F" fontSize="15.5" fontWeight="900">Mağara ve Kaya Oyuğu</text>
          <text x="503" y="175" textAnchor="middle" fill="#44403C" fontSize="12.5" fontWeight="700">Doğal koruma sağlayan sığınak</text>

          {/* Right side: Tree hollow + Hunting/Gathering trail */}
          <g transform="translate(1010 426)">
            <rect x="-26" y="-215" width="52" height="218" rx="10" fill="#78350F" stroke="#451A03" strokeWidth="2.5" />
            {/* Tree hollow */}
            <ellipse cx="0" cy="-84" rx="15" ry="26" fill="#292524" stroke="#A16207" strokeWidth="2" />
            {/* Leaf canopy */}
            <circle cx="-48" cy="-225" r="56" fill="#3F6212" />
            <circle cx="38" cy="-232" r="62" fill="#4D7C0F" />
            <circle cx="-6" cy="-265" r="58" fill="#65A30D" />
          </g>
          <rect x="888" y="346" width="244" height="46" rx="14" fill="#EDF2EE" stroke="#3F6212" strokeWidth="2.2" />
          <text x="1010" y="368" textAnchor="middle" fill="#365314" fontSize="15.5" fontWeight="900">Ağaç Kovuğu</text>
          <text x="1010" y="385" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Geçici doğal barınak</text>

          {/* Dashed nomadic movement track */}
          <path
            d="M 675 456 Q 820 486, 945 454"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="4"
            strokeDasharray="10 10"
            strokeDashoffset={-t * 28}
          />
          <rect x="755" y="456" width="268" height="40" rx="20" fill="#0F2620" />
          <text x="889" y="481" textAnchor="middle" fill="#FDE68A" fontSize="14.5" fontWeight="800">Avcılık · Toplayıcılık · Göçebe Yaşam</text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 1.3 Neolitik Çağ: Tarım, hayvancılık ve ilk yerleşik hayata geçiş */
function NeolithicScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const grow = easeOutCubic(segProgress(progress, 0.05, 0.55));
  const riverFlow = -t * 36;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #DCE8DF 0%, #D1E1D6 56%, #E8E2D2 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Tarihsel Süreç · 2. Dönem" title="Neolitik Çağ: İlk Yerleşik Hayat" accent="#047857" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#E3ECE5" stroke="#0F2620" strokeOpacity="0.16" strokeWidth="2" />
          {/* Distant gentle hills */}
          <path d="M 28 245 Q 320 155, 620 220 T 1252 195 L 1252 510 L 28 510 Z" fill="#A5C2AE" />
          <rect x="28" y="290" width="1224" height="220" fill="#B5C9B4" />

          {/* Flowing river in center */}
          <path d="M 610 195 C 570 265, 690 320, 620 405 C 590 445, 575 480, 560 510" fill="none" stroke="#0284C7" strokeWidth="52" strokeLinecap="round" />
          <path d="M 610 195 C 570 265, 690 320, 620 405 C 590 445, 575 480, 560 510" fill="none" stroke="#BAE6FD" strokeWidth="4" strokeDasharray="16 14" strokeDashoffset={riverFlow} />
          <rect x="525" y="128" width="192" height="42" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          <text x="621" y="154" textAnchor="middle" fill="#0C4A6E" fontSize="14.5" fontWeight="900">Tatlı Su Kaynağı</text>

          {/* Left: Growing wheat fields (Agriculture) */}
          <g transform="translate(80 315)">
            <rect x="0" y="0" width="415" height="128" rx="18" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const h = 26 + grow * 52;
              const x = 36 + i * 48;
              return (
                <g key={i} transform={`translate(${x} 112)`}>
                  <line x1="0" y1="0" x2={Math.sin(t * 1.8 + i) * 3} y2={-h} stroke="#A16207" strokeWidth="4" strokeLinecap="round" />
                  <ellipse cx={Math.sin(t * 1.8 + i) * 3} cy={-h - 4} rx="8" ry="15" fill="#D97706" />
                </g>
              );
            })}
            <rect x="16" y="-26" width="218" height="38" rx="12" fill="#EDF2EE" stroke="#B45309" strokeWidth="2" />
            <text x="125" y="-2" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="900">Tarım Alanları</text>
          </g>

          {/* Right: First settled village houses + livestock pen */}
          <g transform="translate(755 248)">
            {/* Mudbrick house 1 */}
            <rect x="20" y="34" width="112" height="72" rx="4" fill="#E7C8A0" stroke="#78350F" strokeWidth="2.6" />
            <rect x="14" y="24" width="124" height="14" rx="3" fill="#92400E" />
            <rect x="64" y="66" width="24" height="40" fill="#451A03" />
            <rect x="36" y="52" width="18" height="18" fill="#78350F" />
            {/* Mudbrick house 2 */}
            <rect x="158" y="46" width="96" height="60" rx="4" fill="#D6B588" stroke="#78350F" strokeWidth="2.6" />
            <rect x="152" y="36" width="108" height="14" rx="3" fill="#92400E" />
            <rect x="196" y="72" width="20" height="34" fill="#451A03" />
            {/* Timber fence / livestock pen */}
            <rect x="285" y="44" width="142" height="64" rx="10" fill="#C9DCB9" stroke="#78350F" strokeWidth="3" strokeDasharray="12 6" />
            {/* Simple sheep silhouettes */}
            {[320, 365, 400].map((sx, idx) => (
              <g key={sx} transform={`translate(${sx} ${76 + (idx === 1 ? -8 : 4)})`}>
                <ellipse cx="0" cy="0" rx="14" ry="9" fill="#F5F5F4" stroke="#44403C" strokeWidth="1.5" />
                <circle cx="13" cy="-4" r="5.5" fill="#44403C" />
              </g>
            ))}
            <rect x="20" y="-22" width="250" height="40" rx="12" fill="#EDF2EE" stroke="#047857" strokeWidth="2.2" />
            <text x="145" y="3" textAnchor="middle" fill="#065F46" fontSize="14.5" fontWeight="900">Barınak ve Hayvancılık</text>
          </g>

          {/* 4 Settlement selection pills along bottom */}
          {[
            { x: 64, w: 265, label: 'Elverişli İklim', color: '#0369A1' },
            { x: 348, w: 265, label: 'Su Kaynakları', color: '#0284C7' },
            { x: 632, w: 265, label: 'Av Hayvanları', color: '#047857' },
            { x: 916, w: 298, label: 'Barınak Malzemesi', color: '#B45309' },
          ].map((item) => (
            <g key={item.label}>
              <rect x={item.x} y="454" width={item.w} height="40" rx="14" fill="#EDF2EE" stroke={item.color} strokeWidth="2.2" />
              <text x={item.x + item.w / 2} y="479" textAnchor="middle" fill="#0F2620" fontSize="14.5" fontWeight="800">
                {item.label}
              </text>
            </g>
          ))}
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 1.4 Maden Çağı ve İlk Şehirler: Bakır, tunç, demir saban, takas ve ticaret */
function MetalsScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const flowX = (t * 58) % 240;
  const tradeOn = phraseProgress(frame, 'ticaret', 0.55);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(145deg, #ECE5D8 0%, #DFD5C3 55%, #D3C8B4 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Tarihsel Süreç · 3. Dönem" title="Maden Çağı, Takas ve İlk Şehirler" accent="#92400E" />
      <CinematicCameraLayer progress={progress} preset="pan-left" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#F0EAE0" stroke="#78350F" strokeOpacity="0.22" strokeWidth="2" />

          {/* Road connecting mine/forest -> plow/surplus -> walled early city */}
          <path d="M 300 320 L 960 320" stroke="#78716C" strokeWidth="18" strokeLinecap="round" opacity="0.28" />
          <path d="M 300 320 L 960 320" stroke="#B45309" strokeWidth="4" strokeDasharray="12 10" strokeDashoffset={-t * 42} />
          {/* Moving surplus grain packet */}
          <g transform={`translate(${355 + flowX * 2.15} 302)`}>
            <rect x="-18" y="-14" width="36" height="28" rx="6" fill="#D97706" stroke="#451A03" strokeWidth="2" />
            <circle cx="0" cy="0" r="6" fill="#FDE68A" />
          </g>

          {/* Left: Mine & Forest Timber */}
          <g transform="translate(210 275)">
            {/* Hill */}
            <path d="M -150 96 L -115 -34 L -10 -78 L 115 -22 L 155 96 Z" fill="#8C8375" stroke="#44403C" strokeWidth="2.5" />
            {/* Mine tunnel */}
            <path d="M -46 96 L -46 18 Q 0 -10, 46 18 L 46 96 Z" fill="#292524" stroke="#78350F" strokeWidth="4" />
            {/* Ingot badges */}
            {[
              { x: -72, label: 'Bakır', color: '#C2410C' },
              { x: 0, label: 'Tunç', color: '#B45309' },
              { x: 72, label: 'Demir', color: '#334155' },
            ].map((m) => (
              <g key={m.label} transform={`translate(${m.x} 118)`}>
                <rect x="-34" y="-16" width="68" height="32" rx="10" fill={m.color} />
                <text y="5" textAnchor="middle" fill="#F8FAFC" fontSize="13.5" fontWeight="800">{m.label}</text>
              </g>
            ))}
            {/* Trees for timber */}
            <g transform="translate(-112 20)">
              <rect x="-5" y="18" width="10" height="44" fill="#78350F" />
              <polygon points="0,-24 -24,22 24,22" fill="#3F6212" />
            </g>
            <g transform="translate(116 14)">
              <rect x="-5" y="22" width="10" height="46" fill="#78350F" />
              <polygon points="0,-22 -24,24 24,24" fill="#4D7C0F" />
            </g>
            <rect x="-126" y="-128" width="252" height="42" rx="14" fill="#EDF2EE" stroke="#44403C" strokeWidth="2.2" />
            <text y="-102" textAnchor="middle" fill="#1C1917" fontSize="15" fontWeight="900">Maden ve Ağaçlık Alan</text>
          </g>

          {/* Center: Iron Plow & Surplus Trade */}
          <g transform="translate(640 270)">
            <rect x="-132" y="-76" width="264" height="162" rx="22" fill="#F4EFE4" stroke="#B45309" strokeWidth="2.6" />
            {/* Stylized iron plow */}
            <g transform="translate(0 -10)">
              <path d="M -78 24 L 68 24" stroke="#78350F" strokeWidth="7" strokeLinecap="round" />
              <path d="M 10 24 L -18 -20 L 24 -20" fill="none" stroke="#334155" strokeWidth="7" strokeLinejoin="round" />
              <polygon points="-24,24 14,52 -32,52" fill="#334155" />
              <path d="M -72 24 L -94 4" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            </g>
            <text y="64" textAnchor="middle" fill="#0F2620" fontSize="16" fontWeight="900">Demir Saban &amp; Geniş Tarım</text>
            <rect x="-128" y="-123" width="256" height="42" rx="14" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
            <text y="-97" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="900">İhtiyaç Fazlası → Takas</text>
          </g>

          {/* Right: Early walled city */}
          <g transform="translate(1045 280)" opacity={0.78 + 0.22 * tradeOn}>
            <rect x="-125" y="18" width="250" height="82" fill="#D6C7AE" stroke="#78350F" strokeWidth="2.8" />
            {/* Battlements */}
            {[-125, -80, -35, 10, 55, 100].map((bx) => (
              <rect key={bx} x={bx} y="0" width="25" height="20" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
            ))}
            {/* Towers */}
            <rect x="-102" y="-58" width="46" height="78" fill="#A16207" stroke="#451A03" strokeWidth="2.2" />
            <rect x="-24" y="-82" width="52" height="102" fill="#92400E" stroke="#451A03" strokeWidth="2.4" />
            <rect x="54" y="-50" width="46" height="70" fill="#A16207" stroke="#451A03" strokeWidth="2.2" />
            {/* Gate */}
            <path d="M -22 100 L -22 52 Q 0 32, 22 52 L 22 100 Z" fill="#451A03" />
            <rect x="-118" y="-133" width="236" height="42" rx="14" fill="#EDF2EE" stroke="#92400E" strokeWidth="2.2" />
            <text y="-107" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">Ticaret ve İlk Şehirler</text>
          </g>

          <rect x="250" y="446" width="780" height="42" rx="21" fill="#0F2620" />
          <text x="640" y="472" textAnchor="middle" fill="#EDF2EE" fontSize="15" fontWeight="800">
            Demir saban üretimi artırdı · Ürün takası ticareti başlattı · Ticaret şehirleri doğurdu
          </text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 1.5 Sanayi Devrimi ve Metropoller: Fabrika, kırdan kente göç, büyüyen şehir alanı */
function IndustrialScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const rot = (t * 46) % 360;
  const growth = easeOutCubic(segProgress(progress, 0.1, 0.65));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #D5DEE6 0%, #C7D3DF 58%, #CFDCD3 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Tarihsel Süreç · 4. Dönem" title="Sanayi Devrimi ve Metropoller" accent="#1E293B" />
      <CinematicCameraLayer progress={progress} preset="zoom-out" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#DFE6ED" stroke="#1E293B" strokeOpacity="0.22" strokeWidth="2" />

          {/* Left: Rural village */}
          <g transform="translate(195 320)">
            <ellipse cx="0" cy="82" rx="135" ry="20" fill="#65A30D" fillOpacity="0.25" />
            <rect x="-86" y="4" width="76" height="68" fill="#E7C8A0" stroke="#78350F" strokeWidth="2.4" />
            <polygon points="-94,4 -48,-36 -2,4" fill="#92400E" />
            <rect x="12" y="18" width="62" height="54" fill="#F4EFE4" stroke="#78350F" strokeWidth="2.4" />
            <polygon points="6,18 43,-16 80,18" fill="#B45309" />
            <rect x="-118" y="96" width="236" height="44" rx="14" fill="#EDF2EE" stroke="#047857" strokeWidth="2.2" />
            <text y="123" textAnchor="middle" fill="#065F46" fontSize="15.5" fontWeight="900">Kırsal Alan</text>
          </g>

          {/* Animated migration arrows pulling from rural to urban */}
          {[-28, 0, 28].map((dy, i) => (
            <g key={dy}>
              <path
                d={`M 335 ${320 + dy} Q 455 ${285 + dy}, 575 ${320 + dy}`}
                fill="none"
                stroke="#B45309"
                strokeWidth="4.5"
                strokeDasharray="10 8"
                strokeDashoffset={-t * (54 + i * 6)}
              />
              <polygon points={`580,${320 + dy} 566,${312 + dy} 566,${328 + dy}`} fill="#B45309" />
            </g>
          ))}
          <rect x="358" y="218" width="204" height="46" rx="14" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
          <text x="460" y="240" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">Kırdan Şehre Göç</text>
          <text x="460" y="256" textAnchor="middle" fill="#451A03" fontSize="11.5" fontWeight="700">Hızlı nüfus artışı</text>

          {/* Center-Right: Industrial Factory with gears */}
          <g transform="translate(725 320)">
            <rect x="-112" y="-12" width="224" height="86" fill="#7C2D12" stroke="#451A03" strokeWidth="2.5" />
            <polygon points="-112,-12 -64,-54 -64,-12 -16,-54 -16,-12 32,-54 32,-12" fill="#9A3412" />
            {/* Smokestacks */}
            <rect x="44" y="-138" width="26" height="126" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <rect x="82" y="-108" width="22" height="96" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            <circle cx={57 + wave(t, 1.5) * 10} cy={-158 - ((t * 18) % 36)} r="14" fill="#94A3B8" opacity="0.6" />
            <circle cx={93 + wave(t, 1.2) * 8} cy={-126 - ((t * 14) % 30)} r="11" fill="#CBD5E1" opacity="0.65" />
            {/* Spinning gear */}
            <g transform={`translate(-36 32) rotate(${rot})`}>
              <circle r="24" fill="#FDE68A" stroke="#78350F" strokeWidth="4" strokeDasharray="8 5" />
              <circle r="9" fill="#7C2D12" />
            </g>
            <rect x="-114" y="96" width="228" height="44" rx="14" fill="#EDF2EE" stroke="#9A3412" strokeWidth="2.2" />
            <text y="123" textAnchor="middle" fill="#7C2D12" fontSize="15.5" fontWeight="900">Sanayi Tesisleri</text>
          </g>

          {/* Far Right: Expanding Metropolis skyline */}
          <g transform="translate(1070 392)">
            {/* Expanding footprint ring */}
            <ellipse cx="0" cy="0" rx={118 + growth * 28} ry={22} fill="#0369A1" fillOpacity="0.16" stroke="#0369A1" strokeWidth="2" strokeDasharray="6 5" />
            <rect x="-92" y={-110 - growth * 36} width="38" height={110 + growth * 36} fill="#334155" />
            <rect x="-48" y={-172 - growth * 58} width="46" height={172 + growth * 58} fill="#1E293B" />
            <rect x="4" y={-144 - growth * 46} width="42" height={144 + growth * 46} fill="#0F2620" />
            <rect x="52" y={-96 - growth * 28} width="38" height={96 + growth * 28} fill="#475569" />
            {/* Lit windows */}
            {[0, 1, 2, 3, 4].map((r) => (
              <g key={r}>
                <rect x="-38" y={-40 - r * 28} width="8" height="10" fill="#FDE68A" fillOpacity="0.82" />
                <rect x="-20" y={-40 - r * 28} width="8" height="10" fill="#BAE6FD" fillOpacity="0.82" />
                <rect x="16" y={-34 - r * 26} width="8" height="10" fill="#FDE68A" fillOpacity="0.72" />
              </g>
            ))}
            <rect x="-112" y="24" width="224" height="44" rx="14" fill="#EDF2EE" stroke="#0369A1" strokeWidth="2.2" />
            <text y="51" textAnchor="middle" fill="#0C4A6E" fontSize="15.5" fontWeight="900">Metropol Şehir</text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

export function Chapter1Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  switch (cue) {
    case 'c1-concept':
      return <ConceptScene progress={progress} frame={frame} />;
    case 'c1-paleolithic':
      return <PaleolithicScene progress={progress} frame={frame} />;
    case 'c1-neolithic':
      return <NeolithicScene progress={progress} frame={frame} />;
    case 'c1-metals':
      return <MetalsScene progress={progress} frame={frame} />;
    case 'c1-industrial':
      return <IndustrialScene progress={progress} frame={frame} />;
    default:
      return <ConceptScene progress={progress} frame={frame} />;
  }
}
