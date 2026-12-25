'use client';

import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { FocusCard, focusWeight, GridBg, SceneHeader } from './shared';

/* Scene 1 — Yapay Zekâ Her İşi Yapabilir mi? */
export function V2Scene01HookIntro({ progress, thumbnail }: PreviewSceneProps) {
  const qIn = easeOutBack(segment(progress, 0.0, 0.25));
  const wave = Number((Math.sin(progress * Math.PI * 8) * 4).toFixed(2));
  const takeaways = [
    { id: 't1', title: 'Yapay zekâ araçlarını tanıma', fill: '#f0f9ff', stroke: '#0284c7', badge: '#0369a1', icon: '🔎', start: 0.48, end: 0.64 },
    { id: 't2', title: 'Amaca uygun araç seçme', fill: '#ecfdf5', stroke: '#10b981', badge: '#047857', icon: '🎯', start: 0.62, end: 0.78 },
    { id: 't3', title: 'Komut yazma ve değerlendirme', fill: '#f5f3ff', stroke: '#7c3aed', badge: '#5b21b6', icon: '✍️', start: 0.76, end: 0.90 },
    { id: 't4', title: 'Güvenli ve etik kullanım', fill: '#fffbeb', stroke: '#d97706', badge: '#b45309', icon: '🛡️', start: 0.88, end: 1.0 },
  ];

  const tasks = [
    { label: 'Hikâye Yazma', icon: '📖', x: 140, fill: '#f0f9ff', stroke: '#0284c7', start: 0.04, end: 0.2 },
    { label: 'Resim Çizme', icon: '🎨', x: 465, fill: '#f5f3ff', stroke: '#7c3aed', start: 0.14, end: 0.3 },
    { label: 'Dil Çevirisi', icon: '🌐', x: 790, fill: '#ecfdf5', stroke: '#10b981', start: 0.24, end: 0.42 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Her İşi Yapabilir mi?">
      <GridBg color="#0284c7" />
      <SceneHeader title="Yapay Zekâ Her İşi Yapabilir mi?" subtitle="Farklı görevler için özel yapay zekâ araçları" thumbnail={thumbnail} />

      {tasks.map((t) => {
        const active = focusWeight(progress, t.start, t.end);
        return (
          <FocusCard key={t.label} x={t.x} y={136} w={350} h={132} fill={t.fill} stroke={t.stroke} active={active}>
            <circle cx={t.x + 64} cy={202 + wave * 0.3} r="36" fill="#ffffff" stroke={t.stroke} strokeWidth="2.5" />
            <text x={t.x + 64} y={214 + wave * 0.3} textAnchor="middle" fontSize="34">{t.icon}</text>
            <text x={t.x + 118} y={196} fill="#0f172a" fontSize="22" fontWeight="800">{t.label}</text>
            <text x={t.x + 118} y={224} fill="#334155" fontSize="15" fontWeight="600">Farklı uzmanlık alanı</text>
          </FocusCard>
        );
      })}

      {/* Curiosity Question Banner */}
      <g transform={`translate(640, 344) scale(${0.94 + qIn * 0.06})`} textAnchor="middle">
        <rect x="-490" y="-42" width="980" height="84" rx="22" fill="#ffffff" fillOpacity="0.96" stroke="#0369a1" strokeWidth="3.5" />
        <text y="-6" fill="#0369a1" fontSize="15" fontWeight="800">MERAK SORUSU</text>
        <text y="24" fill="#0f172a" fontSize="25" fontWeight="800">
          Her yapay zekâ aracı aynı işleri yapabilir mi?
        </text>
      </g>

      {/* 4 Key Takeaways */}
      {takeaways.map((kt, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 130 : 665;
        const y = row === 0 ? 420 : 534;
        const active = focusWeight(progress, kt.start, kt.end);
        return (
          <FocusCard key={kt.id} x={x} y={y} w={485} h={94} rx={20} fill={kt.fill} stroke={kt.stroke} active={active}>
            <circle cx={x + 52} cy={y + 47} r="26" fill={kt.stroke} />
            <text x={x + 52} y={y + 56} textAnchor="middle" fontSize="22">{kt.icon}</text>
            <text x={x + 98} y={y + 38} fill={kt.badge} fontSize="14" fontWeight="800">KAZANIM {idx + 1}</text>
            <text x={x + 98} y={y + 66} fill="#0f172a" fontSize="21" fontWeight="800">{kt.title}</text>
          </FocusCard>
        );
      })}
    </svg>
  );
}

/* Scene 2 — Yapay Zekâ Araçları Nedir? */
export function V2Scene02WhatAreTools({ progress, thumbnail }: PreviewSceneProps) {
  const cards = [
    { id: 'text', label: 'Metin üretimi', role: 'Yazı ve özet oluşturma', icon: '📝', x: 110, y: 150, fill: '#eff6ff', stroke: '#2563eb', badge: '#1e40af', start: 0.14, end: 0.34 },
    { id: 'visual', label: 'Görsel üretimi', role: 'Tarife göre resim oluşturma', icon: '🖼️', x: 660, y: 150, fill: '#f5f3ff', stroke: '#7c3aed', badge: '#5b21b6', start: 0.30, end: 0.50 },
    { id: 'audio', label: 'Seslendirme', role: 'Metni sese dönüştürme', icon: '🔊', x: 110, y: 332, fill: '#ecfdf5', stroke: '#10b981', badge: '#047857', start: 0.46, end: 0.66 },
    { id: 'data', label: 'Veri analizi', role: 'Sayısal verileri inceleme', icon: '📊', x: 660, y: 332, fill: '#fffbeb', stroke: '#d97706', badge: '#b45309', start: 0.62, end: 0.82 },
  ];
  const devActive = focusWeight(progress, 0.78, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Araçları Nedir?">
      <GridBg color="#2563eb" />
      <SceneHeader title="Yapay Zekâ Araçları Nedir?" subtitle="Belirli görevler için geliştirilmiş dijital uygulamalar" accent="#1d4ed8" thumbnail={thumbnail} />

      {cards.map((c) => {
        const active = focusWeight(progress, c.start, c.end);
        return (
          <FocusCard key={c.id} x={c.x} y={c.y} w={510} h={148} fill={c.fill} stroke={c.stroke} active={active}>
            <rect x={c.x + 26} y={c.y + 30} width="88" height="88" rx="20" fill="#ffffff" stroke={c.stroke} strokeWidth="2.5" />
            <text x={c.x + 70} y={c.y + 86} textAnchor="middle" fontSize="42">{c.icon}</text>
            <text x={c.x + 136} y={c.y + 66} fill={c.badge} fontSize="24" fontWeight="800">{c.label}</text>
            <text x={c.x + 136} y={c.y + 100} fill="#334155" fontSize="18" fontWeight="600">{c.role}</text>
          </FocusCard>
        );
      })}

      <FocusCard x={160} y={508} w={960} h={120} rx={24} fill="#f8fafc" stroke="#0369a1" active={devActive}>
        <text x="640" y="546" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800">
          KULLANIM ORTAMI & İLKE
        </text>
        <text x="640" y="578" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">
          💻 Bilgisayar  •  📱 Telefon  •  📲 Tablet — Her araç kendi görevinde uzmandır
        </text>
        <text x="640" y="608" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="600">
          Tek bir araç her işi tek başına yapmaz; ihtiyaca göre özel uygulamalar seçilir.
        </text>
      </FocusCard>
    </svg>
  );
}

/* Scene 3 — Teknoloji ile Araç Arasındaki Fark */
export function V2Scene03TechVsTool({ progress, thumbnail }: PreviewSceneProps) {
  const techActive = focusWeight(progress, 0.14, 0.50);
  const toolActive = focusWeight(progress, 0.48, 0.94);
  const flowPulse = (progress * 2.5) % 1;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Teknoloji ile Araç Arasındaki Fark">
      <GridBg color="#0284c7" />
      <SceneHeader title="Teknoloji ile Araç Arasındaki Fark" subtitle="Temel altyapı ve çalışan uygulama benzetmesi" thumbnail={thumbnail} />

      {/* Left: Conceptual layers */}
      <FocusCard x={90} y={144} w={540} h={184} fill="#f0f9ff" stroke="#0284c7" active={techActive}>
        <rect x="118" y="168" width="164" height="32" rx="16" fill="#0284c7" />
        <text x="200" y="190" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">TEMEL ALTYAPI</text>
        <text x="118" y="238" fill="#0f172a" fontSize="28" fontWeight="800">Yapay Zekâ Teknolojisi</text>
        <text x="118" y="274" fill="#334155" fontSize="18" fontWeight="600">Uygulamaların çalışmasını sağlayan temel altyapı</text>
      </FocusCard>

      {/* Connector */}
      <g>
        <line x1="360" y1="328" x2="360" y2="434" stroke="#0284c7" strokeWidth="5" strokeDasharray="10 8" />
        <circle cx="360" cy={338 + flowPulse * 88} r="9" fill="#0284c7" />
        <rect x="208" y="364" width="304" height="36" rx="18" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
        <text x="360" y="388" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800">
          Altyapı uygulamanın çalışmasını sağlar
        </text>
      </g>

      <FocusCard x={90} y={436} w={540} h={184} fill="#ecfdf5" stroke="#10b981" active={toolActive}>
        <rect x="118" y="460" width="164" height="32" rx="16" fill="#059669" />
        <text x="200" y="482" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">GÖREV UYGULAMASI</text>
        <text x="118" y="530" fill="#0f172a" fontSize="28" fontWeight="800">Yapay Zekâ Aracı</text>
        <text x="118" y="566" fill="#334155" fontSize="18" fontWeight="600">Altyapıyı kullanarak belirli bir görevi yapar</text>
      </FocusCard>

      {/* Right: Electricity Analogy */}
      <FocusCard x={680} y={144} w={510} h={476} fill="#fffbeb" stroke="#d97706" active={Math.max(techActive, toolActive) * 0.7}>
        <text x="935" y="190" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800">
          GÜNLÜK YAŞAM BENZETMESİ
        </text>
        <rect x="720" y="218" width="430" height="148" rx="20" fill="#ffffff" stroke="#f59e0b" strokeWidth={2.5 + techActive * 2} />
        <text x="772" y="304" fontSize="48">⚡</text>
        <text x="840" y="274" fill="#b45309" fontSize="22" fontWeight="800">Elektrik Altyapısı</text>
        <text x="840" y="308" fill="#334155" fontSize="17" fontWeight="600">Görünmeyen temel enerji = Teknoloji</text>

        <text x="935" y="408" textAnchor="middle" fill="#b45309" fontSize="28" fontWeight="900">↓</text>

        <rect x="720" y="428" width="430" height="154" rx="20" fill="#ffffff" stroke="#10b981" strokeWidth={2.5 + toolActive * 2} />
        <text x="772" y="518" fontSize="48">🧹</text>
        <text x="840" y="486" fill="#047857" fontSize="22" fontWeight="800">Elektrikli Süpürge</text>
        <text x="840" y="520" fill="#334155" fontSize="17" fontWeight="600">Elektrikle iş yapan cihaz = Araç</text>
      </FocusCard>
    </svg>
  );
}

/* Scene 4 — Yapay Zekânın Gelişiminde Öncü İsimler */
export function V2Scene04Pioneers({ progress, thumbnail }: PreviewSceneProps) {
  const pioneers = [
    {
      id: 'turing',
      year: '1950',
      name: 'Alan Turing',
      title: 'Taklit Oyunu Fikri',
      desc: 'Makinelerin düşünüp düşünemeyeceği sorusunu gündeme getirdi.',
      icon: '🧠',
      x: 80,
      fill: '#f5f3ff',
      stroke: '#7c3aed',
      badge: '#5b21b6',
      start: 0.12,
      end: 0.42,
    },
    {
      id: 'mccarthy',
      year: '1956',
      name: 'John McCarthy',
      title: 'Dartmouth Konferansı',
      desc: 'Yapay zekâ terimini ilk kez kullanan öncü bilim insanıdır.',
      icon: '💬',
      x: 465,
      fill: '#f0f9ff',
      stroke: '#0284c7',
      badge: '#0369a1',
      start: 0.40,
      end: 0.72,
    },
    {
      id: 'feifei',
      year: '2009+',
      name: 'Fei-Fei Li',
      title: 'ImageNet Veri Kümesi',
      desc: 'Bilgisayarların görüntüleri tanımasının gelişmesine katkı sağladı.',
      icon: '👁️',
      x: 850,
      fill: '#ecfdf5',
      stroke: '#10b981',
      badge: '#047857',
      start: 0.70,
      end: 1.0,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekânın Gelişiminde Öncü İsimler">
      <GridBg color="#7c3aed" />
      <SceneHeader title="Yapay Zekânın Gelişiminde Öncü İsimler" subtitle="Bilimsel çalışmalarla şekillenen tarih" accent="#6d28d9" thumbnail={thumbnail} />

      {/* Timeline axis */}
      <line x1="160" y1="184" x2="1120" y2="184" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />

      {pioneers.map((p) => {
        const active = focusWeight(progress, p.start, p.end);
        return (
          <g key={p.id}>
            <circle cx={p.x + 175} cy="184" r={16 + active * 4} fill={p.stroke} stroke="#ffffff" strokeWidth="4" />
            <FocusCard x={p.x} y={224} w={350} h={404} rx={26} fill={p.fill} stroke={p.stroke} active={active}>
              <rect x={p.x + 115} y={258} width="120" height="36" rx="18" fill={p.stroke} />
              <text x={p.x + 175} y={282} textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">{p.year}</text>

              <circle cx={p.x + 175} cy={368} r="54" fill="#ffffff" stroke={p.stroke} strokeWidth="3" />
              <text x={p.x + 175} y={384} textAnchor="middle" fontSize="48">{p.icon}</text>

              <text x={p.x + 175} y={462} textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="800">{p.name}</text>
              <text x={p.x + 175} y={496} textAnchor="middle" fill={p.badge} fontSize="17" fontWeight="800">{p.title}</text>

              <foreignObject x={p.x + 24} y={514} width="302" height="106">
                <div style={{ fontSize: '16px', lineHeight: 1.45, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                  {p.desc}
                </div>
              </foreignObject>
            </FocusCard>
          </g>
        );
      })}
    </svg>
  );
}

/* Scene 5 — Yapay Zekâ Araçlarının Türleri */
export function V2Scene05ToolTypes({ progress, thumbnail }: PreviewSceneProps) {
  const tools = [
    { label: 'Sesli asistan', desc: 'Konuşma komutlarını anlama', icon: '🎙️', fill: '#f0f9ff', stroke: '#0284c7', start: 0.08, end: 0.21 },
    { label: 'Öneri sistemi', desc: 'İlgiye göre içerik önerme', icon: '⭐', fill: '#fffbeb', stroke: '#d97706', start: 0.19, end: 0.32 },
    { label: 'Metin üretici', desc: 'Yazı ve özet hazırlama', icon: '📝', fill: '#eff6ff', stroke: '#2563eb', start: 0.30, end: 0.43 },
    { label: 'Görsel üretici', desc: 'Tarife göre resim oluşturma', icon: '🎨', fill: '#f5f3ff', stroke: '#7c3aed', start: 0.41, end: 0.54 },
    { label: 'Çeviri aracı', desc: 'Diller arasında aktarım', icon: '🌐', fill: '#ecfdf5', stroke: '#10b981', start: 0.52, end: 0.65 },
    { label: 'Seslendirme aracı', desc: 'Metni sese dönüştürme', icon: '🔊', fill: '#fdf2f8', stroke: '#db2777', start: 0.63, end: 0.76 },
    { label: 'Müzik aracı', desc: 'Melodi taslağı hazırlama', icon: '🎵', fill: '#f5f3ff', stroke: '#6d28d9', start: 0.74, end: 0.88 },
    { label: 'Veri analizi aracı', desc: 'Sayısal verileri inceleme', icon: '📈', fill: '#ecfeff', stroke: '#0891b2', start: 0.86, end: 1.0 },
  ];

  const itemsWithPos = tools.map((t, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 68 + col * 292;
    const y = 144 + row * 268;
    const active = focusWeight(progress, t.start, t.end);
    return { ...t, x, y, active };
  });

  const sorted = [...itemsWithPos].sort((a, b) => a.active - b.active);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Araçlarının Türleri">
      <GridBg color="#0284c7" />
      <SceneHeader title="Yapay Zekâ Araçlarının Türleri" subtitle="Görevlerine göre 8 temel araç kategorisi" thumbnail={thumbnail} />

      {sorted.map((t) => (
        <FocusCard key={t.label} x={t.x} y={t.y} w={268} h={236} rx={22} fill={t.fill} stroke={t.stroke} active={t.active}>
          <circle cx={t.x + 134} cy={t.y + 74} r="42" fill="#ffffff" stroke={t.stroke} strokeWidth="2.5" />
          <text x={t.x + 134} y={t.y + 90} textAnchor="middle" fontSize="40">{t.icon}</text>
          <text x={t.x + 134} y={t.y + 152} textAnchor="middle" fill="#0f172a" fontSize="21" fontWeight="800">{t.label}</text>
          <foreignObject x={t.x + 18} y={t.y + 164} width="232" height="60">
            <div style={{ fontSize: '15px', lineHeight: 1.35, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
              {t.desc}
            </div>
          </foreignObject>
        </FocusCard>
      ))}
    </svg>
  );
}

/* Scene 6 — İhtiyaca Uygun Aracı Seçmek */
export function V2Scene06ToolSelection({ progress, thumbnail }: PreviewSceneProps) {
  const needActive = focusWeight(progress, 0.06, 0.28);
  const textActive = focusWeight(progress, 0.24, 0.44);
  const visualActive = focusWeight(progress, 0.42, 0.62);
  const criteriaActive = focusWeight(progress, 0.60, 1.0);
  const popFade = easeOutCubic(segment(progress, 0.80, 0.96));

  const criteria = ['Kullanım Kolaylığı', 'Hız', 'Doğruluk', 'Dil Desteği', 'Yaş Sınırı', 'Veri Saklama'];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İhtiyaca Uygun Aracı Seçmek">
      <GridBg color="#059669" />
      <SceneHeader title="İhtiyaca Uygun Aracı Seçmek" subtitle="Önce amacı belirle, sonra ölçütlere göre seç" accent="#047857" thumbnail={thumbnail} />

      {/* Top step: İhtiyacı belirle */}
      <FocusCard x={390} y={128} w={500} h={92} rx={20} fill="#ecfdf5" stroke="#10b981" active={needActive}>
        <text x="640" y="164" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800">1. ADIM</text>
        <text x="640" y="196" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">
          İhtiyacı Belirle: Ne yapmak istiyorsun?
        </text>
      </FocusCard>

      {/* Branch lines */}
      <path d="M520 220 L340 264" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
      <path d="M760 220 L940 264" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />

      {/* Left: Metin üretici */}
      <FocusCard x={110} y={264} w={490} h={134} rx={22} fill="#eff6ff" stroke="#2563eb" active={textActive}>
        <text x="144" y="310" fontSize="38">📝</text>
        <text x="204" y="308" fill="#1e40af" fontSize="23" fontWeight="800">Metin Üretici</text>
        <text x="204" y="340" fill="#0f172a" fontSize="17" fontWeight="700">Güneş Sistemi hakkında bilgi edinme</text>
        <text x="204" y="368" fill="#475569" fontSize="15" fontWeight="600">Amaç: Araştırma ve özet okuma</text>
      </FocusCard>

      {/* Right: Görsel üretici */}
      <FocusCard x={680} y={264} w={490} h={134} rx={22} fill="#f5f3ff" stroke="#7c3aed" active={visualActive}>
        <text x="714" y="310" fontSize="38">🎨</text>
        <text x="774" y="308" fill="#5b21b6" fontSize="23" fontWeight="800">Görsel Üretici</text>
        <text x="774" y="340" fill="#0f172a" fontSize="17" fontWeight="700">Güneş Sistemi afişi tasarlama</text>
        <text x="774" y="368" fill="#475569" fontSize="15" fontWeight="600">Amaç: Dikkat çekici görsel üretme</text>
      </FocusCard>

      {/* Bottom: 6 Selection Criteria */}
      <FocusCard x={90} y={420} w={1100} h={210} rx={24} fill="#f8fafc" stroke="#0369a1" active={criteriaActive}>
        <text x="640" y="454" textAnchor="middle" fill="#0369a1" fontSize="19" fontWeight="800">
          SEÇİM ÖLÇÜTLERİ
        </text>
        {criteria.map((cr, idx) => {
          const cx = 128 + (idx % 3) * 348;
          const cy = idx < 3 ? 474 : 526;
          return (
            <g key={cr}>
              <rect x={cx} y={cy} width="320" height="42" rx="12" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
              <text x={cx + 160} y={cy + 27} textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="700">
                ✓ {cr}
              </text>
            </g>
          );
        })}
        <rect x="250" y="580" width="780" height="36" rx="18" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" opacity={0.85 + popFade * 0.15} />
        <text x="640" y="604" textAnchor="middle" fill="#b91c1c" fontSize="16" fontWeight="800">
          ⚠ Bir aracın popüler olması, onu seçmek için tek başına yeterli değildir!
        </text>
      </FocusCard>
    </svg>
  );
}
