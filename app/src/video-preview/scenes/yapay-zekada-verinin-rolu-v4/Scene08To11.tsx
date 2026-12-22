'use client';

import React from 'react';
import { easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { V4BottomBanner, V4_COLORS, V4LabBackground, V4SceneHeader } from './shared';

/**
 * SAHNE 8 — Doğru Arama Nasıl Yapılır? (Özgün Arama Motoru Arayüzü + 3 Kaynak Karşılaştırma)
 */
export function V4Scene08EffectiveSearch(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Doğru Arama">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Doğru Arama Nasıl Yapılır?" />
      </svg>
    );
  }

  // Aşama 0 (0..0.34): "Girdi" araması -> ilgisiz dağınık sonuçlar
  // Aşama 1 (0.34..0.72): "Yapay zekâ girdi türleri" -> ilgili sonuçlar
  // Aşama 2 (0.72..1): 3 farklı kaynaktan bilgi karşılaştırması
  const stage = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
  const query = stage === 0 ? 'Girdi' : 'Yapay zekâ girdi türleri';

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Doğru Arama Nasıl Yapılır?">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader
        title="Doğru Arama Nasıl Yapılır?"
        subtitle={stage === 2 ? 'Tek kaynağa bağlı kalmayın, karşılaştırın' : 'Açık anahtar sözcükler doğru sonuca ulaştırır'}
      />

      {stage < 2 ? (
        <g>
          {/* Özgün arama çubuğu */}
          <g transform="translate(640, 210)">
            <rect x="-420" y="-36" width="840" height="72" rx="36" fill={V4_COLORS.panel} stroke={stage === 0 ? V4_COLORS.orange : V4_COLORS.turquoise} strokeWidth="3" />
            <circle cx="-375" cy="0" r="12" fill="none" stroke={V4_COLORS.lightGray} strokeWidth="3" />
            <line x1="-366" y1="9" x2="-357" y2="18" stroke={V4_COLORS.lightGray} strokeWidth="3" strokeLinecap="round" />
            <text x="-330" y="9" fill={V4_COLORS.white} fontSize="26" fontWeight="700">
              {query}
            </text>
            <rect x="270" y="-24" width="130" height="48" rx="24" fill={stage === 0 ? V4_COLORS.orange : V4_COLORS.turquoise} />
            <text x="335" y="7" textAnchor="middle" fill={V4_COLORS.pureWhite} fontSize="18" fontWeight="900">
              ARA
            </text>
          </g>

          {/* Sonuç kartları */}
          {(stage === 0
            ? [
                { title: 'Muhasebe Girdi Hesapları', sub: 'İlgisiz sonuç', color: V4_COLORS.orange },
                { title: 'Klavye Giriş Birimi', sub: 'Farklı bağlam', color: V4_COLORS.orange },
                { title: 'Mutfak Malzeme Girişi', sub: 'Konuyla ilgisiz', color: V4_COLORS.red },
              ]
            : [
                { title: 'Metin ve Görsel Girdileri', sub: 'Yapay zekâ eğitim örnekleri', color: V4_COLORS.turquoise },
                { title: 'Ses ve Sensör Verileri', sub: 'Akıllı sistem girdileri', color: V4_COLORS.turquoise },
                { title: 'Sayısal Veri Kullanımı', sub: 'Bilişim teknolojileri rehberi', color: V4_COLORS.blue },
              ]
          ).map((res, idx) => (
            <g key={res.title} transform={`translate(${280 + idx * 360}, 420)`}>
              <rect x="-155" y="-95" width="310" height="190" rx="22" fill={V4_COLORS.panel} stroke={res.color} strokeWidth="2.5" />
              <text x="0" y="-12" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="800">
                {res.title}
              </text>
              <text x="0" y="32" textAnchor="middle" fill={res.color} fontSize="17" fontWeight="700">
                {res.sub}
              </text>
            </g>
          ))}
        </g>
      ) : (
        <g>
          {[
            { x: 280, src: 'Resmî Kurum Rehberi', desc: 'Temel girdi tanımları' },
            { x: 640, src: 'Üniversite Yayını', desc: 'Sensör ve veri örnekleri' },
            { x: 1000, src: 'Ders Kitabı / Kütüphane', desc: 'Müfredat kavramları' },
          ].map((card) => (
            <g key={card.src} transform={`translate(${card.x}, 365)`}>
              <rect x="-155" y="-110" width="310" height="220" rx="24" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3" />
              <text x="0" y="-25" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="17" fontWeight="800">
                GÜVENİLİR KAYNAK
              </text>
              <text x="0" y="15" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="800">
                {card.src}
              </text>
              <text x="0" y="56" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="16">
                {card.desc}
              </text>
            </g>
          ))}
        </g>
      )}

      <V4BottomBanner text="Doğru anahtar sözcük + Farklı kaynaklar" accent={V4_COLORS.turquoise} />
    </svg>
  );
}

/**
 * SAHNE 9 — Bilgiyi Doğrulama (İddia Durdurma + Kaynak Kontrolü + Resmî Kaynaklar)
 */
export function V4Scene09VerifyInformation(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgiyi Doğrulama">
        <V4LabBackground accent={V4_COLORS.orange} />
        <V4SceneHeader title="Bilgiyi Doğrulama" />
      </svg>
    );
  }

  // Aşama 0 (0..0.34): Şüpheli iddia durdurulur ("Bu bilgi gerçekten doğru mu?")
  // Aşama 1 (0.34..0.66): Kaynak adı, yayın tarihi, karşılaştırma -> Doğrulanmış / Doğrulanmamış
  // Aşama 2 (0.66..1): Resmî kaynaklar (AFAD, Sağlık Bakanlığı, BTK, Üniversiteler - logosuz tipografik)
  const stage = progress < 0.34 ? 0 : progress < 0.66 ? 1 : 2;
  const localT =
    stage === 0 ? segment(progress, 0, 0.34) :
    stage === 1 ? segment(progress, 0.34, 0.66) :
    segment(progress, 0.66, 1);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgiyi Doğrulama">
      <V4LabBackground accent={stage === 0 ? V4_COLORS.orange : V4_COLORS.turquoise} />
      <V4SceneHeader
        title="Bilgiyi Doğrulama"
        subtitle={stage === 2 ? 'Alanına göre resmî ve akademik kaynaklardan teyit edin' : 'Her gördüğümüz bilgiyi hemen veri setine eklemeyiz'}
      />

      {stage === 0 && (
        <g transform="translate(640, 360)">
          <rect x="-430" y="-145" width="860" height="290" rx="26" fill={V4_COLORS.panel} stroke={V4_COLORS.orange} strokeWidth="3.5" />
          <rect x="-150" y="-115" width="300" height="36" rx="18" fill={V4_COLORS.orangeSoft} />
          <text x="0" y="-91" textAnchor="middle" fill={V4_COLORS.orange} fontSize="16" fontWeight="800">
            KAYNAĞI BELİRSİZ PAYLAŞIM
          </text>
          <text x="0" y="-20" textAnchor="middle" fill={V4_COLORS.white} fontSize="28" fontWeight="800">
            &ldquo;Bir bitki haftada iki kez sulanmalıdır.&rdquo;
          </text>
          <rect x="-260" y="38" width="520" height="68" rx="20" fill={V4_COLORS.redSoft} stroke={V4_COLORS.red} strokeWidth="3" />
          <text x="0" y="80" textAnchor="middle" fill={V4_COLORS.white} fontSize="26" fontWeight="900">
            Bu bilgi gerçekten doğru mu?
          </text>
        </g>
      )}

      {stage === 1 && (
        <g>
          {/* Kontrol adımları */}
          <g transform="translate(390, 355)">
            <rect x="-240" y="-145" width="480" height="290" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.blue} strokeWidth="3" />
            {[
              { label: '1. Kaynağın Adı Kontrol Edilir', y: -70, t: 0.1 },
              { label: '2. Yayın Tarihi İncelenir', y: 0, t: 0.35 },
              { label: '3. Başka Kaynakla Karşılaştırılır', y: 70, t: 0.6 },
            ].map((step) => {
              const ok = localT > step.t;
              return (
                <g key={step.label} transform={`translate(0, ${step.y})`}>
                  <rect x="-205" y="-24" width="410" height="48" rx="14" fill={V4_COLORS.navyDeep} stroke={ok ? V4_COLORS.turquoise : V4_COLORS.border} strokeWidth="2" />
                  <text x="-180" y="6" fill={V4_COLORS.white} fontSize="18" fontWeight="700">
                    {step.label}
                  </text>
                  {ok && (
                    <text x="180" y="7" textAnchor="end" fill={V4_COLORS.turquoise} fontSize="20" fontWeight="900">
                      ✓
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Sonuç Ayrımı */}
          <g transform="translate(930, 275)">
            <rect x="-185" y="-58" width="370" height="116" rx="20" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="3" />
            <text x="0" y="-8" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="22" fontWeight="900">
              Doğrulanmış Bilgi ✓
            </text>
            <text x="0" y="28" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="16">
              Veri setine güvenle eklenir
            </text>
          </g>
          <g transform="translate(930, 435)">
            <rect x="-185" y="-58" width="370" height="116" rx="20" fill={V4_COLORS.redSoft} stroke={V4_COLORS.red} strokeWidth="3" />
            <text x="0" y="-8" textAnchor="middle" fill={V4_COLORS.red} fontSize="22" fontWeight="900">
              Doğrulanmamış Bilgi ✕
            </text>
            <text x="0" y="28" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="16">
              Doğrudan kullanılmaz
            </text>
          </g>
        </g>
      )}

      {stage === 2 && (
        <g>
          {[
            { x: 375, y: 270, name: 'AFAD', topic: 'Afet ve Acil Durum Bilgileri' },
            { x: 905, y: 270, name: 'Sağlık Bakanlığı', topic: 'Sağlık Bilgileri' },
            { x: 375, y: 455, name: 'BTK', topic: 'Dijital Güvenlik Bilgileri' },
            { x: 905, y: 455, name: 'Üniversiteler', topic: 'Akademik Yayınlar ve Araştırmalar' },
          ].map((org) => (
            <g key={org.name} transform={`translate(${org.x}, ${org.y})`}>
              <rect x="-220" y="-65" width="440" height="130" rx="22" fill={V4_COLORS.panel} stroke={V4_COLORS.turquoise} strokeWidth="3" />
              <text x="0" y="-8" textAnchor="middle" fill={V4_COLORS.white} fontSize="26" fontWeight="900">
                {org.name}
              </text>
              <text x="0" y="28" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="17" fontWeight="700">
                {org.topic}
              </text>
            </g>
          ))}
        </g>
      )}

      <V4BottomBanner text="Doğrulama = Güvenilir kaynaklarla teyit" accent={V4_COLORS.turquoise} />
    </svg>
  );
}

/**
 * SAHNE 10 — Nesnel, Öznel ve Yanlış Bilgi (Aşamalı Sınıflandırma + Karşılaştırma)
 */
export function V4Scene10FactOpinionFalse(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Nesnel, Öznel ve Yanlış Bilgi">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Nesnel, Öznel ve Yanlış Bilgi" />
      </svg>
    );
  }

  // Aşama 0 (0..0.25): Nesnel, Aşama 1 (0.25..0.50): Öznel, Aşama 2 (0.50..0.75): Yanlış, Aşama 3 (0.75..1): Karşılaştırma
  const stage = progress < 0.25 ? 0 : progress < 0.50 ? 1 : progress < 0.75 ? 2 : 3;

  const singleCards = [
    {
      title: 'NESNEL BİLGİ',
      sentence: '“Kaktüsler kurak ortamlara uyum sağlayabilir.”',
      note: 'Kişiden bağımsızdır, kanıtlanabilir.',
      color: V4_COLORS.turquoise,
      fill: V4_COLORS.turquoiseSoft,
    },
    {
      title: 'ÖZNEL BİLGİ',
      sentence: '“Lale en güzel çiçektir.”',
      note: 'Kişisel beğeni ve görüş içerir.',
      color: V4_COLORS.blue,
      fill: V4_COLORS.blueSoft,
    },
    {
      title: 'YANLIŞ BİLGİ',
      sentence: '“Mantarlar bitkidir.”',
      note: 'Bilimsel gerçeklere aykırıdır.',
      color: V4_COLORS.red,
      fill: V4_COLORS.redSoft,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Nesnel, Öznel ve Yanlış Bilgi">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader
        title="Nesnel, Öznel ve Yanlış Bilgi"
        subtitle="Eğitim veri setlerinde doğrulanmış ve amaca uygun bilgiler seçilir"
      />

      {stage < 3 ? (
        <g transform="translate(640, 360)">
          <rect
            x="-430"
            y="-145"
            width="860"
            height="290"
            rx="28"
            fill={singleCards[stage].fill}
            stroke={singleCards[stage].color}
            strokeWidth="3.5"
          />
          <rect x="-130" y="-110" width="260" height="40" rx="20" fill={singleCards[stage].color} />
          <text x="0" y="-83" textAnchor="middle" fill={V4_COLORS.pureWhite} fontSize="18" fontWeight="900">
            {singleCards[stage].title}
          </text>
          <text x="0" y="-6" textAnchor="middle" fill={V4_COLORS.white} fontSize="29" fontWeight="800">
            {singleCards[stage].sentence}
          </text>
          <text x="0" y="64" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="21" fontWeight="700">
            {singleCards[stage].note}
          </text>
        </g>
      ) : (
        <g>
          {[
            { x: 250, title: 'Nesnel', desc: 'Kanıtlanabilir', color: V4_COLORS.turquoise, fill: V4_COLORS.turquoiseSoft },
            { x: 640, title: 'Öznel', desc: 'Kişisel görüş', color: V4_COLORS.blue, fill: V4_COLORS.blueSoft },
            { x: 1030, title: 'Yanlış', desc: 'Gerçeğe aykırı', color: V4_COLORS.red, fill: V4_COLORS.redSoft },
          ].map((col) => (
            <g key={col.title} transform={`translate(${col.x}, 360)`}>
              <rect x="-165" y="-115" width="330" height="230" rx="24" fill={col.fill} stroke={col.color} strokeWidth="3" />
              <text x="0" y="-22" textAnchor="middle" fill={col.color} fontSize="28" fontWeight="900">
                {col.title}
              </text>
              <text x="0" y="28" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="700">
                {col.desc}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 11 — Verileri Kaydetme ve Düzenleme (Hareketli Tablo Oluşturma)
 */
export function V4Scene11SaveAndSpreadsheet(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Tablolama ile Kaydetme">
        <V4LabBackground accent={V4_COLORS.turquoise} />
        <V4SceneHeader title="Verileri Kaydetme ve Düzenleme" />
      </svg>
    );
  }

  const headerIn = easeOutCubic(segment(progress, 0, 0.16));
  const row1In = easeOutCubic(segment(progress, 0.18, 0.34));
  const row2In = easeOutCubic(segment(progress, 0.34, 0.50));
  const row3In = easeOutCubic(segment(progress, 0.50, 0.66));
  const highlightRow = progress > 0.66 && progress < 0.88;
  const linkVisible = progress > 0.72;

  const rows = [
    { bitki: 'Kaktüs', ozellik: 'Kurak ortama uyumlu', kaynak: 'Örnek Kaynak A', tarih: 'Örnek Tarih 1', anim: row1In },
    { bitki: 'Papatya', ozellik: 'Çiçekli bitki', kaynak: 'Örnek Kaynak B', tarih: 'Örnek Tarih 2', anim: row2In },
    { bitki: 'Lale', ozellik: 'Soğanlı bitki', kaynak: 'Örnek Kaynak C', tarih: 'Örnek Tarih 3', anim: row3In },
  ];

  const colX = [230, 470, 745, 995];
  const headers = ['Bitki', 'Özellik', 'Kaynak', 'Erişim Tarihi'];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Verileri Kaydetme ve Düzenleme">
      <V4LabBackground accent={V4_COLORS.turquoise} />
      <V4SceneHeader
        title="Verileri Kaydetme ve Düzenleme"
        subtitle="Örnek Tablo: Sütunlar bilgi türlerini, satırlar veri kayıtlarını gösterir"
      />

      {/* Tablo Çerçevesi */}
      <rect x="130" y="170" width="1020" height="390" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.border} strokeWidth="3" />

      {/* Sütun Başlıkları */}
      <g transform={`translate(0, ${lerp(-20, 0, headerIn)})`} opacity={headerIn}>
        <rect x="150" y="190" width="980" height="64" rx="14" fill={V4_COLORS.blueSoft} stroke={V4_COLORS.blue} strokeWidth="2" />
        {headers.map((h, i) => (
          <text key={h} x={colX[i]} y="230" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="800">
            {h}
          </text>
        ))}
      </g>

      {/* Satırlar */}
      {rows.map((r, idx) => {
        if (r.anim <= 0.02) return null;
        const y = 295 + idx * 78;
        const isHighlighted = highlightRow && idx === 0;
        return (
          <g key={r.bitki} transform={`translate(${(1 - r.anim) * -28}, 0)`} opacity={r.anim}>
            <rect
              x="150"
              y={y - 26}
              width="980"
              height="60"
              rx="12"
              fill={isHighlighted ? V4_COLORS.turquoiseSoft : V4_COLORS.navyDeep}
              stroke={isHighlighted ? V4_COLORS.turquoise : V4_COLORS.border}
              strokeWidth={isHighlighted ? 2.5 : 1.5}
            />
            <text x={colX[0]} y={y + 10} textAnchor="middle" fill={V4_COLORS.white} fontSize="19" fontWeight="700">
              {r.bitki}
            </text>
            <text x={colX[1]} y={y + 10} textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="18">
              {r.ozellik}
            </text>
            <text x={colX[2]} y={y + 10} textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="17" fontWeight="700">
              {r.kaynak}
            </text>
            <text x={colX[3]} y={y + 10} textAnchor="middle" fill={V4_COLORS.orange} fontSize="17" fontWeight="700">
              {r.tarih}
            </text>

            {/* Kaynak & Tarih bağlantı işareti */}
            {linkVisible && idx === 0 && (
              <line
                x1={colX[2] + 72}
                y1={y + 4}
                x2={colX[3] - 72}
                y2={y + 4}
                stroke={V4_COLORS.turquoise}
                strokeWidth="3"
                strokeDasharray="4 4"
              />
            )}
          </g>
        );
      })}

      {/* Örnek Tablo Açıklaması */}
      <text x="640" y="535" textAnchor="middle" fill={V4_COLORS.mutedGray} fontSize="15" fontWeight="600">
        * Öğretici örnek kayıt tablosu (Kaynak ve tarih bilgisi her zaman kaydedilmelidir)
      </text>

      <V4BottomBanner text="Sütun = Bilgi türü  •  Satır = Veri kaydı" accent={V4_COLORS.turquoise} />
    </svg>
  );
}
