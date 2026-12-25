'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { cueStage, hasReachedCue } from '../../timeline';
import {
  AnemometerIcon,
  ArrowShape,
  BarometerGauge,
  IKLIM_COLORS,
  IKLIM_FONT,
  IklimBackground,
  IklimBanner,
  IklimHeader,
  MiniCloud,
  SunIcon,
  TurkeyMap,
  r2,
} from './shared';

/** SAHNE 5 — Sıcaklığı Etkileyen Coğrafi Faktörler */
export function IklimScene05TempGeographic(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'Şimdi bir düşün', fallbackProgress: 0.44 },
    { phrase: 'kentsel ısı adası', fallbackProgress: 0.8 },
  ]);
  const showSeaAnswer = hasReachedCue(props, 'karasal şehir', 0.6);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Sıcaklığı Etkileyen Coğrafi Faktörler"
        subtitle={
          st.stage === 0
            ? 'Bakı, yükselti ve indirgenmiş sıcaklık'
            : st.stage === 1
              ? 'Denizellik ve karasallık (özgül ısı farkı)'
              : 'Kentsel ısı adası'
        }
        accent={IKLIM_COLORS.warmText}
        thumbnail={thumbnail}
      />

      {/* ADIM A: Dağ profili — Bakı ve yükselti */}
      {st.stage === 0 && (
        <g>
          <SunIcon x={240} y={210} r={34} />
          <line x1="278" y1="240" x2="468" y2="386" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="264" y1="262" x2="418" y2="416" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />

          {/* Dağ silueti */}
          <polygon points="220,518 590,208 960,518" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" strokeLinejoin="round" />
          {/* Bakı yamacı (sıcak) */}
          <polygon points="220,518 590,208 590,518" fill="#FDE68A" fillOpacity="0.65" />
          {/* İndirgenmiş düzlem çizgisi */}
          <line x1="160" y1="518" x2="1120" y2="518" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="10 6" />
          <text x="1040" y="544" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="15" fontWeight="800">
            İndirgenmiş düzlem (0 m)
          </text>

          {/* Bakı etiketi */}
          <rect x="260" y="388" width="218" height="60" rx="14" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.5" />
          <text x="369" y="413" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="17" fontWeight="800">Bakı Yamacı</text>
          <text x="369" y="436" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">KYK: Güney · GYK: Kuzey</text>

          {/* Yükselti basamakları */}
          <rect x="708" y="218" width="332" height="122" rx="16" fill={IKLIM_COLORS.infoFill} fillOpacity="0.96" stroke={IKLIM_COLORS.infoBorder} strokeWidth="2.5" />
          <text x="874" y="254" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="20" fontWeight="800">Yükselti Etkisi</text>
          <text x="874" y="286" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="18" fontWeight="700">Her 200 m → -1 °C</text>
          <text x="874" y="316" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">İndirgenmiş haritada yükselti sıfırlanır</text>
        </g>
      )}

      {/* ADIM B: Denizel vs Karasal Şehir + Düşünme Sorusu */}
      {st.stage === 1 && (
        <g>
          {/* Denizel şehir */}
          <g transform="translate(360, 344)">
            <rect x="-240" y="-128" width="480" height="256" rx="20" fill={IKLIM_COLORS.coldFill} fillOpacity="0.96" stroke={IKLIM_COLORS.coldBorder} strokeWidth="2.8" />
            <path d="M -180,38 Q -120,20 -60,38 T 60,38 L 60,78 L -180,78 Z" fill="#38BDF8" />
            <rect x="78" y="18" width="120" height="60" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <text x="0" y="-82" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="24" fontWeight="800">Deniz Kıyısı</text>
            <text x="0" y="-50" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Yüksek özgül ısı · Yavaş ısınır/soğur</text>
            <text x="0" y="108" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="17" fontWeight="800">Sıcaklık farkı az</text>
          </g>

          {/* Karasal şehir */}
          <g transform="translate(920, 344)">
            <rect x="-240" y="-128" width="480" height="256" rx="20" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.8" />
            <rect x="-150" y="28" width="300" height="50" rx="6" fill="#E5D5B5" stroke="#B45309" strokeWidth="2" />
            <rect x="-46" y="-8" width="34" height="36" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <rect x="-2" y="-22" width="40" height="50" fill="#64748B" stroke="#334155" strokeWidth="2" />
            <text x="0" y="-82" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="24" fontWeight="800">Karasal Şehir</text>
            <text x="0" y="-50" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Düşük özgül ısı · Çabuk ısınır/soğur</text>
            <text x="0" y="108" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="17" fontWeight="800">
              {showSeaAnswer ? 'Cevap: Fark burada daha fazla!' : 'Düşün: Hangisinde fark daha fazla?'}
            </text>
          </g>
        </g>
      )}

      {/* ADIM C: Kentsel Isı Adası */}
      {st.stage === 2 && (
        <g transform="translate(640, 378)">
          {/* Sıcak hava kubbesi */}
          <path d="M -320,104 Q 0,-210 320,104 Z" fill="#EF4444" fillOpacity="0.16" stroke="#DC2626" strokeWidth="3" strokeDasharray="10 6" />
          {/* Kırsal ağaçlar sol ve sağ */}
          <g transform="translate(-390, 64)">
            <circle cx="0" cy="0" r="24" fill="#10B981" />
            <rect x="-4" y="16" width="8" height="24" fill="#78350F" />
            <circle cx="48" cy="6" r="18" fill="#059669" />
            <rect x="44" y="18" width="8" height="22" fill="#78350F" />
          </g>
          <g transform="translate(344, 64)">
            <circle cx="0" cy="0" r="24" fill="#10B981" />
            <rect x="-4" y="16" width="8" height="24" fill="#78350F" />
            <circle cx="48" cy="6" r="18" fill="#059669" />
            <rect x="44" y="18" width="8" height="22" fill="#78350F" />
          </g>
          {/* Şehir binaları */}
          <rect x="-190" y="-12" width="66" height="116" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
          <rect x="-108" y="-74" width="84" height="178" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="-8" y="-42" width="76" height="146" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
          <rect x="86" y="-88" width="74" height="192" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
          {/* Zemin */}
          <line x1="-470" y1="104" x2="470" y2="104" stroke="#334155" strokeWidth="4" />
          <rect x="-165" y="-154" width="330" height="44" rx="22" fill={IKLIM_COLORS.redFill} stroke={IKLIM_COLORS.redBorder} strokeWidth="2.5" />
          <text x="0" y="-125" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="20" fontWeight="800">
            Kentsel Isı Adası
          </text>
          <text x="-370" y="138" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="16" fontWeight="800">Kırsal (Daha Serin)</text>
          <text x="0" y="138" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="16" fontWeight="800">Beton &amp; Asfalt (Daha Sıcak)</text>
          <text x="370" y="138" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="16" fontWeight="800">Kırsal (Daha Serin)</text>
        </g>
      )}

      <IklimBanner
        text={
          st.stage === 1
            ? 'Temsili örnek: Özgül ısı farkı nedeniyle karasal şehirde fark daha fazladır'
            : 'Bakı, yükselti, özgül ısı ve kentsel ısı adası yerel sıcaklığı değiştirir'
        }
        accent={IKLIM_COLORS.warmBorder}
      />
    </svg>
  );
}

/** SAHNE 6 — Hava Basıncı, Basınç Merkezleri ve İzobarlar */
export function IklimScene06PressureCenters(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'alçak basınçta', fallbackProgress: 0.56 },
    { phrase: 'dinamik basınç', fallbackProgress: 0.84 },
  ]);
  const showEarAnswer = hasReachedCue(props, 'dış basınç düşer', 0.42);
  const needle = r2(-20 + progress * 40);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Hava Basıncı ve Basınç Merkezleri"
        subtitle={
          st.stage === 0
            ? 'Barometre · Standart basınç 1013 mb (hPa)'
            : st.stage === 1
              ? 'Alçak Basınç (Siklon) ve Yüksek Basınç (Antisiklon)'
              : 'Termik ve Dinamik Basınç Kuşakları'
        }
        accent={IKLIM_COLORS.purpleText}
        thumbnail={thumbnail}
      />

      {/* ADIM A: Barometre + İzobar + Kulak tıkanması */}
      {st.stage === 0 && (
        <g>
          <BarometerGauge x={260} y={336} value={1013} angleDeg={needle} label="1013 mb · 15 °C · 45°" scale={1.25} />

          {/* İzobar halkaları */}
          <g transform="translate(640, 336)">
            <ellipse cx="0" cy="0" rx="146" ry="98" fill="#EDE9FE" fillOpacity="0.55" stroke="#7C3AED" strokeWidth="2.5" />
            <ellipse cx="0" cy="0" rx="102" ry="66" fill="#DDD6FE" fillOpacity="0.6" stroke="#6D28D9" strokeWidth="2.5" />
            <ellipse cx="0" cy="0" rx="56" ry="36" fill="#C4B5FD" fillOpacity="0.7" stroke="#5B21B6" strokeWidth="2.5" />
            <text x="0" y="6" textAnchor="middle" fill={IKLIM_COLORS.purpleText} fontSize="16" fontWeight="800">1010</text>
            <text x="0" y="-44" textAnchor="middle" fill={IKLIM_COLORS.purpleText} fontSize="13" fontWeight="700">1015</text>
            <text x="0" y="-76" textAnchor="middle" fill={IKLIM_COLORS.purpleText} fontSize="13" fontWeight="700">1020</text>
            <text x="0" y="130" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="800">İzobar (Eş Basınç)</text>
          </g>

          {/* Kulak tıkanması sorusu */}
          <g transform="translate(1018, 336)">
            <rect x="-176" y="-114" width="352" height="228" rx="18" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.8" />
            <text x="0" y="-66" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="19" fontWeight="800">Günlük Hayattan Soru</text>
            <text x="0" y="-30" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="16" fontWeight="700">Yükseğe tırmanırken</text>
            <text x="0" y="-6" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="16" fontWeight="700">kulaklarımız neden tıkanır?</text>
            {showEarAnswer && (
              <g>
                <rect x="-150" y="18" width="300" height="72" rx="12" fill={IKLIM_COLORS.greenFill} stroke={IKLIM_COLORS.greenBorder} strokeWidth="2" />
                <text x="0" y="48" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="15" fontWeight="800">Dış basınç düşer</text>
                <text x="0" y="72" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">İç–dış fark kulak zarını gerer</text>
              </g>
            )}
          </g>
        </g>
      )}

      {/* ADIM B: Siklon vs Antisiklon */}
      {st.stage === 1 && (
        <g>
          {/* Alçak Basınç */}
          <g transform="translate(360, 354)">
            <rect x="-250" y="-176" width="500" height="352" rx="22" fill={IKLIM_COLORS.infoFill} fillOpacity="0.96" stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
            <text x="0" y="-134" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="24" fontWeight="800">
              Alçak Basınç (Siklon)
            </text>
            <MiniCloud x={0} y={-74} scale={0.95} fill="#E0F2FE" stroke="#0284C7" />
            {/* Çevreden merkeze + yükselici oklar */}
            <ArrowShape id="cyclone-up" x1={0} y1={66} x2={0} y2={-28} color="#0284C7" width={5} />
            <ArrowShape id="cyclone-l" x1={-150} y1={86} x2={-24} y2={86} color="#0369A1" width={4.5} />
            <ArrowShape id="cyclone-r" x1={150} y1={86} x2={24} y2={86} color="#0369A1" width={4.5} />
            <text x="0" y="128" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="700">Çevreden merkeze · Yükselici</text>
            <text x="0" y="156" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="16" fontWeight="700">Bulutlu ve yağışlı</text>
          </g>

          {/* Yüksek Basınç */}
          <g transform="translate(920, 354)">
            <rect x="-250" y="-176" width="500" height="352" rx="22" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="3" />
            <text x="0" y="-134" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="24" fontWeight="800">
              Yüksek Basınç (Antisiklon)
            </text>
            <SunIcon x={0} y={-74} r={22} />
            {/* Alçalıcı + merkezden çevreye */}
            <ArrowShape id="anti-down" x1={0} y1={-24} x2={0} y2={68} color="#D97706" width={5} />
            <ArrowShape id="anti-l" x1={-24} y1={86} x2={-150} y2={86} color="#B45309" width={4.5} />
            <ArrowShape id="anti-r" x1={24} y1={86} x2={150} y2={86} color="#B45309" width={4.5} />
            <text x="0" y="128" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="700">Merkezden çevreye · Alçalıcı</text>
            <text x="0" y="156" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="16" fontWeight="700">Açık ve kararlı hava</text>
          </g>
        </g>
      )}

      {/* ADIM C: Termik & Dinamik kuşaklar */}
      {st.stage === 2 && (
        <g transform="translate(640, 344)">
          <rect x="-460" y="-170" width="920" height="340" rx="22" fill={IKLIM_COLORS.neutralFill} fillOpacity="0.96" stroke={IKLIM_COLORS.purpleBorder} strokeWidth="3" />
          {[
            { lat: '90° Kutup', type: 'Termik YB', color: '#0891B2', y: -120 },
            { lat: '60° Enlemi', type: 'Dinamik AB', color: '#0284C7', y: -42 },
            { lat: '30° Enlemi', type: 'Dinamik YB', color: '#D97706', y: 36 },
            { lat: '0° Ekvator', type: 'Termik AB', color: '#DC2626', y: 114 },
          ].map((row) => (
            <g key={row.lat} transform={`translate(0, ${row.y})`}>
              <rect x="-400" y="-26" width="800" height="52" rx="14" fill={row.color} fillOpacity="0.12" stroke={row.color} strokeWidth="2.2" />
              <text x="-220" y="7" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="20" fontWeight="800">{row.lat}</text>
              <text x="160" y="7" textAnchor="middle" fill={row.color} fontSize="20" fontWeight="800">{row.type}</text>
            </g>
          ))}
        </g>
      )}

      <IklimBanner
        text="Yükselti arttıkça gaz yoğunluğu azalır ve hava basıncı düşer"
        accent={IKLIM_COLORS.purpleBorder}
      />
    </svg>
  );
}

/** SAHNE 7 — Türkiye'yi Etkileyen Basınç Merkezleri */
export function IklimScene07TurkeyPressure(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'Yaz geldiğinde', fallbackProgress: 0.5 },
  ]);
  const isSummer = st.stage >= 1;

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Türkiye’yi Etkileyen Basınç Merkezleri"
        subtitle={isSummer ? 'Yaz Mevsimi: Asor ve Basra' : 'Kış Mevsimi: İzlanda ve Sibirya'}
        accent={isSummer ? IKLIM_COLORS.warmText : IKLIM_COLORS.coldText}
        thumbnail={thumbnail}
      />

      <TurkeyMap x={640} y={362} scale={1.45} showMountains fill="#F1F5F9" stroke="#475569" />

      {!isSummer ? (
        <g>
          {/* İzlanda (KB) */}
          <g transform="translate(215, 226)">
            <rect x="-152" y="-56" width="304" height="112" rx="18" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
            <text x="0" y="-12" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="21" fontWeight="800">İzlanda (DAB)</text>
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Ilık ve yağışlı kış</text>
          </g>
          <ArrowShape id="izlanda-arrow" x1={372} y1={256} x2={520} y2={308} color="#0284C7" width={6} />

          {/* Sibirya (KD) */}
          <g transform="translate(1065, 226)">
            <rect x="-152" y="-56" width="304" height="112" rx="18" fill={IKLIM_COLORS.coldFill} stroke={IKLIM_COLORS.coldBorder} strokeWidth="3" />
            <text x="0" y="-12" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="21" fontWeight="800">Sibirya (TYB)</text>
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Aşırı soğuk ve ayaz</text>
          </g>
          <ArrowShape id="sibirya-arrow" x1={908} y1={256} x2={768} y2={308} color="#0891B2" width={6} />
        </g>
      ) : (
        <g>
          {/* Asor (GB) */}
          <g transform="translate(215, 488)">
            <rect x="-152" y="-56" width="304" height="112" rx="18" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="3" />
            <text x="0" y="-12" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="21" fontWeight="800">Asor (DYB)</text>
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Yaz kuraklığı · Kış ılıtır</text>
          </g>
          <ArrowShape id="asor-arrow" x1={372} y1={454} x2={518} y2={410} color="#D97706" width={6} />

          {/* Basra (GD) */}
          <g transform="translate(1065, 488)">
            <rect x="-152" y="-56" width="304" height="112" rx="18" fill={IKLIM_COLORS.redFill} stroke={IKLIM_COLORS.redBorder} strokeWidth="3" />
            <text x="0" y="-12" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="21" fontWeight="800">Basra (TAB)</text>
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Çöl sıcakları ve kuru hava</text>
          </g>
          <ArrowShape id="basra-arrow" x1={908} y1={454} x2={772} y2={410} color="#DC2626" width={6} />
        </g>
      )}

      <IklimBanner
        text={isSummer ? 'Yaz: Asor ve Basra sıcaklık ve kuraklığı belirler' : 'Kış: İzlanda yağışlı/ılık, Sibirya soğuk/ayaz getirir'}
        accent={isSummer ? IKLIM_COLORS.warmBorder : IKLIM_COLORS.coldBorder}
      />
    </svg>
  );
}

/** SAHNE 8 — Rüzgârlar: Oluşum, Sürekli ve Devirli */
export function IklimScene08GlobalWinds(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'Alizeler', fallbackProgress: 0.56 },
    { phrase: 'yaz musonu', fallbackProgress: 0.78 },
  ]);
  const showFanAnswer = hasReachedCue(props, 'Yelpaze havayı', 0.36);
  const spin = r2(progress * 540);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Rüzgârlar: Sürekli ve Devirli"
        subtitle={
          st.stage === 0
            ? 'Yüksek basınçtan alçak basınca yatay hava hareketi'
            : st.stage === 1
              ? 'Alize, Batı ve Kutup rüzgârları (KYK sağa, GYK sola)'
              : 'Muson rüzgârları'
        }
        accent={IKLIM_COLORS.infoText}
        thumbnail={thumbnail}
      />

      {/* ADIM A: YB -> AB + Anemometre + Yelpaze sorusu */}
      {st.stage === 0 && (
        <g>
          <g transform="translate(260, 326)">
            <rect x="-110" y="-66" width="220" height="132" rx="18" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="3" />
            <text x="0" y="-8" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="28" fontWeight="800">YB</text>
            <text x="0" y="26" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Yüksek Basınç</text>
          </g>

          <ArrowShape id="wind-yb-ab" x1={392} y1={326} x2={608} y2={326} color="#0284C7" width={8} />
          <AnemometerIcon x={500} y={248} spinDeg={spin} scale={0.9} />
          <text x="500" y="378" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="17" fontWeight="800">Anemometre (m/sn, km/sa)</text>

          <g transform="translate(730, 326)">
            <rect x="-110" y="-66" width="220" height="132" rx="18" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
            <text x="0" y="-8" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="28" fontWeight="800">AB</text>
            <text x="0" y="26" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Alçak Basınç</text>
          </g>

          {/* Kâğıt yelpaze sorusu */}
          <g transform="translate(1050, 326)">
            <rect x="-166" y="-114" width="332" height="228" rx="18" fill={IKLIM_COLORS.neutralFill} stroke={IKLIM_COLORS.neutralBorder} strokeWidth="2.8" />
            <text x="0" y="-66" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="19" fontWeight="800">Kâğıt Yelpaze Sorusu</text>
            <text x="0" y="-32" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="16" fontWeight="600">Yelpaze rüzgârla</text>
            <text x="0" y="-8" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="16" fontWeight="600">neden benzerlik taşır?</text>
            {showFanAnswer && (
              <g>
                <rect x="-144" y="18" width="288" height="72" rx="12" fill={IKLIM_COLORS.greenFill} stroke={IKLIM_COLORS.greenBorder} strokeWidth="2" />
                <text x="0" y="48" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="15" fontWeight="800">Sıkışan hava (YB)</text>
                <text x="0" y="72" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Düşük basınçlı alana akar</text>
              </g>
            )}
          </g>
        </g>
      )}

      {/* ADIM B: Dünya sürekli rüzgârlar */}
      {st.stage === 1 && (
        <g transform="translate(640, 344)">
          <circle cx="0" cy="0" r="186" fill="#E0F2FE" stroke="#0369A1" strokeWidth="3.5" />
          <line x1="-186" y1="0" x2="186" y2="0" stroke="#0F172A" strokeWidth="2" strokeDasharray="8 5" />
          <line x1="-161" y1="-92" x2="161" y2="-92" stroke="#D97706" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="-132" y1="-132" x2="132" y2="-132" stroke="#0284C7" strokeWidth="2" strokeDasharray="6 4" />
          {/* Alizeler (30° -> 0°, sağa sapma) */}
          <path d="M 42,-82 Q 8,-44 -28,-8" fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" markerEnd="url(#w-red)" />
          {/* Batı rüzgârları (30° -> 60°) */}
          <path d="M -52,-96 Q -4,-114 54,-128" fill="none" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" markerEnd="url(#w-amber)" />
          {/* Kutup rüzgârları (90° -> 60°) */}
          <path d="M 18,-172 Q -6,-154 -36,-138" fill="none" stroke="#0891B2" strokeWidth="4.5" strokeLinecap="round" markerEnd="url(#w-cyan)" />
          <defs>
            <marker id="w-red" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0,1 L 11,6 L 0,11 Z" fill="#DC2626" /></marker>
            <marker id="w-amber" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0,1 L 11,6 L 0,11 Z" fill="#D97706" /></marker>
            <marker id="w-cyan" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0,1 L 11,6 L 0,11 Z" fill="#0891B2" /></marker>
          </defs>
          {/* Sağda kısa etiketler */}
          <g transform="translate(245, -144)">
            <text x="0" y="0" fill="#0891B2" fontSize="19" fontWeight="800">Kutup (90° → 60°)</text>
            <text x="0" y="54" fill="#B45309" fontSize="19" fontWeight="800">Batı (30° → 60°)</text>
            <text x="0" y="108" fill="#B91C1C" fontSize="19" fontWeight="800">Alize (30° → 0°)</text>
            <text x="0" y="162" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="700">KYK: Sağa · GYK: Sola</text>
          </g>
        </g>
      )}

      {/* ADIM C: Yaz ve Kış Musonu */}
      {st.stage === 2 && (
        <g>
          <g transform="translate(350, 356)">
            <rect x="-250" y="-158" width="500" height="316" rx="22" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
            <text x="0" y="-114" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="24" fontWeight="800">Yaz Musonu</text>
            <rect x="-210" y="40" width="210" height="58" fill="#38BDF8" rx="6" />
            <rect x="0" y="28" width="210" height="70" fill="#86EFAC" rx="6" />
            <ArrowShape id="monsoon-summer" x1={-120} y1={-14} x2={120} y2={-14} color="#0284C7" width={6} />
            <MiniCloud x={110} y={-56} scale={0.7} fill="#E0F2FE" stroke="#0369A1" />
            <text x="0" y="130" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="18" fontWeight="800">Denizden karaya · Bol yağışlı</text>
          </g>
          <g transform="translate(930, 356)">
            <rect x="-250" y="-158" width="500" height="316" rx="22" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="3" />
            <text x="0" y="-114" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="24" fontWeight="800">Kış Musonu</text>
            <rect x="-210" y="40" width="210" height="58" fill="#38BDF8" rx="6" />
            <rect x="0" y="28" width="210" height="70" fill="#E5D5B5" rx="6" />
            <ArrowShape id="monsoon-winter" x1={120} y1={-14} x2={-120} y2={-14} color="#D97706" width={6} />
            <SunIcon x={110} y={-56} r={18} />
            <text x="0" y="130" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="18" fontWeight="800">Karadan denize · Kuru hava</text>
          </g>
        </g>
      )}

      <IklimBanner
        text="Basınç farkı büyüdükçe rüzgâr hızlanır; mesafe ve sürtünme hızı azaltır"
        accent={IKLIM_COLORS.infoBorder}
      />
    </svg>
  );
}
