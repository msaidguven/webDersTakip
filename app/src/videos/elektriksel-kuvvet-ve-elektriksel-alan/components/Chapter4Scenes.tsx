'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, pop, wave } from '../sceneUtils';
import { LabBackdrop } from './BrandFrames';

/** Paralel levhalar arasında düzgün elektriksel alan: E = V / d. */
export function ParallelPlatesScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const probeY = 230 + Math.sin(t * 1.1) * 82;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="default" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#0F766E]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Paralel Levhalar · Sabit Yön ve Büyüklük
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Düzgün Elektriksel Alan: E = V / d
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="c4PlateArrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0F766E" />
          </marker>
        </defs>

        {/* Left: Parallel Plates apparatus */}
        <g transform="translate(88 46)">
          <rect x="0" y="0" width="665" height="432" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.4" />

          {/* Left (+) metal plate */}
          <rect x="115" y="76" width="38" height="270" rx="8" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          {[108, 158, 208, 258, 308].map((py) => (
            <text key={py} x="134" y={py + 8} textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">+</text>
          ))}

          {/* Right (-) metal plate */}
          <rect x="512" y="76" width="38" height="270" rx="8" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
          {[108, 158, 208, 258, 308].map((py) => (
            <text key={py} x="531" y={py + 8} textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">−</text>
          ))}

          {/* Uniform parallel field arrows */}
          {[112, 162, 212, 262, 312].map((py) => (
            <line
              key={py}
              x1="164"
              y1={py}
              x2="496"
              y2={py}
              stroke="#0F766E"
              strokeWidth="4"
              strokeDasharray="14 8"
              strokeDashoffset={-t * 42}
              markerEnd="url(#c4PlateArrow)"
            />
          ))}

          {/* Moving probe dot proving E is identical everywhere */}
          <g transform={`translate(332 ${probeY})`}>
            <circle r="16" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="-46" y="-44" width="92" height="24" rx="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
            <text y="-27" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="900">E sabit</text>
          </g>

          {/* Distance d bracket */}
          <g transform="translate(0 374)">
            <line x1="153" y1="0" x2="512" y2="0" stroke="#334155" strokeWidth="3" />
            <line x1="153" y1="-10" x2="153" y2="10" stroke="#334155" strokeWidth="3" />
            <line x1="512" y1="-10" x2="512" y2="10" stroke="#334155" strokeWidth="3" />
            <rect x="292" y="-15" width="82" height="30" rx="15" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
            <text x="333" y="6" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">d</text>
          </g>

          {/* Voltage source connection at bottom/top */}
          <path d="M 134 76 L 134 40 L 296 40" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 531 76 L 531 40 L 368 40" fill="none" stroke="#334155" strokeWidth="3" />
          <rect x="296" y="20" width="72" height="40" rx="10" fill="#0F172A" />
          <text x="332" y="46" textAnchor="middle" fill="#FACC15" fontSize="19" fontWeight="900">V</text>
        </g>

        {/* Right: Formula & key takeaways */}
        <g transform="translate(792 46)">
          <rect x="0" y="0" width="420" height="175" rx="24" fill="#0F172A" />
          <text x="210" y="42" textAnchor="middle" fill="#5EEAD4" fontSize="14" fontWeight="900" letterSpacing="1.8">
            DÜZGÜN ALAN FORMÜLÜ
          </text>
          <text x="210" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="64" fontWeight="900">
            E = V / d
          </text>
          <text x="210" y="150" textAnchor="middle" fill="#CBD5E1" fontSize="16" fontWeight="600">
            Potansiyel fark (V) / Uzaklık (d)
          </text>

          <g transform="translate(0 202)">
            <rect x="0" y="0" width="420" height="230" rx="24" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.6" />
            {[
              { y: 52, color: '#0F766E', title: 'Her Noktada Eşit', desc: 'Alan vektörünün yönü ve büyüklüğü değişmez.' },
              { y: 126, color: '#DC2626', title: 'Yönü: +’dan −’ye', desc: 'Paralel ve eşit aralıklı çizgilerle gösterilir.' },
              { y: 196, color: '#1D4ED8', title: 'Birim: V / m', desc: 'Newton/coulomb (N/C) ile eşdeğerdir.' },
            ].map((item) => (
              <g key={item.title} transform={`translate(28 ${item.y})`}>
                <circle cx="0" cy="-12" r="9" fill={item.color} />
                <text x="22" y="-6" fill="#0F172A" fontSize="18.5" fontWeight="900">{item.title}</text>
                <text x="22" y="17" fill="#334155" fontSize="14" fontWeight="600">{item.desc}</text>
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Faraday Kafesi: dış elektriksel alanın iletken kabuk içinde sıfırlanması (E_iç = 0). */
export function FaradayShieldPhysicsScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-shield-1', 'c4-shield-2');
  const t = frame.currentTimeSec;
  const shieldActive = pop(p, 0.15, 0.75);

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="field" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#B45309]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Elektrostatik Koruma Kalkanı
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Faraday Kafesi: İçeride Elektriksel Alan Sıfırdır
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="c4fArrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        {/* External field arrows bending AROUND the metal cage (stay clear of top badge) */}
        {[64, 195, 270, 345, 424].map((fy) => {
          const nearMiddle = fy >= 180 && fy <= 360;
          return (
            <g key={fy}>
              {/* Incoming left */}
              <line
                x1="88"
                y1={fy}
                x2={nearMiddle ? 425 : 1140}
                y2={fy}
                stroke="#DC2626"
                strokeWidth="4"
                strokeDasharray="12 8"
                strokeDashoffset={-t * 45}
                markerEnd={nearMiddle ? 'url(#c4fArrow)' : undefined}
              />
              {/* Outgoing right (skip interior) */}
              {nearMiddle && (
                <line
                  x1="855"
                  y1={fy}
                  x2="1175"
                  y2={fy}
                  stroke="#DC2626"
                  strokeWidth="4"
                  strokeDasharray="12 8"
                  strokeDashoffset={-t * 45}
                  markerEnd="url(#c4fArrow)"
                />
              )}
            </g>
          );
        })}

        {/* Hollow Conductive Faraday Cage */}
        <g transform="translate(640 270)">
          {/* Outer metallic shell */}
          <rect
            x="-205"
            y="-145"
            width="410"
            height="290"
            rx="34"
            fill="#64748B"
            stroke="#0F172A"
            strokeWidth="4"
          />
          {/* Inner shielded cavity */}
          <rect
            x="-168"
            y="-108"
            width="336"
            height="216"
            rx="22"
            fill="#ECFDF5"
            stroke="#0F766E"
            strokeWidth="3"
          />

          {/* Induced negative charges on left outer wall */}
          {[-90, -45, 0, 45, 90].map((cy) => (
            <g key={`n-${cy}`} transform={`translate(-186 ${cy})`} opacity={0.45 + 0.55 * shieldActive}>
              <circle r="13" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.8" />
              <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">−</text>
            </g>
          ))}

          {/* Induced positive charges on right outer wall */}
          {[-90, -45, 0, 45, 90].map((cy) => (
            <g key={`p-${cy}`} transform={`translate(186 ${cy})`} opacity={0.45 + 0.55 * shieldActive}>
              <circle r="13" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.8" />
              <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">+</text>
            </g>
          ))}

          {/* Safe interior label */}
          <rect x="-112" y="-44" width="224" height="88" rx="18" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.8" />
          <text y="-6" textAnchor="middle" fill="#0F766E" fontSize="42" fontWeight="900">
            Eᵢç = 0
          </text>
          <text y="26" textAnchor="middle" fill="#115E59" fontSize="15.5" fontWeight="800">
            Korunan İç Bölge
          </text>

          {/* Shell label pill */}
          <rect x="-116" y="-176" width="232" height="36" rx="18" fill="#0F172A" />
          <text y="-152" textAnchor="middle" fill="#F8FAFC" fontSize="14.5" fontWeight="900">
            İletken Kapalı Kafes
          </text>
        </g>

        {/* Bottom explanation */}
        <g transform="translate(88 456)">
          <rect x="0" y="0" width="1104" height="58" rx="16" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
          <text x="552" y="36" textAnchor="middle" fill="#78350F" fontSize="19" fontWeight="900">
            Yükler dış yüzeyde toplanır; içerideki elektriksel alan tamamen sıfırlanır.
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Faraday Kafesi'nin 3 gerçek hayat uygulaması: Asansör, Uçak, MRG Odası. */
export function FaradayApplicationsScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-apps-1', 'c4-apps-2');
  const t = frame.currentTimeSec;
  const flash = Math.sin(t * 7.5) > 0.3;

  const cards = [
    {
      x: 64,
      title: 'Asansör ve Telefon',
      desc: 'Metal kabin dış sinyalleri engeller; telefon kapsama alanı dışına çıkar.',
      color: '#1D4ED8',
      idx: 0,
    },
    {
      x: 458,
      title: 'Yıldırım ve Uçak',
      desc: 'Metal gövde yükü dış yüzeyden iletir; içerideki yolcular korunur.',
      color: '#B45309',
      idx: 1,
    },
    {
      x: 852,
      title: 'MRG Odası Yalıtımı',
      desc: 'Metal levhalarla kaplı duvarlar dış elektriksel etkileri uzak tutar.',
      color: '#0F766E',
      idx: 2,
    },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="default" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#B45309]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Günlük Hayat ve Mühendislik
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Faraday Kafesi Nerelerde Kullanılır?
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        {cards.map((c) => {
          const op = 0.5 + 0.5 * pop(p, c.idx * 0.2, c.idx * 0.2 + 0.35);
          return (
            <g key={c.title} transform={`translate(${c.x} 42)`} opacity={op}>
              <rect x="0" y="0" width="364" height="440" rx="24" fill="#F8FAFC" stroke={c.color} strokeWidth="2.8" />
              <rect x="0" y="0" width="364" height="9" rx="4.5" fill={c.color} />

              {/* Illustration panel */}
              <rect x="24" y="30" width="316" height="225" rx="18" fill="#E2E8F0" fillOpacity="0.65" />

              {/* 1. Elevator blocking mobile signal */}
              {c.idx === 0 && (
                <g transform="translate(182 142)">
                  <rect x="-82" y="-82" width="164" height="164" rx="12" fill="#94A3B8" stroke="#0F172A" strokeWidth="4" />
                  <rect x="-66" y="-66" width="132" height="132" rx="6" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
                  {/* Phone inside with no signal */}
                  <rect x="-24" y="-38" width="48" height="76" rx="8" fill="#0F172A" />
                  <rect x="-18" y="-28" width="36" height="52" rx="3" fill="#CBD5E1" />
                  <text y="5" textAnchor="middle" fill="#DC2626" fontSize="22" fontWeight="900">✕</text>
                  {/* Blocked wave arcs outside */}
                  <path d="M -112 -22 A 28 28 0 0 0 -112 22" fill="none" stroke="#1D4ED8" strokeWidth="3.5" opacity={0.45 + 0.55 * wave(t, 1.2)} />
                  <path d="M 112 -22 A 28 28 0 0 1 112 22" fill="none" stroke="#1D4ED8" strokeWidth="3.5" opacity={0.45 + 0.55 * wave(t, 1.2)} />
                </g>
              )}

              {/* 2. Airplane struck by lightning */}
              {c.idx === 1 && (
                <g transform="translate(182 148)">
                  {/* Fuselage */}
                  <path
                    d="M -116 4 C -96 -26, 62 -28, 118 4 C 118 18, 76 28, -98 28 Z"
                    fill="#CBD5E1"
                    stroke="#0F172A"
                    strokeWidth="3.2"
                  />
                  {/* Tail & wing */}
                  <polygon points="-98,-12 -118,-48 -78,-18" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
                  <polygon points="-14,6 22,52 -24,26" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
                  {/* Windows (safe inside) */}
                  {[-48, -16, 16, 48].map((wx) => (
                    <circle key={wx} cx={wx} cy="2" r="6" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.8" />
                  ))}
                  {/* Lightning bolt hitting top skin */}
                  <polygon
                    points="-12,-96 -30,-54 -6,-54 -22,-18 18,-62 -2,-62 12,-96"
                    fill={flash ? '#FACC15' : '#F59E0B'}
                    stroke="#B45309"
                    strokeWidth="2"
                  />
                  <rect x="-56" y="64" width="112" height="24" rx="12" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.6" />
                  <text y="81" textAnchor="middle" fill="#115E59" fontSize="13" fontWeight="900">İçte E = 0</text>
                </g>
              )}

              {/* 3. MRI shielded room */}
              {c.idx === 2 && (
                <g transform="translate(182 142)">
                  {/* Copper/metal shielded room outline */}
                  <rect x="-112" y="-82" width="224" height="164" rx="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="6" />
                  <rect x="-98" y="-68" width="196" height="136" rx="6" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.5" />
                  {/* MRI scanner ring */}
                  <circle cx="0" cy="0" r="46" fill="#CBD5E1" stroke="#0F766E" strokeWidth="4" />
                  <circle cx="0" cy="0" r="24" fill="#0F172A" />
                  <rect x="-52" y="34" width="104" height="14" rx="4" fill="#0F766E" />
                  {/* External arrows stopped at wall */}
                  <line x1="-138" y1="0" x2="-116" y2="0" stroke="#DC2626" strokeWidth="4" />
                  <line x1="116" y1="0" x2="138" y2="0" stroke="#DC2626" strokeWidth="4" />
                </g>
              )}

              {/* Text area */}
              <foreignObject x="28" y="276" width="308" height="142">
                <div style={{ fontFamily: 'inherit' }}>
                  <div style={{ color: c.color, fontSize: '13px', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Uygulama 0{c.idx + 1}
                  </div>
                  <div style={{ color: '#0F172A', fontSize: '25px', fontWeight: 900, lineHeight: 1.2, marginTop: '6px' }}>
                    {c.title}
                  </div>
                  <div style={{ color: '#334155', fontSize: '16.5px', fontWeight: 600, lineHeight: 1.4, marginTop: '10px' }}>
                    {c.desc}
                  </div>
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
