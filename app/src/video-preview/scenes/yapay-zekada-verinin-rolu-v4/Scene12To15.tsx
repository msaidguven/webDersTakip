'use client';

import React from 'react';
import { clamp01, cueProgress, cueStage, easeOutBack, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CactusIllustration,
  V4AiCore,
  V4BottomBanner,
  V4_COLORS,
  V4LabBackground,
  V4SceneHeader,
} from './shared';

/**
 * SAHNE 12 — Grafiklerle Verileri Görmek (Sütun -> Pasta -> Dengesiz Veri Seti -> Grafik Sınırı)
 */
export function V4Scene12DataCharts(props: PreviewSceneProps) {
  const { thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Grafiklerle Verileri Görmek">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Grafiklerle Verileri Görmek" subtitle="Kedi: 90 • Köpek: 10 (Öğretici Örnek)" />
      </svg>
    );
  }

  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Pasta grafiği', fallbackProgress: 0.25 },
    { phrase: 'Bu veri setinde', fallbackProgress: 0.44 },
    { phrase: 'Unutma', fallbackProgress: 0.84 },
  ]);

  const barGrow = easeOutCubic(clamp01(stageProgress * 1.45));
  const pieGrow = easeOutCubic(clamp01(stageProgress * 1.45));
  const ansIn = easeOutBack(cueProgress(props, 'artırmalı', 0.72, 0.80));

  // Pasta grafiği çember çevresi: r = 110 -> C = 2 * pi * 110 ≈ 691.15
  const R = 110;
  const C = 2 * Math.PI * R;
  const catArc = C * 0.9 * pieGrow;
  const dogArc = C * 0.1 * pieGrow;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Grafiklerle Verileri Görmek">
      <V4LabBackground accent={stage === 3 ? V4_COLORS.orange : V4_COLORS.blue} />
      <V4SceneHeader
        title="Grafiklerle Verileri Görmek"
        subtitle="Öğretici Örnek: 90 Kedi + 10 Köpek Fotoğrafı"
      />

      {/* BÖLÜM 1: SÜTUN GRAFİĞİ */}
      {stage === 0 && (
        <g transform="translate(640, 380)">
          <rect x="-320" y="-185" width="640" height="350" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.border} strokeWidth="2.5" />
          {/* Eksenler */}
          <line x1="-210" y1="100" x2="230" y2="100" stroke={V4_COLORS.lightGray} strokeWidth="3" />
          <line x1="-210" y1="100" x2="-210" y2="-130" stroke={V4_COLORS.lightGray} strokeWidth="3" />
          {/* Kedi sütunu (90 -> 200px) */}
          <rect x="-130" y={100 - 200 * barGrow} width="110" height={200 * barGrow} rx="10" fill={V4_COLORS.blue} />
          <text x="-75" y={88 - 200 * barGrow} textAnchor="middle" fill={V4_COLORS.white} fontSize="24" fontWeight="900">
            {Math.round(90 * barGrow)}
          </text>
          <text x="-75" y="135" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="20" fontWeight="700">
            Kedi
          </text>

          {/* Köpek sütunu (10 -> 24px) */}
          <rect x="65" y={100 - 26 * barGrow} width="110" height={26 * barGrow} rx="6" fill={V4_COLORS.orange} />
          <text x="120" y={86 - 26 * barGrow} textAnchor="middle" fill={V4_COLORS.orange} fontSize="24" fontWeight="900">
            {Math.round(10 * barGrow)}
          </text>
          <text x="120" y="135" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="20" fontWeight="700">
            Köpek
          </text>
        </g>
      )}

      {/* BÖLÜM 2: PASTA GRAFİĞİ */}
      {stage === 1 && (
        <g>
          <g transform="translate(460, 365)">
            <circle cx="0" cy="0" r={R} fill="none" stroke={V4_COLORS.navyDeep} strokeWidth="64" />
            {/* Kedi %90 */}
            <circle
              cx="0"
              cy="0"
              r={R}
              fill="none"
              stroke={V4_COLORS.blue}
              strokeWidth="64"
              strokeDasharray={`${catArc} ${C}`}
              transform="rotate(-90)"
            />
            {/* Köpek %10 */}
            <circle
              cx="0"
              cy="0"
              r={R}
              fill="none"
              stroke={V4_COLORS.orange}
              strokeWidth="64"
              strokeDasharray={`${dogArc} ${C}`}
              strokeDashoffset={-catArc}
              transform="rotate(-90)"
            />
          </g>
          {/* Lejant */}
          <g transform="translate(830, 365)">
            <rect x="-175" y="-110" width="350" height="220" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.border} strokeWidth="2.5" />
            <circle cx="-110" cy="-35" r="14" fill={V4_COLORS.blue} />
            <text x="-80" y="-28" fill={V4_COLORS.white} fontSize="24" fontWeight="800">
              Kedi: %90
            </text>
            <circle cx="-110" cy="38" r="14" fill={V4_COLORS.orange} />
            <text x="-80" y="45" fill={V4_COLORS.orange} fontSize="24" fontWeight="800">
              Köpek: %10
            </text>
          </g>
        </g>
      )}

      {/* BÖLÜM 3: DENGESİZ VERİ SETİ & SORU */}
      {stage === 2 && (
        <g>
          <g transform="translate(640, 275)">
            <rect x="-430" y="-105" width="860" height="210" rx="24" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="3" />
            <text x="0" y="-50" textAnchor="middle" fill={V4_COLORS.orange} fontSize="20" fontWeight="800">
              DENGESİZ VERİ SETİ (%10 KÖPEK)
            </text>
            <text x="0" y="2" textAnchor="middle" fill={V4_COLORS.white} fontSize="25" fontWeight="800">
              Köpek örneği çok az olduğu için sistem kararsız kalabilir.
            </text>
            <text x="0" y="54" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="23" fontWeight="700">
              Bu veri setini daha dengeli hâle getirmek için ne yapmalıyız?
            </text>
          </g>

          {ansIn > 0.02 && (
            <g transform={`translate(640, ${495 + (1 - ansIn) * 16})`} opacity={ansIn}>
              <rect x="-500" y="-65" width="1000" height="130" rx="22" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3" />
              <text x="0" y="10" textAnchor="middle" fill={V4_COLORS.white} fontSize="21" fontWeight="800">
                Köpek fotoğraflarını artırmalı, doğru etiketlemeli ve farklı örnekler eklemeliyiz.
              </text>
            </g>
          )}
        </g>
      )}

      {/* BÖLÜM 4: GRAFİKLERİN SINIRI */}
      {stage === 3 && (
        <g transform="translate(640, 360)">
          <rect x="-510" y="-130" width="1020" height="260" rx="28" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="3.5" />
          <text x="0" y="-32" textAnchor="middle" fill={V4_COLORS.orange} fontSize="34" fontWeight="900">
            Grafik, doğrulamanın yerini tutmaz.
          </text>
          <text x="0" y="34" textAnchor="middle" fill={V4_COLORS.white} fontSize="21" fontWeight="700">
            Grafikler dağılım ve eksiklikleri gösterir; doğruluk için kaynaklar kontrol edilmelidir.
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 13 — Kapanış: Bütün Süreci Birleştir (Açılıştaki Kaktüs Problemi Çözülür + 5 Aşama)
 */
export function V4Scene13ClosingIntegration(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Süreci Birleştir">
        <V4LabBackground accent={V4_COLORS.turquoise} />
        <V4SceneHeader title="Bütün Süreci Birleştir" />
        <CactusIllustration x={420} y={360} scale={1.5} />
        <V4AiCore x={860} y={360} scale={1} statusColor={V4_COLORS.turquoise} />
      </svg>
    );
  }

  const fixed = hasReachedCue(props, 'doğru etiketleyip', 0.42);
  const flowStage = hasReachedCue(props, 'başarısında', 0.68);
  const flowProgress = cueProgress(props, 'başarısında', 0.68, 0.98, 5.0);
  const stepCount = flowStage ? Math.min(5, Math.floor(flowProgress * 5) + 1) : 0;
  const steps = ['Bilgi Topla', 'Doğrula', 'Etiketle', 'Düzenle', 'Görselleştir'];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kapanış: Süreci Birleştir">
      <V4LabBackground accent={V4_COLORS.turquoise} />
      <V4SceneHeader
        title="Doğru Veri İle Doğru Sonuç"
        subtitle="Açılıştaki kaktüs örneğini doğru veri süreciyle çözüyoruz"
      />

      {!flowStage ? (
        <g>
          {/* Kaktüs + Çeşitli Örnekler */}
          <g transform="translate(330, 355)">
            <rect x="-195" y="-130" width="390" height="260" rx="24" fill={V4_COLORS.panel} stroke={fixed ? V4_COLORS.turquoise : V4_COLORS.red} strokeWidth="3" />
            <CactusIllustration x={-95} y={-10} scale={0.95} variant="sunny" />
            <CactusIllustration x={25} y={-10} scale={0.95} variant="cloudy" />
            <CactusIllustration x={130} y={-10} scale={0.7} variant="angled" />
            <rect x="-110" y="65" width="220" height="44" rx="14" fill={fixed ? V4_COLORS.turquoiseSoft : V4_COLORS.redSoft} stroke={fixed ? V4_COLORS.turquoise : V4_COLORS.red} strokeWidth="2.5" />
            <text x="0" y="94" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="800">
              {fixed ? 'Etiket: Kaktüs ✓' : 'Etiket: Domates ✕'}
            </text>
          </g>

          <V4AiCore x={685} y={355} scale={0.85} pulse={progress} statusColor={fixed ? V4_COLORS.turquoise : V4_COLORS.orange} />

          {/* Sonuç */}
          <g transform="translate(990, 355)">
            <rect x="-165" y="-100" width="330" height="200" rx="24" fill={fixed ? V4_COLORS.turquoiseSoft : V4_COLORS.redSoft} stroke={fixed ? V4_COLORS.turquoise : V4_COLORS.red} strokeWidth="3" />
            <text x="0" y="-32" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="18" fontWeight="700">
              YENİ ANALİZ SONUCU
            </text>
            <text x="0" y="25" textAnchor="middle" fill={V4_COLORS.white} fontSize="38" fontWeight="900">
              {fixed ? 'Kaktüs ✓' : 'Hatalı !'}
            </text>
          </g>
        </g>
      ) : (
        <g transform="translate(640, 360)">
          {steps.map((st, idx) => {
            const visible = idx < stepCount;
            if (!visible) return null;
            const x = -430 + idx * 215;
            const isCurrent = idx === stepCount - 1;
            return (
              <g key={st} transform={`translate(${x}, 0)`}>
                <rect
                  x="-92"
                  y="-60"
                  width="184"
                  height="120"
                  rx="22"
                  fill={isCurrent ? V4_COLORS.turquoiseSoft : V4_COLORS.panel}
                  stroke={isCurrent ? V4_COLORS.turquoise : V4_COLORS.blue}
                  strokeWidth={isCurrent ? 3.5 : 2.5}
                />
                <text x="0" y="-12" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="15" fontWeight="800">
                  {idx + 1}. ADIM
                </text>
                <text x="0" y="24" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="900">
                  {st}
                </text>
                {idx < 4 && (
                  <text x="107" y="10" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="26" fontWeight="900">
                    →
                  </text>
                )}
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 14 — Konu Özeti (8 Kavram, her biri ayrı görsel kartta sırayla)
 */
export function V4Scene14TopicSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const concepts = [
    { title: '1. Yapay Zekâ', desc: 'Verileri işleyerek görev gerçekleştiren sistem.', color: V4_COLORS.blue },
    { title: '2. Girdi', desc: 'Sisteme işlenmek üzere sunulan veri.', color: V4_COLORS.turquoise },
    { title: '3. Etiketleme', desc: 'Veriye doğru isim verme işlemi.', color: V4_COLORS.turquoise },
    { title: '4. Veri Kalitesi', desc: 'Doğru, çeşitli ve güncel veriler.', color: V4_COLORS.orange },
    { title: '5. Doğrulama', desc: 'Bilgiyi güvenilir kaynaklarla kontrol etme.', color: V4_COLORS.turquoise },
    { title: '6. Eğitim Veri Seti', desc: 'Öğrenmede kullanılan örneklerin bütünü.', color: V4_COLORS.blue },
    { title: '7. Sütun Grafiği', desc: 'Kategorileri miktar bakımından karşılaştırma.', color: V4_COLORS.blue },
    { title: '8. Pasta Grafiği', desc: 'Bütün içindeki oranları gösterme.', color: V4_COLORS.orange },
  ];

  const { stage: rawStage } = cueStage(props, [
    { phrase: 'Sisteme sunulan', fallbackProgress: 0.24 },
    { phrase: 'doğru isim vermeye', fallbackProgress: 0.32 },
    { phrase: 'Kaliteli veri', fallbackProgress: 0.43 },
    { phrase: 'Bilgiyi güvenilir', fallbackProgress: 0.54 },
    { phrase: 'eğitim veri setimizi', fallbackProgress: 0.65 },
    { phrase: 'Sütun grafiğiyle', fallbackProgress: 0.76 },
    { phrase: 'pasta grafiğiyle', fallbackProgress: 0.87 },
  ]);

  const activeIdx = thumbnail ? 0 : Math.min(7, rawStage);
  const item = concepts[activeIdx];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Konu Özeti">
      <V4LabBackground accent={item.color} />
      <V4SceneHeader title="Konu Özeti" subtitle={`Kavram ${activeIdx + 1} / 8`} />

      <g transform="translate(640, 360)">
        <rect x="-420" y="-135" width="840" height="270" rx="28" fill={V4_COLORS.panel} stroke={item.color} strokeWidth="3.5" />
        <text x="0" y="-36" textAnchor="middle" fill={item.color} fontSize="38" fontWeight="900">
          {item.title}
        </text>
        <text x="0" y="34" textAnchor="middle" fill={V4_COLORS.white} fontSize="26" fontWeight="700">
          {item.desc}
        </text>
      </g>

      {/* Alt ilerleme noktaları */}
      <g transform="translate(640, 580)">
        {concepts.map((c, i) => (
          <circle
            key={c.title}
            cx={(i - 3.5) * 36}
            cy="0"
            r={i === activeIdx ? 10 : 6}
            fill={i === activeIdx ? item.color : V4_COLORS.border}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * SAHNE 15 — Öğrenci Kontrol Soruları (3 Soru + 3 sn Düşünme Süresi + Final Mesajı)
 */
export function V4Scene15QuizAndFinale(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const questions = [
    {
      q1: '1) Bitki fotoğrafına yanlış isim yazılması',
      q2: 'hangi işlemin hatalı yapıldığını gösterir?',
      options: ['A) Etiketleme', 'B) Grafik oluşturma', 'C) Veri kaydetme'],
      correctIdx: 0,
    },
    {
      q1: '2) Kedi fotoğrafları çok fazla, köpek fotoğrafları azsa',
      q2: 'bunu oran olarak görmek için hangi grafik kullanılır?',
      options: ['A) Çizgi grafiği', 'B) Pasta grafiği', 'C) Akış şeması'],
      correctIdx: 1,
    },
    {
      q1: '3) İnternette gördüğümüz bir bilgiyi yapay zekâya',
      q2: 'aktarmadan önce ne yapmalıyız?',
      options: [
        'A) Sadece paylaşım sayısına bakmalıyız.',
        'B) Arama sonuçlarında ilk çıkan bilgiyi almalıyız.',
        'C) Güvenilir kaynaklarla doğrulamalıyız.',
      ],
      correctIdx: 2,
    },
  ];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kontrol Soruları">
        <V4LabBackground accent={V4_COLORS.turquoise} />
        <V4SceneHeader title="Kendini Kontrol Et" subtitle="3 Kısa Soru" />
      </svg>
    );
  }

  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'İkinci soru', fallbackProgress: 0.32 },
    { phrase: 'Üçüncü soru', fallbackProgress: 0.62 },
    { phrase: 'Unutma', fallbackProgress: 0.90 },
  ]);

  if (stage === 3) {
    const finIn = easeOutCubic(clamp01(stageProgress * 2.2));
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kapanış Mesajı">
        <V4LabBackground accent={V4_COLORS.turquoise} />
        <g transform="translate(640, 360)" opacity={finIn}>
          <rect x="-460" y="-120" width="920" height="240" rx="30" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3.5" />
          <text x="0" y="-12" textAnchor="middle" fill={V4_COLORS.white} fontSize="34" fontWeight="900">
            Doğru veriler, daha güvenilir sonuçların temelidir.
          </text>
          <text x="0" y="48" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="22" fontWeight="700">
            6. Sınıf • Bilişim Teknolojileri ve Yazılım
          </text>
        </g>
      </svg>
    );
  }

  const qIdx = stage;
  const answerFallback = qIdx === 0 ? 0.25 : qIdx === 1 ? 0.55 : 0.85;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', answerFallback, qIdx + 1);
  const curQ = questions[qIdx];

  const optionCues: string[][] = [
    ['Etiketleme', 'Grafik oluşturma', 'Veri kaydetme'],
    ['Çizgi grafiği', 'Pasta grafiği', 'Akış şeması'],
    ['Sadece paylaşım', 'Arama sonuçlarında', 'Güvenilir kaynaklarla'],
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label={`Soru ${qIdx + 1}`}>
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader title="Kendini Kontrol Et" subtitle={`Soru ${qIdx + 1} / 3`} />

      {/* Soru Kutusu */}
      <g transform="translate(640, 215)">
        <rect x="-480" y="-58" width="960" height="116" rx="22" fill={V4_COLORS.panel} stroke={V4_COLORS.blue} strokeWidth="3" />
        <text x="0" y="-10" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="800">
          {curQ.q1}
        </text>
        <text x="0" y="24" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="800">
          {curQ.q2}
        </text>
      </g>

      {/* Seçenekler seslendirmede okunurken belirir */}
      {curQ.options.map((opt, idx) => {
        const qBase = qIdx === 0 ? 0 : qIdx === 1 ? 0.32 : 0.62;
        const optIn = easeOutCubic(
          cueProgress(
            props,
            optionCues[qIdx][idx],
            qBase + 0.08 + idx * 0.04,
            qBase + 0.13 + idx * 0.04,
            0.35
          )
        );
        const isCorrect = idx === curQ.correctIdx;
        const highlighted = showAnswer && isCorrect;
        return (
          <g key={opt} transform={`translate(640, ${345 + idx * 92})`} opacity={optIn}>
            <rect
              x="-380"
              y="-32"
              width="760"
              height="64"
              rx="18"
              fill={highlighted ? V4_COLORS.turquoiseSoft : V4_COLORS.panel}
              stroke={highlighted ? V4_COLORS.turquoise : V4_COLORS.border}
              strokeWidth={highlighted ? 3.5 : 2}
            />
            <text x="-345" y="8" fill={V4_COLORS.white} fontSize="21" fontWeight="700">
              {opt}
            </text>
            {highlighted && (
              <text x="345" y="8" textAnchor="end" fill={V4_COLORS.turquoise} fontSize="22" fontWeight="900">
                Doğru Cevap ✓
              </text>
            )}
          </g>
        );
      })}

      {!showAnswer && (
        <V4BottomBanner text="Düşünme süresi..." accent={V4_COLORS.orange} />
      )}
    </svg>
  );
}
