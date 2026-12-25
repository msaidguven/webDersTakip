'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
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
  WaxSeal,
  r2,
} from './shared';

/* ── SAHNE 16: Vaka-yı Hayriye (1826) ── */
export function Scene16VakayiHayriye(props: PreviewSceneProps) {
  const shiftP = easeInOutCubic(cueProgress(props, 'Asâkir-i Mansûre', 0.45, 0.9, 1.0));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="1826 Vaka-yı Hayriye">
      <HistoryBackdrop id="s16" accent={C.navy} secondary={C.emeraldDark} />
      <SceneTitle eyebrow="II. Mahmud Dönemi • 1826" title="Vaka-yı Hayriye: Yeni Askerî Düzene Geçiş" accent={C.navy} />

      {/* Non-violent symbolic transition */}
      <g transform="translate(68, 154)">
        <ParchmentCard x={0} y={0} w={480} h={350} stroke={C.border} fill="#f1f5f9" rx={22} />
        <PillBadge x={24} y={24} w={196} label="KALDIRILAN OCAK" bg="#64748b" />
        <text x="240" y="156" textAnchor="middle" fill="#334155" fontSize="30" fontWeight="900" fontFamily={FONT}>
          Yeniçeri Ocağı
        </text>
        <text x="240" y="200" textAnchor="middle" fill={C.body} fontSize="17" fontWeight="700" fontFamily={FONT}>
          1826 yılında kaldırıldı.
        </text>
        <rect x="90" y="246" width="300" height="54" rx="14" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
        <text x="240" y="280" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="900" fontFamily={FONT}>
          Vaka-yı Hayriye
        </text>
      </g>

      <g transform={`translate(${r2(582 + shiftP * 14)}, 306)`}>
        <circle r="38" fill={C.navy} stroke={C.gold} strokeWidth="3" />
        <text x="0" y="10" textAnchor="middle" fill="#fffbeb" fontSize="30" fontWeight="900" fontFamily={FONT}>→</text>
      </g>

      <g transform="translate(672, 154)">
        <ParchmentCard x={0} y={0} w={540} h={350} stroke={C.navy} fill={C.navySoft} rx={22} />
        <PillBadge x={24} y={24} w={218} label="YENİ DÜZENLİ ORDU" bg={C.navy} />
        <text x="270" y="142" textAnchor="middle" fill={C.navy} fontSize="26" fontWeight="900" fontFamily={FONT}>
          Asâkir-i Mansûre-i
        </text>
        <text x="270" y="178" textAnchor="middle" fill={C.navy} fontSize="26" fontWeight="900" fontFamily={FONT}>
          Muhammediyye
        </text>
        {/* Aligned symbolic shield badges */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${126 + i * 96}, 260)`}>
            <rect x="-24" y="-28" width="48" height="56" rx="12" fill={C.blueDark} stroke="#ffffff" strokeWidth="2.5" />
            <circle r="8" fill={C.gold} />
          </g>
        ))}
      </g>

      <g transform="translate(68, 538)">
        <ParchmentCard x={0} y={0} w={1144} h={84} stroke={C.gold} fill={C.parchment} rx={18} />
        <text x="572" y="50" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900" fontFamily={FONT}>
          1826 • Modern askerî yeniliklerin önündeki önemli engel kaldırıldı.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 17: İlk Nüfus Sayımı ── */
export function Scene17Census(props: PreviewSceneProps) {
  const rowP = cueProgress(props, 'erkek nüfus', 0.35, 0.85, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İlk Nüfus Sayımı">
      <HistoryBackdrop id="s17" accent={C.amberDark} secondary={C.navy} />
      <SceneTitle eyebrow="II. Mahmud • İdari Yenilik" title="İlk Nüfus Sayımı: Devlet Kaynağını Tanıyor" accent={C.amberDark} />

      {/* Ledger book */}
      <g transform="translate(68, 148)">
        <ParchmentCard x={0} y={0} w={612} h={426} stroke={C.parchmentStroke} fill={C.parchment} rx={22} />
        <PillBadge x={26} y={24} w={236} label="NÜFUS KAYIT DEFTERİ" bg={C.navy} />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r} transform={`translate(34, ${90 + r * 58})`}>
            <rect width="544" height="44" rx="10" fill="#ffffff" stroke="#d6c5a3" strokeWidth="1.8" />
            <circle cx="28" cy="22" r="10" fill={r <= Math.floor(rowP * 4) ? C.amberDark : '#cbd5e1'} />
            <rect x="54" y="15" width="220" height="14" rx="7" fill="#cbd5e1" />
            <rect x="410" y="12" width="110" height="20" rx="10" fill={C.navySoft} />
            <text x="465" y="27" textAnchor="middle" fill={C.navy} fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              Erkek Kayıt
            </text>
          </g>
        ))}
      </g>

      {/* Purposes */}
      <g transform="translate(716, 148)">
        <ParchmentCard x={0} y={0} w={496} h={198} stroke={C.blueDark} fill={C.blueSoft} rx={22} />
        <text x="28" y="54" fill={C.blueDark} fontSize="24" fontWeight="900" fontFamily={FONT}>1. Askerlik Yükümlülüğü</text>
        <text x="28" y="96" fill={C.body} fontSize="17" fontWeight="700" fontFamily={FONT}>
          Ordunun insan kaynağını belirlemek için
        </text>
        <text x="28" y="122" fill={C.body} fontSize="17" fontWeight="700" fontFamily={FONT}>
          erkek nüfus kayıt altına alındı.
        </text>

        <g transform="translate(0, 228)">
          <ParchmentCard x={0} y={0} w={496} h={198} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
          <text x="28" y="54" fill={C.amberDark} fontSize="24" fontWeight="900" fontFamily={FONT}>2. Vergi Düzenlemesi</text>
          <text x="28" y="96" fill={C.body} fontSize="17" fontWeight="700" fontFamily={FONT}>
            Bu sayım bütün nüfusu kapsamıyordu;
          </text>
          <text x="28" y="122" fill={C.amberInk} fontSize="17" fontWeight="800" fontFamily={FONT}>
            Erkek nüfus – Askerlik ve vergi amaçlıydı.
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ── SAHNE 18: Posta ve Karantina ── */
export function Scene18PostAndQuarantine(props: PreviewSceneProps) {
  const mailX = lerp(90, 440, (props.progress * 2.2) % 1);
  const ringR = Number((54 + Math.sin(props.progress * Math.PI * 6) * 8).toFixed(2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Posta ve Karantina">
      <HistoryBackdrop id="s18" accent={C.blueDark} secondary={C.emeraldDark} />
      <SceneTitle eyebrow="II. Mahmud • Haberleşme ve Sağlık" title="Posta Teşkilatı ve Karantina Uygulamaları" accent={C.blueDark} />

      {/* Post */}
      <g transform="translate(68, 148)">
        <ParchmentCard x={0} y={0} w={544} h={426} stroke={C.blueDark} fill={C.blueSoft} rx={24} />
        <PillBadge x={26} y={24} w={196} label="POSTA TEŞKİLATI" bg={C.blueDark} />
        <line x1="76" y1="208" x2="468" y2="208" stroke={C.navy} strokeWidth="5" strokeDasharray="10 8" />
        <circle cx="76" cy="208" r="16" fill={C.navy} />
        <circle cx="468" cy="208" r="16" fill={C.emeraldDark} />
        {/* Moving envelope */}
        <g transform={`translate(${r2(mailX)}, 182)`}>
          <rect x="-28" y="-18" width="56" height="36" rx="6" fill="#fffbeb" stroke={C.amberDark} strokeWidth="2.5" />
          <path d="M -26 -16 L 0 4 L 26 -16" fill="none" stroke={C.amberDark} strokeWidth="2.5" />
        </g>
        <text x="272" y="308" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          Düzenli Haberleşme Ağı
        </text>
        <text x="272" y="346" textAnchor="middle" fill={C.body} fontSize="16" fontWeight="700" fontFamily={FONT}>
          Günümüz karşılığı: PTT ve kargo hizmeti
        </text>
      </g>

      {/* Quarantine */}
      <g transform="translate(668, 148)">
        <ParchmentCard x={0} y={0} w={544} h={426} stroke={C.emeraldDark} fill={C.emeraldSoft} rx={24} />
        <PillBadge x={26} y={24} w={196} label="KARANTİNA" bg={C.emeraldDark} />
        <g transform="translate(272, 200)">
          <circle r={r2(ringR)} fill="none" stroke={C.emeraldDark} strokeWidth="4" strokeDasharray="10 6" />
          <circle r="38" fill="#ffffff" stroke={C.emeraldDark} strokeWidth="3" />
          <path d="M -12 0 H 12 M 0 -12 V 12" stroke={C.emeraldDark} strokeWidth="6" strokeLinecap="round" />
        </g>
        <text x="272" y="308" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          Salgın Hastalıkları Önleme
        </text>
        <text x="272" y="346" textAnchor="middle" fill={C.body} fontSize="16" fontWeight="700" fontFamily={FONT}>
          Günümüz karşılığı: Halk sağlığı tedbirleri
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 19: Eğitim ve Basın ── */
export function Scene19EducationAndPress(props: PreviewSceneProps) {
  const slideP = easeOutCubic(cueProgress(props, 'Takvim-i Vekâyi', 0.08, 0.55, 0.9));

  const items = [
    { title: 'Takvim-i Vekâyi', sub: 'İlk resmî gazete', desc: 'Devletin resmî duyurularını halka ulaştırdı.', color: C.navy, bg: C.parchment },
    { title: 'Mekteb-i Harbiye', sub: 'Modern askerî okul', desc: 'Yeni ordu için bilgili subaylar yetiştirdi.', color: C.blueDark, bg: C.blueSoft },
    { title: 'Mekteb-i Tıbbiye', sub: 'Modern tıp okulu', desc: 'Ordu ve toplum için hekimler yetiştirdi.', color: C.emeraldDark, bg: C.emeraldSoft },
    { title: 'Zorunlu İlköğretim', sub: "İstanbul'da başlatıldı", desc: 'Temel eğitimin yaygınlaşmasına zemin hazırladı.', color: C.violetDark, bg: C.violetSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Eğitim ve Basın">
      <HistoryBackdrop id="s19" accent={C.violetDark} secondary={C.navy} />
      <SceneTitle eyebrow="II. Mahmud • Eğitim ve Basın" title="İlk Resmî Gazete ve Modern Okullar" accent={C.violetDark} />

      {items.map((it, idx) => {
        const x = 68 + (idx % 2) * 592;
        const y = 144 + Math.floor(idx / 2) * 236;
        const dy = idx === 0 ? (1 - slideP) * 14 : 0;
        return (
          <g key={it.title} transform={`translate(${x}, ${r2(y + dy)})`}>
            <ParchmentCard x={0} y={0} w={552} h={206} stroke={it.color} fill={it.bg} rx={22} />
            <PillBadge x={26} y={24} w={218} label={it.sub.toUpperCase()} bg={it.color} />
            <text x="26" y="106" fill={C.ink} fontSize="28" fontWeight="900" fontFamily={FONT}>
              {it.title}
            </text>
            <text x="26" y="148" fill={C.body} fontSize="18" fontWeight="700" fontFamily={FONT}>
              {it.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── SAHNE 20: Tanzimat Fermanı (1839) ── */
export function Scene20TanzimatEdict(props: PreviewSceneProps) {
  const scrollP = easeOutCubic(cueProgress(props, 'Tanzimat Fermanı', 0.05, 0.5, 1.0));
  const scaleTilt = lerp(8, 0, easeInOutCubic(cueProgress(props, 'hukuk', 0.45, 0.9, 0.8)));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="1839 Tanzimat Fermanı">
      <HistoryBackdrop id="s20" accent={C.navy} secondary={C.gold} />
      <SceneTitle eyebrow="1839 • Sultan Abdülmecid Dönemi" title="Tanzimat Fermanı: Hukuk ve Güvenlik" accent={C.navy} />

      {/* Left: Unrolling scroll */}
      <g transform="translate(68, 140)">
        <ParchmentCard x={0} y={0} w={580} h={444} stroke={C.parchmentStroke} fill={C.parchment} rx={22} />
        <rect x="0" y="0" width="580" height="28" rx="14" fill="#8b5e34" />
        <rect x="0" y={r2(lerp(180, 416, Math.max(0.25, scrollP)))} width="580" height="28" rx="14" fill="#8b5e34" />
        <text x="290" y="88" textAnchor="middle" fill={C.navy} fontSize="30" fontWeight="900" fontFamily={FONT}>
          TANZİMAT FERMANI
        </text>
        <text x="290" y="122" textAnchor="middle" fill={C.amberDark} fontSize="19" fontWeight="800" fontFamily={FONT}>
          1839 • Gülhane Hatt-ı Hümâyunu
        </text>

        {['Can Güvenliği', 'Mal ve Namus Güvenliği', 'Adil Vergi Düzeni'].map((p, idx) => (
          <g key={p} transform={`translate(56, ${160 + idx * 66})`}>
            <rect width="468" height="48" rx="14" fill="#ffffff" stroke={C.navy} strokeWidth="2" />
            <text x="234" y="31" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="800" fontFamily={FONT}>
              ✓  {p}
            </text>
          </g>
        ))}
        <WaxSeal x={506} y={376} label="1839" color={C.roseDark} />
      </g>

      {/* Right: Law balance scale */}
      <g transform="translate(686, 140)">
        <ParchmentCard x={0} y={0} w={526} h={444} stroke={C.navy} fill={C.card} rx={22} />
        <g transform="translate(263, 210)">
          <rect x="-10" y="-82" width="20" height="154" rx="6" fill={C.navy} />
          <rect x="-80" y="64" width="160" height="18" rx="9" fill={C.navy} />
          <g transform={`translate(0, -68) rotate(${r2(scaleTilt)})`}>
            <rect x="-150" y="-6" width="300" height="12" rx="6" fill={C.gold} />
            <circle cx="-130" cy="40" r="32" fill={C.navySoft} stroke={C.navy} strokeWidth="2.5" />
            <text x="-130" y="45" textAnchor="middle" fill={C.navy} fontSize="12" fontWeight="900" fontFamily={FONT}>YETKİ</text>
            <circle cx="130" cy="40" r="32" fill={C.emeraldSoft} stroke={C.emeraldDark} strokeWidth="2.5" />
            <text x="130" y="45" textAnchor="middle" fill={C.emeraldDark} fontSize="12" fontWeight="900" fontFamily={FONT}>KANUN</text>
          </g>
        </g>
        <text x="263" y="352" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900" fontFamily={FONT}>
          Hukukun Üstünlüğü İlkesi Güçlendi
        </text>
        <text x="263" y="388" textAnchor="middle" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
          Padişahın yetkileri tümüyle kaldırılmadı;
        </text>
        <text x="263" y="410" textAnchor="middle" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
          kanun kuralları çerçevesinde kullanılması hedeflendi.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 21: Islahat Fermanı (1856) ── */
export function Scene21IslahatEdict(props: PreviewSceneProps) {
  const compareP = cueProgress(props, 'Tanzimat ve Islahat', 0.45, 0.9, 0.8);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="1856 Islahat Fermanı">
      <HistoryBackdrop id="s21" accent={C.emeraldDark} secondary={C.navy} />
      <SceneTitle eyebrow="1856 • Toplumsal ve Hukuki Düzenleme" title="Islahat Fermanı ve Tanzimat ile Farkı" accent={C.emeraldDark} />

      <g transform="translate(68, 148)">
        <ParchmentCard x={0} y={0} w={544} h={310} stroke={C.navy} fill={C.navySoft} rx={22} />
        <PillBadge x={26} y={24} w={184} label="1839 • TANZİMAT" bg={C.navy} />
        <text x="26" y="106" fill={C.ink} fontSize="26" fontWeight="900" fontFamily={FONT}>
          Bütün Vatandaşlar
        </text>
        <text x="26" y="148" fill={C.body} fontSize="18" fontWeight="700" fontFamily={FONT}>
          Can, mal ve namus güvenliği ile
        </text>
        <text x="26" y="178" fill={C.body} fontSize="18" fontWeight="700" fontFamily={FONT}>
          adil vergi düzenini kapsadı.
        </text>
      </g>

      <g transform="translate(668, 148)">
        <ParchmentCard x={0} y={0} w={544} h={310} stroke={C.emeraldDark} fill={C.emeraldSoft} rx={22} />
        <PillBadge x={26} y={24} w={184} label="1856 • ISLAHAT" bg={C.emeraldDark} />
        <text x="26" y="106" fill={C.ink} fontSize="26" fontWeight="900" fontFamily={FONT}>
          Gayrimüslimlere Ek Haklar
        </text>
        <text x="26" y="148" fill={C.body} fontSize="18" fontWeight="700" fontFamily={FONT}>
          • Devlet memuru olabilme imkânı
        </text>
        <text x="26" y="182" fill={C.body} fontSize="18" fontWeight="700" fontFamily={FONT}>
          • Kendi okullarını açabilme hakkı
        </text>
        <WaxSeal x={474} y={240} label="1856" color={C.emeraldDark} />
      </g>

      <g transform="translate(68, 496)">
        <ParchmentCard x={0} y={0} w={1144} h={104} stroke={compareP > 0 ? C.emeraldDark : C.navy} fill={C.card} rx={20} />
        <text x="572" y="60" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900" fontFamily={FONT}>
          Tanzimat → Bütün vatandaşlar  |  Islahat → Gayrimüslimlere ek haklar
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 22: Kanun-i Esasi (1876) ve Meclis-i Mebusan ── */
export function Scene22Constitution(props: PreviewSceneProps) {
  const activeSeatCount = Math.max(1, Math.min(9, Math.floor(cueProgress(props, 'Meclis-i Mebusan', 0.25, 0.85, 1.4) * 9) + 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="1876 Kanun-i Esasi ve Meşrutiyet">
      <HistoryBackdrop id="s22" accent={C.roseDark} secondary={C.navy} />
      <SceneTitle eyebrow="1876 • İlk Anayasa ve Meşrutiyet" title="Kanun-i Esasi ve Meclis-i Mebusan" accent={C.roseDark} />

      {/* Left: Constitution document */}
      <g transform="translate(68, 144)">
        <ParchmentCard x={0} y={0} w={420} h={434} stroke={C.roseDark} fill={C.parchment} rx={22} />
        <PillBadge x={26} y={24} w={172} label="1876 • İLK ANAYASA" bg={C.roseDark} />
        <text x="210" y="138" textAnchor="middle" fill={C.navy} fontSize="34" fontWeight="900" fontFamily={FONT}>
          Kanun-i Esasi
        </text>
        <text x="210" y="182" textAnchor="middle" fill={C.body} fontSize="17" fontWeight="700" fontFamily={FONT}>
          Meşrutiyet yönetimine geçildi.
        </text>
        <rect x="34" y="232" width="352" height="114" rx="16" fill="#ffffff" stroke={C.navy} strokeWidth="2" />
        <text x="210" y="274" textAnchor="middle" fill={C.navy} fontSize="18" fontWeight="900" fontFamily={FONT}>
          Padişah + Anayasa + Meclis
        </text>
        <text x="210" y="308" textAnchor="middle" fill={C.body} fontSize="14" fontWeight="700" fontFamily={FONT}>
          (Bugünkü anlamda tam eşit ve doğrudan
        </text>
        <text x="210" y="328" textAnchor="middle" fill={C.body} fontSize="14" fontWeight="700" fontFamily={FONT}>
          bir demokrasi değildi.)
        </text>
        <WaxSeal x={352} y={386} label="1876" color={C.roseDark} />
      </g>

      {/* Right: Semicircular Meclis-i Mebusan hall */}
      <g transform="translate(522, 144)">
        <ParchmentCard x={0} y={0} w={690} h={434} stroke={C.navy} fill={C.card} rx={22} />
        <PillBadge x={26} y={24} w={218} label="MECLİS-İ MEBUSAN SALONU" bg={C.navy} />

        {/* Arc benches & animated representatives */}
        <path d="M 106 318 A 239 180 0 0 1 584 318" fill="none" stroke="#cbd5e1" strokeWidth="18" strokeLinecap="round" />
        {Array.from({ length: 9 }).map((_, idx) => {
          const angle = Math.PI + (idx / 8) * Math.PI;
          const x = Number((345 + Math.cos(angle) * 204).toFixed(2));
          const y = Number((318 + Math.sin(angle) * 144).toFixed(2));
          const active = idx < activeSeatCount;
          return (
            <g key={idx} transform={`translate(${r2(x)}, ${r2(y)})`}>
              <circle r="18" fill={active ? C.roseDark : '#94a3b8'} stroke="#ffffff" strokeWidth="3" />
              <circle cy="-3" r="5" fill="#fffbeb" />
            </g>
          );
        })}

        {/* Podium */}
        <rect x="292" y="294" width="106" height="54" rx="10" fill={C.navy} />
        <text x="345" y="326" textAnchor="middle" fill="#fffbeb" fontSize="14" fontWeight="800" fontFamily={FONT}>
          Kürsü
        </text>

        <text x="345" y="394" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900" fontFamily={FONT}>
          Halk, seçilen temsilcileri aracılığıyla yönetime katıldı.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 23: Basın, Eğitim ve Turquerie ── */
export function Scene23PressEduTurquerie(props: PreviewSceneProps) {
  const pulse = Number((Math.sin(props.progress * Math.PI * 4) * 4).toFixed(2));

  const cards = [
    {
      badge: 'ÖZEL BASIN',
      title: 'Tercümân-ı Ahvâl',
      title2: 'Tasvîr-i Efkâr',
      desc: 'Kamuoyunun oluşmasına katkı sağlayan özel gazeteler yayımlandı.',
      color: C.navy,
      bg: C.parchment,
    },
    {
      badge: 'EĞİTİM DÜZENİ',
      title: 'Meclis-i Maârif-i',
      title2: 'Umûmiye',
      desc: 'Eğitim işlerini daha düzenli yürütmek için yeni kurul oluşturuldu.',
      color: C.blueDark,
      bg: C.blueSoft,
    },
    {
      badge: 'KÜLTÜREL ETKİLEŞİM',
      title: 'Turquerie Akımı',
      title2: "Avrupa'da Osmanlı Etkisi",
      desc: "Avrupa'da Osmanlı kültürü, kıyafet ve yaşam tarzına duyulan ilgi arttı.",
      color: C.violetDark,
      bg: C.violetSoft,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Basın, Eğitim ve Turquerie">
      <HistoryBackdrop id="s23" accent={C.violetDark} secondary={C.amberDark} />
      <SceneTitle eyebrow="Kültürel ve Toplumsal Değişim" title="Basın, Eğitim ve Turquerie" accent={C.violetDark} />

      {cards.map((c, idx) => (
        <g key={c.badge} transform={`translate(${68 + idx * 392}, 162)`}>
          <ParchmentCard x={0} y={0} w={360} h={412} stroke={c.color} fill={c.bg} rx={24} />
          <PillBadge x={26} y={26} w={210} label={c.badge} bg={c.color} />

          {/* Clean decorative mini visual */}
          <rect x="26" y={r2(86 + (idx === 0 ? pulse * 0.4 : 0))} width="308" height="110" rx="16" fill="#ffffff" stroke={c.color} strokeWidth="2" />
          <line x1="54" y1="120" x2="306" y2="120" stroke={c.color} strokeWidth="3" opacity="0.35" />
          <line x1="54" y1="146" x2="266" y2="146" stroke={c.color} strokeWidth="3" opacity="0.25" />
          <line x1="54" y1="170" x2="230" y2="170" stroke={c.color} strokeWidth="3" opacity="0.2" />

          <text x="180" y="254" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900" fontFamily={FONT}>
            {c.title}
          </text>
          <text x="180" y="286" textAnchor="middle" fill={c.color} fontSize="21" fontWeight="800" fontFamily={FONT}>
            {c.title2}
          </text>
          <foreignObject x="28" y="312" width="304" height="80">
            <div style={{ textAlign: 'center', color: C.body, fontSize: '15.5px', lineHeight: 1.4, fontWeight: 700, fontFamily: FONT }}>
              {c.desc}
            </div>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}
