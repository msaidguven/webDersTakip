'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CactusIcon,
  CatIcon,
  DogIcon,
  LAB_COLORS,
  LabBackground,
  LabHeader,
  MushroomIcon,
  ThinkingCountdown,
  TulipIcon,
} from './shared';

/** SAHNE 5 – BİLGİYE ULAŞMA VE ARAŞTIRMA ARAÇLARI */
export function V3Scene05InformationResearch(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const query2T = easeOutCubic(cueProgress(props, 'yapay zekâ girdi türleri', 0.25, 0.5, 0.9));
  const typedQ1 = 'Girdi';
  const typedQ2 = 'Yapay zekâ girdi türleri';
  const q2Chars = Math.max(5, Math.floor(typedQ2.length * Math.min(1, query2T * 1.4 + 0.15)));

  const tools = [
    { name: 'Arama Motorları', desc: 'Hızlı erişim sağlar', color: LAB_COLORS.cyan },
    { name: 'Resmî Kurum Siteleri', desc: 'Güvenilir kamu verisi', color: LAB_COLORS.green },
    { name: 'Akademik Yayınlar', desc: 'Bilimsel araştırmalar', color: LAB_COLORS.purple },
    { name: 'Üniversite Tezleri', desc: 'Derinlemesine inceleme', color: LAB_COLORS.teal },
    { name: 'Kütüphane Kitapları', desc: 'Basılı ve dijital kaynak', color: LAB_COLORS.cyan },
    { name: 'İstatistik Ekranları', desc: 'Sayısal veri sorgulama', color: LAB_COLORS.green },
    { name: 'Anket Formları', desc: 'Birincil veri toplama', color: LAB_COLORS.yellowBright },
    { name: 'Tablolama Programları', desc: 'Veriyi düzenli kaydetme', color: LAB_COLORS.teal },
    { name: 'Yapay Zekâ Araçları', desc: 'Ön bilgi (kontrol şart!)', color: LAB_COLORS.yellow },
  ];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground />
        <rect x="160" y="180" width="960" height="360" rx="24" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="38" fontWeight="900">
          “Yapay zekâ girdi türleri”
        </text>
        <text x="640" y="400" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="24" fontWeight="700">
          Doğru Anahtar Sözcük ve Araştırma Araçları
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground />
      <LabHeader
        title="Bilgiye Ulaşma ve Araştırma Araçları"
        subtitle="Görev: Yapay zekâda kullanılacak bitki verileri hakkında bilgi topla"
        thumbnail={thumbnail}
      />

      {/* Sol Tarayıcı: Genel Arama ("Girdi") */}
      <g transform="translate(80, 140)">
        <rect x="0" y="0" width="535" height="205" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.red} strokeWidth="2.5" />
        <rect x="18" y="16" width="499" height="40" rx="12" fill="#071226" stroke={LAB_COLORS.border} strokeWidth="1.5" />
        <text x="34" y="42" fill={LAB_COLORS.textPrimary} fontSize="16" fontWeight="700">
          🔍 {typedQ1}
        </text>
        <text x="498" y="41" textAnchor="end" fill="#fca5a5" fontSize="13" fontWeight="800">
          Konu dışı karışık!
        </text>
        {[
          '• Elektrik girişi ve priz türleri...',
          '• Muhasebe girdi maliyetleri...',
          '• Klavye giriş aygıtları...',
        ].map((line, i) => (
          <g key={line} transform={`translate(${18 + Math.sin(progress * 4 + i) * 4}, ${74 + i * 40})`}>
            <rect x="0" y="0" width="499" height="32" rx="8" fill={LAB_COLORS.redFill} stroke={LAB_COLORS.red} strokeWidth="1.2" />
            <text x="14" y="21" fill="#fecaca" fontSize="14" fontWeight="600">
              {line}
            </text>
          </g>
        ))}
      </g>

      {/* Sağ Tarayıcı: Etkili Arama ("Yapay zekâ girdi türleri") */}
      <g transform="translate(665, 140)">
        <rect x="0" y="0" width="535" height="205" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.green} strokeWidth="2.5" />
        <rect x="18" y="16" width="499" height="40" rx="12" fill="#071226" stroke={LAB_COLORS.green} strokeWidth="1.5" />
        <text x="34" y="42" fill={LAB_COLORS.cyan} fontSize="16" fontWeight="800">
          🔍 {typedQ2.slice(0, q2Chars)}
        </text>
        <text x="498" y="41" textAnchor="end" fill="#6ee7b7" fontSize="13" fontWeight="800">
          Alakalı sonuçlar ✓
        </text>
        {[
          '• Yapay Zekâda Metin, Görsel ve Ses Girdileri',
          '• Sayısal Veriler ve Sensör Ölçümleri Rehberi',
          '• Bitki Tanıma Sistemleri İçin Veri Toplama',
        ].map((line, i) => (
          <g key={line} transform={`translate(18, ${74 + i * 40})`}>
            <rect x="0" y="0" width="499" height="32" rx="8" fill={LAB_COLORS.greenFill} stroke={LAB_COLORS.green} strokeWidth="1.2" />
            <text x="14" y="21" fill="#a7f3d0" fontSize="14" fontWeight="700">
              {line}
            </text>
          </g>
        ))}
      </g>

      {/* Orta: 9 Araştırma Aracı */}
      <g transform="translate(80, 368)">
        {tools.map((tool, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = col * 380;
          const y = row * 74;
          return (
            <g key={tool.name} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="360" height="62" rx="14" fill={LAB_COLORS.panelAlt} stroke={tool.color} strokeWidth="2.2" />
              <circle cx="24" cy="31" r="10" fill={tool.color} />
              <text x="44" y="27" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="800">
                {tool.name}
              </text>
              <text x="44" y="48" fill={LAB_COLORS.textSecondary} fontSize="12.5" fontWeight="600">
                {tool.desc}
              </text>
            </g>
          );
        })}
      </g>

      {/* Alt Uyarı Bandı */}
      <g transform="translate(640, 635)">
        <rect x="-560" y="-30" width="1120" height="60" rx="16" fill={LAB_COLORS.yellowFill} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
        <text y="-3" textAnchor="middle" fill={LAB_COLORS.yellowBright} fontSize="16" fontWeight="900">
          ⚠ Önemli Ayrım: Arama motoru doğruluğu garanti etmez; yapay zekâ araçları ise yalnızca ön bilgi verir.
        </text>
        <text y="20" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="700">
          Farklı kaynaklardan araştır, doğrula ve tablolama programlarıyla düzenle!
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 6 – BİLGİYİ DOĞRULAMA VE BİLGİ TÜRLERİ */
export function V3Scene06VerificationAndTypes(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const flowT = easeOutCubic(cueProgress(props, 'resmî kurumlarla', 0.04, 0.35, 1.0));
  const thinkT = segment(progress, 0.45, 0.72);
  const answerT = easeOutBack(cueProgress(props, 'nesnel bilgidir', 0.72, 0.9, 0.8));

  const steps = ['1. Kaynağı İncele', '2. Resmî/Akademik Ara', '3. Karşılaştır', '4. Kontrol Et', '5. Kaydet'];
  const activeStep = Math.min(4, Math.floor(flowT * 5));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground accent={LAB_COLORS.yellow} />
        {['NESNEL', 'ÖZNEL', 'YANLIŞ'].map((lbl, i) => (
          <g key={lbl} transform={`translate(${240 + i * 400}, 360)`}>
            <rect x="-140" y="-90" width="280" height="180" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.yellowBright} strokeWidth="4" />
            <text y="12" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="34" fontWeight="900">
              {lbl}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground accent={LAB_COLORS.yellow} />
      <LabHeader
        title="Bilgiyi Doğrulama ve Bilgi Türleri"
        subtitle="Sosyal medyadaki bilimsel iddiayı nasıl kontrol ederiz?"
        thumbnail={thumbnail}
        accent={LAB_COLORS.yellowBright}
      />

      {/* Üst: 5 Adımlı Doğrulama Akışı */}
      <g transform="translate(80, 145)">
        {steps.map((st, idx) => {
          const x = idx * 230;
          const reached = idx <= activeStep;
          return (
            <g key={st} transform={`translate(${x}, 0)`}>
              <rect
                x="0"
                y="0"
                width="206"
                height="50"
                rx="14"
                fill={reached ? LAB_COLORS.greenFill : LAB_COLORS.panel}
                stroke={reached ? LAB_COLORS.green : LAB_COLORS.border}
                strokeWidth="2.5"
              />
              <text x="103" y="30" textAnchor="middle" fill={reached ? '#6ee7b7' : LAB_COLORS.textPrimary} fontSize="14" fontWeight="800">
                {st}
              </text>
            </g>
          );
        })}
      </g>

      {/* İkinci satır: Özgün Resmî & Akademik Kurum Kartları */}
      <g transform="translate(80, 218)">
        {[
          { name: 'AFAD', desc: 'Afet bilgileri', color: LAB_COLORS.yellow },
          { name: 'Sağlık Bakanlığı', desc: 'Sağlık bilgileri', color: LAB_COLORS.green },
          { name: 'BTK', desc: 'Dijital güvenlik', color: LAB_COLORS.cyan },
          { name: 'Üniversiteler & Akademi', desc: 'Bilimsel yayınlar', color: LAB_COLORS.purple },
        ].map((inst, idx) => (
          <g key={inst.name} transform={`translate(${idx * 285}, 0)`}>
            <rect x="0" y="0" width="265" height="72" rx="16" fill={LAB_COLORS.panelAlt} stroke={inst.color} strokeWidth="2.5" />
            <text x="132" y="30" textAnchor="middle" fill={inst.color} fontSize="17" fontWeight="900">
              {inst.name}
            </text>
            <text x="132" y="54" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13.5" fontWeight="600">
              {inst.desc}
            </text>
          </g>
        ))}
      </g>

      {/* Üç Büyük Bilgi Kartı (Kaktüs, Lale, Mantar) */}
      {[
        {
          x: 255,
          text1: '“Kaktüsler çöl iklimine',
          text2: 'uyum sağlayabilir.”',
          label: 'NESNEL BİLGİ',
          note: 'Kanıtlanabilir gerçek',
          color: LAB_COLORS.green,
          fill: LAB_COLORS.greenFill,
          Icon: CactusIcon,
        },
        {
          x: 640,
          text1: '“Lale en güzel',
          text2: 'çiçektir.”',
          label: 'ÖZNEL BİLGİ',
          note: 'Kişisel görüş / beğeni',
          color: LAB_COLORS.yellowBright,
          fill: LAB_COLORS.yellowFill,
          Icon: TulipIcon,
        },
        {
          x: 1025,
          text1: '“Mantarlar',
          text2: 'bitkidir.”',
          label: 'YANLIŞ BİLGİ',
          note: 'Eğitim setine zarar verir!',
          color: LAB_COLORS.red,
          fill: LAB_COLORS.redFill,
          Icon: MushroomIcon,
        },
      ].map((card) => (
        <g key={card.label} transform={`translate(${card.x}, 435)`}>
          <rect x="-175" y="-115" width="350" height="230" rx="22" fill={LAB_COLORS.panel} stroke={card.color} strokeWidth="2.8" />
          <g transform="translate(0, -64)">
            <card.Icon scale={1.25} />
          </g>
          <text y="-6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="17" fontWeight="800">
            {card.text1}
          </text>
          <text y="18" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="17" fontWeight="800">
            {card.text2}
          </text>
          {answerT < 0.1 ? (
            <ThinkingCountdown x={0} y={70} progress={thinkT} label="Hangi Tür?" />
          ) : (
            <g transform="translate(0, 68)" opacity={answerT}>
              <rect x="-145" y="-26" width="290" height="54" rx="14" fill={card.fill} stroke={card.color} strokeWidth="2" />
              <text y="-3" textAnchor="middle" fill={card.color} fontSize="16" fontWeight="900">
                {card.label}
              </text>
              <text y="18" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="12.5" fontWeight="600">
                {card.note}
              </text>
            </g>
          )}
        </g>
      ))}

      {/* Alt Pedagojik Not */}
      <g transform="translate(640, 620)">
        <rect x="-560" y="-28" width="1120" height="56" rx="16" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
        <text y="6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15.5" fontWeight="700">
          Not: Öznel veriler beğeni analizinde kullanılabilir; ancak güvenilir bilgi için nesnel ve doğrulanmış veri gerekir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 7 – VERİLERİ KAYDETME VE TABLOLAMA */
export function V3Scene07SaveAndTable(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'tablodaki yerini', 0.06, 0.42, 1.0));
  const fixT = easeOutCubic(cueProgress(props, 'eksik kaynak', 0.45, 0.72, 0.9));

  const cardYOffset = lerp(-38, 0, moveT);
  const fixedSource = fixT > 0.55;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground />
        <rect x="140" y="180" width="1000" height="360" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="38" fontWeight="900">
          VERİ TABLOSU
        </text>
        <text x="640" y="395" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="24" fontWeight="700">
          Satır · Sütun · Hücre · Kaynak & Erişim Tarihi
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground />
      <LabHeader
        title="Verileri Kaydetme ve Tablolama"
        subtitle="Doğrulanmış verileri kaynak adı ve erişim tarihiyle düzenle"
        thumbnail={thumbnail}
      />

      {/* Üst: Sütun / Satır / Hücre Açıklama Kartları */}
      {[
        { x: 260, t: 'SÜTUNLAR', d: 'Bilginin türünü gösterir', c: LAB_COLORS.cyan },
        { x: 640, t: 'SATIRLAR', d: 'Tekil veri kayıtlarını tutar', c: LAB_COLORS.purple },
        { x: 1020, t: 'HÜCRELER', d: 'Her verinin bulunduğu alan', c: LAB_COLORS.green },
      ].map((b) => (
        <g key={b.t} transform={`translate(${b.x}, 165)`}>
          <rect x="-175" y="-34" width="350" height="68" rx="16" fill={LAB_COLORS.panelAlt} stroke={b.c} strokeWidth="2.5" />
          <text y="-4" textAnchor="middle" fill={b.c} fontSize="16" fontWeight="900">
            {b.t}
          </text>
          <text y="20" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="14" fontWeight="600">
            {b.d}
          </text>
        </g>
      ))}

      {/* Ana Veri Tablosu */}
      <g transform="translate(100, 230)">
        <rect x="0" y="0" width="1080" height="310" rx="20" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="3" />
        {/* Başlık satırı */}
        <rect x="0" y="0" width="1080" height="62" rx="20" fill={LAB_COLORS.cyanFill} />
        {[
          { x: 135, text: 'Veri' },
          { x: 405, text: 'Kategori' },
          { x: 675, text: 'Kaynak (Temsili)' },
          { x: 945, text: 'Erişim Tarihi' },
        ].map((h) => (
          <text key={h.text} x={h.x} y="38" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="18" fontWeight="900">
            {h.text}
          </text>
        ))}

        {/* Sütun ayırıcıları */}
        {[270, 540, 810].map((lx) => (
          <line key={lx} x1={lx} y1="0" x2={lx} y2="310" stroke={LAB_COLORS.border} strokeWidth="2" />
        ))}

        {/* Satırlar */}
        {[
          { veri: 'Bitki fotoğrafı', kat: 'Görsel', kaynak: 'Örnek kaynak A', tarih: 'Örnek tarih', warn: false },
          { veri: 'Sıcaklık değeri', kat: 'Sayısal', kaynak: 'Örnek kaynak B', tarih: 'Örnek tarih', warn: false },
          {
            veri: 'Nem ölçümü',
            kat: fixT > 0.25 ? 'Sensör ✓' : 'Sayısal ?',
            kaynak: fixedSource ? 'Örnek kaynak C ✓' : '⚠ Kaynak eksik!',
            tarih: 'Örnek tarih',
            warn: !fixedSource,
          },
        ].map((row, idx) => {
          const y = 76 + idx * 74;
          const rowAnimY = y + cardYOffset * (idx + 1) * 0.35;
          return (
            <g key={row.veri} transform={`translate(0, ${rowAnimY})`}>
              <line x1="0" y1="-8" x2="1080" y2="-8" stroke={LAB_COLORS.border} strokeWidth="1.5" />
              <text x="135" y="34" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="16" fontWeight="800">
                {row.veri}
              </text>
              <rect
                x="325"
                y="8"
                width="160"
                height="38"
                rx="10"
                fill={idx === 2 && fixT <= 0.25 ? LAB_COLORS.yellowFill : LAB_COLORS.purpleFill}
                stroke={idx === 2 && fixT <= 0.25 ? LAB_COLORS.yellow : LAB_COLORS.purple}
                strokeWidth="1.8"
              />
              <text x="405" y="33" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="800">
                {row.kat}
              </text>
              <rect
                x="565"
                y="8"
                width="220"
                height="38"
                rx="10"
                fill={row.warn ? LAB_COLORS.yellowFill : LAB_COLORS.greenFill}
                stroke={row.warn ? LAB_COLORS.yellow : LAB_COLORS.green}
                strokeWidth="1.8"
              />
              <text x="675" y="33" textAnchor="middle" fill={row.warn ? LAB_COLORS.yellowBright : '#a7f3d0'} fontSize="15" fontWeight="800">
                {row.kaynak}
              </text>
              <text x="945" y="34" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="15" fontWeight="700">
                {row.tarih}
              </text>
            </g>
          );
        })}
      </g>

      {/* Alt Not */}
      <g transform="translate(640, 610)">
        <rect x="-540" y="-28" width="1080" height="56" rx="16" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
        <text y="6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="16" fontWeight="700">
          Kaynak adı ve erişim tarihi, verinin nereden ve ne zaman alındığını takip etmemizi sağlar. (Tablodaki veriler temsilidir.)
        </text>
      </g>
    </svg>
  );
}

/** SVG Pasta dilimi yolu hesaplayıcı */
function describeArc(cx: number, cy: number, r: number, startAngleDeg: number, endAngleDeg: number) {
  const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(startAngleDeg));
  const y1 = cy + r * Math.sin(rad(startAngleDeg));
  const x2 = cx + r * Math.cos(rad(endAngleDeg));
  const y2 = cy + r * Math.sin(rad(endAngleDeg));
  const largeArc = endAngleDeg - startAngleDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

/** SAHNE 8 – GRAFİKLERLE VERİLERİ GÖRSELLEŞTİRME */
export function V3Scene08DataVisualization(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const growT = easeOutCubic(cueProgress(props, 'sütun grafiği', 0.05, 0.38, 1.0));
  const balanceT = easeInOutCubic(cueProgress(props, 'dengelenir', 0.55, 0.85, 1.0));

  const catCount = 90;
  const dogCount = Math.round(lerp(10, 90, balanceT));
  const total = catCount + dogCount;
  const catPct = Math.round((catCount / total) * 100);
  const dogPct = 100 - catPct;
  const catAngle = (catCount / total) * 360 * Math.max(0.15, growT);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground accent={LAB_COLORS.green} />
        <rect x="260" y="210" width="120" height="290" rx="14" fill={LAB_COLORS.cyan} />
        <rect x="440" y="420" width="120" height="80" rx="14" fill={LAB_COLORS.yellowBright} />
        <path d={describeArc(880, 360, 140, 0, 324)} fill={LAB_COLORS.cyan} />
        <path d={describeArc(880, 360, 140, 324, 360)} fill={LAB_COLORS.yellowBright} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground accent={LAB_COLORS.green} />
      <LabHeader
        title="Grafiklerle Verileri Görselleştirme"
        subtitle="Sütun Grafiği (Miktar Karşılaştırması) · Pasta Grafiği (Bütündeki Pay)"
        thumbnail={thumbnail}
        accent={LAB_COLORS.green}
      />

      {/* Sol: Sütun Grafiği */}
      <g transform="translate(85, 145)">
        <rect x="0" y="0" width="530" height="390" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="2.5" />
        <text x="265" y="38" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="19" fontWeight="900">
          SÜTUN GRAFİĞİ (Miktar Karşılaştırma)
        </text>

        {/* Eksen */}
        <line x1="90" y1="315" x2="460" y2="315" stroke={LAB_COLORS.border} strokeWidth="3" />
        <line x1="90" y1="85" x2="90" y2="315" stroke={LAB_COLORS.border} strokeWidth="3" />

        {/* Kedi Sütunu */}
        <rect
          x="155"
          y={315 - (catCount / 100) * 210 * growT}
          width="95"
          height={(catCount / 100) * 210 * growT}
          rx="10"
          fill={LAB_COLORS.cyan}
        />
        <text x="202" y={302 - (catCount / 100) * 210 * growT} textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="20" fontWeight="900">
          {Math.round(catCount * growT)}
        </text>
        <g transform="translate(202, 348)">
          <CatIcon scale={0.55} />
        </g>
        <text x="202" y="376" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="800">
          Kedi
        </text>

        {/* Köpek Sütunu */}
        <rect
          x="325"
          y={315 - (dogCount / 100) * 210 * growT}
          width="95"
          height={(dogCount / 100) * 210 * growT}
          rx="10"
          fill={balanceT > 0.5 ? LAB_COLORS.green : LAB_COLORS.yellowBright}
        />
        <text
          x="372"
          y={302 - (dogCount / 100) * 210 * growT}
          textAnchor="middle"
          fill={balanceT > 0.5 ? LAB_COLORS.green : LAB_COLORS.yellowBright}
          fontSize="20"
          fontWeight="900"
        >
          {Math.round(dogCount * growT)}
        </text>
        <g transform="translate(372, 348)">
          <DogIcon scale={0.55} />
        </g>
        <text x="372" y="376" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="800">
          Köpek
        </text>
      </g>

      {/* Sağ: Pasta Grafiği */}
      <g transform="translate(665, 145)">
        <rect x="0" y="0" width="530" height="390" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.purple} strokeWidth="2.5" />
        <text x="265" y="38" textAnchor="middle" fill={LAB_COLORS.purple} fontSize="19" fontWeight="900">
          PASTA GRAFİĞİ (Bütün İçindeki Pay)
        </text>

        <path d={describeArc(200, 215, 122, 0, Math.min(359.9, catAngle))} fill={LAB_COLORS.cyan} />
        <path
          d={describeArc(200, 215, 122, Math.min(359.9, catAngle), 360 * Math.max(0.15, growT))}
          fill={balanceT > 0.5 ? LAB_COLORS.green : LAB_COLORS.yellowBright}
        />
        <circle cx="200" cy="215" r="46" fill={LAB_COLORS.panel} />
        <text x="200" y="210" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="14" fontWeight="800">
          Toplam
        </text>
        <text x="200" y="232" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="18" fontWeight="900">
          {total}
        </text>

        {/* Yüzde Kartları */}
        <g transform="translate(360, 145)">
          <rect x="0" y="0" width="145" height="58" rx="12" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
          <text x="72" y="24" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="15" fontWeight="800">
            Kedi
          </text>
          <text x="72" y="46" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="19" fontWeight="900">
            %{catPct}
          </text>
        </g>
        <g transform="translate(360, 222)">
          <rect
            x="0"
            y="0"
            width="145"
            height="58"
            rx="12"
            fill={balanceT > 0.5 ? LAB_COLORS.greenFill : LAB_COLORS.yellowFill}
            stroke={balanceT > 0.5 ? LAB_COLORS.green : LAB_COLORS.yellowBright}
            strokeWidth="2"
          />
          <text
            x="72"
            y="24"
            textAnchor="middle"
            fill={balanceT > 0.5 ? LAB_COLORS.green : LAB_COLORS.yellowBright}
            fontSize="15"
            fontWeight="800"
          >
            Köpek
          </text>
          <text x="72" y="46" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="19" fontWeight="900">
            %{dogPct}
          </text>
        </g>

        <text x="265" y="366" textAnchor="middle" fill={balanceT > 0.5 ? '#6ee7b7' : '#fde68a'} fontSize="15" fontWeight="800">
          {balanceT > 0.5
            ? '✓ Eksik köpek fotoğrafları eklendi: Veri seti dengelendi!'
            : '⚠ Dengesiz veri seti: Sistem köpeği öğrenmekte zorlanır!'}
        </text>
      </g>

      {/* Alt Mesaj */}
      <g transform="translate(640, 610)">
        <rect x="-555" y="-32" width="1110" height="64" rx="18" fill={LAB_COLORS.yellowFill} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
        <text y="-4" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="16" fontWeight="800">
          “Grafikler veri setindeki eksiklikleri ve dengesizlikleri fark etmemize yardımcı olur.”
        </text>
        <text y="20" textAnchor="middle" fill={LAB_COLORS.yellowBright} fontSize="14.5" fontWeight="800">
          Dikkat: Grafik oluşturmak, verilerin doğruluğunu kanıtlamaz!
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 9 – ÖZET VE DEĞERLENDİRME */
export function V3Scene09ClosingAndSummary(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const thinkT = segment(progress, 0.48, 0.74);
  const answerT = easeOutBack(cueProgress(props, 'Her ikisi de', 0.74, 0.92, 0.8));

  const flowSteps = [
    '1. Bilgiye ulaş',
    '2. Veriyi topla',
    '3. Doğrula',
    '4. Etiketle',
    '5. Kaydet',
    '6. Düzenle',
    '7. Görselleştir',
    '8. Kontrol et',
  ];

  const concepts = [
    'Yapay Zekâ',
    'Veri',
    'Girdi',
    'Etiketleme',
    'Doğrulama',
    'Eğitim Veri Seti',
    'Veri Kalitesi',
    'Nesnel Bilgi',
    'Sütun Grafiği',
    'Pasta Grafiği',
  ];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground accent={LAB_COLORS.purple} />
        <rect x="160" y="210" width="960" height="300" rx="26" fill={LAB_COLORS.panel} stroke={LAB_COLORS.purple} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="34" fontWeight="900">
          ÖZET VE DEĞERLENDİRME
        </text>
        <text x="640" y="400" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="22" fontWeight="700">
          Ders Takip • Yapay Zekâda Verinin Rolü
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground accent={LAB_COLORS.purple} />
      <LabHeader
        title="Özet ve Öğrenme Değerlendirmesi"
        subtitle="Veri Yolculuğunun Tamamı"
        thumbnail={thumbnail}
        accent={LAB_COLORS.purple}
      />

      {/* 8 Adımlı Akış Şeması */}
      <g transform="translate(80, 130)">
        {flowSteps.map((st, idx) => {
          const row = Math.floor(idx / 4);
          const col = idx % 4;
          const x = col * 285;
          const y = row * 58;
          return (
            <g key={st} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="265" height="44" rx="12" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
              <text x="132" y="27" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="14.5" fontWeight="800">
                {st}
              </text>
            </g>
          );
        })}
      </g>

      {/* 10 Temel Kavram Rozeti */}
      <g transform="translate(80, 268)">
        <rect x="0" y="0" width="1120" height="118" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.purple} strokeWidth="2.5" />
        <text x="560" y="28" textAnchor="middle" fill={LAB_COLORS.purple} fontSize="15" fontWeight="900">
          TEMEL KAVRAMLAR
        </text>
        {concepts.map((c, idx) => {
          const row = Math.floor(idx / 5);
          const col = idx % 5;
          const x = 35 + col * 214;
          const y = 42 + row * 36;
          return (
            <g key={c} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="198" height="28" rx="14" fill={LAB_COLORS.panelAlt} stroke={LAB_COLORS.border} strokeWidth="1.5" />
              <text x="99" y="19" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="13" fontWeight="700">
                {c}
              </text>
            </g>
          );
        })}
      </g>

      {/* Kapanış Değerlendirme Sorusu */}
      <g transform="translate(80, 410)">
        <rect x="0" y="0" width="1120" height="145" rx="20" fill={LAB_COLORS.panelAlt} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
        <text x="560" y="34" textAnchor="middle" fill={LAB_COLORS.yellowBright} fontSize="17" fontWeight="900">
          Kapanış Sorusu: Sence bir yapay zekâ sisteminin hatalı kararlar vermesinde en büyük pay
        </text>
        <text x="560" y="58" textAnchor="middle" fill={LAB_COLORS.yellowBright} fontSize="17" fontWeight="900">
          yanlış verilere mi, yoksa eksik veri miktarına mı aittir?
        </text>
        {answerT < 0.1 ? (
          <ThinkingCountdown x={560} y={102} progress={thinkT} label="Düşünme Zamanı" />
        ) : (
          <g transform="translate(40, 74)" opacity={answerT}>
            <rect x="0" y="0" width="1040" height="54" rx="14" fill={LAB_COLORS.greenFill} stroke={LAB_COLORS.green} strokeWidth="2" />
            <text x="520" y="23" textAnchor="middle" fill="#6ee7b7" fontSize="14.5" fontWeight="800">
              Her ikisi de önemlidir! Yanlış veriler hatalı öğrenmeye yol açar, eksik veya çeşitliliği az veriler öğrenmeyi zorlaştırır.
            </text>
            <text x="520" y="43" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="13.5" fontWeight="700">
              Bu nedenle kaliteli, doğru, çeşitli ve uygun miktarda veriye ihtiyaç vardır.
            </text>
          </g>
        )}
      </g>

      {/* Ders Takip Kapanış Kimliği */}
      <g transform="translate(640, 620)">
        <rect x="-560" y="-36" width="1120" height="72" rx="20" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="3" />
        <text y="-6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="18" fontWeight="900">
          “Yapay zekânın başarısı, ona sağladığımız verinin kalitesiyle yakından ilişkilidir.”
        </text>
        <text y="20" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="14" fontWeight="800">
          DERS TAKİP · 6. Sınıf Bilişim Teknolojileri ve Yazılım
        </text>
      </g>
    </svg>
  );
}
