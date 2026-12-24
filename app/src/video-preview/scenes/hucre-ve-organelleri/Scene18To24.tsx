'use client';

import React from 'react';
import { cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnimalCellModel, BIO_COLORS, BioHeader, BioLabBg, PlantCellModel } from './shared';

/** SAHNE 18 — İKİ FARKLI HÜCRE, ORTAK BİR YAŞAM */
export function HvScene18OrtakYapilar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const commons = [
    'Hücre zarı',
    'Sitoplazma',
    'Çekirdek',
    'Mitokondri',
    'Ribozom',
    'Endoplazmik retikulum',
    'Golgi cisimciği',
    'Koful',
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.blue} />
      <BioHeader
        title="İki Farklı Hücre, Ortak Bir Yaşam"
        subtitle="Bitki ve hayvan hücrelerinin ortak yapıları"
        thumbnail={thumbnail}
        accent={BIO_COLORS.blue}
      />

      {/* Sol: Bitki hücresi */}
      <g transform="translate(275, 390)">
        <PlantCellModel x={0} y={0} scale={0.94} highlight="all" />
        <text y="168" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="24" fontWeight="900">
          Bitki Hücresi
        </text>
      </g>

      {/* Orta: Ortak yapılar kartı */}
      <g transform="translate(495, 165)">
        <rect width="290" height="450" rx="22" fill={BIO_COLORS.panel} stroke={BIO_COLORS.blue} strokeWidth="2.8" />
        <rect x="24" y="18" width="242" height="42" rx="12" fill={BIO_COLORS.blueSoft} />
        <text x="145" y="45" textAnchor="middle" fill={BIO_COLORS.blue} fontSize="19" fontWeight="800">
          ORTAK YAPILAR
        </text>
        {commons.map((item, idx) => (
          <g key={item} transform={`translate(24, ${78 + idx * 44})`}>
            <circle cx="14" cy="14" r="9" fill={BIO_COLORS.teal} />
            <text x="34" y="20" fill={BIO_COLORS.ink} fontSize="17" fontWeight="700">
              {item}
            </text>
          </g>
        ))}
      </g>

      {/* Sağ: Hayvan hücresi */}
      <g transform="translate(1005, 390)">
        <AnimalCellModel x={0} y={0} scale={0.96} highlight="all" />
        <text y="168" textAnchor="middle" fill={BIO_COLORS.rose} fontSize="24" fontWeight="900">
          Hayvan Hücresi
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 19 — BİTKİ HÜCRESİNİ TANIYALIM */
export function HvScene19BitkiHucresi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stage = cueStage(props, [
    { phrase: 'hücre duvarı', fallbackProgress: 0.25 },
    { phrase: 'Kloroplastları', fallbackProgress: 0.5 },
    { phrase: 'Kofulları', fallbackProgress: 0.72 },
    { phrase: 'köşeli', fallbackProgress: 0.88 },
  ]).stage;

  const hiMap: Record<number, 'all' | 'wall' | 'chloroplast' | 'vacuole'> = {
    0: 'all',
    1: 'wall',
    2: 'chloroplast',
    3: 'vacuole',
    4: 'wall',
  };

  const traits = [
    { title: 'Hücre Duvarı', desc: 'Zar dışında sert ve dayanıklı koruyucu katman.' },
    { title: 'Kloroplast', desc: 'Güneş ışığıyla fotosentez yaparak besin üretir.' },
    { title: 'Büyük Koful', desc: 'Genellikle büyük ve az sayıdadır.' },
    { title: 'Köşeli Şekil', desc: 'Hücre duvarı nedeniyle çoğunlukla köşelidir.' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.green} />
      <BioHeader
        title="Bitki Hücresini Tanıyalım"
        subtitle="Ayırt edici dört temel özellik"
        thumbnail={thumbnail}
        accent={BIO_COLORS.green}
      />

      <PlantCellModel x={380} y={385} scale={1.26} highlight={hiMap[stage] ?? 'all'} />

      {traits.map((t, idx) => (
        <g key={t.title} transform={`translate(710, ${192 + idx * 112})`} opacity={1}>
          <rect
            width="485"
            height="92"
            rx="18"
            fill={stage === idx + 1 ? BIO_COLORS.greenSoft : BIO_COLORS.panel}
            stroke={BIO_COLORS.green}
            strokeWidth="2.8"
          />
          <circle cx="34" cy="46" r="16" fill={BIO_COLORS.green} />
          <text x="34" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            {idx + 1}
          </text>
          <text x="68" y="38" fill={BIO_COLORS.greenDark} fontSize="22" fontWeight="800">
            {t.title}
          </text>
          <text x="68" y="68" fill={BIO_COLORS.ink} fontSize="16" fontWeight="600">
            {t.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** SAHNE 20 — HAYVAN HÜCRESİNİ TANIYALIM */
export function HvScene20HayvanHucresi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stage = cueStage(props, [
    { phrase: 'hücre duvarı', fallbackProgress: 0.2 },
    { phrase: 'Sentrozom', fallbackProgress: 0.45 },
    { phrase: 'Kofulları', fallbackProgress: 0.68 },
    { phrase: 'ovaldir', fallbackProgress: 0.88 },
  ]).stage;

  const hiMap: Record<number, 'all' | 'centrosome' | 'vacuole' | 'membrane'> = {
    0: 'all',
    1: 'membrane',
    2: 'centrosome',
    3: 'vacuole',
    4: 'membrane',
  };

  const traits = [
    { title: 'Hücre Duvarı & Kloroplast Yok', desc: 'Kendi besinini fotosentezle üretmez.' },
    { title: 'Sentrozom Var', desc: 'Hücre bölünmesi sürecine yardımcı olur.' },
    { title: 'Küçük ve Çok Koful', desc: 'Genellikle küçük ve çok sayıdadır.' },
    { title: 'Oval / Yuvarlak Şekil', desc: 'Duvar olmadığı için daha esnek biçimlidir.' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.rose} />
      <BioHeader
        title="Hayvan Hücresini Tanıyalım"
        subtitle="Ayırt edici dört temel özellik"
        thumbnail={thumbnail}
        accent={BIO_COLORS.rose}
      />

      <AnimalCellModel x={380} y={385} scale={1.32} highlight={hiMap[stage] ?? 'all'} />

      {traits.map((t, idx) => (
        <g key={t.title} transform={`translate(710, ${192 + idx * 112})`} opacity={1}>
          <rect
            width="485"
            height="92"
            rx="18"
            fill={stage === idx + 1 ? BIO_COLORS.roseSoft : BIO_COLORS.panel}
            stroke={BIO_COLORS.rose}
            strokeWidth="2.8"
          />
          <circle cx="34" cy="46" r="16" fill={BIO_COLORS.rose} />
          <text x="34" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            {idx + 1}
          </text>
          <text x="68" y="38" fill={BIO_COLORS.rose} fontSize="21" fontWeight="800">
            {t.title}
          </text>
          <text x="68" y="68" fill={BIO_COLORS.ink} fontSize="16" fontWeight="600">
            {t.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** SAHNE 21 — KARŞILAŞTIRMA OYUNU */
export function HvScene21KarsilastirmaOyunu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.56);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.amber} />
      <BioHeader
        title="Karşılaştırma Oyunu"
        subtitle="İpuçlarına bak ve hücre türünü tahmin et"
        thumbnail={thumbnail}
        accent={BIO_COLORS.amber}
      />

      {/* Sol: Mikroskopta gizemli hücre */}
      <g transform="translate(330, 385)">
        <circle r="195" fill="#ECFDF5" stroke={BIO_COLORS.slate} strokeWidth="14" />
        <PlantCellModel x={0} y={0} scale={0.74} highlight={showAnswer ? 'chloroplast' : 'all'} />
      </g>

      {/* Sağ: Soru ve bekleme sonrası açılan cevap */}
      <g transform="translate(615, 195)">
        <rect width="575" height="190" rx="22" fill={BIO_COLORS.panel} stroke={BIO_COLORS.amber} strokeWidth="3" />
        <rect x="24" y="22" width="170" height="34" rx="10" fill={BIO_COLORS.amberSoft} />
        <text x="109" y="45" textAnchor="middle" fill={BIO_COLORS.amber} fontSize="15" fontWeight="800">
          TAHMİN ZAMANI
        </text>
        <text x="28" y="96" fill={BIO_COLORS.ink} fontSize="25" fontWeight="800">
          Bu hücre hangi canlıya ait olabilir?
        </text>
        <text x="28" y="138" fill={BIO_COLORS.muted} fontSize="18" fontWeight="600">
          İpuçları: Köşeli şekil • Yeşil kloroplastlar
        </text>
      </g>

      {showAnswer && (
        <g transform="translate(615, 420)">
          <rect width="575" height="145" rx="22" fill={BIO_COLORS.greenSoft} stroke={BIO_COLORS.green} strokeWidth="3" />
          <text x="28" y="54" fill={BIO_COLORS.greenDark} fontSize="28" fontWeight="900">
            ✓ Bitki Hücresi!
          </text>
          <text x="28" y="98" fill="#14532D" fontSize="18" fontWeight="600">
            Köşeli yapı ve yeşil kloroplastlar bitki hücresinin en belirgin kanıtlarıdır.
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 22 — BÜYÜK KARŞILAŞTIRMA TABLOSU */
export function HvScene22KarsilastirmaTablosu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rows = [
    { feature: 'Hücre zarı', plant: 'Var', animal: 'Var', same: true },
    { feature: 'Sitoplazma', plant: 'Var', animal: 'Var', same: true },
    { feature: 'Çekirdek', plant: 'Var', animal: 'Var', same: true },
    { feature: 'Hücre duvarı', plant: 'Var', animal: 'Yok', same: false },
    { feature: 'Kloroplast', plant: 'Var', animal: 'Yok', same: false },
    { feature: 'Sentrozom', plant: 'Genellikle yok', animal: 'Var', same: false },
    { feature: 'Koful', plant: 'Büyük ve az', animal: 'Küçük ve çok', same: false },
    { feature: 'Şekil', plant: 'Genellikle köşeli', animal: 'Genellikle oval', same: false },
  ];

  const activeStage = cueStage(props, [
    { phrase: 'Hücre zarı', fallbackProgress: 0.14 },
    { phrase: 'Hücre duvarı', fallbackProgress: 0.36 },
    { phrase: 'Sentrozom', fallbackProgress: 0.54 },
    { phrase: 'Koful', fallbackProgress: 0.7 },
    { phrase: 'Şekil', fallbackProgress: 0.85 },
  ]).stage;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.teal} />
      <BioHeader
        title="Büyük Karşılaştırma Tablosu"
        subtitle="Bitki ve hayvan hücrelerinin benzerlik ve farklılıkları"
        thumbnail={thumbnail}
        accent={BIO_COLORS.teal}
      />

      <g transform="translate(115, 130)">
        {/* Tablo başlığı */}
        <rect x="0" y="0" width="1050" height="54" rx="14" fill={BIO_COLORS.slate} />
        <text x="190" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          Özellik
        </text>
        <text x="545" y="34" textAnchor="middle" fill="#86EFAC" fontSize="20" fontWeight="800">
          Bitki Hücresi
        </text>
        <text x="875" y="34" textAnchor="middle" fill="#FDA4AF" fontSize="20" fontWeight="800">
          Hayvan Hücresi
        </text>

        {rows.map((r, idx) => {
          const y = 64 + idx * 58;
          const highlighted =
            (activeStage === 1 && idx <= 2) ||
            (activeStage === 2 && (idx === 3 || idx === 4)) ||
            (activeStage === 3 && idx === 5) ||
            (activeStage === 4 && idx === 6) ||
            (activeStage === 5 && idx === 7);

          return (
            <g key={r.feature} transform={`translate(0, ${y})`} opacity={1}>
              <rect
                x="0"
                y="0"
                width="1050"
                height="48"
                rx="10"
                fill={highlighted ? BIO_COLORS.tealSoft : idx % 2 === 0 ? BIO_COLORS.panel : BIO_COLORS.panelSoft}
                stroke={r.same ? BIO_COLORS.blue : BIO_COLORS.border}
                strokeWidth="1.8"
              />
              <text x="28" y="31" fill={BIO_COLORS.ink} fontSize="18" fontWeight="800">
                {r.feature}
              </text>
              <text x="545" y="31" textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="18" fontWeight="700">
                {r.plant}
              </text>
              <text x="875" y="31" textAnchor="middle" fill={BIO_COLORS.rose} fontSize="18" fontWeight="700">
                {r.animal}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** SAHNE 23 — HÜCREDEN ORGANİZMAYA BÜYÜK YOL (FB.5.3.2) */
export function HvScene23HucredenOrganizmaya(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stage = cueStage(props, [
    { phrase: 'dokuları', fallbackProgress: 0.25 },
    { phrase: 'organları', fallbackProgress: 0.42 },
    { phrase: 'sistemleri', fallbackProgress: 0.6 },
    { phrase: 'organizma', fallbackProgress: 0.78 },
  ]).stage;

  const steps = [
    { label: 'HÜCRE', human: 'Kas hücresi', plant: 'Yaprak hücresi', color: BIO_COLORS.blue, bg: BIO_COLORS.blueSoft },
    { label: 'DOKU', human: 'Kas dokusu', plant: 'Yaprak dokusu', color: BIO_COLORS.teal, bg: BIO_COLORS.tealSoft },
    { label: 'ORGAN', human: 'Kalp / Mide', plant: 'Yaprak / Kök', color: BIO_COLORS.purple, bg: BIO_COLORS.purpleSoft },
    { label: 'SİSTEM', human: 'Dolaşım / Sindirim', plant: 'İletim sistemi', color: BIO_COLORS.amber, bg: BIO_COLORS.amberSoft },
    { label: 'ORGANİZMA', human: 'İnsan', plant: 'Bitki', color: BIO_COLORS.green, bg: BIO_COLORS.greenSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.blue} />
      <BioHeader
        title="Hücreden Organizmaya Büyük Yol"
        subtitle="Benzer görevli yapılar birleşerek canlıyı oluşturur"
        thumbnail={thumbnail}
        accent={BIO_COLORS.blue}
      />

      {steps.map((s, idx) => {
        const x = 68 + idx * 234;
        const sizeBoost = idx * 14;
        const isCurrent = stage === idx;
        return (
          <g key={s.label} transform={`translate(${x}, ${250 - sizeBoost * 0.5})`} opacity={1}>
            {/* Basamak kartı */}
            <rect
              width="202"
              height={220 + sizeBoost}
              rx="22"
              fill={isCurrent ? s.bg : BIO_COLORS.panel}
              stroke={s.color}
              strokeWidth="3"
            />
            <rect x="18" y="18" width="166" height="36" rx="10" fill={s.color} />
            <text x="101" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
              {idx + 1}. {s.label}
            </text>

            {/* Temsili büyüyen model */}
            <g transform="translate(101, 108)">
              {idx === 0 && <circle r="24" fill={s.bg} stroke={s.color} strokeWidth="4" />}
              {idx === 1 && (
                <g>
                  <circle cx="-16" cy="-10" r="14" fill={s.bg} stroke={s.color} strokeWidth="3" />
                  <circle cx="16" cy="-10" r="14" fill={s.bg} stroke={s.color} strokeWidth="3" />
                  <circle cx="0" cy="14" r="14" fill={s.bg} stroke={s.color} strokeWidth="3" />
                </g>
              )}
              {idx === 2 && <rect x="-32" y="-26" width="64" height="52" rx="18" fill={s.bg} stroke={s.color} strokeWidth="4" />}
              {idx === 3 && (
                <g>
                  <circle cx="-22" cy="0" r="16" fill={s.bg} stroke={s.color} strokeWidth="3" />
                  <circle cx="22" cy="-16" r="14" fill={s.bg} stroke={s.color} strokeWidth="3" />
                  <circle cx="22" cy="18" r="14" fill={s.bg} stroke={s.color} strokeWidth="3" />
                  <line x1="-8" y1="-6" x2="10" y2="-14" stroke={s.color} strokeWidth="3" />
                  <line x1="-8" y1="6" x2="10" y2="14" stroke={s.color} strokeWidth="3" />
                </g>
              )}
              {idx === 4 && (
                <g>
                  <circle cy="-20" r="14" fill={s.color} />
                  <rect x="-18" y="-2" width="36" height="36" rx="12" fill={s.bg} stroke={s.color} strokeWidth="4" />
                </g>
              )}
            </g>

            {/* İnsan & Bitki örneği */}
            <text x="101" y={168 + sizeBoost * 0.4} textAnchor="middle" fill={BIO_COLORS.rose} fontSize="14" fontWeight="800">
              İnsan: {s.human}
            </text>
            <text x="101" y={194 + sizeBoost * 0.4} textAnchor="middle" fill={BIO_COLORS.greenDark} fontSize="14" fontWeight="800">
              Bitki: {s.plant}
            </text>

            {/* Ok bağlantısı */}
            {idx < 4 && (
              <text x="218" y={115 + sizeBoost * 0.5} textAnchor="middle" fill={BIO_COLORS.slate} fontSize="28" fontWeight="900">
                →
              </text>
            )}
          </g>
        );
      })}

      {/* Alt özet şeridi */}
      <g transform="translate(640, 615)">
        <rect x="-460" y="-32" width="920" height="64" rx="32" fill={BIO_COLORS.panel} stroke={BIO_COLORS.blue} strokeWidth="2.8" />
        <text y="8" textAnchor="middle" fill={BIO_COLORS.ink} fontSize="23" fontWeight="900">
          Hücre → Doku → Organ → Sistem → Organizma
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 24 — KAPANIŞ VE BÜTÜNCÜL ÖZET */
export function HvScene24KapanisOzet(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cards = [
    {
      title: 'Mikroskop & Temel Kısımlar',
      body: 'Hücre zarı, sitoplazma ve çekirdek bütün hücrelerde temel yapıdır.',
      color: BIO_COLORS.blue,
      bg: BIO_COLORS.blueSoft,
    },
    {
      title: 'Organeller & Karşılaştırma',
      body: 'Mitokondri, ribozom, ER, Golgi, koful ve lizozom uyum içinde çalışır. Bitki hücresinde duvar ve kloroplast vardır.',
      color: BIO_COLORS.green,
      bg: BIO_COLORS.greenSoft,
    },
    {
      title: 'Hücreden Organizmaya',
      body: 'Benzer hücreler dokuları, dokular organları, organlar sistemleri, sistemler ise organizmayı oluşturur.',
      color: BIO_COLORS.purple,
      bg: BIO_COLORS.purpleSoft,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <BioLabBg accent={BIO_COLORS.teal} />
      <BioHeader
        title="Görünmeyen Dünyadan Büyük Düzene"
        subtitle="Bugün neler keşfettik?"
        thumbnail={thumbnail}
        accent={BIO_COLORS.teal}
      />

      {cards.map((c, idx) => (
        <g key={c.title} transform={`translate(${90 + idx * 380}, 190)`} opacity={1}>
          <rect width="340" height="295" rx="24" fill={BIO_COLORS.panel} stroke={c.color} strokeWidth="3" />
          <rect x="20" y="22" width="300" height="52" rx="14" fill={c.bg} />
          <text x="170" y="54" textAnchor="middle" fill={c.color} fontSize="18" fontWeight="900">
            {idx + 1}. {c.title}
          </text>
          <foreignObject x="26" y="102" width="288" height="162">
            <div
              style={{
                color: BIO_COLORS.ink,
                fontSize: '19px',
                lineHeight: '1.45',
                fontWeight: 600,
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              {c.body}
            </div>
          </foreignObject>
        </g>
      ))}

      <g transform="translate(640, 588)">
        <rect x="-320" y="-34" width="640" height="68" rx="34" fill={BIO_COLORS.teal} />
        <text y="9" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">
          Gözlemle, karşılaştır, keşfet!
        </text>
      </g>
    </svg>
  );
}
