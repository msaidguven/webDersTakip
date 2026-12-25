'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { cueStage, hasReachedCue } from '../../timeline';
import {
  ArrowShape,
  IKLIM_COLORS,
  IKLIM_FONT,
  IklimBackground,
  IklimBanner,
  IklimHeader,
  MiniCloud,
  RainDrops,
  TurkeyMap,
} from './shared';

/** SAHNE 9 — Yerel Rüzgârlar, Fön ve Türkiye'nin Rüzgârları */
export function IklimScene09LocalWinds(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'Türkiye haritasına', fallbackProgress: 0.45 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Yerel Rüzgârlar ve Fön"
        subtitle={st.stage === 0 ? 'Meltemler ve dağ yamacında sıkışarak ısınan fön' : 'Türkiye’de yönüne göre sıcaklık etkisi'}
        accent={IKLIM_COLORS.infoText}
        thumbnail={thumbnail}
      />

      {st.stage === 0 ? (
        <g>
          {/* Fön dağ kesiti */}
          <polygon points="180,508 580,198 980,508" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 180,508 L 580,198 L 580,508 Z" fill="#DBEAFE" fillOpacity="0.45" />
          <path d="M 580,198 L 980,508 L 580,508 Z" fill="#FEE2E2" fillOpacity="0.5" />
          {/* Sol yükselen nemli hava */}
          <ArrowShape id="foehn-up" x1={226} y1={454} x2={528} y2={212} color="#0284C7" width={6} />
          <MiniCloud x={470} y={182} scale={0.76} fill="#E0F2FE" stroke="#0369A1" />
          <RainDrops x={470} y={200} phase={props.progress * 3} count={4} spread={36} />
          {/* Sağ alçalırken basınçla sıkışıp ısınan hava */}
          <ArrowShape id="foehn-down" x1={628} y1={212} x2={938} y2={456} color="#DC2626" width={6.5} />

          <rect x="652" y="232" width="388" height="92" rx="16" fill={IKLIM_COLORS.redFill} fillOpacity="0.96" stroke={IKLIM_COLORS.redBorder} strokeWidth="2.8" />
          <text x="846" y="268" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="21" fontWeight="800">Fön Rüzgârı</text>
          <text x="846" y="298" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="16" fontWeight="600">Basınçla sıkışır · +1 °C / 100 m</text>

          <rect x="130" y="182" width="276" height="72" rx="14" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="2.5" />
          <text x="268" y="212" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="18" fontWeight="800">Meltemler (Günlük)</text>
          <text x="268" y="238" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Deniz · Kara · Dağ · Vadi</text>
        </g>
      ) : (
        <g>
          <TurkeyMap x={640} y={368} scale={1.45} showMountains fill="#F1F5F9" stroke="#475569" />

          {/* Kuzeyden soğutan 3 rüzgâr */}
          <ArrowShape id="tr-karayel" x1={300} y1={182} x2={410} y2={256} color="#0891B2" width={6} />
          <text x="255" y="170" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="20" fontWeight="800">Karayel</text>

          <ArrowShape id="tr-yildiz" x1={640} y1={154} x2={640} y2={242} color="#0284C7" width={6} />
          <text x="640" y="142" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="20" fontWeight="800">Yıldız</text>

          <ArrowShape id="tr-poyraz" x1={980} y1={182} x2={870} y2={256} color="#0891B2" width={6} />
          <text x="1025" y="170" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="20" fontWeight="800">Poyraz</text>

          {/* Güneyden ısıtan 3 rüzgâr */}
          <ArrowShape id="tr-lodos" x1={296} y1={542} x2={412} y2={468} color="#DC2626" width={6.5} />
          <text x="242" y="562" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="20" fontWeight="800">Lodos (Kar eritir)</text>

          <ArrowShape id="tr-kible" x1={640} y1={566} x2={640} y2={480} color="#D97706" width={6} />
          <text x="640" y="586" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="20" fontWeight="800">Kıble</text>

          <ArrowShape id="tr-samyeli" x1={986} y1={542} x2={872} y2={468} color="#DC2626" width={6} />
          <text x="1024" y="562" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="20" fontWeight="800">Samyeli (Keşişleme)</text>
        </g>
      )}

      <IklimBanner
        text={
          st.stage === 0
            ? 'Fön rüzgârının asıl ısınma nedeni alçalırken artan basınçla sıkışmasıdır'
            : 'Kuzeyden esenler soğutur; güneyden esenler sıcaklığı artırır'
        }
        accent={IKLIM_COLORS.infoBorder}
      />
    </svg>
  );
}

/** SAHNE 10 — Nem, Doyma Noktası ve Sen Olsan? */
export function IklimScene10HumidityAndSenOlsan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askSenOlsan = hasReachedCue(props, 'belediye başkanı olsan', 0.56);
  const showSolutions = hasReachedCue(props, 'soğuk su büfeleri', 0.72);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Nem, Doyma Noktası ve Yağış Ölçümü"
        subtitle="Higrometre, plüviyometre ve hissedilen sıcaklık"
        accent={IKLIM_COLORS.coldText}
        thumbnail={thumbnail}
      />

      {/* Sol: Su buharı döngüsü */}
      <g transform="translate(360, 344)">
        <rect x="-266" y="-176" width="532" height="352" rx="22" fill={IKLIM_COLORS.infoFill} fillOpacity="0.96" stroke={IKLIM_COLORS.infoBorder} strokeWidth="2.8" />
        <rect x="-230" y="66" width="460" height="72" rx="12" fill="#38BDF8" fillOpacity="0.7" />
        <text x="0" y="109" textAnchor="middle" fill="#0C4A6E" fontSize="18" fontWeight="800">Buharlaşma ve Terleme</text>
        <ArrowShape id="hum-up1" x1={-100} y1={58} x2={-100} y2={-38} color="#0284C7" width={5} />
        <ArrowShape id="hum-up2" x1={0} y1={58} x2={0} y2={-38} color="#0284C7" width={5} />
        <MiniCloud x={0} y={-86} scale={1.1} fill="#FFFFFF" stroke="#0284C7" />
        <RainDrops x={0} y={-62} phase={props.progress * 3} count={5} spread={44} />
        <text x="148" y="-86" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="16" fontWeight="800">Doyma Noktası</text>
        <text x="148" y="-62" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Yoğuşma / Kırağılaşma</text>
      </g>

      {/* Sağ üst: Higrometre ve Plüviyometre */}
      <g transform="translate(920, 232)">
        <rect x="-266" y="-64" width="256" height="128" rx="18" fill={IKLIM_COLORS.coldFill} stroke={IKLIM_COLORS.coldBorder} strokeWidth="2.5" />
        <text x="-138" y="-12" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="20" fontWeight="800">Higrometre</text>
        <text x="-138" y="20" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Havayı ölçer (Nem)</text>

        <rect x="10" y="-64" width="256" height="128" rx="18" fill={IKLIM_COLORS.purpleFill} stroke={IKLIM_COLORS.purpleBorder} strokeWidth="2.5" />
        <text x="138" y="-12" textAnchor="middle" fill={IKLIM_COLORS.purpleText} fontSize="20" fontWeight="800">Plüviyometre</text>
        <text x="138" y="20" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">Yağışı ölçer (mm)</text>
      </g>

      {/* Sağ alt: Sen Olsan? */}
      <g transform="translate(920, 424)">
        <rect x="-266" y="-96" width="532" height="192" rx="20" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.8" />
        <text x="0" y="-56" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="21" fontWeight="800">
          {askSenOlsan ? 'Sen Olsan? (Belediye Başkanı)' : 'Yüksek Nem Etkisi'}
        </text>
        {!showSolutions ? (
          <text x="0" y="10" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="600">
            {askSenOlsan
              ? 'Yüksek nemde halk sağlığını nasıl korurdun?'
              : 'Terlemeyi zorlaştırır → Hissedilen sıcaklık artar'}
          </text>
        ) : (
          <g>
            <rect x="-240" y="-26" width="152" height="92" rx="12" fill={IKLIM_COLORS.greenFill} stroke={IKLIM_COLORS.greenBorder} strokeWidth="2" />
            <text x="-164" y="12" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="15" fontWeight="800">Soğuk Su</text>
            <text x="-164" y="36" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Büfeleri</text>

            <rect x="-76" y="-26" width="152" height="92" rx="12" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="2" />
            <text x="0" y="12" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="15" fontWeight="800">Klimalı</text>
            <text x="0" y="36" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Dinlenme Alanı</text>

            <rect x="88" y="-26" width="152" height="92" rx="12" fill={IKLIM_COLORS.redFill} stroke={IKLIM_COLORS.redBorder} strokeWidth="2" />
            <text x="164" y="12" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="15" fontWeight="800">Ağır Çalışma</text>
            <text x="164" y="36" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Kısıtlaması</text>
          </g>
        )}
      </g>

      <IklimBanner
        text="Yüksek nem, vücudun terlemeyle soğumasını zorlaştırarak hissedilen sıcaklığı artırır"
        accent={IKLIM_COLORS.coldBorder}
      />
    </svg>
  );
}

/** SAHNE 11 — Üç Yağış Oluşum Tipi */
export function IklimScene11PrecipitationTypes(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'yamaç', fallbackProgress: 0.36 },
    { phrase: 'cephesel', fallbackProgress: 0.68 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Üç Yağış Oluşum Tipi"
        subtitle="Yükselim, yamaç ve cephesel yağışlar"
        accent={IKLIM_COLORS.infoText}
        thumbnail={thumbnail}
      />

      {/* 1. Yükselim (Konveksiyonel) */}
      <g transform="translate(230, 354)">
        <rect x="-176" y="-186" width="352" height="372" rx="20" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="3" />
        <text x="0" y="-142" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="21" fontWeight="800">1. Yükselim</text>
        <text x="0" y="-116" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="700">(Konveksiyonel)</text>
        <line x1="-130" y1="86" x2="130" y2="86" stroke="#B45309" strokeWidth="4" />
        <ArrowShape id="conv-1" x1={-40} y1={74} x2={-40} y2={-6} color="#DC2626" width={4.5} />
        <ArrowShape id="conv-2" x1={40} y1={74} x2={40} y2={-6} color="#DC2626" width={4.5} />
        <MiniCloud x={0} y={-50} scale={0.9} fill="#DBEAFE" stroke="#0284C7" />
        {st.stage >= 0 && <RainDrops x={0} y={-32} phase={progress * 4} count={5} spread={40} />}
        <text x="0" y="128" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="15" fontWeight="700">Isınan hava dikey yükselir</text>
        <text x="0" y="152" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Ekvator · İç Anadolu (İlkbahar)</text>
      </g>

      {/* 2. Yamaç (Orografik) */}
      <g transform="translate(640, 354)">
        <rect x="-176" y="-186" width="352" height="372" rx="20" fill={IKLIM_COLORS.infoFill} fillOpacity="0.96" stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
        <text x="0" y="-142" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="21" fontWeight="800">2. Yamaç</text>
        <text x="0" y="-116" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="700">(Orografik)</text>
        <rect x="-140" y="66" width="90" height="22" fill="#38BDF8" />
        <polygon points="-50,88 76,-12 140,88" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
        <ArrowShape id="oro-1" x1={-110} y1={42} x2={34} y2={-28} color="#0284C7" width={4.5} />
        <MiniCloud x={28} y={-58} scale={0.86} fill="#E0F2FE" stroke="#0369A1" />
        {st.stage >= 1 && <RainDrops x={6} y={-38} phase={progress * 4} count={4} spread={32} />}
        <text x="0" y="128" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="15" fontWeight="700">Nemli hava dağ yamacına çarpar</text>
        <text x="0" y="152" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Kuzey Anadolu · Toroslar</text>
      </g>

      {/* 3. Cephesel (Frontal) */}
      <g transform="translate(1050, 354)">
        <rect x="-176" y="-186" width="352" height="372" rx="20" fill={IKLIM_COLORS.purpleFill} fillOpacity="0.96" stroke={IKLIM_COLORS.purpleBorder} strokeWidth="3" />
        <text x="0" y="-142" textAnchor="middle" fill={IKLIM_COLORS.purpleText} fontSize="21" fontWeight="800">3. Cephesel</text>
        <text x="0" y="-116" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="700">(Frontal)</text>
        <polygon points="-130,86 -10,86 -10,4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        <text x="-48" y="68" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="800">Soğuk</text>
        <ArrowShape id="front-warm" x1={120} y1={56} x2={-18} y2={-22} color="#DC2626" width={4.5} />
        <MiniCloud x={-12} y={-56} scale={0.86} fill="#EDE9FE" stroke="#7C3AED" />
        {st.stage >= 2 && <RainDrops x={-12} y={-38} phase={progress * 4} count={4} spread={32} />}
        <text x="0" y="128" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="15" fontWeight="700">Sıcak hava soğuğun üzerine çıkar</text>
        <text x="0" y="152" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="14" fontWeight="600">Farklı hava kütleleri karşılaşır</text>
      </g>

      <IklimBanner
        text="Yükselim ısınmayla; yamaç ve cephe yağışları dinamik veya topoğrafik yükselmeyle oluşur"
        accent={IKLIM_COLORS.infoBorder}
      />
    </svg>
  );
}

/** SAHNE 12 — Türkiye'de Yağış Dağılışı ve Açılış Bilmecesinin Çözümü */
export function IklimScene12TurkeyRainSolution(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const showRize = hasReachedCue(props, 'Rize', 0.14);
  const showDry = hasReachedCue(props, 'Tuz Gölü', 0.36);
  const showLodos = hasReachedCue(props, 'Lodos', 0.62);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Türkiye’de Yağış ve Bilmecenin Çözümü"
        subtitle="Beş doğal küre ve iklim değişkenleri birlikte çalışır"
        accent={IKLIM_COLORS.greenText}
        thumbnail={thumbnail}
      />

      <TurkeyMap x={640} y={358} scale={1.5} showMountains fill="#F1F5F9" stroke="#475569" />

      {/* En fazla: Rize / Doğu Karadeniz */}
      {showRize && (
        <g transform="translate(882, 224)">
          <circle cx="0" cy="20" r="28" fill="#0284C7" fillOpacity="0.22" stroke="#0284C7" strokeWidth="2.8" />
          <MiniCloud x={0} y={-28} scale={0.95} fill="#E0F2FE" stroke="#0369A1" />
          <RainDrops x={0} y={-10} phase={progress * 4} count={5} spread={44} />
          <rect x="-132" y="-88" width="264" height="38" rx="19" fill={IKLIM_COLORS.infoText} />
          <text x="0" y="-63" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            En Fazla: Rize / D. Karadeniz
          </text>
        </g>
      )}

      {/* En az: Tuz Gölü çevresi ve Iğdır Ovası */}
      {showDry && (
        <g>
          <g transform="translate(558, 372)">
            <circle cx="0" cy="0" r="26" fill="#D97706" fillOpacity="0.22" stroke="#D97706" strokeWidth="2.8" />
            <rect x="-112" y="34" width="224" height="34" rx="17" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.5" />
            <text x="0" y="57" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="16" fontWeight="800">
              En Az: Tuz Gölü Çevresi
            </text>
          </g>
          <g transform="translate(1018, 314)">
            <circle cx="0" cy="0" r="22" fill="#D97706" fillOpacity="0.22" stroke="#D97706" strokeWidth="2.8" />
            <rect x="-82" y="28" width="164" height="34" rx="17" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.5" />
            <text x="0" y="51" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="16" fontWeight="800">
              Iğdır Ovası
            </text>
          </g>
        </g>
      )}

      {/* Lodos ve fön çözümü */}
      {showLodos && (
        <g>
          <ArrowShape id="sol-lodos" x1={232} y1={506} x2={384} y2={428} color="#DC2626" width={7} />
          <rect x="132" y="514" width="266" height="44" rx="22" fill={IKLIM_COLORS.redFill} stroke={IKLIM_COLORS.redBorder} strokeWidth="2.5" />
          <text x="265" y="542" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="16" fontWeight="800">
            Lodos ve Fön → Ilık Rüzgâr
          </text>
        </g>
      )}

      <IklimBanner
        text="Bilmece çözüldü: Yamaç yağışı + iç kuraklık + Lodos/fön aynı anda etkili"
        accent={IKLIM_COLORS.greenBorder}
      />
    </svg>
  );
}

/** SAHNE 13 — Kısa Özet, Kontrol Soruları ve Kapanış */
export function IklimScene13SummaryAndQuiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'Bir:', fallbackProgress: 0.34 },
    { phrase: 'Son bir soru', fallbackProgress: 0.8 },
  ]);
  const ans1 = hasReachedCue(props, 'Cevap stratosfer', 0.44);
  const ans2 = hasReachedCue(props, 'Yüksek basınçtan', 0.58);
  const ans3 = hasReachedCue(props, 'Tuz Gölü çevresi', 0.72);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title={st.stage === 0 ? 'Kısa Özet' : st.stage === 1 ? 'Hızlı Kontrol Soruları' : 'Düşün ve Yorumla'}
        subtitle="9. Sınıf · Coğrafya — İklim Sisteminin Bileşen ve Değişkenleri"
        accent={IKLIM_COLORS.infoText}
        thumbnail={thumbnail}
      />

      {/* Adım 0: 3 özet kartı */}
      {st.stage === 0 && (
        <g>
          <g transform="translate(240, 348)">
            <rect x="-176" y="-134" width="352" height="268" rx="20" fill={IKLIM_COLORS.greenFill} stroke={IKLIM_COLORS.greenBorder} strokeWidth="3" />
            <text x="0" y="-76" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="22" fontWeight="800">5 Doğal Küre</text>
            <text x="0" y="-24" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="600">Atmosfer · Hidrosfer</text>
            <text x="0" y="10" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="600">Litosfer · Kriyosfer</text>
            <text x="0" y="44" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="600">Biyosfer</text>
            <text x="0" y="92" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="15" fontWeight="700">Sürekli etkileşim hâlinde</text>
          </g>

          <g transform="translate(640, 348)">
            <rect x="-176" y="-134" width="352" height="268" rx="20" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
            <text x="0" y="-76" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="22" fontWeight="800">Katmanlar</text>
            <text x="0" y="-20" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="700">Troposfer: Sıcaklık düşer ↓</text>
            <text x="0" y="16" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="700">Stratosfer: Sıcaklık artar ↑</text>
            <text x="0" y="56" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Mezosfer · Termosfer · Ekzosfer</text>
            <text x="0" y="92" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="15" fontWeight="700">Hava olayları troposferde</text>
          </g>

          <g transform="translate(1040, 348)">
            <rect x="-176" y="-134" width="352" height="268" rx="20" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="3" />
            <text x="0" y="-76" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="22" fontWeight="800">Değişkenler</text>
            <text x="0" y="-18" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="18" fontWeight="700">Sıcaklık → Basınç</text>
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="18" fontWeight="700">Rüzgâr → Nem &amp; Yağış</text>
            <text x="0" y="92" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="15" fontWeight="700">Sıcaklık temel belirleyici</text>
          </g>
        </g>
      )}

      {/* Adım 1: 3 Kontrol Sorusu */}
      {st.stage === 1 && (
        <g transform="translate(640, 348)">
          {[
            { q: '1. Hangi katmanda yükseldikçe sıcaklık artar?', a: 'Stratosfer (ozon tabakası)', ok: ans1, y: -120 },
            { q: '2. Rüzgâr hangi yönde eser?', a: 'Yüksek basınçtan alçak basınca (YB → AB)', ok: ans2, y: 0 },
            { q: '3. Türkiye’de en az yağış alan iki yer neresidir?', a: 'Tuz Gölü çevresi ve Iğdır Ovası', ok: ans3, y: 120 },
          ].map((item) => (
            <g key={item.q} transform={`translate(0, ${item.y})`}>
              <rect
                x="-460"
                y="-44"
                width="920"
                height="88"
                rx="18"
                fill={item.ok ? IKLIM_COLORS.greenFill : IKLIM_COLORS.neutralFill}
                stroke={item.ok ? IKLIM_COLORS.greenBorder : IKLIM_COLORS.neutralBorder}
                strokeWidth="2.8"
              />
              <text x="-424" y="-6" fill={IKLIM_COLORS.text} fontSize="19" fontWeight="800">{item.q}</text>
              <text x="-424" y="26" fill={item.ok ? IKLIM_COLORS.greenText : IKLIM_COLORS.textSubtle} fontSize="18" fontWeight="700">
                {item.ok ? `✓ ${item.a}` : 'Kısa bir süre düşün...'}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* Adım 2: Düşün ve Yorumla */}
      {st.stage === 2 && (
        <g transform="translate(640, 356)">
          <rect x="-430" y="-128" width="860" height="256" rx="24" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="3.5" />
          <text x="0" y="-62" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="24" fontWeight="800">
            Kapanış Sorusu
          </text>
          <text x="0" y="-12" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="22" fontWeight="700">
            İklim sisteminin beş bileşeninden hangisindeki
          </text>
          <text x="0" y="22" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="22" fontWeight="700">
            insani bozulma, yaşam kalitesini ve iklim
          </text>
          <text x="0" y="56" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="22" fontWeight="700">
            dengesini en hızlı tehdit etmektedir?
          </text>
        </g>
      )}
    </svg>
  );
}
