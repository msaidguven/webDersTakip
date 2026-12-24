'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BIO_COLORS, BioHeader, BioLabBg, PlantCellModel } from './shared';

/** SAHNE 1 — GÖZLE GÖREMEDİĞİMİZ BİR DÜNYA */
export function HvScene01GorunmeyenDunya(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const zoomT = easeInOutCubic(cueProgress(props, 'gözlerinle göremediğin', 0.25, 0.72, 2.2));
  const revealGrid = easeOutCubic(cueProgress(props, 'minicik yapıların', 0.45, 0.85, 1.4));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <BioLabBg accent={BIO_COLORS.green} />
        <PlantCellModel x={640} y={365} scale={1.15} highlight="all" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.green} />

      {/* Sol tarafta makro yaprak, yakınlaştıkça mikroskobik dokuya geçiş */}
      <g transform={`translate(640, 355) scale(${lerp(1, 1.85, zoomT)})`} opacity={1 - zoomT * 0.82}>
        <path
          d="M -290 60 C -220 -130 40 -175 280 -70 C 190 125 -55 180 -290 60 Z"
          fill="#22C55E"
          stroke={BIO_COLORS.greenDark}
          strokeWidth="6"
        />
        <path d="M -275 55 Q 0 15 265 -65" fill="none" stroke="#DCFCE7" strokeWidth="7" strokeLinecap="round" />
        <path d="M -140 30 Q -120 -40 -70 -75" fill="none" stroke="#BBF7D0" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -40 16 Q -10 -50 45 -85" fill="none" stroke="#BBF7D0" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -110 26 Q -70 75 -15 95" fill="none" stroke="#BBF7D0" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 35 2 Q 80 45 140 50" fill="none" stroke="#BBF7D0" strokeWidth="3.5" strokeLinecap="round" />
        {/* Odak mercek halkası */}
        <circle cx="42" cy="-16" r="46" fill="none" stroke="#FEF08A" strokeWidth="4" strokeDasharray="10 8" />
      </g>

      {/* Mikroskobik hücre dokusu */}
      <g opacity={revealGrid}>
        <g transform="translate(640, 365)">
          {[
            [-320, -135],
            [0, -135],
            [320, -135],
            [-320, 120],
            [320, 120],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy}) scale(0.68)`} opacity="0.72">
              <PlantCellModel x={0} y={0} />
            </g>
          ))}
          {/* Öne çıkan merkez hücre */}
          <PlantCellModel x={0} y={0} scale={lerp(0.86, 1.02, segment(progress, 0.5, 1))} highlight="all" />
        </g>
      </g>

      {/* Tek kısa merak sorusu */}
      <g transform="translate(640, 622)">
        <rect x="-285" y="-34" width="570" height="68" rx="34" fill={BIO_COLORS.panel} stroke={BIO_COLORS.green} strokeWidth="3" />
        <text y="9" textAnchor="middle" fill={BIO_COLORS.ink} fontSize="28" fontWeight="800">
          Bir yaprağın içinde neler saklı?
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 2 — MİKROSKOBUN KEŞFİ */
export function HvScene02MikroskobunKesfi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const active = cueStage(props, [
    { phrase: 'Janssen', fallbackProgress: 0.22 },
    { phrase: 'Robert Hooke', fallbackProgress: 0.48 },
    { phrase: 'Leeuwenhoek', fallbackProgress: 0.78 },
  ]).stage;

  const cards = [
    {
      year: '1590’lar',
      name: 'Hans & Zacharias Janssen',
      desc: 'İlk bileşik mikroskop modellerinin geliştirilmesiyle ilişkilendirilir.',
      accent: BIO_COLORS.blue,
      bg: BIO_COLORS.blueSoft,
    },
    {
      year: '1665',
      name: 'Robert Hooke',
      desc: 'Şişe mantarını inceleyip küçük odacıklara “hücre” adını verdi.',
      accent: BIO_COLORS.teal,
      bg: BIO_COLORS.tealSoft,
    },
    {
      year: '1670’ler',
      name: 'Antonie van Leeuwenhoek',
      desc: 'Geliştirdiği mikroskoplarla tek hücreli canlıları gözlemledi.',
      accent: BIO_COLORS.purple,
      bg: BIO_COLORS.purpleSoft,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.blue} />
      <BioHeader
        title="Mikroskobun Keşfi"
        subtitle="Merceklerden hücre kavramına uzanan tarihsel yolculuk"
        thumbnail={thumbnail}
        accent={BIO_COLORS.blue}
      />

      {/* Zaman çizelgesi ekseni */}
      <line x1="140" y1="210" x2="1140" y2="210" stroke={BIO_COLORS.border} strokeWidth="5" strokeLinecap="round" />

      {cards.map((c, idx) => {
        const cx = 240 + idx * 400;
        const isCurrent = active === idx + 1;
        return (
          <g key={c.year} transform={`translate(${cx}, 0)`} opacity={1}>
            {/* Yıl noktası */}
            <circle cx="0" cy="210" r="18" fill={isCurrent ? c.accent : BIO_COLORS.panel} stroke={c.accent} strokeWidth="4" />
            <text y="176" textAnchor="middle" fill={c.accent} fontSize="22" fontWeight="900">
              {c.year}
            </text>

            {/* Sabit netlikte bilgi kartı */}
            <rect
              x="-170"
              y="252"
              width="340"
              height="270"
              rx="22"
              fill={BIO_COLORS.panel}
              stroke={c.accent}
              strokeWidth="2.8"
            />
            <rect x="-150" y="272" width="300" height="44" rx="12" fill={c.bg} />
            <text y="301" textAnchor="middle" fill={c.accent} fontSize="18" fontWeight="800">
              {c.name}
            </text>

            {/* Temsili görsel */}
            {idx === 0 && (
              <g transform="translate(0, 382)">
                <rect x="-18" y="-44" width="36" height="88" rx="8" fill="#CBD5E1" stroke={BIO_COLORS.blue} strokeWidth="2.5" />
                <ellipse cx="0" cy="-42" rx="22" ry="6" fill="#93C5FD" stroke={BIO_COLORS.blue} strokeWidth="2" />
                <ellipse cx="0" cy="42" rx="22" ry="6" fill="#93C5FD" stroke={BIO_COLORS.blue} strokeWidth="2" />
              </g>
            )}
            {idx === 1 && (
              <g transform="translate(0, 382)">
                {[-48, -16, 16].map((ox) =>
                  [-30, 0].map((oy) => (
                    <rect
                      key={`${ox}-${oy}`}
                      x={ox}
                      y={oy}
                      width="30"
                      height="26"
                      rx="4"
                      fill="#FEF3C7"
                      stroke={BIO_COLORS.amber}
                      strokeWidth="2.5"
                    />
                  ))
                )}
              </g>
            )}
            {idx === 2 && (
              <g transform="translate(0, 382)">
                <circle cx="0" cy="0" r="44" fill="#EDE9FE" stroke={BIO_COLORS.purple} strokeWidth="3" />
                <ellipse cx="-12" cy="-10" rx="13" ry="7" fill="#7C3AED" transform="rotate(-25 -12 -10)" />
                <circle cx="16" cy="12" r="9" fill="#0D9488" />
                <circle cx="-18" cy="18" r="5" fill="#2563EB" />
              </g>
            )}

            <foreignObject x="-150" y="438" width="300" height="72">
              <div
                style={{
                  color: BIO_COLORS.ink,
                  fontSize: '15px',
                  lineHeight: '1.35',
                  fontWeight: 600,
                  textAlign: 'center',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                {c.desc}
              </div>
            </foreignObject>
          </g>
        );
      })}

      {/* Tarihsel not şeridi */}
      <g transform="translate(640, 608)">
        <rect x="-420" y="-32" width="840" height="64" rx="16" fill={BIO_COLORS.amberSoft} stroke={BIO_COLORS.amber} strokeWidth="2.5" />
        <text y="6" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="700">
          Not: İlk bileşik mikroskop tek kişiye değil, tarihsel olarak Janssen ailesine atfedilir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 3 — MİKROSKOBUN BÖLÜMLERİ */
export function HvScene03MikroskobunBolumleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const activeStage = cueStage(props, [
    { phrase: 'okülerden', fallbackProgress: 0.16 },
    { phrase: 'Objektifler', fallbackProgress: 0.34 },
    { phrase: 'Tabla', fallbackProgress: 0.5 },
    { phrase: 'ayar vidaları', fallbackProgress: 0.66 },
    { phrase: 'Taşıma kolundan', fallbackProgress: 0.8 },
    { phrase: 'ışık kaynağı', fallbackProgress: 0.9 },
  ]).stage;

  const parts = [
    { id: 1, name: 'Oküler', desc: 'Gözümüzü yaklaştırdığımız mercek', y: 158 },
    { id: 2, name: 'Objektif', desc: 'Örneği farklı oranlarda büyütür', y: 238 },
    { id: 3, name: 'Tabla', desc: 'Hazırlanan preparatı taşır', y: 318 },
    { id: 4, name: 'Ayar Vidaları', desc: 'Kaba ve ince netleştirme sağlar', y: 398 },
    { id: 5, name: 'Taşıma Kolu', desc: 'Güvenli taşımayı sağlar', y: 478 },
    { id: 6, name: 'Işık Kaynağı', desc: 'Örneği alttan aydınlatır', y: 558 },
  ];

  const isHi = (id: number) => activeStage === id;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.sky} />
      <BioHeader
        title="Mikroskobun Bölümleri"
        subtitle="Işık mikroskobunun temel parçalarını tanıyalım"
        thumbnail={thumbnail}
        accent={BIO_COLORS.sky}
      />

      {/* Sol tarafta modern ışık mikroskobu */}
      <g transform="translate(360, 390)">
        {/* Taban */}
        <rect x="-130" y="185" width="260" height="30" rx="14" fill="#334155" />
        {/* Işık kaynağı */}
        <rect x="-38" y="152" width="76" height="34" rx="8" fill={isHi(6) ? '#F59E0B' : '#64748B'} stroke="#0F172A" strokeWidth="2.5" />
        {/* Yukarı ışık demeti */}
        <polygon points="-18,152 18,152 38,52 -38,52" fill="#FDE047" fillOpacity="0.28" />
        {/* Taşıma kolu (C biçimli) */}
        <path
          d="M 88 185 C 145 120 148 -40 72 -135 L 40 -135 C 102 -45 98 100 50 185 Z"
          fill={isHi(5) ? BIO_COLORS.sky : '#94A3B8'}
          stroke="#1E293B"
          strokeWidth="3"
        />
        {/* Tabla */}
        <rect x="-112" y="42" width="188" height="16" rx="5" fill={isHi(3) ? BIO_COLORS.teal : '#475569'} stroke="#0F172A" strokeWidth="2.5" />
        {/* Preparat camı */}
        <rect x="-56" y="34" width="78" height="8" rx="2" fill="#BAE6FD" stroke={BIO_COLORS.sky} strokeWidth="2" />
        {/* Gövde tüpü */}
        <rect x="-38" y="-175" width="52" height="145" rx="8" fill="#CBD5E1" stroke="#1E293B" strokeWidth="3" />
        {/* Oküler */}
        <rect x="-32" y="-235" width="40" height="60" rx="6" fill={isHi(1) ? BIO_COLORS.blue : '#475569'} stroke="#0F172A" strokeWidth="2.5" />
        {/* Döner başlık ve objektifler */}
        <ellipse cx="-12" cy="-26" rx="46" ry="12" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="-42" y="-22" width="18" height="42" rx="4" fill={isHi(2) ? BIO_COLORS.amber : '#334155'} stroke="#0F172A" strokeWidth="2" />
        <rect x="-12" y="-20" width="18" height="50" rx="4" fill={isHi(2) ? BIO_COLORS.amber : '#334155'} stroke="#0F172A" strokeWidth="2" />
        {/* Kaba ve ince ayar vidaları */}
        <circle cx="98" cy="18" r="24" fill={isHi(4) ? BIO_COLORS.purple : '#475569'} stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="98" cy="18" r="11" fill={isHi(4) ? '#C4B5FD' : '#94A3B8'} stroke="#0F172A" strokeWidth="2" />
      </g>

      {/* Sağ tarafta sabit netlikte parça kartları */}
      {parts.map((p) => {
        const hi = isHi(p.id);
        return (
          <g key={p.id} transform={`translate(665, ${p.y})`} opacity={1}>
            <rect
              x="0"
              y="-30"
              width="525"
              height="62"
              rx="16"
              fill={hi ? BIO_COLORS.skySoft : BIO_COLORS.panel}
              stroke={hi ? BIO_COLORS.sky : BIO_COLORS.border}
              strokeWidth="2.5"
            />
            <circle cx="34" cy="1" r="16" fill={hi ? BIO_COLORS.sky : '#64748B'} />
            <text x="34" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
              {p.id}
            </text>
            <text x="68" y="-2" fill={BIO_COLORS.ink} fontSize="19" fontWeight="800">
              {p.name}
            </text>
            <text x="68" y="20" fill={BIO_COLORS.muted} fontSize="15" fontWeight="600">
              {p.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** SAHNE 4 — PREPARAT NASIL HAZIRLANIR? */
export function HvScene04PreparatHazirlama(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dropT = easeOutCubic(cueProgress(props, 'damla su', 0.38, 0.58, 1.0));
  const lamelT = easeInOutCubic(cueProgress(props, 'kırk beş derece', 0.58, 0.88, 1.8));
  const angleDeg = lerp(-45, 0, lamelT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.teal} />
      <BioHeader
        title="Preparat Nasıl Hazırlanır?"
        subtitle="Hava kabarcığını azaltmak için lamel 45° açıyla indirilir"
        thumbnail={thumbnail}
        accent={BIO_COLORS.teal}
      />

      {/* Laboratuvar masası ve cam animasyonu */}
      <g transform="translate(640, 345)">
        <rect x="-460" y="90" width="920" height="32" rx="10" fill="#CBD5E1" stroke={BIO_COLORS.border} strokeWidth="2.5" />
        {/* Lam (alttaki büyük cam) */}
        <rect x="-250" y="62" width="500" height="28" rx="6" fill="#E0F2FE" stroke={BIO_COLORS.sky} strokeWidth="3" />
        <text x="-235" y="150" fill={BIO_COLORS.sky} fontSize="20" fontWeight="800">
          LAM (Alttaki büyük cam)
        </text>
        {/* Örnek */}
        <ellipse cx="0" cy="57" rx="44" ry="8" fill="#22C55E" stroke={BIO_COLORS.greenDark} strokeWidth="2" />
        {/* Su damlası */}
        {dropT > 0.05 && (
          <path
            d={`M -55 62 Q 0 ${lerp(18, 40, dropT)} 55 62 Z`}
            fill="#38BDF8"
            fillOpacity={0.48 * dropT}
          />
        )}
        {/* Lamel (45 dereceden inen küçük cam) */}
        <g transform={`translate(-88, 60) rotate(${angleDeg})`}>
          <rect x="0" y="-8" width="176" height="8" rx="3" fill="#BAE6FD" stroke={BIO_COLORS.teal} strokeWidth="2.5" />
        </g>
        <text x="15" y="-58" fill={BIO_COLORS.teal} fontSize="19" fontWeight="800">
          LAMEL (Üstteki küçük cam ≈ 45°)
        </text>
      </g>

      {/* Üç sabit kavram kartı */}
      {[
        { title: 'LAM', desc: 'Alttaki büyük, kalın taşıyıcı cam.', color: BIO_COLORS.sky, bg: BIO_COLORS.skySoft },
        { title: 'LAMEL', desc: 'Üstteki küçük, ince koruyucu cam.', color: BIO_COLORS.teal, bg: BIO_COLORS.tealSoft },
        { title: 'PREPARAT', desc: 'İncelemeye hazır hâle getirilmiş örnek.', color: BIO_COLORS.green, bg: BIO_COLORS.greenSoft },
      ].map((item, idx) => (
        <g key={item.title} transform={`translate(${120 + idx * 360}, 538)`} opacity={1}>
          <rect x="0" y="0" width="320" height="106" rx="18" fill={BIO_COLORS.panel} stroke={item.color} strokeWidth="2.8" />
          <rect x="16" y="14" width="128" height="30" rx="10" fill={item.bg} />
          <text x="80" y="35" textAnchor="middle" fill={item.color} fontSize="15" fontWeight="800">
            {item.title}
          </text>
          <text x="18" y="76" fill={BIO_COLORS.ink} fontSize="16" fontWeight="600">
            {item.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** SAHNE 5 — MİKROSKOP KULLANIMINI ÖĞRENELİM (Etkileşimli Soru) */
export function HvScene05MikroskopKullanimi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.56);
  const focusT = easeOutCubic(cueProgress(props, 'netleştiririz', 0.68, 0.96, 1.2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.amber} />
      <BioHeader
        title="Mikroskop Kullanımını Öğrenelim"
        subtitle="İncelemeye hangi objektifle başlamalıyız?"
        thumbnail={thumbnail}
        accent={BIO_COLORS.amber}
      />

      {/* Sol: Mikroskop merceğinden görüntü */}
      <g transform="translate(320, 380)">
        <circle r="190" fill="#ECFDF5" stroke={BIO_COLORS.slate} strokeWidth="14" />
        <g opacity={lerp(0.38, 1, showAnswer ? focusT : 0)}>
          <PlantCellModel x={0} y={0} scale={0.72} highlight="all" />
        </g>
        <text y="228" textAnchor="middle" fill={BIO_COLORS.muted} fontSize="18" fontWeight="700">
          {showAnswer ? 'Görüntü netleşti ✓' : 'Görüntü bulanık...'}
        </text>
      </g>

      {/* Sağ: Soru ve bekleme sonrası açılan cevap kartı */}
      <g transform="translate(610, 195)">
        <rect width="580" height="175" rx="22" fill={BIO_COLORS.panel} stroke={BIO_COLORS.amber} strokeWidth="3" />
        <rect x="24" y="22" width="180" height="34" rx="10" fill={BIO_COLORS.amberSoft} />
        <text x="114" y="45" textAnchor="middle" fill={BIO_COLORS.amber} fontSize="15" fontWeight="800">
          DÜŞÜNME ZAMANI
        </text>
        <foreignObject x="28" y="72" width="524" height="84">
          <div
            style={{
              color: BIO_COLORS.ink,
              fontSize: '25px',
              lineHeight: '1.3',
              fontWeight: 800,
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            Bir örneği incelerken ilk olarak hangi objektifi seçmeliyiz?
          </div>
        </foreignObject>
      </g>

      {showAnswer && (
        <g transform="translate(610, 405)">
          <rect width="580" height="158" rx="22" fill={BIO_COLORS.greenSoft} stroke={BIO_COLORS.green} strokeWidth="3" />
          <text x="28" y="46" fill={BIO_COLORS.greenDark} fontSize="22" fontWeight="900">
            ✓ Doğru Cevap: En düşük büyütmeli objektif
          </text>
          <foreignObject x="28" y="64" width="524" height="78">
            <div
              style={{
                color: '#14532D',
                fontSize: '18px',
                lineHeight: '1.4',
                fontWeight: 600,
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              Böylece preparat daha kolay bulunur ve kaba-ince ayar vidalarıyla görüntü başlangıçta rahatça ayarlanır.
            </div>
          </foreignObject>
        </g>
      )}
    </svg>
  );
}
