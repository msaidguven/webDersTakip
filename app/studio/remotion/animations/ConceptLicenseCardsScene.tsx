'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const ConceptLicenseCardsScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const variant = scene.params.conceptVariant || 'licensed';

  const enter = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const enter2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 16), fps, config: { damping: 14 } });
  const countdown = Math.max(0, 15 - Math.floor((frame * speed) / 8));

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Bilişim Teknolojileri" accentColor="#22D3EE">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {variant === 'licensed' && (
          <g transform={`translate(240, 250) scale(${enter})`} style={{ transformOrigin: '720px 260px' }}>
            {/* Left: Proprietary Vault */}
            <rect x="0" y="0" width="660" height="510" rx="24" fill="rgba(15, 28, 56, 0.85)" stroke="#FBBF24" strokeWidth="3" />
            <text x="330" y="58" textAnchor="middle" fill="#FBBF24" fontSize="28" fontWeight="800">
              Lisanslı Yazılım (Özel Mülk)
            </text>
            <rect x="190" y="100" width="280" height="190" rx="18" fill="rgba(251, 191, 36, 0.12)" stroke="#FBBF24" strokeWidth="2.5" />
            <text x="330" y="190" textAnchor="middle" fill="#FBBF24" fontSize="56">🔒</text>
            <text x="330" y="255" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="700">
              Kaynak Kodları Gizlidir
            </text>
            <text x="60" y="348" fill="#E2E8F0" fontSize="21">• Genellikle ücret karşılığında edinilir.</text>
            <text x="60" y="388" fill="#E2E8F0" fontSize="21">• Kullanıcı sadece kullanma hakkı kazanır.</text>
            <text x="60" y="428" fill="#FB7185" fontSize="21" fontWeight="700">✗ İzinsiz kopyalanamaz ve değiştirilemez.</text>

            {/* Right: Usage Key */}
            <g transform={`translate(760, 40) scale(${enter2})`}>
              <rect x="0" y="0" width="660" height="430" rx="24" fill="rgba(15, 28, 56, 0.85)" stroke="#38BDF8" strokeWidth="3" />
              <text x="330" y="58" textAnchor="middle" fill="#38BDF8" fontSize="26" fontWeight="800">
                Ödeme = Kullanım Hakkı
              </text>
              <circle cx="330" cy="185" r="76" fill="rgba(56, 189, 248, 0.15)" stroke="#38BDF8" strokeWidth="3" />
              <text x="330" y="205" textAnchor="middle" fill="#38BDF8" fontSize="56">🔑</text>
              <text x="330" y="315" textAnchor="middle" fill="#FFFFFF" fontSize="23" fontWeight="700">
                Yazılımın Sahibi Olmazsınız
              </text>
              <text x="330" y="355" textAnchor="middle" fill="#94A3B8" fontSize="20">
                Lisans anahtarı belirli şartlarla kullanım izni verir.
              </text>
            </g>
          </g>
        )}

        {variant === 'opensource' && (
          <g transform={`translate(210, 250) scale(${enter})`} style={{ transformOrigin: '750px 260px' }}>
            <rect x="0" y="0" width="760" height="510" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#34D399" strokeWidth="3" />
            <text x="380" y="56" textAnchor="middle" fill="#34D399" fontSize="28" fontWeight="800">
              Açık Kaynak Kodlu Yazılım
            </text>
            <rect x="40" y="88" width="680" height="250" rx="14" fill="#060B18" stroke="#1E2F54" />
            {['function yansima(i) {', '  return i; // Herkes görebilir', '  // Hatalar düzeltilebilir', '  // Yeni özellik eklenebilir', '}'].map((line, idx) => {
              const op = interpolate(frame * speed, [idx * 8, idx * 8 + 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <text key={idx} x="65" y={134 + idx * 42} fill="#34D399" fontSize="22" fontFamily="monospace" opacity={op}>
                  {line}
                </text>
              );
            })}
            <text x="50" y="395" fill="#E2E8F0" fontSize="22">✓ Kodlar herkesçe görüntülenebilir &amp; değiştirilebilir</text>
            <text x="50" y="438" fill="#E2E8F0" fontSize="22">✓ Ücretsiz dağıtılabilir · Örnek: Linux İşletim Sistemi</text>

            {/* Right: Community Collaboration */}
            <g transform={`translate(830, 35) scale(${enter2})`}>
              <rect x="0" y="0" width="660" height="440" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#22D3EE" strokeWidth="3" />
              <text x="330" y="56" textAnchor="middle" fill="#22D3EE" fontSize="26" fontWeight="800">
                Ortak Geliştirme Döngüsü
              </text>
              <circle cx="330" cy="215" r="105" fill="none" stroke="#22D3EE" strokeWidth="4" strokeDasharray="14 8" />
              <circle cx="330" cy="110" r="42" fill="#0F172A" stroke="#34D399" strokeWidth="3" />
              <text x="330" y="117" textAnchor="middle" fill="#34D399" fontSize="18" fontWeight="700">Görüntüle</text>
              <circle cx="435" cy="255" r="46" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
              <text x="435" y="262" textAnchor="middle" fill="#38BDF8" fontSize="18" fontWeight="700">Geliştir</text>
              <circle cx="225" cy="255" r="46" fill="#0F172A" stroke="#A78BFA" strokeWidth="3" />
              <text x="225" y="262" textAnchor="middle" fill="#A78BFA" fontSize="18" fontWeight="700">Paylaş</text>
              <text x="330" y="390" textAnchor="middle" fill="#CBD5E1" fontSize="20">
                Geliştiriciler hataları düzeltir, yeni özellikler ekler.
              </text>
            </g>
          </g>
        )}

        {variant === 'freeware-shareware' && (
          <g transform="translate(170, 245)">
            {/* Freeware */}
            <g transform={`scale(${enter})`} style={{ transformOrigin: '360px 260px' }}>
              <rect x="0" y="0" width="740" height="520" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#34D399" strokeWidth="3" />
              <text x="370" y="60" textAnchor="middle" fill="#34D399" fontSize="30" fontWeight="800">
                Freeware (Ücretsiz Yazılım)
              </text>
              <rect x="240" y="100" width="260" height="90" rx="16" fill="rgba(52, 211, 153, 0.16)" stroke="#34D399" />
              <text x="370" y="158" textAnchor="middle" fill="#34D399" fontSize="36" fontWeight="800">0 ₺ · ÜCRETSİZ</text>
              <text x="55" y="260" fill="#E2E8F0" fontSize="22">✓ Kullanıcı ücret ödemeden kullanır</text>
              <text x="55" y="305" fill="#E2E8F0" fontSize="22">✓ Süre kısıtlaması bulunmaz</text>
              <text x="55" y="350" fill="#FBBF24" fontSize="22">⚠ Kaynak kodları genellikle kapalıdır</text>
              <text x="55" y="425" fill="#94A3B8" fontSize="19">Not: Açık kaynaklı yazılımlardan farkı kodunun kapalı olmasıdır.</text>
            </g>

            {/* Shareware */}
            <g transform={`translate(820, 0) scale(${enter2})`} style={{ transformOrigin: '380px 260px' }}>
              <rect x="0" y="0" width="760" height="520" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#FBBF24" strokeWidth="3" />
              <text x="380" y="60" textAnchor="middle" fill="#FBBF24" fontSize="30" fontWeight="800">
                Shareware (Deneme Sürümü)
              </text>
              <rect x="210" y="100" width="340" height="90" rx="16" fill="rgba(251, 191, 36, 0.16)" stroke="#FBBF24" />
              <text x="380" y="158" textAnchor="middle" fill="#FEF08A" fontSize="34" fontWeight="800">
                ⏳ Kalan Süre: {countdown} Gün
              </text>
              <text x="55" y="260" fill="#E2E8F0" fontSize="22">• Belirli bir süre (ör. 15 gün) ücretsizdir</text>
              <text x="55" y="305" fill="#E2E8F0" fontSize="22">• Bazı özellikler kısıtlı sunulabilir</text>
              <text x="55" y="350" fill="#22D3EE" fontSize="22" fontWeight="700">→ Süre dolunca ücretli lisans alınmalıdır</text>
              <text x="55" y="425" fill="#94A3B8" fontSize="19">Kullanıcı satın almadan önce yazılımı test edebilir.</text>
            </g>
          </g>
        )}

        {variant === 'in-app' && (
          <g transform={`translate(280, 240) scale(${enter})`} style={{ transformOrigin: '680px 260px' }}>
            <rect x="0" y="0" width="1360" height="520" rx="26" fill="rgba(15, 28, 56, 0.88)" stroke="#A78BFA" strokeWidth="3" />
            <text x="680" y="60" textAnchor="middle" fill="#A78BFA" fontSize="30" fontWeight="800">
              Uygulama İçi Satın Alma (In-App Purchase)
            </text>

            {/* Phone mockup */}
            <rect x="90" y="105" width="320" height="370" rx="28" fill="#060B18" stroke="#38BDF8" strokeWidth="4" />
            <text x="250" y="165" textAnchor="middle" fill="#34D399" fontSize="22" fontWeight="800">
              İndirme: ÜCRETSİZ
            </text>
            <rect x="130" y="195" width="240" height="62" rx="12" fill="rgba(52, 211, 153, 0.15)" stroke="#34D399" />
            <text x="250" y="233" textAnchor="middle" fill="#E2E8F0" fontSize="20">Temel Özellikler Açık</text>
            <rect x="130" y="280" width="240" height="62" rx="12" fill="rgba(251, 191, 36, 0.15)" stroke="#FBBF24" />
            <text x="250" y="318" textAnchor="middle" fill="#FDE68A" fontSize="20">🔒 Ek Seviye (Ücretli)</text>
            <rect x="130" y="365" width="240" height="62" rx="12" fill="rgba(167, 139, 250, 0.15)" stroke="#A78BFA" />
            <text x="250" y="403" textAnchor="middle" fill="#DDD6FE" fontSize="20">🔒 Özel Nesneler</text>

            {/* Explanation on right */}
            <text x="480" y="175" fill="#FFFFFF" fontSize="26" fontWeight="700">
              Nasıl Çalışır?
            </text>
            <text x="480" y="235" fill="#E2E8F0" fontSize="23">
              1. Uygulama veya oyun mağazadan ücretsiz indirilir.
            </text>
            <text x="480" y="290" fill="#E2E8F0" fontSize="23">
              2. Temel işlevler ücretsiz olarak kullanılır.
            </text>
            <text x="480" y="345" fill="#FBBF24" fontSize="23" fontWeight="700">
              3. Ek seviyeler, araçlar veya özellikler ücret ödenerek açılır.
            </text>
            <text x="480" y="425" fill="#94A3B8" fontSize="20">
              Özellikle mobil oyun ve uygulamalarda yaygın bir lisans modelidir.
            </text>
          </g>
        )}
      </svg>
    </SceneChrome>
  );
};
