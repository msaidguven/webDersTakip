'use client';

import React from 'react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { r2 as round2, WEATHER_COLORS, WEATHER_FONT, WeatherBackground, WeatherSceneHeader } from './shared';

/** Sahne 1: Açılış olayı — Güneş altında yanıltıcı termometre ve gece don sürprizi */
export function WeatherScene01Opening(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const tempRise = easeOutCubic(cueProgress(props, 'yirmi dört', 0.12, 0.34, 1.2));
  const doubtReached = hasReachedCue(props, 'yanıltıyorsa', 0.44);
  const frostReached = hasReachedCue(props, 'don bekleniyorsa', 0.58);
  const titleReached = hasReachedCue(props, 'hava olaylarını', 0.78);

  const mercuryHeight = lerp(46, 178, tempRise);
  const skyTint = frostReached ? 0.42 : 0;

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Açılış olayı: Güneşli bahar sabahında yanıltıcı termometre"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.blue} idSuffix="s1" />

      {/* Üst rozet */}
      {!thumbnail && (
        <g transform="translate(60, 26)">
          <rect width="194" height="32" rx="16" fill={WEATHER_COLORS.ink} />
          <circle cx="18" cy="16" r="5" fill="#38BDF8" />
          <text x="32" y="21" fill="#F8FAFC" fontSize="14" fontWeight="700">
            9. Sınıf · Coğrafya
          </text>
        </g>
      )}

      {/* Ana bahar bahçesi sahnesi */}
      <g transform="translate(100, 96)">
        <rect
          x="0"
          y="0"
          width="1080"
          height="460"
          rx="28"
          fill="#E8F3FC"
          stroke={WEATHER_COLORS.blue}
          strokeWidth="3"
        />

        {/* Gökyüzü kararma katmanı (don bekleniyorsa) */}
        <rect
          x="3"
          y="3"
          width="1074"
          height="326"
          rx="25"
          fill="#64748B"
          opacity={skyTint}
        />

        {/* Güneş ve doğrudan ışınlar */}
        <g transform="translate(150, 98)">
          <circle r="48" fill="#F59E0B" />
          <circle r="34" fill="#FDE68A" />
          {[0, 35, 70, 105, 140].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = round2(Math.cos(rad) * 58);
            const y1 = round2(Math.sin(rad) * 58);
            const x2 = round2(Math.cos(rad) * 96);
            const y2 = round2(Math.sin(rad) * 96);
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#D97706"
                strokeWidth="5"
                strokeLinecap="round"
                opacity={frostReached ? 0.35 : 0.9}
              />
            );
          })}
        </g>

        {/* Zemin */}
        <rect x="3" y="330" width="1074" height="127" rx="0" fill="#D1FAE5" />
        <line x1="3" y1="330" x2="1077" y2="330" stroke="#059669" strokeWidth="3" />

        {/* Okul duvarı ve duvara asılı termometre */}
        <g transform="translate(310, 128)">
          <rect x="0" y="0" width="170" height="202" rx="10" fill="#F8FBFF" stroke="#94A3B8" strokeWidth="3" />
          <rect x="38" y="24" width="94" height="154" rx="16" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
          {/* Tüp */}
          <rect x="75" y="42" width="20" height="106" rx="10" fill="#E2E8F0" />
          <rect
            x="79"
            y={148 - Math.min(100, mercuryHeight * 0.56)}
            width="12"
            height={Math.min(100, mercuryHeight * 0.56)}
            rx="6"
            fill={WEATHER_COLORS.red}
          />
          <circle cx="85" cy="154" r="18" fill={WEATHER_COLORS.red} />
          {/* Değer etiketi */}
          <g transform="translate(188, 56)">
            <rect width="128" height="62" rx="16" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="2.5" />
            <text x="64" y="41" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="28" fontWeight="900">
              {tempRise > 0.65 ? '24 °C' : '16 °C'}
            </text>
          </g>
          {/* Doğrudan güneş oku */}
          <line
            x1="-90"
            y1="-6"
            x2="32"
            y2="62"
            stroke="#D97706"
            strokeWidth="4"
            strokeDasharray="10 8"
            opacity={frostReached ? 0.35 : 0.95}
          />
        </g>

        {/* Öğrenci silüeti */}
        <g transform="translate(760, 178)">
          <circle cx="0" cy="0" r="30" fill={WEATHER_COLORS.ink} />
          <path d="M-36,42 Q0,28 36,42 L44,128 L-44,128 Z" fill={WEATHER_COLORS.blueDark} />
          <line x1="-18" y1="128" x2="-22" y2="190" stroke={WEATHER_COLORS.ink} strokeWidth="14" strokeLinecap="round" />
          <line x1="18" y1="128" x2="22" y2="190" stroke={WEATHER_COLORS.ink} strokeWidth="14" strokeLinecap="round" />
          {doubtReached && (
            <g transform="translate(56, -42)">
              <rect width="150" height="58" rx="18" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.red} strokeWidth="3" />
              <text x="75" y="38" textAnchor="middle" fill={WEATHER_COLORS.redDark} fontSize="22" fontWeight="900">
                Yanıltıcı mı?
              </text>
            </g>
          )}
        </g>

        {/* Gece don uyarısı bulutu */}
        {frostReached && (
          <g transform="translate(720, 46)">
            <rect width="300" height="58" rx="18" fill={WEATHER_COLORS.indigoSoft} stroke={WEATHER_COLORS.indigo} strokeWidth="3" />
            <text x="150" y="37" textAnchor="middle" fill={WEATHER_COLORS.indigoDark} fontSize="22" fontWeight="800">
              Gece: Don Riski!
            </text>
          </g>
        )}

        {/* Açılış sorusu → Konu başlığı */}
        {!titleReached ? (
          <g transform="translate(540, 398)">
            <rect x="-270" y="-34" width="540" height="68" rx="20" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <text x="0" y="9" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="28" fontWeight="800">
              Bu termometreye güvenir miydin?
            </text>
          </g>
        ) : (
          <g transform="translate(540, 398)">
            <rect x="-360" y="-38" width="720" height="76" rx="22" fill={WEATHER_COLORS.ink} />
            <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900">
              Hava Olayları ve Günlük Hayata Etkileri
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** Sahne 2: Meteoroloji vs. Klimatoloji + Karşılaştır etkinliği */
export function WeatherScene02SciComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askCompare = hasReachedCue(props, 'kısa bir karşılaştırma', 0.48);
  const showAnswer = hasReachedCue(props, 'meteoroloji bugünkü', 0.72);
  const curveDraw = easeOutCubic(cueProgress(props, 'klimatolojidir', 0.28, 0.48, 1.4));

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Meteoroloji ve Klimatoloji karşılaştırması"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.indigo} idSuffix="s2" />
      <WeatherSceneHeader
        title="Meteoroloji ve Klimatoloji"
        subtitle="Farklı zaman ölçekleri, farklı kullanım alanları"
        accent={WEATHER_COLORS.indigoDark}
        thumbnail={thumbnail}
      />

      {/* İki ana karşılaştırma kartı (baştan net opacity: 1) */}
      <g transform="translate(76, 148)">
        {/* Sol: Meteoroloji */}
        <rect
          x="0"
          y="0"
          width="540"
          height="338"
          rx="24"
          fill={WEATHER_COLORS.blueSoft}
          stroke={WEATHER_COLORS.blue}
          strokeWidth="3"
        />
        <rect x="28" y="24" width="210" height="36" rx="12" fill={WEATHER_COLORS.blue} />
        <text x="133" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
          METEOROLOJİ
        </text>
        <text x="28" y="96" fill={WEATHER_COLORS.ink} fontSize="24" fontWeight="800">
          Anlık ve kısa süreli
        </text>
        <text x="28" y="128" fill={WEATHER_COLORS.body} fontSize="19" fontWeight="600">
          Uzmanı: Meteorolog
        </text>

        {/* Saatlik ikon şeridi */}
        <g transform="translate(36, 162)">
          <rect width="468" height="92" rx="16" fill={WEATHER_COLORS.card} stroke="#7DD3FC" strokeWidth="2" />
          <g transform="translate(78, 46)">
            <circle r="20" fill="#F59E0B" />
            <text y="36" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="14" fontWeight="700">Sabah</text>
          </g>
          <text x="150" y="52" fill={WEATHER_COLORS.blueDark} fontSize="22" fontWeight="900">→</text>
          <g transform="translate(234, 46)">
            <path d="M-24,6 C-24,-10 -6,-18 6,-10 C20,-12 28,2 22,12 L-20,12 Z" fill="#64748B" />
            <text y="36" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="14" fontWeight="700">Öğle</text>
          </g>
          <text x="308" y="52" fill={WEATHER_COLORS.blueDark} fontSize="22" fontWeight="900">→</text>
          <g transform="translate(390, 46)">
            <path d="M-22,2 C-22,-12 -4,-18 8,-10 C22,-12 28,0 20,10 L-18,10 Z" fill="#0284C7" />
            <line x1="-10" y1="16" x2="-14" y2="24" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <line x1="6" y1="16" x2="2" y2="24" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <text y="36" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="14" fontWeight="700">Akşam</text>
          </g>
        </g>

        <text x="28" y="302" fill={WEATHER_COLORS.blueDark} fontSize="19" fontWeight="800">
          Günlük giyim ve ulaşım kararları
        </text>
      </g>

      <g transform="translate(664, 148)">
        {/* Sağ: Klimatoloji */}
        <rect
          x="0"
          y="0"
          width="540"
          height="338"
          rx="24"
          fill={WEATHER_COLORS.tealSoft}
          stroke={WEATHER_COLORS.teal}
          strokeWidth="3"
        />
        <rect x="28" y="24" width="210" height="36" rx="12" fill={WEATHER_COLORS.teal} />
        <text x="133" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
          KLİMATOLOJİ
        </text>
        <text x="28" y="96" fill={WEATHER_COLORS.ink} fontSize="24" fontWeight="800">
          Uzun süreli ortalama
        </text>
        <text x="28" y="128" fill={WEATHER_COLORS.body} fontSize="19" fontWeight="600">
          Uzmanı: Klimatolog
        </text>

        {/* Uzun yıllar eğilim grafiği */}
        <g transform="translate(36, 162)">
          <rect width="468" height="92" rx="16" fill={WEATHER_COLORS.card} stroke="#5EEAD4" strokeWidth="2" />
          <line x1="36" y1="72" x2="432" y2="72" stroke="#94A3B8" strokeWidth="2" />
          <path
            d="M40,56 Q110,24 180,46 T320,30 T428,40"
            fill="none"
            stroke={WEATHER_COLORS.tealDark}
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - curveDraw}
          />
          <text x="234" y="87" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="13" fontWeight="700">
            Onlarca yıllık ortalama ve uç değerler
          </text>
        </g>

        <text x="28" y="302" fill={WEATHER_COLORS.tealDark} fontSize="19" fontWeight="800">
          Ziraat ve kent planlaması → İklim verisi
        </text>
      </g>

      {/* Karşılaştır etkinliği & cevabı */}
      {askCompare && (
        <g transform="translate(76, 514)">
          <rect
            width="1128"
            height="92"
            rx="20"
            fill={showAnswer ? WEATHER_COLORS.tealSoft : WEATHER_COLORS.amberSoft}
            stroke={showAnswer ? WEATHER_COLORS.teal : WEATHER_COLORS.amber}
            strokeWidth="3"
          />
          {!showAnswer ? (
            <text x="564" y="55" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="24" fontWeight="800">
              Karşılaştır: İkisi günlük hayatımızı hangi zaman diliminde etkiler?
            </text>
          ) : (
            <text x="564" y="55" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="22" fontWeight="800">
              Meteoroloji → bugün (giyim, ulaşım)   |   Klimatoloji → uzun vade (tarım, kent planı)
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

/** Sahne 3: Atmosferin bileşimi ve koruyucu görevleri */
export function WeatherScene03Atmosphere(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showFunctions = hasReachedCue(props, 'zararlı ışınları', 0.5);
  const nitrogenP = easeOutCubic(cueProgress(props, 'yüzde yetmiş sekizi', 0.14, 0.3, 0.9));
  const oxygenP = easeOutCubic(cueProgress(props, 'yüzde yirmi biri', 0.28, 0.4, 0.9));
  const otherP = easeOutCubic(cueProgress(props, 'yüzde biri', 0.38, 0.5, 0.8));
  const meteorP = cueProgress(props, 'meteorların parçalanmasını', 0.78, 0.98, 1.8);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Atmosferin bileşimi ve koruyucu işlevleri"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.teal} idSuffix="s3" />
      <WeatherSceneHeader
        title="Atmosferin Bileşimi ve Görevleri"
        subtitle={showFunctions ? 'Yeryüzünü koruyan kalkan' : 'Gaz oranları'}
        accent={WEATHER_COLORS.tealDark}
        thumbnail={thumbnail}
      />

      {!showFunctions ? (
        <g transform="translate(88, 160)">
          {/* Sol: Dünya yayı ve ince atmosfer halesi */}
          <g transform="translate(220, 210)">
            <circle r="176" fill="#BAE6FD" stroke={WEATHER_COLORS.blue} strokeWidth="3" strokeDasharray="10 8" />
            <circle r="136" fill="#0284C7" />
            <path d="M-78,-36 Q-20,-78 36,-32 Q80,6 28,68 Q-28,96 -74,40 Z" fill="#10B981" opacity="0.88" />
            <text y="168" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="18" fontWeight="800">
              Atmosfer örtüsü
            </text>
          </g>

          {/* Sağ: Temiz yatay oran çubukları */}
          <g transform="translate(490, 48)">
            <rect width="610" height="330" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.cardBorder} strokeWidth="2.5" />

            <g transform="translate(40, 52)">
              <text y="0" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">Azot (N₂)</text>
              <text x="530" y="0" textAnchor="end" fill={WEATHER_COLORS.indigoDark} fontSize="24" fontWeight="900">%78</text>
              <rect y="16" width="530" height="32" rx="10" fill="#E2E8F0" />
              <rect y="16" width={530 * 0.78 * Math.max(0.25, nitrogenP)} height="32" rx="10" fill={WEATHER_COLORS.indigo} />
            </g>

            <g transform="translate(40, 148)">
              <text y="0" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">Oksijen (O₂)</text>
              <text x="530" y="0" textAnchor="end" fill={WEATHER_COLORS.tealDark} fontSize="24" fontWeight="900">%21</text>
              <rect y="16" width="530" height="32" rx="10" fill="#E2E8F0" />
              <rect y="16" width={530 * 0.21 * Math.max(0.25, oxygenP)} height="32" rx="10" fill={WEATHER_COLORS.teal} />
            </g>

            <g transform="translate(40, 244)">
              <text y="0" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">Diğer (Ar, CO₂, su buharı, O₃)</text>
              <text x="530" y="0" textAnchor="end" fill={WEATHER_COLORS.amberDark} fontSize="24" fontWeight="900">%1</text>
              <rect y="16" width="530" height="32" rx="10" fill="#E2E8F0" />
              <rect y="16" width={Math.max(22, 530 * 0.04 * otherP)} height="32" rx="10" fill={WEATHER_COLORS.amber} />
            </g>
          </g>
        </g>
      ) : (
        /* 2. adım: 3 sade koruyucu işlev kartı */
        <g transform="translate(76, 172)">
          {/* Kart 1: Zararlı ışınları tutma & gölge aydınlatma */}
          <g transform="translate(0, 0)">
            <rect width="352" height="320" rx="24" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <circle cx="176" cy="96" r="46" fill="#FDE68A" stroke={WEATHER_COLORS.amber} strokeWidth="3" />
            <line x1="112" y1="146" x2="240" y2="146" stroke={WEATHER_COLORS.blueDark} strokeWidth="5" strokeLinecap="round" />
            <text x="176" y="210" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="23" fontWeight="800">
              Işın Süzme &amp; Saçılma
            </text>
            <text x="176" y="248" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              Zararlı ışınları tutar,
            </text>
            <text x="176" y="276" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              gölgeleri aydınlatır
            </text>
          </g>

          {/* Kart 2: Isı dengesi */}
          <g transform="translate(388, 0)">
            <rect width="352" height="320" rx="24" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
            <circle cx="176" cy="96" r="46" fill="#CCFBF1" stroke={WEATHER_COLORS.teal} strokeWidth="3" />
            <text x="176" y="106" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="26" fontWeight="900">
              ± Denge
            </text>
            <text x="176" y="210" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="23" fontWeight="800">
              Isı Dengesini Korur
            </text>
            <text x="176" y="248" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              Aşırı ısınma ve
            </text>
            <text x="176" y="276" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              aşırı soğumayı önler
            </text>
          </g>

          {/* Kart 3: Meteor parçalama */}
          <g transform="translate(776, 0)">
            <rect width="352" height="320" rx="24" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
            <g transform={`translate(${lerp(116, 200, meteorP)}, ${lerp(66, 124, meteorP)})`}>
              <line x1="-42" y1="-26" x2="0" y2="0" stroke={WEATHER_COLORS.amber} strokeWidth="6" strokeLinecap="round" />
              <circle r="16" fill={WEATHER_COLORS.red} />
              <circle cx="14" cy="-8" r="5" fill={WEATHER_COLORS.amber} />
              <circle cx="20" cy="8" r="4" fill={WEATHER_COLORS.amberDark} />
            </g>
            <text x="176" y="210" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="23" fontWeight="800">
              Meteor Kalkanı
            </text>
            <text x="176" y="248" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              Meteorların parçalanarak
            </text>
            <text x="176" y="276" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              düşmesini engeller
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

/** Sahne 4: Troposfer ve Düşün Etkinliği 1 */
export function WeatherScene04Troposphere(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const focusTropo = hasReachedCue(props, 'troposferde', 0.22);
  const askThink = hasReachedCue(props, 'şimdi düşün', 0.5);
  const showAnswer = hasReachedCue(props, 'su buharı burada', 0.72);
  const drift = round2(Math.sin(props.sceneTime * 1.4) * 16);
  const offset = drift;

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Hava olaylarının katmanı Troposfer"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.blue} idSuffix="s4" />
      <WeatherSceneHeader
        title="Hava Olaylarının Katmanı: Troposfer"
        subtitle="Bütün hava olayları yalnızca bu katmanda yaşanır"
        accent={WEATHER_COLORS.blueDark}
        thumbnail={thumbnail}
      />

      {/* Dikey atmosfer kesiti */}
      <g transform="translate(88, 146)">
        <rect width="1104" height="332" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.cardBorder} strokeWidth="2.5" />

        {/* Üst katmanlar (sade, yağış yok) */}
        <rect x="4" y="4" width="1096" height="156" rx="20" fill="#E2E8F0" />
        <text x="552" y="68" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="22" fontWeight="800">
          Üst Katmanlar — Su buharı yok, hava olayı yok
        </text>
        <line x1="20" y1="160" x2="1084" y2="160" stroke={WEATHER_COLORS.blue} strokeWidth="3" strokeDasharray="10 8" />

        {/* Troposfer (canlı) */}
        <rect
          x="4"
          y="162"
          width="1096"
          height="166"
          rx="20"
          fill={WEATHER_COLORS.blueSoft}
          stroke={focusTropo ? WEATHER_COLORS.blue : 'transparent'}
          strokeWidth={focusTropo ? 4 : 0}
        />

        {/* Bulut ve yağış */}
        <g transform={`translate(${240 + offset}, 212)`}>
          <path d="M-54,10 C-54,-20 -20,-32 6,-18 C32,-26 56,-8 48,14 L-48,14 Z" fill="#FFFFFF" stroke={WEATHER_COLORS.blue} strokeWidth="3" />
          <line x1="-22" y1="22" x2="-28" y2="42" stroke={WEATHER_COLORS.blueDark} strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="22" x2="-6" y2="42" stroke={WEATHER_COLORS.blueDark} strokeWidth="4" strokeLinecap="round" />
          <line x1="22" y1="22" x2="16" y2="42" stroke={WEATHER_COLORS.blueDark} strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Dikey ve yatay hareket okları */}
        <g stroke={WEATHER_COLORS.tealDark} strokeWidth="4" fill="none" strokeLinecap="round">
          <line x1="560" y1="286" x2="560" y2="196" />
          <polyline points="548,210 560,196 572,210" />
          <line x1="760" y1="252" x2="960" y2="252" />
          <polyline points="944,240 960,252 944,264" />
        </g>

        <text x="56" y="302" fill={WEATHER_COLORS.blueDark} fontSize="22" fontWeight="900">
          TROPOSFER  ·  Gazların ~%80’i  ·  Su buharının tamamına yakını
        </text>
      </g>

      {/* Düşün etkinliği 1 */}
      {askThink && (
        <g transform="translate(88, 508)">
          <rect
            width="1104"
            height="94"
            rx="20"
            fill={showAnswer ? WEATHER_COLORS.tealSoft : WEATHER_COLORS.amberSoft}
            stroke={showAnswer ? WEATHER_COLORS.teal : WEATHER_COLORS.amber}
            strokeWidth="3"
          />
          {!showAnswer ? (
            <text x="552" y="56" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="23" fontWeight="800">
              Düşün: Su buharının sadece troposferde olması günlük yaşamı nasıl etkiler?
            </text>
          ) : (
            <text x="552" y="56" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="21" fontWeight="800">
              Bulut, yağmur, kar ve sis yeryüzüne yakın oluşur → Su döngüsü, ulaşım ve tarım şekillenir.
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
