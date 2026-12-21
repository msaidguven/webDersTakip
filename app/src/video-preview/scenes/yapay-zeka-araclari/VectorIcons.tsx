'use client';
import React from 'react';

interface IconProps {
  x?: number;
  y?: number;
  size?: number;
  color?: string;
}

/** Crisp alarm clock vector icon */
export function IconAlarm({ x = 0, y = 0, size = 44, color = '#0284c7' }: IconProps) {
  const s = size / 44;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle cx="0" cy="2" r="16" fill="#ffffff" stroke={color} strokeWidth="3" />
      <path d="M-14 -12 L-19 -17 M14 -12 L19 -17" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M0 -8 L0 2 L7 6" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Crisp target / goal vector icon */
export function IconTarget({ x = 0, y = 0, size = 40, color = '#059669' }: IconProps) {
  const s = size / 40;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle r="16" fill="#ffffff" stroke={color} strokeWidth="3" />
      <circle r="9.5" fill="none" stroke={color} strokeWidth="2.5" />
      <circle r="3.5" fill={color} />
    </g>
  );
}

/** Crisp lightning bolt vector icon */
export function IconBolt({ x = 0, y = 0, size = 28, color = '#d97706' }: IconProps) {
  const s = size / 28;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <polygon
        points="2,-13 -9,2 -1,2 -3,13 9,-2 1,-2"
        fill={color}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Crisp toaster / appliance vector icon */
export function IconAppliance({ x = 0, y = 0, size = 28, color = '#059669' }: IconProps) {
  const s = size / 28;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x="-12" y="-7" width="24" height="17" rx="4" fill="#ffffff" stroke={color} strokeWidth="2.5" />
      <path d="M-7 -7 L-7 -12 M7 -7 L7 -12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="-8" y1="10" x2="8" y2="10" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="7" cy="1" r="2" fill={color} />
    </g>
  );
}

/** Crisp wrench / tool vector icon */
export function IconTool({ x = 0, y = 0, size = 28, color = '#ffffff' }: IconProps) {
  const s = size / 28;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M6 -10 A7 7 0 0 0 -3 -2 L-11 6 A2.5 2.5 0 0 0 -7 10 L1 2 A7 7 0 0 0 9 -7 L5 -4 L2 -7 Z"
        fill={color}
      />
    </g>
  );
}

/** Crisp microphone vector icon */
export function IconMic({ x = 0, y = 0, size = 30, color = '#0284c7' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x="-5" y="-12" width="10" height="15" rx="5" fill={color} />
      <path d="M-9 -2 A9 9 0 0 0 9 -2" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="0" y1="7" x2="0" y2="12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="-5" y1="12" x2="5" y2="12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Crisp star / recommender vector icon */
export function IconStar({ x = 0, y = 0, size = 30, color = '#2563eb' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <polygon
        points="0,-13 3.8,-4.5 13,-3.6 6,2.8 8,12 0,7.2 -8,12 -6,2.8 -13,-3.6 -3.8,-4.5"
        fill={color}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Crisp pen / text generator vector icon */
export function IconPen({ x = 0, y = 0, size = 30, color = '#7c3aed' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M-10 11 L-8 3 L6 -11 L11 -6 L-3 8 Z"
        fill="#ffffff"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="3" y1="-8" x2="8" y2="-3" stroke={color} strokeWidth="2.5" />
    </g>
  );
}

/** Crisp image frame vector icon */
export function IconImage({ x = 0, y = 0, size = 30, color = '#9333ea' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x="-12" y="-10" width="24" height="20" rx="4" fill="#ffffff" stroke={color} strokeWidth="2.5" />
      <circle cx="-5" cy="-3" r="2.5" fill="#f59e0b" />
      <path d="M-9 7 L-2 0 L3 4 L6 1 L10 7 Z" fill={color} />
    </g>
  );
}

/** Crisp globe / translation vector icon */
export function IconGlobe({ x = 0, y = 0, size = 30, color = '#d97706' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle r="12" fill="#ffffff" stroke={color} strokeWidth="2.5" />
      <ellipse rx="5.5" ry="12" fill="none" stroke={color} strokeWidth="2" />
      <line x1="-12" y1="0" x2="12" y2="0" stroke={color} strokeWidth="2" />
    </g>
  );
}

/** Crisp speaker / voiceover vector icon */
export function IconSpeaker({ x = 0, y = 0, size = 30, color = '#0891b2' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <polygon points="-11,-4 -5,-4 2,-10 2,10 -5,4 -11,4" fill={color} />
      <path d="M6 -5 A6 6 0 0 1 6 5" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M9.5 -8.5 A10 10 0 0 1 9.5 8.5" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Crisp music note vector icon */
export function IconMusic({ x = 0, y = 0, size = 30, color = '#db2777' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d="M-4 8 L-4 -9 L9 -12 L9 5" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-7" cy="8" r="3.5" fill={color} />
      <circle cx="6" cy="5" r="3.5" fill={color} />
    </g>
  );
}

/** Crisp bar chart / data analysis vector icon */
export function IconChart({ x = 0, y = 0, size = 30, color = '#059669' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x="-10" y="0" width="5" height="10" rx="1.5" fill={color} />
      <rect x="-2.5" y="-6" width="5" height="16" rx="1.5" fill={color} />
      <rect x="5" y="-11" width="5" height="21" rx="1.5" fill={color} />
    </g>
  );
}

/** Crisp gear / processing vector icon */
export function IconGear({ x = 0, y = 0, size = 36, color = '#2563eb' }: IconProps) {
  const s = size / 36;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle r="11" fill="none" stroke={color} strokeWidth="4.5" strokeDasharray="5 3.5" />
      <circle r="5" fill="#ffffff" stroke={color} strokeWidth="3" />
    </g>
  );
}

/** Crisp robot head vector icon */
export function IconRobot({ x = 0, y = 0, size = 36, color = '#7c3aed' }: IconProps) {
  const s = size / 36;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <line x1="0" y1="-15" x2="0" y2="-10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="0" cy="-16" r="2.5" fill={color} />
      <rect x="-13" y="-10" width="26" height="20" rx="6" fill="#ffffff" stroke={color} strokeWidth="2.5" />
      <circle cx="-5" cy="-1" r="2.5" fill={color} />
      <circle cx="5" cy="-1" r="2.5" fill={color} />
      <line x1="-5" y1="5" x2="5" y2="5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Crisp creative mind / human creator vector icon */
export function IconHumanMind({ x = 0, y = 0, size = 40, color = '#059669' }: IconProps) {
  const s = size / 40;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle cx="0" cy="-4" r="9" fill="#ffffff" stroke={color} strokeWidth="2.8" />
      <path d="M-13 15 C-11 6, 11 6, 13 15" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path d="M0 -17 L0 -14 M-11 -12 L-9 -10 M11 -12 L9 -10" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Crisp magnifier vector icon */
export function IconMagnifier({ x = 0, y = 0, size = 28, color = '#2563eb' }: IconProps) {
  const s = size / 28;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle cx="-2" cy="-2" r="8" fill="#ffffff" fillOpacity="0.2" stroke={color} strokeWidth="2.8" />
      <line x1="4" y1="4" x2="11" y2="11" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  );
}

/** Crisp user profile vector icon */
export function IconUser({ x = 0, y = 0, size = 40, color = '#2563eb' }: IconProps) {
  const s = size / 40;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle cx="0" cy="-5" r="7.5" fill={color} />
      <path d="M-13 13 C-11 4, 11 4, 13 13" fill={color} />
    </g>
  );
}

/** Crisp balance scale / law vector icon */
export function IconScale({ x = 0, y = 0, size = 36, color = '#4338ca' }: IconProps) {
  const s = size / 36;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <line x1="0" y1="-13" x2="0" y2="12" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="-8" y1="12" x2="8" y2="12" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="-13" y1="-8" x2="13" y2="-8" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M-13 -8 L-17 2 L-9 2 Z" fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M13 -8 L9 2 L17 2 Z" fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  );
}

/** Crisp lips / audio sync clue icon */
export function IconLips({ x = 0, y = 0, size = 30, color = '#ef4444' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d="M-12 0 Q-5 -7 0 -3 Q5 -7 12 0 Q5 8 0 8 Q-5 8 -12 0 Z" fill="#fee2e2" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="-9" y1="0" x2="9" y2="0" stroke={color} strokeWidth="2" />
    </g>
  );
}

/** Crisp eye clue icon */
export function IconEye({ x = 0, y = 0, size = 30, color = '#d97706' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d="M-13 0 Q0 -9 13 0 Q0 9 -13 0 Z" fill="#ffffff" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
      <circle r="4" fill={color} />
    </g>
  );
}

/** Crisp shadow / contrast clue icon */
export function IconShadow({ x = 0, y = 0, size = 30, color = '#7c3aed' }: IconProps) {
  const s = size / 30;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <circle r="11" fill="#ffffff" stroke={color} strokeWidth="2.4" />
      <path d="M0 -11 A11 11 0 0 1 0 11 Z" fill={color} />
    </g>
  );
}
