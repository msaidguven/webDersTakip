'use client';

import React from 'react';
import { cueProgress, cueStage, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  MALATYA_PIN_COORDS,
  r2,
  TURKEY_SILHOUETTE_PATH,
  WEATHER_COLORS,
  WEATHER_FONT,
  WeatherBackground,
  WeatherSceneHeader,
} from './shared';

/** Sahne 8: Aşırı hava olayları — 3 sabit net ölçüt kartı */
export function WeatherScene08ExtremeEvents(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const heatP = easeOutCubic(cueProgress(props, 'sıcak hava dalgası', 0.2, 0.45, 1.3));
  const stormP = easeOutCubic(cueProgress(props, 'fırtına', 0.48, 0.72, 1.2));
  const rainP = easeOutCubic(cueProgress(props, 'elli milimetreyi', 0.72, 0.96, 1.2));

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Aşırı hava olayları ve ölçütleri"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.red} idSuffix="s8" />
      <WeatherSceneHeader
        title="Aşırı Hava Olayları"
        subtitle="Mevsim normallerinin ötesindeki şiddetli eşikler"
        accent={WEATHER_COLORS.redDark}
        thumbnail={thumbnail}
      />

      <g transform="translate(76, 168)">
        {/* Sıcak Hava Dalgası */}
        <g transform="translate(0, 0)">
          <rect width="352" height="390" rx="24" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
          <rect x="24" y="24" width="212" height="34" rx="12" fill={WEATHER_COLORS.amber} />
          <text x="130" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            Sıcak Hava Dalgası
          </text>
          <text x="176" y="114" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="34" fontWeight="900">
            +3–5 °C
          </text>
          <text x="176" y="148" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="700">
            Mevsim normalinin üstü
          </text>

          {/* 5 gün göstergesi */}
          <g transform="translate(46, 188)">
            {[1, 2, 3, 4, 5].map((day, idx) => (
              <rect
                key={day}
                x={idx * 54}
                y={0}
                width="44"
                height="44"
                rx="10"
                fill={heatP * 5 > idx ? WEATHER_COLORS.amber : '#FDE68A'}
                stroke={WEATHER_COLORS.amberDark}
                strokeWidth="2"
              />
            ))}
            <text x="130" y="76" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="19" fontWeight="900">
              Üst üste 5+ gün
            </text>
          </g>
          <text x="176" y="346" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="15" fontWeight="700">
            Soğuk dalga ve kuraklık da dâhildir
          </text>
        </g>

        {/* Fırtına */}
        <g transform="translate(388, 0)">
          <rect width="352" height="390" rx="24" fill={WEATHER_COLORS.redSoft} stroke={WEATHER_COLORS.red} strokeWidth="3" />
          <rect x="24" y="24" width="144" height="34" rx="12" fill={WEATHER_COLORS.red} />
          <text x="96" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            Fırtına
          </text>
          <text x="176" y="114" textAnchor="middle" fill={WEATHER_COLORS.redDark} fontSize="32" fontWeight="900">
            62–117 km/sa
          </text>
          <text x="176" y="148" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="700">
            Yıkıcı rüzgâr hızı
          </text>

          {/* Hız çubuğu */}
          <g transform="translate(36, 200)">
            <rect width="280" height="32" rx="12" fill="#FECACA" />
            <rect width={280 * Math.max(0.18, stormP)} height="32" rx="12" fill={WEATHER_COLORS.red} />
            <text x="140" y="64" textAnchor="middle" fill={WEATHER_COLORS.redDark} fontSize="18" fontWeight="800">
              Çatı / ağaç / ulaşım riski
            </text>
          </g>
          <text x="176" y="346" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="15" fontWeight="700">
            Erken uyarı hayati önem taşır
          </text>
        </g>

        {/* Şiddetli Yağış */}
        <g transform="translate(776, 0)">
          <rect width="352" height="390" rx="24" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
          <rect x="24" y="24" width="184" height="34" rx="12" fill={WEATHER_COLORS.blue} />
          <text x="116" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            Şiddetli Yağış
          </text>
          <text x="176" y="114" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="34" fontWeight="900">
            &gt;50 mm
          </text>
          <text x="176" y="148" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="700">
            24 saat içinde
          </text>

          {/* Yağış seviye kutusu */}
          <g transform="translate(120, 174)">
            <rect width="112" height="114" rx="12" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <rect
              x="6"
              y={108 - 96 * Math.max(0.22, rainP)}
              width="100"
              height={96 * Math.max(0.22, rainP)}
              rx="8"
              fill={WEATHER_COLORS.blue}
              opacity="0.78"
            />
            <line x1="-14" y1="32" x2="126" y2="32" stroke={WEATHER_COLORS.red} strokeWidth="3" strokeDasharray="6 4" />
            <text x="132" y="37" fill={WEATHER_COLORS.redDark} fontSize="14" fontWeight="900">
              50 mm
            </text>
          </g>
          <text x="176" y="346" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="15" fontWeight="700">
            Sel ve taşkın riskini artırır
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Sahne 9: Malatya don örneği, kuraklık ayrımı ve Sen Olsan? */
export function WeatherScene09FrostDrought(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'tarımsal kuraklık', fallbackProgress: 0.3 },
    { phrase: 'sen olsan', fallbackProgress: 0.6 },
  ]);
  const showAnswer = hasReachedCue(props, 'erken uyarı', 0.78);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Malatya don örneği, kuraklık türleri ve Sen Olsan etkinliği"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.amber} idSuffix="s9" />
      <WeatherSceneHeader
        title="Don, Kuraklık ve Tarım"
        subtitle={
          stage === 0
            ? 'İlkbahar donu örneği: Malatya'
            : stage === 1
              ? 'Tarımsal ve Hidrolojik kuraklık farkı'
              : 'Sen Olsan? Don uyarısına nasıl tepki verirdin?'
        }
        accent={WEATHER_COLORS.amberDark}
        thumbnail={thumbnail}
      />

      {stage === 0 && (
        <g transform="translate(100, 164)">
          <rect width="1080" height="390" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.cardBorder} strokeWidth="2.5" />
          {/* Sade Türkiye haritası */}
          <g transform="translate(76, 74) scale(1.18)">
            <path d={TURKEY_SILHOUETTE_PATH} fill="#DCE6F3" stroke={WEATHER_COLORS.blueDark} strokeWidth="3" />
            <circle cx={MALATYA_PIN_COORDS.x} cy={MALATYA_PIN_COORDS.y} r="12" fill={WEATHER_COLORS.red} stroke="#FFFFFF" strokeWidth="3" />
            <text
              x={MALATYA_PIN_COORDS.x}
              y={MALATYA_PIN_COORDS.y - 20}
              textAnchor="middle"
              fill={WEATHER_COLORS.redDark}
              fontSize="16"
              fontWeight="900"
            >
              Malatya
            </text>
          </g>

          {/* Sağ bilgi rozeti */}
          <g transform="translate(760, 118)">
            <rect width="268" height="162" rx="20" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <text x="134" y="54" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="22" fontWeight="900">
              İlkbahar Donu
            </text>
            <text x="134" y="96" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              Kayısı rekoltesini
            </text>
            <text x="134" y="126" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              ciddi biçimde düşürür
            </text>
          </g>
        </g>
      )}

      {stage === 1 && (
        <g transform="translate(96, 174)">
          {/* Tarımsal Kuraklık */}
          <g transform="translate(0, 0)">
            <rect width="510" height="360" rx="24" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
            <text x="255" y="64" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="28" fontWeight="900">
              Tarımsal Kuraklık
            </text>
            <rect x="86" y="114" width="338" height="94" rx="14" fill="#D97706" opacity="0.28" stroke={WEATHER_COLORS.amberDark} strokeWidth="2.5" />
            <path d="M130,148 L156,178 L184,142 M250,152 L286,184 M332,140 L362,172" stroke={WEATHER_COLORS.amberDark} strokeWidth="3" fill="none" />
            <text x="255" y="264" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">
              Toprak nemi yetersizdir
            </text>
            <text x="255" y="302" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              Bitkinin su ihtiyacını karşılayamaz
            </text>
          </g>

          {/* Hidrolojik Kuraklık */}
          <g transform="translate(578, 0)">
            <rect width="510" height="360" rx="24" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <text x="255" y="64" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="28" fontWeight="900">
              Hidrolojik Kuraklık
            </text>
            <rect x="86" y="114" width="338" height="94" rx="14" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.blue} strokeWidth="2.5" />
            <rect x="92" y="168" width="326" height="34" rx="8" fill={WEATHER_COLORS.blue} opacity="0.6" />
            <line x1="86" y1="138" x2="424" y2="138" stroke={WEATHER_COLORS.red} strokeWidth="2.5" strokeDasharray="8 6" />
            <text x="255" y="264" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">
              Su kaynakları azalır
            </text>
            <text x="255" y="302" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
              Göl, akarsu ve yeraltı suları düşer
            </text>
          </g>
        </g>
      )}

      {stage === 2 && (
        <g transform="translate(110, 178)">
          <rect width="1060" height="150" rx="24" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
          <text x="530" y="64" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="24" fontWeight="900">
            SEN OLSAN?
          </text>
          <text x="530" y="108" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="25" fontWeight="800">
            Şiddetli don uyarısında çiftçileri korumak için ilk ne yapardın?
          </text>

          {showAnswer && (
            <g transform="translate(0, 188)">
              <rect width="328" height="148" rx="20" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
              <text x="164" y="64" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="22" fontWeight="900">
                1. Erken Uyarı
              </text>
              <text x="164" y="102" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="700">
                Çiftçilere hızlı mesaj
              </text>

              <rect x="366" y="0" width="328" height="148" rx="20" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
              <text x="530" y="64" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="22" fontWeight="900">
                2. Koruyucu Örtü
              </text>
              <text x="530" y="102" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="700">
                Hassas ürünleri kapatma
              </text>

              <rect x="732" y="0" width="328" height="148" rx="20" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
              <text x="896" y="64" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="22" fontWeight="900">
                3. Duman &amp; Sulama
              </text>
              <text x="896" y="102" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="700">
                Dumanlama / yağmurlama
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

/** Sahne 10: Modern hava tahminleri ve MGM hizmetleri */
export function WeatherScene10Mgm(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sweepDeg = r2((props.sceneTime * 110) % 360);
  const showMgm = hasReachedCue(props, 'mgm', 0.42);
  const showPiri = hasReachedCue(props, 'piri reis', 0.65);
  const showHezarfen = hasReachedCue(props, 'hezarfen', 0.78);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Hava tahminleri ve MGM hizmetleri"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.blue} idSuffix="s10" />
      <WeatherSceneHeader
        title="Hava Tahminleri ve MGM"
        subtitle="İstasyon verisinden erken uyarı sistemlerine"
        accent={WEATHER_COLORS.blueDark}
        thumbnail={thumbnail}
      />

      {/* Sol: Radar ve veri toplama */}
      <g transform="translate(248, 368)">
        <circle r="136" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.blue} strokeWidth="4" />
        <circle r="92" fill="none" stroke="#93C5FD" strokeWidth="2" />
        <circle r="46" fill="none" stroke="#93C5FD" strokeWidth="2" />
        <g transform={`rotate(${sweepDeg})`}>
          <line x1="0" y1="0" x2="128" y2="0" stroke={WEATHER_COLORS.teal} strokeWidth="5" strokeLinecap="round" />
        </g>
        <circle r="9" fill={WEATHER_COLORS.blueDark} />
        <text y="176" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="20" fontWeight="800">
          İstasyon &amp; Radar Verisi
        </text>
        <text y="206" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="16" fontWeight="600">
          Sıcaklık · Nem · Rüzgâr · Basınç
        </text>
      </g>

      {/* Veri akış oku */}
      <g stroke={WEATHER_COLORS.blue} strokeWidth="6" strokeLinecap="round" fill="none">
        <line x1="418" y1="368" x2="544" y2="368" strokeDasharray="16 10" strokeDashoffset={r2(-(props.sceneTime * 70) % 26)} />
        <polyline points="526,352 548,368 526,384" />
      </g>

      {/* Merkez MGM kutusu */}
      <g transform="translate(566, 294)">
        <rect
          width="210"
          height="148"
          rx="22"
          fill={showMgm ? WEATHER_COLORS.ink : WEATHER_COLORS.card}
          stroke={WEATHER_COLORS.blue}
          strokeWidth="3.5"
        />
        <text x="105" y="68" textAnchor="middle" fill={showMgm ? '#FFFFFF' : WEATHER_COLORS.ink} fontSize="34" fontWeight="900">
          MGM
        </text>
        <text x="105" y="108" textAnchor="middle" fill={showMgm ? '#CBD5E1' : WEATHER_COLORS.muted} fontSize="16" fontWeight="700">
          Resmî tahmin ve
        </text>
        <text x="105" y="130" textAnchor="middle" fill={showMgm ? '#CBD5E1' : WEATHER_COLORS.muted} fontSize="16" fontWeight="700">
          taşkın erken uyarı
        </text>
      </g>

      {/* Sağ: Özel hizmetler (marka logosu yok, özgün sade kartlar) */}
      <g transform="translate(838, 198)">
        <g transform="translate(0, 0)">
          <rect width="356" height="104" rx="20" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
          <text x="32" y="44" fill={WEATHER_COLORS.tealDark} fontSize="22" fontWeight="900">
            Taşkın Erken Uyarı
          </text>
          <text x="32" y="76" fill={WEATHER_COLORS.body} fontSize="17" fontWeight="600">
            Afet önleme ve uyarı bildirimleri
          </text>
        </g>

        <g transform="translate(0, 124)">
          <rect width="356" height="104" rx="20" fill={WEATHER_COLORS.blueSoft} stroke={showPiri ? WEATHER_COLORS.blue : WEATHER_COLORS.cardBorder} strokeWidth="3" />
          <text x="32" y="44" fill={WEATHER_COLORS.blueDark} fontSize="22" fontWeight="900">
            Piri Reis
          </text>
          <text x="32" y="76" fill={WEATHER_COLORS.body} fontSize="17" fontWeight="600">
            Denizciler için hava bilgisi
          </text>
        </g>

        <g transform="translate(0, 248)">
          <rect width="356" height="104" rx="20" fill={WEATHER_COLORS.indigoSoft} stroke={showHezarfen ? WEATHER_COLORS.indigo : WEATHER_COLORS.cardBorder} strokeWidth="3" />
          <text x="32" y="44" fill={WEATHER_COLORS.indigoDark} fontSize="22" fontWeight="900">
            Hezarfen
          </text>
          <text x="32" y="76" fill={WEATHER_COLORS.body} fontSize="17" fontWeight="600">
            Havacılar için hava bilgisi
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Sahne 11: Halk meteorolojisi ve geleneksel gözlemler */
export function WeatherScene11FolkMeteorology(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showOpenSigns = hasReachedCue(props, 'karıncaların', 0.56);
  const showRainSigns = hasReachedCue(props, 'güneyden rüzgâr', 0.72);
  const showLimit = hasReachedCue(props, 'bilimsel ölçüm değil', 0.84);
  const sunY = lerp(164, 214, easeOutCubic(props.progress));

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Halk meteorolojisi ve halk takvimi"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.amber} idSuffix="s11" />
      <WeatherSceneHeader
        title="Halk Meteorolojisi ve Halk Takvimi"
        subtitle="Doğa gözlemlerine dayalı geleneksel tahminler"
        accent={WEATHER_COLORS.amberDark}
        thumbnail={thumbnail}
      />

      {/* Doğa gözlem bandı */}
      <g transform="translate(88, 152)">
        <rect width="1104" height="236" rx="24" fill="#FEF3C7" stroke={WEATHER_COLORS.amber} strokeWidth="3" />
        <defs>
          <linearGradient id="sunset-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="100%" stopColor="#FCA5A5" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="1098" height="176" rx="21" fill="url(#sunset-grad)" />
        <circle cx="280" cy={r2(sunY)} r="46" fill="#F59E0B" opacity="0.92" />
        {/* Ufuk */}
        <path d="M3,176 Q320,148 640,174 T1101,168 L1101,233 L3,233 Z" fill="#065F46" />
        {/* Güney rüzgâr oku */}
        <g stroke="#1E3A8A" strokeWidth="5" fill="none" strokeLinecap="round" transform="translate(760, 110)">
          <line x1="0" y1="26" x2="120" y2="0" strokeDasharray="12 8" />
          <polyline points="104,-8 122,0 110,16" />
          <text x="60" y="54" textAnchor="middle" fill="#1E3A8A" fontSize="16" fontWeight="900">
            Güney rüzgârı
          </text>
        </g>
      </g>

      {/* İki gözlem grubu */}
      <g transform="translate(88, 412)">
        <rect width="536" height="114" rx="20" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
        <text x="268" y="42" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="20" fontWeight="900">
          Açık hava sayılan işaretler
        </text>
        <text x="268" y="80" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
          {showOpenSigns ? 'Karınca yuvasından toprak · Kızıl gün batımı' : 'Doğadan geleneksel örnekler'}
        </text>

        <g transform="translate(568, 0)">
          <rect width="536" height="114" rx="20" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
          <text x="268" y="42" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="20" fontWeight="900">
            Yağmur sayılan işaretler
          </text>
          <text x="268" y="80" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
            {showRainSigns ? 'Güney rüzgârı · Eklem ağrılarının artması' : 'Kuşaktan kuşağa aktarılan sözler'}
          </text>
        </g>
      </g>

      {/* Bilimsel sınır uyarısı */}
      <g transform="translate(88, 548)">
        <rect
          width="1104"
          height="64"
          rx="18"
          fill={showLimit ? WEATHER_COLORS.redSoft : WEATHER_COLORS.amberSoft}
          stroke={showLimit ? WEATHER_COLORS.red : WEATHER_COLORS.amber}
          strokeWidth="3"
        />
        <text
          x="552"
          y="40"
          textAnchor="middle"
          fill={showLimit ? WEATHER_COLORS.redDark : WEATHER_COLORS.amberDark}
          fontSize="20"
          fontWeight="800"
        >
          ⚠ Dikkat: Bilimsel ölçüm değildir; kuşaktan kuşağa aktarılan geleneksel gözlemlerdir.
        </text>
      </g>
    </svg>
  );
}
