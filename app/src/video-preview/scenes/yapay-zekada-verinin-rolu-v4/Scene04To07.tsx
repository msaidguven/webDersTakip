'use client';

import React from 'react';
import { clamp01, cueProgress, easeInOutCubic, easeOutCubic, lerp, segment } from '../../timeline';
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
 * SAHNE 4 — Yapay Zekâ Hangi Girdileri Kullanır?
 * (Tek ekranda 5 kart yerine 5 ardışık görsel bölüm + çoklu girdi birleşimi)
 */
export function V4Scene04FiveInputTypes(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Girdi Türleri">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Yapay Zekâ Hangi Girdileri Kullanır?" />
        <V4AiCore x={640} y={370} scale={1.05} />
      </svg>
    );
  }

  // 6 ardışık adım: Metin (0..0.16), Görsel (0.16..0.32), Ses (0.32..0.48), Sayısal (0.48..0.64), Sensör (0.64..0.82), Çoklu Girdi (0.82..1)
  const stepIndex =
    progress < 0.16 ? 0 :
    progress < 0.32 ? 1 :
    progress < 0.48 ? 2 :
    progress < 0.64 ? 3 :
    progress < 0.82 ? 4 : 5;

  const stepLocal =
    stepIndex === 0 ? segment(progress, 0, 0.16) :
    stepIndex === 1 ? segment(progress, 0.16, 0.32) :
    stepIndex === 2 ? segment(progress, 0.32, 0.48) :
    stepIndex === 3 ? segment(progress, 0.48, 0.64) :
    stepIndex === 4 ? segment(progress, 0.64, 0.82) :
    segment(progress, 0.82, 1);

  const stepTitles = ['Metin', 'Görsel', 'Ses', 'Sayısal Veri', 'Sensör Bilgisi', 'Birden Fazla Girdi'];
  const typedText = 'Bugün hava nasıl?';
  const charCount = Math.floor(clamp01(stepLocal * 1.4) * typedText.length);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Girdi Türleri">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader title="Yapay Zekâ Girdi Türleri" subtitle={stepTitles[stepIndex]} accent={V4_COLORS.turquoise} />

      {/* ADIM 1: METİN */}
      {stepIndex === 0 && (
        <g>
          <g transform="translate(360, 355)">
            <rect x="-210" y="-85" width="420" height="170" rx="22" fill={V4_COLORS.panel} stroke={V4_COLORS.blue} strokeWidth="3" />
            <text x="-175" y="-42" fill={V4_COLORS.turquoise} fontSize="16" fontWeight="800">
              ÖĞRENCİ MESAJI
            </text>
            <rect x="-175" y="-18" width="350" height="62" rx="14" fill={V4_COLORS.navyDeep} stroke={V4_COLORS.border} strokeWidth="2" />
            <text x="-152" y="21" fill={V4_COLORS.white} fontSize="24" fontWeight="700">
              {typedText.slice(0, charCount)}
              {stepLocal < 0.75 ? '|' : ''}
            </text>
          </g>
          <line x1="590" y1="355" x2="770" y2="355" stroke={V4_COLORS.blue} strokeWidth="4" strokeDasharray="10 8" />
          <polygon points="770,347 788,355 770,363" fill={V4_COLORS.blue} />
          <V4AiCore x={920} y={355} scale={0.95} pulse={stepLocal} />
        </g>
      )}

      {/* ADIM 2: GÖRSEL */}
      {stepIndex === 1 && (
        <g>
          <g transform="translate(340, 355)">
            <rect x="-150" y="-110" width="300" height="220" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.turquoise} strokeWidth="3" />
            <CactusIllustration x={0} y={-8} scale={1.35} />
            <text x="0" y="88" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="18" fontWeight="700">
              Kamera Görüntüsü
            </text>
          </g>
          <g transform={`translate(${lerp(520, 770, easeInOutCubic(stepLocal))}, 355)`}>
            <rect x="-42" y="-32" width="84" height="64" rx="12" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="2.5" />
            <circle cx="0" cy="0" r="14" fill={V4_COLORS.turquoise} />
          </g>
          <V4AiCore x={930} y={355} scale={0.95} pulse={stepLocal} statusColor={V4_COLORS.turquoise} />
        </g>
      )}

      {/* ADIM 3: SES */}
      {stepIndex === 2 && (
        <g>
          <g transform="translate(330, 355)">
            <rect x="-140" y="-110" width="280" height="220" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.blue} strokeWidth="3" />
            {/* Mikrofon */}
            <rect x="-18" y="-56" width="36" height="64" rx="18" fill={V4_COLORS.blue} />
            <path d="M-32,-12 A32,32 0 0 0 32,-12" fill="none" stroke={V4_COLORS.lightGray} strokeWidth="4" />
            <line x1="0" y1="20" x2="0" y2="52" stroke={V4_COLORS.lightGray} strokeWidth="4" />
            <line x1="-24" y1="52" x2="24" y2="52" stroke={V4_COLORS.lightGray} strokeWidth="4" strokeLinecap="round" />
            <text x="0" y="88" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="18" fontWeight="700">
              Sesli Komut
            </text>
          </g>
          {/* Hareketli ses dalgaları */}
          <g transform="translate(640, 355)" stroke={V4_COLORS.turquoise} strokeWidth="5" strokeLinecap="round">
            {[-70, -35, 0, 35, 70].map((dx, i) => {
              const h = 16 + Math.abs(Math.sin(stepLocal * Math.PI * 4 + i * 0.9)) * 42;
              return <line key={dx} x1={dx} y1={-h} x2={dx} y2={h} />;
            })}
          </g>
          <V4AiCore x={940} y={355} scale={0.95} pulse={stepLocal} />
        </g>
      )}

      {/* ADIM 4: SAYISAL VERİ */}
      {stepIndex === 3 && (
        <g>
          <g transform="translate(380, 355)">
            <rect x="-210" y="-120" width="420" height="240" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.orange} strokeWidth="3" />
            <text x="0" y="-76" textAnchor="middle" fill={V4_COLORS.orange} fontSize="18" fontWeight="800">
              ÖLÇÜM &amp; ANKET PUANLARI
            </text>
            {[
              { label: 'Sıcaklık', val: 24, unit: '°C', y: -22, w: 145 },
              { label: 'Anket Puanı', val: 85, unit: '/100', y: 30, w: 185 },
              { label: 'Veri Adedi', val: 120, unit: '', y: 82, w: 205 },
            ].map((row, idx) => {
              const barT = easeOutCubic(clamp01(stepLocal * 1.5 - idx * 0.12));
              return (
                <g key={row.label} transform={`translate(-165, ${row.y})`}>
                  <text x="0" y="6" fill={V4_COLORS.lightGray} fontSize="17" fontWeight="700">
                    {row.label}
                  </text>
                  <rect x="115" y="-12" width={row.w * barT} height="22" rx="11" fill={V4_COLORS.blue} />
                  <text x={125 + row.w * barT} y="5" fill={V4_COLORS.white} fontSize="17" fontWeight="800">
                    {Math.round(row.val * barT)}{row.unit}
                  </text>
                </g>
              );
            })}
          </g>
          <V4AiCore x={920} y={355} scale={0.95} pulse={stepLocal} />
        </g>
      )}

      {/* ADIM 5 & 6: SENSÖR BİLGİSİ & ÇOKLU GİRDİ (AKILLI SERA) */}
      {(stepIndex === 4 || stepIndex === 5) && (
        <g>
          {/* Akıllı Sera */}
          <g transform="translate(380, 355)">
            <rect x="-220" y="-145" width="440" height="290" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.turquoise} strokeWidth="3" />
            <text x="0" y="-108" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="19" fontWeight="800">
              AKILLI SERA SENSÖRLERİ
            </text>
            {[
              { label: 'Sıcaklık', val: '26 °C', y: -50, color: V4_COLORS.orange },
              { label: 'Nem', val: '%62', y: 20, color: V4_COLORS.blue },
              { label: 'Işık', val: '780 lx', y: 90, color: V4_COLORS.turquoise },
            ].map((s, idx) => {
              const active = stepIndex === 5 || stepLocal > idx * 0.25;
              const signalX = stepIndex === 5 ? lerp(175, 420, easeInOutCubic(stepLocal)) : lerp(175, 340, clamp01((stepLocal - idx * 0.25) * 2.5));
              return (
                <g key={s.label}>
                  <rect x="-180" y={s.y - 24} width="360" height="48" rx="14" fill={V4_COLORS.navyDeep} stroke={s.color} strokeWidth="2.5" />
                  <text x="-155" y={s.y + 7} fill={V4_COLORS.lightGray} fontSize="18" fontWeight="700">
                    {s.label} Sensörü
                  </text>
                  <text x="155" y={s.y + 7} textAnchor="end" fill={V4_COLORS.white} fontSize="20" fontWeight="800">
                    {s.val}
                  </text>
                  {active && (
                    <circle cx={signalX} cy={s.y} r="8" fill={s.color} />
                  )}
                </g>
              );
            })}
          </g>

          <V4AiCore x={940} y={355} scale={1} pulse={stepLocal} label="KONTROL SİSTEMİ" statusColor={V4_COLORS.turquoise} />
        </g>
      )}

      <V4BottomBanner
        text={stepIndex === 5 ? 'Birden fazla girdi, birlikte kullanılabilir.' : `Girdi Türü: ${stepTitles[stepIndex]}`}
        accent={stepIndex === 5 ? V4_COLORS.turquoise : V4_COLORS.blue}
      />
    </svg>
  );
}

/**
 * SAHNE 5 — Veri Kalitesi: Neden Her Veri Faydalı Değildir?
 */
export function V4Scene05DataQuality(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri Kalitesi">
        <V4LabBackground accent={V4_COLORS.turquoise} />
        <V4SceneHeader title="Veri Kalitesi" subtitle="Doğruluk • Çeşitlilik • Güncellik" />
        <CactusIllustration x={420} y={360} scale={1.3} variant="sunny" />
        <CactusIllustration x={640} y={360} scale={1.3} variant="cloudy" />
        <CactusIllustration x={860} y={360} scale={1.3} variant="angled" />
      </svg>
    );
  }

  // Aşama 0 (0..0.44): Güneşli vs Çeşitli kaktüs simülasyonu
  // Aşama 1 (0.44..0.62): Doğruluk
  // Aşama 2 (0.62..0.81): Çeşitlilik
  // Aşama 3 (0.81..1): Güncellik
  const stage =
    progress < 0.44 ? 0 :
    progress < 0.62 ? 1 :
    progress < 0.81 ? 2 : 3;

  const localT =
    stage === 0 ? segment(progress, 0, 0.44) :
    stage === 1 ? segment(progress, 0.44, 0.62) :
    stage === 2 ? segment(progress, 0.62, 0.81) :
    segment(progress, 0.81, 1);

  const diverseAdded = stage === 0 && localT > 0.48;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri Kalitesi">
      <V4LabBackground accent={V4_COLORS.turquoise} />
      <V4SceneHeader
        title="Veri Kalitesi"
        subtitle={
          stage === 0 ? 'Tek tip örnekler yerine farklı koşullar gerekir' :
          stage === 1 ? '1. Doğruluk' :
          stage === 2 ? '2. Çeşitlilik' : '3. Güncellik'
        }
      />

      {stage === 0 && (
        <g>
          {/* Sol: Eğitim Örnekleri */}
          <g transform="translate(360, 355)">
            <rect x="-220" y="-135" width="440" height="270" rx="24" fill={V4_COLORS.panel} stroke={diverseAdded ? V4_COLORS.turquoise : V4_COLORS.orange} strokeWidth="3" />
            <text x="0" y="-96" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="800">
              {diverseAdded ? 'Çeşitlendirilmiş Eğitim Seti' : 'Sadece Güneşli Hava Fotoğrafları'}
            </text>
            <CactusIllustration x={-120} y={20} scale={0.95} variant="sunny" />
            <CactusIllustration x={0} y={20} scale={0.95} variant={diverseAdded ? 'cloudy' : 'sunny'} />
            <CactusIllustration x={120} y={20} scale={0.95} variant={diverseAdded ? 'angled' : 'sunny'} />
          </g>

          {/* Sağ: Test Sonucu */}
          <g transform="translate(920, 355)">
            <rect
              x="-190"
              y="-135"
              width="380"
              height="270"
              rx="24"
              fill={diverseAdded ? V4_COLORS.turquoiseSoft : V4_COLORS.orangeSoft}
              stroke={diverseAdded ? V4_COLORS.turquoise : V4_COLORS.orange}
              strokeWidth="3"
            />
            <text x="0" y="-75" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="18" fontWeight="700">
              BULUTLU ORTAM TESTİ
            </text>
            <text x="0" y="10" textAnchor="middle" fill={V4_COLORS.white} fontSize="34" fontWeight="900">
              {diverseAdded ? 'Başarılı Tanıma ✓' : 'Tanımakta Zorlandı !'}
            </text>
            <text x="0" y="65" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="17" fontWeight="600">
              {diverseAdded ? 'Farklı ışık ve açıları öğrendi' : 'Farklı ışığa alışık değil'}
            </text>
          </g>
        </g>
      )}

      {stage === 1 && (
        <g>
          <g transform="translate(420, 355)">
            <rect x="-175" y="-110" width="350" height="220" rx="24" fill={V4_COLORS.redSoft} stroke={V4_COLORS.red} strokeWidth="3" />
            <text x="0" y="-50" textAnchor="middle" fill={V4_COLORS.red} fontSize="20" fontWeight="800">
              HATALI ÖLÇÜM ✕
            </text>
            <text x="0" y="20" textAnchor="middle" fill={V4_COLORS.white} fontSize="48" fontWeight="900">
              95 °C
            </text>
            <text x="0" y="72" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="17">
              Oda sıcaklığı olamaz
            </text>
          </g>
          <g transform="translate(860, 355)">
            <rect x="-175" y="-110" width="350" height="220" rx="24" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3" />
            <text x="0" y="-50" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="20" fontWeight="800">
              DOĞRU ÖLÇÜM ✓
            </text>
            <text x="0" y="20" textAnchor="middle" fill={V4_COLORS.white} fontSize="48" fontWeight="900">
              23 °C
            </text>
            <text x="0" y="72" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="17">
              Gerçek ve güvenilir değer
            </text>
          </g>
          <V4BottomBanner text="Doğruluk" accent={V4_COLORS.turquoise} />
        </g>
      )}

      {stage === 2 && (
        <g>
          <CactusIllustration x={360} y={355} scale={1.5} variant="sunny" />
          <CactusIllustration x={640} y={355} scale={1.5} variant="cloudy" />
          <CactusIllustration x={920} y={355} scale={1.5} variant="angled" />
          <V4BottomBanner text="Çeşitlilik: Farklı açılar ve ortamlar" accent={V4_COLORS.blue} />
        </g>
      )}

      {stage === 3 && (
        <g>
          <g transform="translate(420, 355)">
            <rect x="-175" y="-110" width="350" height="220" rx="24" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="3" />
            <text x="0" y="-50" textAnchor="middle" fill={V4_COLORS.orange} fontSize="20" fontWeight="800">
              ESKİ VERİ
            </text>
            <text x="0" y="15" textAnchor="middle" fill={V4_COLORS.white} fontSize="34" fontWeight="900">
              Geçen Ay: 12 °C
            </text>
            <text x="0" y="68" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="17">
              Bugünkü durumu yansıtmaz
            </text>
          </g>
          <g transform="translate(860, 355)">
            <rect x="-175" y="-110" width="350" height="220" rx="24" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3" />
            <text x="0" y="-50" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="20" fontWeight="800">
              GÜNCEL ÖLÇÜM ✓
            </text>
            <text x="0" y="15" textAnchor="middle" fill={V4_COLORS.white} fontSize="34" fontWeight="900">
              Bugün: 24 °C
            </text>
            <text x="0" y="68" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="17">
              Güncel ve geçerli bilgi
            </text>
          </g>
          <V4BottomBanner text="Güncellik" accent={V4_COLORS.turquoise} />
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 6 — Veri Miktarı ve Etkili Komutlar
 */
export function V4Scene06VolumeAndPrompts(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Eğitim Veri Seti ve Net Komut">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Eğitim Veri Seti ve Net Komutlar" />
      </svg>
    );
  }

  // Bölüm 1 (0..0.50): Eğitim veri seti havuzu; Bölüm 2 (0.50..1): Komut karşılaştırması
  const isPromptPart = progress >= 0.50;
  const localT = isPromptPart ? segment(progress, 0.50, 1) : segment(progress, 0, 0.50);
  const secondPromptActive = isPromptPart && cueProgress(props, 'saat', 0.66, 0.85) > 0.25;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri Miktarı ve Etkili Komutlar">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader
        title={isPromptPart ? 'Etkili ve Net Komutlar' : 'Eğitim Veri Seti'}
        subtitle={isPromptPart ? 'Belirsiz komut yerine açık bilgi verin' : 'Doğru etiketlenmiş ve çeşitli örnekler havuzu'}
      />

      {!isPromptPart ? (
        <g>
          {/* Sol: Az sayıda örnek */}
          <g transform="translate(320, 350)">
            <rect x="-175" y="-120" width="350" height="240" rx="22" fill={V4_COLORS.panel} stroke={V4_COLORS.orange} strokeWidth="3" />
            <text x="0" y="-82" textAnchor="middle" fill={V4_COLORS.orange} fontSize="19" fontWeight="800">
              AZ ÖRNEKLİ SET (Örn: 100)
            </text>
            <CactusIllustration x={-60} y={15} scale={0.85} variant="sunny" />
            <CactusIllustration x={60} y={15} scale={0.85} variant="sunny" />
          </g>

          {/* Sağ: Çeşitli & Doğru Etiketli Veri Havuzu */}
          <g transform="translate(900, 350)">
            <rect x="-230" y="-135" width="460" height="270" rx="24" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3" />
            <text x="0" y="-94" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="20" fontWeight="800">
              EĞİTİM VERİ SETİ (Örn: 500.000)
            </text>
            {/* Havuza akan örnekler */}
            {[-120, 0, 120].map((dx, i) => (
              <g key={dx} transform={`translate(${dx}, ${lerp(-18, 22, clamp01(localT * 1.8 - i * 0.15))})`}>
                <CactusIllustration
                  x={0}
                  y={0}
                  scale={0.82}
                  variant={i === 0 ? 'sunny' : i === 1 ? 'cloudy' : 'angled'}
                />
              </g>
            ))}
            <text x="0" y="108" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="16" fontWeight="600">
              Öğretici örnek: Çeşitli ve doğru etiketli veriler
            </text>
          </g>

          <V4BottomBanner text="Eğitim Veri Seti" accent={V4_COLORS.turquoise} />
        </g>
      ) : (
        <g>
          {/* Sanal Asistan Ekranı */}
          <g transform="translate(640, 345)">
            <rect x="-430" y="-155" width="860" height="310" rx="26" fill={V4_COLORS.panel} stroke={secondPromptActive ? V4_COLORS.turquoise : V4_COLORS.orange} strokeWidth="3" />

            {/* İlk komut */}
            <g transform="translate(0, -65)">
              <rect x="-360" y="-36" width="520" height="72" rx="18" fill={V4_COLORS.navyDeep} stroke={V4_COLORS.orange} strokeWidth="2.5" />
              <text x="-330" y="8" fill={V4_COLORS.white} fontSize="24" fontWeight="700">
                &ldquo;Yarın gel.&rdquo;
              </text>
              <rect x="190" y="-36" width="170" height="72" rx="18" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="2.5" />
              <text x="275" y="8" textAnchor="middle" fill={V4_COLORS.orange} fontSize="20" fontWeight="800">
                ? Belirsiz
              </text>
            </g>

            {/* İkinci komut */}
            {secondPromptActive && (
              <g transform="translate(0, 55)">
                <rect x="-360" y="-42" width="560" height="84" rx="18" fill={V4_COLORS.navyDeep} stroke={V4_COLORS.turquoise} strokeWidth="2.5" />
                <text x="-330" y="8" fill={V4_COLORS.white} fontSize="23" fontWeight="700">
                  &ldquo;Yarın saat 14.00&apos;te kütüphaneye gel.&rdquo;
                </text>
                <rect x="220" y="-42" width="160" height="84" rx="18" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="2.5" />
                <text x="300" y="8" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="20" fontWeight="800">
                  ✓ Net Bilgi
                </text>
              </g>
            )}
          </g>

          <V4BottomBanner text="Net komut = Daha az belirsizlik" accent={V4_COLORS.turquoise} />
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 7 — Bilgiye Ulaşma Araçları (Dijital Araştırma Masası, gruplu sırayla)
 */
export function V4Scene07ResearchTools(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgiye Ulaşma Araçları">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Bilgiye Ulaşma Araçları" />
      </svg>
    );
  }

  // 3 grup halinde temiz görünüm (aynı anda en fazla 3-4 öğe, üst üste binme yok):
  // Grup 0 (0..0.44): Arama motoru, Resmî kurum siteleri, Akademik yayınlar, Kütüphane kaynakları
  // Grup 1 (0.44..0.72): İstatistik ekranları, Anket formları, Tablolama programları
  // Grup 2 (0.72..1): Yapay zekâ araçları + Dikkat uyarısı
  const group = progress < 0.44 ? 0 : progress < 0.72 ? 1 : 2;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgiye Ulaşma Araçları">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader
        title="Bilgiye Ulaşma Araçları"
        subtitle={
          group === 0 ? 'Arama ve güvenilir kaynak araçları' :
          group === 1 ? 'Veri toplama ve düzenleme araçları' :
          'Yapay zekâ araçlarında kontrol şarttır'
        }
      />

      {/* Araştırma masası zemini */}
      <rect x="110" y="165" width="1060" height="420" rx="28" fill={V4_COLORS.panel} stroke={V4_COLORS.border} strokeWidth="2.5" />

      {group === 0 && (
        <g>
          {[
            { x: 375, y: 275, title: 'Arama Motorları', sub: 'Hızlı erişim sağlar', color: V4_COLORS.orange },
            { x: 905, y: 275, title: 'Resmî Kurum Siteleri', sub: 'Güvenilir kaynak', color: V4_COLORS.turquoise },
            { x: 375, y: 465, title: 'Akademik Yayınlar', sub: 'Üniversite tezleri & makaleler', color: V4_COLORS.blue },
            { x: 905, y: 465, title: 'Kütüphane Kaynakları', sub: 'Basılı ve dijital arşiv', color: V4_COLORS.turquoise },
          ].map((item) => (
            <g key={item.title} transform={`translate(${item.x}, ${item.y})`}>
              <rect x="-215" y="-68" width="430" height="136" rx="20" fill={V4_COLORS.navyDeep} stroke={item.color} strokeWidth="2.5" />
              <text x="0" y="-8" textAnchor="middle" fill={V4_COLORS.white} fontSize="24" fontWeight="800">
                {item.title}
              </text>
              <text x="0" y="28" textAnchor="middle" fill={item.color} fontSize="17" fontWeight="600">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
      )}

      {group === 1 && (
        <g>
          {[
            { x: 295, title: 'İstatistik Ekranları', sub: 'Resmî sayısal veriler' },
            { x: 640, title: 'Anket Formları', sub: 'Kendi verini toplama' },
            { x: 985, title: 'Tablolama', sub: 'Düzenleme ve kaydetme' },
          ].map((item) => (
            <g key={item.title} transform={`translate(${item.x}, 375)`}>
              <rect x="-150" y="-120" width="300" height="240" rx="22" fill={V4_COLORS.navyDeep} stroke={V4_COLORS.blue} strokeWidth="3" />
              <text x="0" y="-10" textAnchor="middle" fill={V4_COLORS.white} fontSize="24" fontWeight="800">
                {item.title}
              </text>
              <text x="0" y="34" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="17" fontWeight="600">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
      )}

      {group === 2 && (
        <g transform="translate(640, 375)">
          <rect x="-320" y="-130" width="640" height="260" rx="26" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="3.5" />
          <circle cx="0" cy="-65" r="28" fill={V4_COLORS.orange} />
          <text x="0" y="-56" textAnchor="middle" fill={V4_COLORS.pureWhite} fontSize="30" fontWeight="900">
            !
          </text>
          <text x="0" y="8" textAnchor="middle" fill={V4_COLORS.white} fontSize="28" fontWeight="800">
            Yapay Zekâ Araçları
          </text>
          <text x="0" y="54" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="20" fontWeight="600">
            Araştırmada yardımcıdır; ancak ürettiği bilgileri
          </text>
          <text x="0" y="84" textAnchor="middle" fill={V4_COLORS.orange} fontSize="20" fontWeight="800">
            mutlaka başka kaynaklardan kontrol etmeliyiz!
          </text>
        </g>
      )}
    </svg>
  );
}
