'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  C,
  FONT,
  HistoryBackdrop,
  ParchmentCard,
  PillBadge,
  SceneTitle,
  r2,
} from './shared';

/* ── SAHNE 24: Büyük Zaman Çizelgesi ── */
export function Scene24MasterTimeline(props: PreviewSceneProps) {
  const lineP = easeInOutCubic(cueProgress(props, 'Lale Devri', 0.05, 0.92, 3.0));
  const milestones = [
    { year: '1718–1730', label: 'Lale Devri', color: C.amberDark, yOff: -92 },
    { year: '1727', label: 'İlk Matbaa', color: C.navy, yOff: 92 },
    { year: 'III. Selim', label: 'Nizam-ı Cedid', color: C.blueDark, yOff: -92 },
    { year: '1826', label: 'Vaka-yı Hayriye', color: C.emeraldDark, yOff: 92 },
    { year: '1839', label: 'Tanzimat', color: C.navy, yOff: -92 },
    { year: '1856', label: 'Islahat', color: C.emeraldDark, yOff: 92 },
    { year: '1876', label: 'Kanun-i Esasi', color: C.roseDark, yOff: -92 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yeniliklerin Büyük Zaman Çizelgesi">
      <HistoryBackdrop id="s24" accent={C.navy} secondary={C.amberDark} />
      <SceneTitle eyebrow="Büyük Tarihsel Bağlantı" title="Yenilikler Uzun Bir Süreçte Gelişti" accent={C.navy} />

      <g transform="translate(68, 152)">
        <ParchmentCard x={0} y={0} w={1144} h={434} stroke={C.parchmentStroke} fill={C.parchment} rx={24} />

        {/* Baseline & animated fill */}
        <line x1="78" y1="218" x2="1066" y2="218" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" />
        <line
          x1="78"
          y1="218"
          x2={r2(lerp(78, 1066, Math.max(0.18, lineP)))}
          y2="218"
          stroke={C.navy}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {milestones.map((m, idx) => {
          const x = 96 + idx * 158;
          return (
            <g key={m.year} transform={`translate(${x}, 218)`}>
              <line x1="0" y1="0" x2="0" y2={m.yOff * 0.56} stroke={m.color} strokeWidth="3.5" />
              <circle r="15" fill={m.color} stroke="#ffffff" strokeWidth="4" />
              <g transform={`translate(-72, ${m.yOff > 0 ? 54 : -118})`}>
                <rect width="144" height="64" rx="14" fill="#ffffff" stroke={m.color} strokeWidth="2.5" />
                <text x="72" y="27" textAnchor="middle" fill={m.color} fontSize="15" fontWeight="900" fontFamily={FONT}>
                  {m.year}
                </text>
                <text x="72" y="50" textAnchor="middle" fill={C.ink} fontSize="13.5" fontWeight="800" fontFamily={FONT}>
                  {m.label}
                </text>
              </g>
            </g>
          );
        })}

        <text x="572" y="396" textAnchor="middle" fill={C.body} fontSize="18" fontWeight="800" fontFamily={FONT}>
          Kültürel tanımadan askerî, idari, ekonomik ve anayasal değişime doğru uzun bir süreç
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 25: Alanlara Göre Sınıflandırma ── */
export function Scene25ClassifyByField(props: PreviewSceneProps) {
  const pulse = easeOutCubic(cueProgress(props, 'Askerî', 0.1, 0.85, 1.2));
  const fields = [
    { name: 'Askerî', items: 'Nizam-ı Cedid • Asâkir-i Mansûre', x: 112, y: 158, color: C.navy, bg: C.navySoft },
    { name: 'İdari', items: 'Nüfus sayımı • Daimî elçilikler', x: 822, y: 158, color: C.blueDark, bg: C.blueSoft },
    { name: 'Ekonomik', items: 'İrad-ı Cedid • Yerli üretim', x: 84, y: 344, color: C.amberDark, bg: C.amberSoft },
    { name: 'Eğitim & Kültür', items: 'Matbaa • Harbiye • Tıbbiye • Gazete', x: 834, y: 344, color: C.violetDark, bg: C.violetSoft },
    { name: 'Hukuk & Siyaset', items: 'Tanzimat • Islahat • Kanun-i Esasi', x: 454, y: 498, color: C.roseDark, bg: C.roseSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yenilikleri Alanlarına Göre Sınıflandıralım">
      <HistoryBackdrop id="s25" accent={C.blueDark} secondary={C.navy} />
      <SceneTitle eyebrow="Bütüncül Bakış" title="Yenilikleri Alanlarına Göre Sınıflandıralım" accent={C.blueDark} />

      {/* Connecting lines to center */}
      {fields.map((f) => (
        <line
          key={`l-${f.name}`}
          x1="640"
          y1="336"
          x2={f.x + 186}
          y2={f.y + 56}
          stroke={f.color}
          strokeWidth="4"
          strokeDasharray="8 6"
          opacity={pulse > 0 ? 0.85 : 0.45}
        />
      ))}

      {/* Center Emblem */}
      <g transform="translate(640, 336)">
        <circle r="86" fill={C.navy} stroke={C.gold} strokeWidth="6" />
        <text y="-8" textAnchor="middle" fill="#fffbeb" fontSize="22" fontWeight="900" fontFamily={FONT}>OSMANLI</text>
        <text y="22" textAnchor="middle" fill="#fde68a" fontSize="18" fontWeight="800" fontFamily={FONT}>YENİLİKLERİ</text>
      </g>

      {fields.map((f) => (
        <g key={f.name} transform={`translate(${f.x}, ${f.y})`}>
          <ParchmentCard x={0} y={0} w={372} h={114} stroke={f.color} fill={f.bg} rx={20} />
          <PillBadge x={20} y={16} w={172} label={f.name.toUpperCase()} bg={f.color} />
          <text x="20" y="84" fill={C.ink} fontSize="16.5" fontWeight="800" fontFamily={FONT}>
            {f.items}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── SAHNE 26: Düşün ve Yorumla ── */
export function Scene26ThinkAndInterpret(props: PreviewSceneProps) {
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.65, 1);

  const options = [
    { label: 'Ekonomik rekabet', color: C.amberDark, bg: C.amberSoft },
    { label: 'Bilimsel gelişmeler', color: C.violetDark, bg: C.violetSoft },
    { label: 'Askerî değişim', color: C.navy, bg: C.navySoft },
    { label: 'Milliyetçilik', color: C.roseDark, bg: C.roseSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün ve Yorumla">
      <HistoryBackdrop id="s26" accent={C.amberDark} secondary={C.navy} />
      <SceneTitle eyebrow="Düşün ve Yorumla" title="En Etkili Gelişme Sence Hangisiydi?" accent={C.amberDark} />

      <g transform="translate(68, 138)">
        <ParchmentCard x={0} y={0} w={1144} h={108} stroke={C.navy} fill={C.card} rx={20} />
        <text x="572" y="48" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900" fontFamily={FONT}>
          Osmanlı Devleti’nin yenilik yapmak zorunda kalmasında
        </text>
        <text x="572" y="82" textAnchor="middle" fill={C.navy} fontSize="24" fontWeight="900" fontFamily={FONT}>
          en etkili gelişme hangisiydi?
        </text>
      </g>

      {options.map((opt, idx) => (
        <g key={opt.label} transform={`translate(${68 + idx * 292}, 276)`}>
          <ParchmentCard x={0} y={0} w={268} h={134} stroke={opt.color} fill={opt.bg} rx={20} />
          <circle cx="134" cy="48" r="22" fill={opt.color} />
          <text x="134" y="55" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily={FONT}>
            {idx + 1}
          </text>
          <text x="134" y="106" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900" fontFamily={FONT}>
            {opt.label}
          </text>
        </g>
      ))}

      <g transform="translate(68, 444)">
        {showAnswer ? (
          <g>
            <ParchmentCard x={0} y={0} w={1144} h={172} stroke={C.emeraldDark} fill={C.emeraldSoft} rx={22} />
            <PillBadge x={30} y={24} w={236} label="TARİHSEL YORUM" bg={C.emeraldDark} />
            <text x="30" y="96" fill={C.emeraldInk} fontSize="23" fontWeight="900" fontFamily={FONT}>
              Bu sorunun tek bir doğru cevabı yok!
            </text>
            <text x="30" y="136" fill={C.body} fontSize="18" fontWeight="700" fontFamily={FONT}>
              Ekonomik, askerî, bilimsel ve siyasi değişimler birbirini etkileyerek yenileşme ihtiyacını artırdı.
            </text>
          </g>
        ) : (
          <g>
            <ParchmentCard x={0} y={0} w={1144} h={118} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
            <text x="572" y="68" textAnchor="middle" fill={C.amberInk} fontSize="22" fontWeight="900" fontFamily={FONT}>
              5 saniye düşün — birden fazla etken birlikte rol oynamış olabilir mi?
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* ── SAHNE 27: Kapanış Özeti ve 3 Kontrol Sorusu ── */
export function Scene27ClosingQuiz(props: PreviewSceneProps) {
  const ans1 = hasReachedCue(props, 'Cevap: III. Selim', 0.36, 1);
  const ans2 = hasReachedCue(props, 'Cevap: Can', 0.56, 1);
  const ans3 = hasReachedCue(props, 'Cevap: Kanun-i Esasi', 0.78, 1);

  const questions = [
    {
      num: 1,
      q: 'Nizam-ı Cedid ordusu hangi padişah döneminde kuruldu?',
      a: '✓ III. Selim',
      revealed: ans1,
      color: C.navy,
      bg: C.navySoft,
    },
    {
      num: 2,
      q: '1839 Tanzimat Fermanı’nın temel amaçlarından biri nedir?',
      a: '✓ Can, mal, namus güvenliği ve hukuki düzenlemeler',
      revealed: ans2,
      color: C.emeraldDark,
      bg: C.emeraldSoft,
    },
    {
      num: 3,
      q: "Osmanlı Devleti'nin ilk anayasasının adı nedir?",
      a: '✓ Kanun-i Esasi',
      revealed: ans3,
      color: C.roseDark,
      bg: C.roseSoft,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kapanış Özeti ve Kontrol Soruları">
      <HistoryBackdrop id="s27" accent={C.navy} secondary={C.gold} />
      <SceneTitle eyebrow="Özet ve Kontrol" title="Öğrendiklerimizi Pekiştirelim" accent={C.navy} />

      {/* Compact summary strip */}
      <g transform="translate(68, 128)">
        <ParchmentCard x={0} y={0} w={1144} h={64} stroke={C.parchmentStroke} fill={C.parchment} rx={16} />
        <text x="572" y="40" textAnchor="middle" fill={C.navy} fontSize="18" fontWeight="900" fontFamily={FONT}>
          Dünya değişti  →  Yeni ihtiyaçlar doğdu  →  Askerî, ekonomik, eğitim, basın ve hukuk yenilikleri yapıldı
        </text>
      </g>

      {/* Three quiz cards */}
      {questions.map((item, idx) => (
        <g key={item.num} transform={`translate(68, ${214 + idx * 124})`}>
          <ParchmentCard x={0} y={0} w={1144} h={104} stroke={item.color} fill={item.revealed ? item.bg : C.card} rx={18} />
          <circle cx="52" cy="52" r="24" fill={item.color} />
          <text x="52" y="60" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900" fontFamily={FONT}>
            {item.num}
          </text>
          <text x="96" y="46" fill={C.ink} fontSize="21" fontWeight="900" fontFamily={FONT}>
            {item.q}
          </text>
          {item.revealed ? (
            <text x="96" y="80" fill={item.color} fontSize="19" fontWeight="900" fontFamily={FONT}>
              {item.a}
            </text>
          ) : (
            <text x="96" y="80" fill={C.muted} fontSize="16" fontWeight="700" fontFamily={FONT}>
              Düşünme süresi...
            </text>
          )}
        </g>
      ))}

      {/* Clean Ders Takip closing banner */}
      <g transform="translate(68, 594)">
        <rect width="1144" height="72" rx="18" fill={C.navy} />
        <text x="572" y="44" textAnchor="middle" fill="#fffbeb" fontSize="19" fontWeight="800" fontFamily={FONT}>
          Tarihte yenilikler, değişen şartlara verilen cevaplarla ortaya çıkar.  •  Ders Takip
        </text>
      </g>
    </svg>
  );
}
