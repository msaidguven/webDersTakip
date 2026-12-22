'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedRay,
  EyeModel,
  FlatMirrorSurface,
  LabLamp,
  OPTICS_COLORS,
  OpticsHeader,
  OpticsLabBg,
} from './shared';

/** SAHNE 1 — KARANLIK ODADAKİ GİZEM */
export function IyScene01KaranlikOda(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  // İlk 10 saniyede (0..0.38) karanlık -> el düğmeye uzanır -> ışık açılır
  const handReachT = easeOutCubic(cueProgress(props, 'ışığı açtığımızda', 0.18, 0.34, 0.7));
  const lightOnT = easeOutCubic(cueProgress(props, 'görünür hâle', 0.3, 0.46, 0.8));
  const camZoom = easeInOutCubic(segment(progress, 0.4, 0.78));
  const incidentRayT = easeInOutCubic(cueProgress(props, 'yansıyan ışığın', 0.5, 0.7, 0.9));
  const reflectRayT = easeInOutCubic(cueProgress(props, 'gözümüze ulaşması', 0.64, 0.88, 1.0));
  const questionIn = easeOutBack(cueProgress(props, 'temelini', 0.76, 0.92, 0.7));

  const ambient = lerp(0.12, 1, lightOnT);
  const camScale = lerp(1.0, 1.09, camZoom);
  const camShiftX = lerp(0, -45, camZoom);
  const camShiftY = lerp(0, -18, camZoom);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <LabLamp x={240} y={180} angleDeg={32} isOn />
        <rect x="470" y="425" width="150" height="44" rx="8" fill="#2563EB" />
        <EyeModel x={1020} y={240} scale={1.35} receivingGlow={0.8} />
        <AnimatedRay x1={270} y1={195} x2={540} y2={420} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
        <AnimatedRay x1={540} y1={420} x2={970} y2={240} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />

      <g transform={`translate(${640 + camShiftX}, ${360 + camShiftY}) scale(${camScale}) translate(-640, -360)`}>
        {/* Oda duvarı ve zemin */}
        <rect x="0" y="0" width="1280" height="535" fill="#070D1D" fillOpacity={lerp(0.72, 0.12, lightOnT)} />
        <rect x="0" y="535" width="1280" height="185" fill="#0B152C" />
        <line x1="0" y1="535" x2="1280" y2="535" stroke={OPTICS_COLORS.border} strokeWidth="2" />

        {/* Duvar anahtarı ve uzanan el */}
        <g transform="translate(115, 290)">
          <rect x="-24" y="-36" width="48" height="72" rx="10" fill="#1E293B" stroke={OPTICS_COLORS.border} strokeWidth="2" />
          <rect
            x="-10"
            y={lightOnT > 0.35 ? -16 : 2}
            width="20"
            height="16"
            rx="4"
            fill={lightOnT > 0.35 ? OPTICS_COLORS.yellow : '#64748B'}
          />
          {handReachT > 0.05 && handReachT < 0.95 && (
            <g transform={`translate(${lerp(-90, -14, handReachT)}, 14)`}>
              <rect x="-70" y="-12" width="76" height="24" rx="12" fill="#E2A87E" />
              <circle cx="8" cy="0" r="10" fill="#E2A87E" />
            </g>
          )}
        </g>

        {/* Tavan / Masa Lambası */}
        <LabLamp x={270} y={165} angleDeg={32} isOn={lightOnT > 0.25} />
        {lightOnT > 0.05 && (
          <polygon
            points="300,175 360,520 960,520 322,150"
            fill={OPTICS_COLORS.yellow}
            fillOpacity={0.13 * lightOnT}
          />
        )}

        {/* Sandalye (arka planda sade silüet -> aydınlanınca net) */}
        <g transform="translate(360, 405)" opacity={ambient}>
          <rect x="-46" y="-85" width="14" height="190" rx="5" fill="#334155" />
          <rect x="-46" y="20" width="94" height="16" rx="6" fill="#475569" />
          <rect x="34" y="34" width="14" height="71" rx="5" fill="#334155" />
        </g>

        {/* Masa */}
        <g opacity={Math.max(0.22, ambient)}>
          <rect x="440" y="425" width="430" height="22" rx="8" fill="#1E3A5F" stroke={OPTICS_COLORS.sky} strokeWidth="2" />
          <rect x="470" y="447" width="18" height="110" rx="5" fill="#152B49" />
          <rect x="822" y="447" width="18" height="110" rx="5" fill="#152B49" />
        </g>

        {/* Masadaki Kitap (odak nesnesi) */}
        <g transform="translate(620, 405)" opacity={ambient}>
          <polygon points="-70,18 58,18 74,-8 -54,-8" fill="#2563EB" stroke="#93C5FD" strokeWidth="2.5" />
          <polygon points="-70,18 -70,30 58,30 58,18" fill="#F1F5F9" />
          <polygon points="58,18 74,-8 74,4 58,30" fill="#CBD5E1" />
          <text x="2" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="800">
            Kitap
          </text>
        </g>

        {/* Göz simgesi */}
        <g opacity={Math.max(0.25, lightOnT)}>
          <EyeModel x={1055} y={240} scale={1.45} receivingGlow={reflectRayT} />
          <text x={1055} y="308" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="18" fontWeight="800">
            Gözümüz
          </text>
        </g>

        {/* Işık ışınları: Kaynak -> Kitap -> Göz */}
        <AnimatedRay x1={302} y1={178} x2={615} y2={402} t={incidentRayT} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
        <AnimatedRay x1={615} y1={402} x2={1002} y2={242} t={reflectRayT} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
      </g>

      {/* Ekran sorusu (ilk 10 sn sonrasında belirir) */}
      {questionIn > 0.05 && (
        <g transform={`translate(240, ${594 + (1 - questionIn) * 16})`}>
          <rect width="800" height="72" rx="18" fill={OPTICS_COLORS.navy} fillOpacity="0.96" stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
          <text x="400" y="45" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="25" fontWeight="900">
            Bir cismi görmemizi sağlayan nedir?
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 2 — YANSIMA NEDİR? */
export function IyScene02YansimaNedir(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  // İki kez oynatılır: ilk normal hız (0.05..0.46), ikinci yavaşlatılmış tekrar (0.50..0.95)
  const firstIn = easeInOutCubic(segment(progress, 0.06, 0.25));
  const firstOut = easeInOutCubic(segment(progress, 0.25, 0.44));
  const secondCycle = progress >= 0.48;
  const secondIn = easeInOutCubic(segment(progress, 0.5, 0.72));
  const secondOut = easeInOutCubic(segment(progress, 0.72, 0.94));

  const inT = secondCycle ? secondIn : firstIn;
  const outT = secondCycle ? secondOut : firstOut;

  const cx = 640;
  const cy = 465;
  const hitX = cx;
  const hitY = cy;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <FlatMirrorSurface x1={240} x2={1040} y={470} />
        <LabLamp x={310} y={200} angleDeg={38} isOn />
        <AnimatedRay x1={335} y1={220} x2={640} y2={470} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
        <AnimatedRay x1={640} y1={470} x2={945} y2={220} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader
        title="Yansıma Nedir?"
        subtitle="Doğrusal ilerleyen ışık yüzeye çarpıp geri döner"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.cyan}
      />

      {/* Laboratuvar Sahnesi */}
      <g>
        <LabLamp x={310} y={205} angleDeg={37} isOn />
        <FlatMirrorSurface x1={230} x2={1050} y={cy} label="Düz Yansıtıcı Yüzey" />

        <AnimatedRay x1={336} y1={224} x2={hitX} y2={hitY} t={inT} color={OPTICS_COLORS.yellow} strokeWidth={5.5} arrowAtMid />
        {inT > 0.92 && (
          <circle cx={hitX} cy={hitY} r="10" fill={OPTICS_COLORS.yellow} stroke={OPTICS_COLORS.white} strokeWidth="2.5" />
        )}
        <AnimatedRay x1={hitX} y1={hitY} x2={944} y2={224} t={outT} color={OPTICS_COLORS.cyan} strokeWidth={5.5} arrowAtMid />

        {/* Yavaşlatılmış tekrar göstergesi */}
        {secondCycle && (
          <g transform="translate(880, 150)">
            <rect width="230" height="42" rx="12" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2" />
            <text x="115" y="27" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="16" fontWeight="800">
              Yavaşlatılmış Tekrar
            </text>
          </g>
        )}
      </g>

      {/* Ekran metni */}
      <g transform="translate(170, 566)">
        <rect width="940" height="78" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
        <text x="470" y="48" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="25" fontWeight="900">
          Yansıma = Işığın geldiği ortama geri dönmesi
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 3 — AY NEDEN PARLAR? */
export function IyScene03AyNedenParlar(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const sunRayT = easeInOutCubic(cueProgress(props, 'Güneş', 0.1, 0.45, 1.0));
  const moonRayT = easeInOutCubic(cueProgress(props, 'yansıttığı', 0.42, 0.78, 1.0));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <circle cx="230" cy="360" r="85" fill={OPTICS_COLORS.yellow} />
        <circle cx="660" cy="240" r="52" fill="#CBD5E1" />
        <circle cx="1040" cy="420" r="68" fill="#2563EB" />
        <AnimatedRay x1={320} y1={335} x2={605} y2={255} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
        <AnimatedRay x1={715} y1={265} x2={970} y2={390} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader
        title="Ay Neden Parlar?"
        subtitle="Her parlak cisim kendi ışığını üretmez"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.yellow}
      />

      {/* Yıldızlar */}
      {[
        [140, 180], [420, 150], [880, 165], [1140, 210], [520, 490], [820, 505],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r="2.5" fill={OPTICS_COLORS.white} fillOpacity="0.45" />
      ))}

      {/* 1. Güneş (Işık Kaynağı) */}
      <g transform="translate(220, 360)">
        <circle r="108" fill={OPTICS_COLORS.yellow} fillOpacity="0.16" />
        <circle r="80" fill={OPTICS_COLORS.yellow} />
        <text y="118" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
          Güneş
        </text>
        <text y="144" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="16" fontWeight="700">
          Işık Kaynağı
        </text>
      </g>

      {/* 2. Ay (Yansıtıcı Cisim) */}
      <g transform="translate(650, 235)">
        <circle r="54" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
        <circle cx="-18" cy="-14" r="9" fill="#94A3B8" />
        <circle cx="16" cy="12" r="11" fill="#94A3B8" />
        <circle cx="-8" cy="22" r="6" fill="#94A3B8" />
        <text y="92" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="22" fontWeight="900">
          Ay
        </text>
        <text y="118" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="16" fontWeight="700">
          Işığı Yansıtır
        </text>
      </g>

      {/* 3. Dünya */}
      <g transform="translate(1040, 405)">
        <circle r="72" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="3" />
        <path d="M -24 -32 Q 0 -10 26 -28 Q 36 10 8 34 Q -28 20 -24 -32 Z" fill="#22C55E" fillOpacity="0.88" />
        <text y="108" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="22" fontWeight="900">
          Dünya
        </text>
      </g>

      {/* Işınlar */}
      <AnimatedRay x1={305} y1={336} x2={592} y2={252} t={sunRayT} color={OPTICS_COLORS.yellow} strokeWidth={5.5} arrowAtMid />
      <AnimatedRay x1={706} y1={258} x2={966} y2={372} t={moonRayT} color={OPTICS_COLORS.cyan} strokeWidth={5.5} arrowAtMid />

      {/* Alt Ekran Metni */}
      <g transform="translate(240, 582)">
        <rect width="800" height="72" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="400" y="45" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="24" fontWeight="900">
          Ay ışık kaynağı değildir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 4 — GÜNLÜK HAYATTA YANSIMA (Ayna, Durgun Su, Trafik Levhası + Fotoğraf Aydınlatması) */
export function IyScene04GunlukHayat(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  // 4 kısa görsel odak: 0..0.24 Ayna, 0.24..0.48 Durgun Su, 0.48..0.74 Trafik Levhası, 0.74..1.0 Fotoğraf Aydınlatması
  const activeStage = progress < 0.24 ? 1 : progress < 0.48 ? 2 : progress < 0.74 ? 3 : 4;
  const localT =
    activeStage === 1
      ? easeInOutCubic(segment(progress, 0.02, 0.22))
      : activeStage === 2
        ? easeInOutCubic(segment(progress, 0.25, 0.45))
        : activeStage === 3
          ? easeInOutCubic(segment(progress, 0.49, 0.7))
          : easeInOutCubic(segment(progress, 0.75, 0.95));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <rect x="160" y="150" width="960" height="420" rx="28" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="3" />
        <text x="640" y="370" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="46" fontWeight="900">
          Yansıma Her Yerde!
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader
        title="Günlük Hayatta Yansıma"
        subtitle="Yansıma her yerde!"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.cyan}
      />

      {/* Ana Görsel Sahne Kutusu */}
      <g transform="translate(100, 114)">
        <rect width="1080" height="456" rx="26" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.border} strokeWidth="2.5" />

        {/* 1. Aynada Kendini Gören Öğrenci */}
        {activeStage === 1 && (
          <g>
            <text x="540" y="48" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="24" fontWeight="900">
              1. Aynada Kendimizi Görmemiz
            </text>
            <LabLamp x={180} y={135} angleDeg={32} isOn />
            {/* Öğrenci silüeti */}
            <g transform="translate(360, 310)">
              <circle cx="0" cy="-75" r="34" fill="#FDE68A" />
              <rect x="-28" y="-36" width="56" height="110" rx="16" fill="#2563EB" />
              <text y="106" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="18" fontWeight="800">Öğrenci</text>
            </g>
            {/* Dikey Ayna */}
            <rect x="780" y="135" width="18" height="240" rx="6" fill="#BAE6FD" stroke={OPTICS_COLORS.white} strokeWidth="3" />
            <text x="789" y="405" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="18" fontWeight="800">Ayna</text>
            {/* Işınlar: Lamba -> Öğrenci -> Ayna -> Öğrenci (sıralı) */}
            <AnimatedRay x1={210} y1={150} x2={355} y2={235} t={segment(localT, 0, 0.34)} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
            <AnimatedRay x1={385} y1={235} x2={778} y2={225} t={segment(localT, 0.34, 0.68)} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
            <AnimatedRay x1={778} y1={225} x2={394} y2={235} t={segment(localT, 0.68, 1)} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
          </g>
        )}

        {/* 2. Durgun Suda Ağaç Görüntüsü */}
        {activeStage === 2 && (
          <g>
            <text x="540" y="48" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="24" fontWeight="900">
              2. Durgun Su Üzerinde Ağaç Görüntüsü
            </text>
            {/* Ağaç */}
            <g transform="translate(290, 275)">
              <rect x="-14" y="-20" width="28" height="75" fill="#92400E" />
              <circle cx="0" cy="-58" r="54" fill="#16A34A" />
              <text y="82" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="18" fontWeight="800">Ağaç</text>
            </g>
            {/* Durgun su yüzeyi */}
            <rect x="160" y="330" width="760" height="65" rx="10" fill="#0E7490" fillOpacity="0.45" stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
            <text x="540" y="424" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="18" fontWeight="800">Durgun Su Yüzeyi</text>
            {/* Göz */}
            <EyeModel x={840} y={190} scale={1.25} receivingGlow={segment(localT, 0.5, 1)} />
            <AnimatedRay x1={315} y1={225} x2={540} y2={330} t={segment(localT, 0, 0.5)} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
            <AnimatedRay x1={540} y1={330} x2={795} y2={195} t={segment(localT, 0.5, 1)} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
          </g>
        )}

        {/* 3. Gece Araç Farı ve Trafik Levhası */}
        {activeStage === 3 && (
          <g>
            <text x="540" y="48" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="24" fontWeight="900">
              3. Gece Araç Farıyla Parlayan Trafik Levhası
            </text>
            {/* Araç silüeti */}
            <g transform="translate(240, 325)">
              <rect x="-90" y="-28" width="180" height="58" rx="14" fill="#334155" stroke={OPTICS_COLORS.sky} strokeWidth="2" />
              <circle cx="-50" cy="34" r="18" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
              <circle cx="50" cy="34" r="18" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
              <circle cx="88" cy="-4" r="10" fill={OPTICS_COLORS.yellow} />
              <text y="76" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="18" fontWeight="800">Araç Farı (Kaynak)</text>
            </g>
            {/* Trafik levhası */}
            <g transform="translate(835, 250)">
              <rect x="-5" y="25" width="10" height="125" fill="#94A3B8" />
              <polygon points="0,-52 52,32 -52,32" fill={OPTICS_COLORS.yellow} stroke="#FFFFFF" strokeWidth="4" />
              <text y="176" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="18" fontWeight="800">
                Trafik Levhası (Işık kaynağı değil!)
              </text>
            </g>
            <AnimatedRay x1={335} y1={320} x2={795} y2={245} t={segment(localT, 0, 0.5)} color={OPTICS_COLORS.yellow} strokeWidth={5} arrowAtMid />
            <AnimatedRay x1={795} y1={245} x2={315} y2={290} t={segment(localT, 0.5, 1)} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
          </g>
        )}

        {/* 4. Fotoğrafta Aydınlatmanın Önemi */}
        {activeStage === 4 && (
          <g>
            <text x="540" y="48" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="24" fontWeight="900">
              4. Fotoğraf Çekiminde Aydınlatmanın Önemi
            </text>
            {/* Yetersiz ışık */}
            <g transform="translate(150, 100)">
              <rect width="340" height="270" rx="18" fill="#0B1222" stroke={OPTICS_COLORS.border} strokeWidth="2" />
              <circle cx="170" cy="125" r="52" fill="#334155" />
              <text x="170" y="220" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="18" fontWeight="800">
                Az Işık: Renk ve ayrıntı belirsiz
              </text>
            </g>
            {/* İyi aydınlatma */}
            <g transform="translate(590, 100)">
              <rect width="340" height="270" rx="18" fill="#13294B" stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
              <circle cx="170" cy="125" r="52" fill="#EF4444" stroke="#FDE047" strokeWidth="4" />
              <circle cx="155" cy="110" r="12" fill="#FFFFFF" fillOpacity="0.45" />
              <text x="170" y="220" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="18" fontWeight="800">
                Yeterli Işık: Net renk ve ayrıntı
              </text>
            </g>
            <AnimatedRay x1={520} y1={130} x2={720} y2={215} t={localT} color={OPTICS_COLORS.yellow} strokeWidth={4.5} />
          </g>
        )}
      </g>

      {/* Alt şerit */}
      <g transform="translate(260, 594)">
        <rect width="760" height="66" rx="16" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
        <text x="380" y="42" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="24" fontWeight="900">
          Yansıma her yerde!
        </text>
      </g>
    </svg>
  );
}
