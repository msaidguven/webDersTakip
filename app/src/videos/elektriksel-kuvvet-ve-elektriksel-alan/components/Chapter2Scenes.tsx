'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, lerp, pop, wave } from '../sceneUtils';
import { LabBackdrop } from './BrandFrames';

/** Charles Coulomb'un burulma terazisi (temsilî deney düzeneği). */
export function TorsionBalanceScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-torsion-1', 'c2-torsion-2');
  const t = frame.currentTimeSec;
  const twistDeg = lerp(8, 36, pop(p, 0.2, 0.85)) + wave(t, 0.6) * 2.5;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="warm" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#B45309]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Tarihsel Deney · Temsilî Görsel
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Charles Coulomb ve Burulma Terazisi
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Left: Detailed Torsion Balance Glass Cylinder */}
        <g transform="translate(385 275)">
          {/* Base plate */}
          <ellipse cx="0" cy="196" rx="196" ry="26" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <ellipse cx="0" cy="186" rx="196" ry="24" fill="#64748B" />

          {/* Glass cylinder body */}
          <rect x="-175" y="-120" width="350" height="306" rx="14" fill="#E0F2FE" fillOpacity="0.45" stroke="#475569" strokeWidth="3.5" />
          {/* Specular glass reflection */}
          <rect x="-148" y="-104" width="24" height="270" rx="12" fill="#FFFFFF" fillOpacity="0.42" />

          {/* Top brass cap & tube */}
          <ellipse cx="0" cy="-120" rx="175" ry="22" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <rect x="-24" y="-235" width="48" height="118" rx="6" fill="#E0F2FE" fillOpacity="0.6" stroke="#475569" strokeWidth="2.5" />
          <rect x="-36" y="-248" width="72" height="22" rx="6" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />

          {/* Degree scale around cylinder */}
          <path d="M -175 68 Q 0 98 175 68" fill="none" stroke="#0F172A" strokeWidth="2" strokeDasharray="6 6" strokeOpacity="0.6" />

          {/* Thin silver torsion wire */}
          <line x1="0" y1="-226" x2="0" y2="62" stroke="#1E293B" strokeWidth="3" />

          {/* Fixed charged sphere (inserted from right) */}
          <g transform="translate(106 72)">
            <line x1="0" y1="-190" x2="0" y2="0" stroke="#475569" strokeWidth="4" />
            <circle r="24" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
            <text y="8" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">+</text>
          </g>

          {/* Twisting insulated rod with moving sphere + counterweight */}
          <g transform={`translate(0 62) rotate(${-14 - twistDeg * 0.65})`}>
            <line x1="-112" y1="0" x2="96" y2="0" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
            {/* Counterweight */}
            <circle cx="-112" cy="0" r="14" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
            {/* Moving + sphere repelled away from fixed sphere */}
            <circle cx="84" cy="0" r="24" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
            <text x="84" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">+</text>
          </g>

          {/* Repulsion arc indicator */}
          <g transform="translate(0 62)">
            <path d="M 38 -36 A 54 54 0 0 1 68 -18" fill="none" stroke="#0F766E" strokeWidth="3" strokeDasharray="5 4" />
            <rect x="-156" y="102" width="152" height="32" rx="16" fill="#F8FAFC" stroke="#B45309" strokeWidth="2" />
            <text x="-80" y="123" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="900">
              θ ≈ {Math.round(twistDeg)}° burulma
            </text>
          </g>
        </g>

        {/* Right: Clear 3-step reading panel */}
        <g transform="translate(705 90)">
          <rect x="0" y="0" width="505" height="370" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2.4" />
          <text x="32" y="48" fill="#B45309" fontSize="14" fontWeight="900" letterSpacing="1.6">
            DENEYİN MANTIĞI
          </text>
          <text x="32" y="88" fill="#0F172A" fontSize="30" fontWeight="900">
            Kuvveti Açıyla Ölçmek
          </text>

          {[
            { y: 122, color: '#DC2626', title: '1. Yüklü Küreler', desc: 'Aynı cins yüklü iki küre birbirini iter.' },
            { y: 204, color: '#B45309', title: '2. Telde Burulma', desc: 'İtme kuvveti ince teli θ açısı kadar döndürür.' },
            { y: 286, color: '#0F766E', title: '3. Nicel İlişki', desc: 'Açı büyüdükçe kuvvetin büyüklüğü de artar.' },
          ].map((item) => (
            <g key={item.title} transform={`translate(32 ${item.y})`}>
              <rect x="0" y="0" width="440" height="66" rx="14" fill="#E2E8F0" fillOpacity="0.6" />
              <circle cx="28" cy="33" r="10" fill={item.color} />
              <text x="52" y="28" fill="#0F172A" fontSize="18" fontWeight="900">{item.title}</text>
              <text x="52" y="51" fill="#334155" fontSize="15.5" fontWeight="600">{item.desc}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/** Coulomb Yasası canlı ters kare ölçeklemesi: F = k·(q₁·q₂)/d² ve F-d grafiği. */
export function CoulombModelScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-model-1', 'c2-model-2');
  const t = frame.currentTimeSec;
  const cycle = 0.5 + 0.5 * Math.sin(t * 0.9 - Math.PI / 2);
  const dFactor = lerp(1, 2, pop(p, 0.2, 0.8) * 0.7 + cycle * 0.3);
  const fRatio = 1 / (dFactor * dFactor);
  const sepPx = lerp(145, 290, dFactor - 1);
  const arrowLen = lerp(38, 128, fRatio);

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="default" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Matematiksel Model · Ters Kare Yasası
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Coulomb Yasası: F = k · (q₁ · q₂) / d²
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="c2ArrowBlue" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Left: Live distance & force apparatus */}
        <g transform="translate(380 215)">
          <rect x="-320" y="-155" width="640" height="330" rx="24" fill="#F8FAFC" stroke="#1D4ED8" strokeOpacity="0.35" strokeWidth="2.4" />

          {/* Formula pill */}
          <rect x="-175" y="-132" width="350" height="52" rx="16" fill="#0F172A" />
          <text y="-99" textAnchor="middle" fill="#F8FAFC" fontSize="24" fontWeight="900">
            F = k · (q₁ · q₂) / d²
          </text>

          {/* Connecting line */}
          <line x1={-sepPx / 2} y1="15" x2={sepPx / 2} y2="15" stroke="#64748B" strokeWidth="3" strokeDasharray="8 6" />

          {/* Distance bracket */}
          <g transform="translate(0 78)">
            <line x1={-sepPx / 2} y1="0" x2={sepPx / 2} y2="0" stroke="#0F766E" strokeWidth="3" />
            <line x1={-sepPx / 2} y1="-10" x2={-sepPx / 2} y2="10" stroke="#0F766E" strokeWidth="3" />
            <line x1={sepPx / 2} y1="-10" x2={sepPx / 2} y2="10" stroke="#0F766E" strokeWidth="3" />
            <rect x="-66" y="-16" width="132" height="32" rx="16" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.8" />
            <text y="6" textAnchor="middle" fill="#115E59" fontSize="16" fontWeight="900">
              d = {dFactor.toFixed(1)}×
            </text>
          </g>

          {/* q1 sphere */}
          <g transform={`translate(${-sepPx / 2} 15)`}>
            <line x1="-34" y1="0" x2={-34 - arrowLen} y2="0" stroke="#1D4ED8" strokeWidth="6" markerEnd="url(#c2ArrowBlue)" />
            <circle r="34" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
            <text y="8" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">+q₁</text>
          </g>

          {/* q2 sphere */}
          <g transform={`translate(${sepPx / 2} 15)`}>
            <line x1="34" y1="0" x2={34 + arrowLen} y2="0" stroke="#1D4ED8" strokeWidth="6" markerEnd="url(#c2ArrowBlue)" />
            <circle r="34" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
            <text y="8" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">+q₂</text>
          </g>

          {/* SI unit strip */}
          <rect x="-288" y="122" width="576" height="38" rx="12" fill="#E2E8F0" />
          <text y="146" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">
            SI Birimleri:  F → newton (N)   ·   q → coulomb (C)   ·   d → metre (m)
          </text>
        </g>

        {/* Right: F vs d inverse-square graph */}
        <g transform="translate(765 62)">
          <rect x="0" y="0" width="448" height="330" rx="24" fill="#F8FAFC" stroke="#0F766E" strokeOpacity="0.4" strokeWidth="2.4" />
          <text x="28" y="42" fill="#0F766E" fontSize="14" fontWeight="900" letterSpacing="1.4">
            KUVVET – UZAKLIK GRAFİĞİ
          </text>

          {/* Axes (axis titles strictly separated from tick labels) */}
          <g transform="translate(76 262)">
            <line x1="0" y1="0" x2="328" y2="0" stroke="#0F172A" strokeWidth="2.8" />
            <line x1="0" y1="0" x2="0" y2="-182" stroke="#0F172A" strokeWidth="2.8" />
            <text x="164" y="48" textAnchor="middle" fill="#0F172A" fontSize="14.5" fontWeight="800">Uzaklık (d)</text>
            <text x="0" y="-194" textAnchor="middle" fill="#0F172A" fontSize="14.5" fontWeight="800">Kuvvet</text>

            {/* Inverse-square curve */}
            <path
              d="M 55 -158 C 85 -92, 128 -54, 165 -40 C 218 -22, 268 -16, 316 -11"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Key ticks: d->F, 2d->F/4, 3d->F/9 */}
            <circle cx="55" cy="-158" r="7" fill="#DC2626" />
            <line x1="0" y1="-158" x2="55" y2="-158" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 4" strokeOpacity="0.65" />
            <text x="55" y="22" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">d</text>
            <text x="-14" y="-153" textAnchor="end" fill="#DC2626" fontSize="14" fontWeight="900">F</text>

            <circle cx="165" cy="-40" r="7" fill="#0F766E" />
            <line x1="165" y1="0" x2="165" y2="-40" stroke="#0F766E" strokeWidth="1.8" strokeDasharray="4 4" />
            <line x1="0" y1="-40" x2="165" y2="-40" stroke="#0F766E" strokeWidth="1.8" strokeDasharray="4 4" />
            <text x="165" y="22" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">2d</text>
            <text x="-12" y="-35" textAnchor="end" fill="#0F766E" fontSize="13.5" fontWeight="900">F/4</text>

            <circle cx="275" cy="-18" r="6" fill="#475569" />
            <text x="275" y="22" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">3d</text>

            {/* Live moving dot on curve */}
            <circle
              cx={lerp(55, 165, dFactor - 1)}
              cy={-158 * fRatio}
              r="11"
              fill="#F59E0B"
              stroke="#0F172A"
              strokeWidth="2.5"
            />
          </g>
        </g>

        {/* Bottom quick insight bar */}
        <g transform="translate(60 422)">
          <rect x="0" y="0" width="1153" height="66" rx="18" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
          <text x="576" y="40" textAnchor="middle" fill="#78350F" fontSize="21" fontWeight="900">
            Uzaklık 2 katına çıkarsa (2d) → Kuvvet dörtte birine iner (F / 4)
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Ortam sabiti (k), Newton III. Yasası etki-tepki çifti ve kullanım alanları. */
export function MediumAndActionReactionScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(
    frame.sentence?.id,
    frame.sentenceProgress,
    'c2-medium-1',
    'c2-medium-2',
    'c2-apps-1'
  );
  const t = frame.currentTimeSec;
  const pulse = wave(t, 0.7) * 6;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="field" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#0F766E]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Ortam Etkisi · Newton III. Yasası · Uygulamalar
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Coulomb Sabiti (k) ve Etki-Tepki Eşitliği
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="c2mArrowTeal" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0F766E" />
          </marker>
          <marker id="c2mArrowRed" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        {/* Left card: Dielectric medium reduces k and F */}
        <g transform="translate(60 22)">
          <rect x="0" y="0" width="560" height="330" rx="22" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.6" />
          <text x="28" y="42" fill="#0F766E" fontSize="14" fontWeight="900" letterSpacing="1.4">
            ORTAMIN YALITKANLIĞI
          </text>
          <text x="28" y="74" fill="#0F172A" fontSize="24" fontWeight="900">
            Yalıtkanlık ↑  ⇒  k ↓  ⇒  F ↓
          </text>

          {/* Row 1: Vacuum */}
          <g transform="translate(28 102)">
            <rect x="0" y="0" width="504" height="90" rx="14" fill="#E2E8F0" fillOpacity="0.55" />
            <text x="20" y="28" fill="#0F172A" fontSize="15" fontWeight="900">Boşluk / Hava (k yüksek)</text>
            <circle cx="150" cy="58" r="18" fill="#DC2626" />
            <text x="150" y="64" textAnchor="middle" fill="#FFF" fontSize="18" fontWeight="900">+</text>
            <circle cx="354" cy="58" r="18" fill="#1D4ED8" />
            <text x="354" y="64" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="900">−</text>
            <line x1="176" y1="58" x2="246" y2="58" stroke="#0F766E" strokeWidth="5" markerEnd="url(#c2mArrowTeal)" />
            <line x1="328" y1="58" x2="258" y2="58" stroke="#0F766E" strokeWidth="5" markerEnd="url(#c2mArrowTeal)" />
          </g>

          {/* Row 2: Insulating medium */}
          <g transform="translate(28 210)">
            <rect x="0" y="0" width="504" height="90" rx="14" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeOpacity="0.3" strokeWidth="1.5" />
            <text x="20" y="28" fill="#1E3A8A" fontSize="15" fontWeight="900">Yalıtkan Ortam (k küçük, F zayıf)</text>
            {/* Medium particles blocking partially */}
            {[210, 252, 294].map((mx, i) => (
              <circle key={mx} cx={mx} cy={58 + (i % 2 === 0 ? -4 : 4)} r="9" fill="#64748B" fillOpacity="0.45" />
            ))}
            <circle cx="150" cy="58" r="18" fill="#DC2626" />
            <text x="150" y="64" textAnchor="middle" fill="#FFF" fontSize="18" fontWeight="900">+</text>
            <circle cx="354" cy="58" r="18" fill="#1D4ED8" />
            <text x="354" y="64" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="900">−</text>
            <line x1="176" y1="58" x2="210" y2="58" stroke="#0F766E" strokeWidth="4" markerEnd="url(#c2mArrowTeal)" />
            <line x1="328" y1="58" x2="294" y2="58" stroke="#0F766E" strokeWidth="4" markerEnd="url(#c2mArrowTeal)" />
          </g>
        </g>

        {/* Right card: Newton III. Law equal & opposite */}
        <g transform="translate(656 22)">
          <rect x="0" y="0" width="560" height="330" rx="22" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2.6" />
          <text x="28" y="42" fill="#DC2626" fontSize="14" fontWeight="900" letterSpacing="1.4">
            NEWTON’IN III. HAREKET YASASI
          </text>
          <text x="28" y="74" fill="#0F172A" fontSize="24" fontWeight="900">
            Yükler Farklı, Kuvvetler Eşit!
          </text>

          <g transform="translate(280 190)">
            {/* Equal arrows */}
            <line x1="-108" y1="0" x2={-212 - pulse} y2="0" stroke="#DC2626" strokeWidth="6.5" markerEnd="url(#c2mArrowRed)" />
            <line x1="108" y1="0" x2={212 + pulse} y2="0" stroke="#DC2626" strokeWidth="6.5" markerEnd="url(#c2mArrowRed)" />

            <text x="-166" y="-20" textAnchor="middle" fill="#991B1B" fontSize="18" fontWeight="900">F₁₂</text>
            <text x="166" y="-20" textAnchor="middle" fill="#991B1B" fontSize="18" fontWeight="900">F₂₁</text>

            {/* +4q big sphere */}
            <circle cx="-64" cy="0" r="42" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
            <text x="-64" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">+4q</text>

            {/* +q small sphere */}
            <circle cx="82" cy="0" r="26" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
            <text x="82" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">+q</text>
          </g>

          <rect x="64" y="264" width="432" height="46" rx="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="280" y="294" textAnchor="middle" fill="#991B1B" fontSize="20" fontWeight="900">
            F₁₂ = −F₂₁   ve   |F₁₂| = |F₂₁|
          </text>
        </g>

        {/* Bottom strip: Applications from curriculum */}
        <g transform="translate(60 384)" opacity={0.48 + 0.52 * pop(p, 0.5, 0.9)}>
          <text x="0" y="20" fill="#334155" fontSize="14" fontWeight="900" letterSpacing="1.4">
            KULLANIM ALANLARI
          </text>
          {[
            { x: 0, title: 'Filtreleme Sistemleri', color: '#0F766E' },
            { x: 294, title: 'LCD ve Plazma Ekranlar', color: '#1D4ED8' },
            { x: 588, title: 'Gıda Sterilizasyonu', color: '#B45309' },
            { x: 882, title: 'DNA Çift Sarmal Yapısı', color: '#DC2626' },
          ].map((a) => (
            <g key={a.title} transform={`translate(${a.x} 34)`}>
              <rect x="0" y="0" width="274" height="70" rx="16" fill="#F8FAFC" stroke={a.color} strokeWidth="2.4" />
              <circle cx="26" cy="35" r="8" fill={a.color} />
              <text x="46" y="41" fill="#0F172A" fontSize="17" fontWeight="900">{a.title}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
