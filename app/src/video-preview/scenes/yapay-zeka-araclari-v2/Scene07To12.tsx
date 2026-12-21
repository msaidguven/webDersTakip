'use client';

import React from 'react';
import { easeOutBack, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { FocusCard, focusWeight, GridBg, SceneHeader } from './shared';

/* Scene 7 — Sen Olsan Hangi Aracı Seçerdin? (LearningCheckScene) */
export function V2Scene07CheckSchoolBoard({ progress, thumbnail }: PreviewSceneProps) {
  const ans1 = easeOutBack(segment(progress, 0.56, 0.72));
  const ans2 = easeOutBack(segment(progress, 0.70, 0.88));
  const thinkingPct = Math.min(1, segment(progress, 0.25, 0.56));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sen Olsan Hangi Aracı Seçerdin?">
      <GridBg color="#d97706" />
      <SceneHeader title="Sen Olsan Hangi Aracı Seçerdin?" subtitle="Çevre kirliliği okul panosu senaryosu" accent="#b45309" thumbnail={thumbnail} />

      {/* Question Card */}
      <rect x="110" y="138" width="1060" height="176" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
      <rect x="148" y="164" width="210" height="34" rx="17" fill="#d97706" />
      <text x="253" y="187" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">DÜŞÜNME ZAMANI</text>

      <foreignObject x="148" y="210" width="984" height="86">
        <div style={{ fontSize: '25px', lineHeight: 1.35, color: '#0f172a', fontWeight: 800 }}>
          Çevre kirliliği konulu okul panosu için hangi araç türlerini seçersin ve neden?
        </div>
      </foreignObject>

      {/* Thinking progress bar */}
      <rect x="148" y="340" width="984" height="14" rx="7" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
      <rect x="148" y="340" width={984 * thinkingPct} height="14" rx="7" fill="#d97706" />
      <text x="640" y="384" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="700">
        {progress < 0.56 ? '💭 Biraz düşün: Hem yazı hem dikkat çekici resim gerekiyor...' : '✓ Doğru Araç Eşleştirmeleri:'}
      </text>

      {/* Answer 1 — hidden until thinking time completes */}
      <g transform={`translate(110, ${414 + (1 - ans1) * 24})`} opacity={ans1 > 0.04 ? 1 : 0}>
        <rect width="510" height="206" rx="24" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3.5" />
        <circle cx="80" cy="103" r="42" fill="#2563eb" />
        <text x="80" y="117" textAnchor="middle" fontSize="38">📝</text>
        <text x="144" y="78" fill="#1e40af" fontSize="16" fontWeight="800">1. ÇÖZÜM</text>
        <text x="144" y="114" fill="#0f172a" fontSize="24" fontWeight="800">Metin Üretici</text>
        <text x="144" y="148" fill="#334155" fontSize="17" fontWeight="600">Bilgilendirici yazı hazırlamak için</text>
      </g>

      {/* Answer 2 — hidden until thinking time completes */}
      <g transform={`translate(660, ${414 + (1 - ans2) * 24})`} opacity={ans2 > 0.04 ? 1 : 0}>
        <rect width="510" height="206" rx="24" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3.5" />
        <circle cx="80" cy="103" r="42" fill="#7c3aed" />
        <text x="80" y="117" textAnchor="middle" fontSize="38">🎨</text>
        <text x="144" y="78" fill="#5b21b6" fontSize="16" fontWeight="800">2. ÇÖZÜM</text>
        <text x="144" y="114" fill="#0f172a" fontSize="24" fontWeight="800">Görsel Üretici</text>
        <text x="144" y="148" fill="#334155" fontSize="17" fontWeight="600">Dikkat çekici resim oluşturmak için</text>
      </g>
    </svg>
  );
}

/* Scene 8 — Girdi ve Çıktı Nedir? */
export function V2Scene08InputOutput({ progress, thumbnail }: PreviewSceneProps) {
  const nodes = [
    { id: 'user', label: 'Kullanıcı', role: 'İsteği ve komutu hazırlar', icon: '🧑‍💻', x: 60, fill: '#f8fafc', stroke: '#475569', start: 0.08, end: 0.28 },
    { id: 'input', label: 'Girdi', role: 'Komut, metin, görsel veya ses', icon: '⌨️', x: 355, fill: '#f0f9ff', stroke: '#0284c7', start: 0.26, end: 0.52 },
    { id: 'ai', label: 'Yapay zekâ aracı', role: 'Girilen bilgiyi işler', icon: '⚙️', x: 650, fill: '#f5f3ff', stroke: '#7c3aed', start: 0.50, end: 0.74 },
    { id: 'output', label: 'Çıktı', role: 'Aracın ürettiği sonuç', icon: '🖼️', x: 945, fill: '#ecfdf5', stroke: '#10b981', start: 0.72, end: 1.0 },
  ];
  const packetPos = Math.min(1, Math.max(0, (progress - 0.1) / 0.8));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Girdi ve Çıktı Nedir?">
      <GridBg color="#0284c7" />
      <SceneHeader title="Girdi ve Çıktı Nedir?" subtitle="Kullanıcı → Girdi → Yapay zekâ aracı → Çıktı" thumbnail={thumbnail} />

      {/* Flow arrows */}
      {[295, 590, 885].map((ax, idx) => (
        <g key={ax}>
          <line x1={ax} y1="278" x2={ax + 60} y2="278" stroke="#0284c7" strokeWidth="5" strokeDasharray="8 6" />
          <polygon points={`${ax + 58},270 ${ax + 72},278 ${ax + 58},286`} fill="#0284c7" />
          <text x={ax + 30} y="256" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800">
            {idx === 0 ? 'İstek' : idx === 1 ? 'Girdi' : 'Sonuç'}
          </text>
        </g>
      ))}

      {/* Traveling dot */}
      <circle cx={190 + packetPos * 900} cy="278" r="10" fill="#0284c7" opacity="0.85" />

      {nodes.map((n) => {
        const active = focusWeight(progress, n.start, n.end);
        return (
          <FocusCard key={n.id} x={n.x} y={168} w={235} h={220} rx={22} fill={n.fill} stroke={n.stroke} active={active}>
            <circle cx={n.x + 117} cy={236} r="38" fill="#ffffff" stroke={n.stroke} strokeWidth="2.5" />
            <text x={n.x + 117} y={250} textAnchor="middle" fontSize="36">{n.icon}</text>
            <text x={n.x + 117} y={308} textAnchor="middle" fill="#0f172a" fontSize="21" fontWeight="800">{n.label}</text>
            <foreignObject x={n.x + 14} y={322} width="207" height="58">
              <div style={{ fontSize: '14px', lineHeight: 1.35, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                {n.role}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}

      {/* Example Strip */}
      <rect x="130" y="454" width="1020" height="170" rx="24" fill="#ffffff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="3" />
      <text x="640" y="494" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800">ÖRNEK AKIŞ</text>
      <rect x="172" y="518" width="410" height="78" rx="16" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
      <text x="377" y="550" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800">GİRDİ (KOMUT)</text>
      <text x="377" y="578" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">“Bir şehir resmi çiz”</text>

      <text x="640" y="566" textAnchor="middle" fill="#0284c7" fontSize="32" fontWeight="900">→</text>

      <rect x="698" y="518" width="410" height="78" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
      <text x="903" y="550" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800">ÇIKTI (SONUÇ)</text>
      <text x="903" y="578" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">🏙️ Oluşturulan şehir resmi</text>
    </svg>
  );
}

/* Scene 9 — Komut Yazımı Nedir? */
export function V2Scene09PromptWriting({ progress, thumbnail }: PreviewSceneProps) {
  const weakActive = focusWeight(progress, 0.22, 0.50);
  const strongActive = focusWeight(progress, 0.48, 0.80);
  const resultActive = focusWeight(progress, 0.78, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Komut Yazımı Nedir?">
      <GridBg color="#7c3aed" />
      <SceneHeader title="Komut Yazımı Nedir?" subtitle="İyi bir komut açık, net ve açıklayıcı olmalıdır" accent="#6d28d9" thumbnail={thumbnail} />

      {/* Weak prompt */}
      <FocusCard x={90} y={148} w={520} h={210} rx={24} fill="#fef2f2" stroke="#ef4444" active={weakActive}>
        <rect x="122" y="176" width="160" height="32" rx="16" fill="#dc2626" />
        <text x="202" y="198" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">✕ BELİRSİZ KOMUT</text>
        <text x="122" y="252" fill="#0f172a" fontSize="30" fontWeight="800">“Şehir çiz”</text>
        <text x="122" y="294" fill="#7f1d1d" fontSize="18" fontWeight="600">
          Belirsiz ve ayrıntısı az → Beklenmedik sonuçlar çıkabilir
        </text>
      </FocusCard>

      {/* Strong prompt */}
      <FocusCard x={90} y={392} w={520} h={244} rx={24} fill="#ecfdf5" stroke="#10b981" active={strongActive}>
        <rect x="122" y="420" width="180" height="32" rx="16" fill="#059669" />
        <text x="212" y="442" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">✓ AYRINTILI KOMUT</text>
        <text x="122" y="492" fill="#0f172a" fontSize="26" fontWeight="800">“Gelecekteki şehri çiz”</text>
        <foreignObject x="122" y="512" width="460" height="106">
          <div style={{ fontSize: '17px', lineHeight: 1.45, color: '#065f46', fontWeight: 600 }}>
            Yüksek binalar, uçan araçlar ve parlak renkler içeren ayrıntılı komut. Konu, nesneler, renkler ve biçim açıkça belirtilir.
          </div>
        </foreignObject>
      </FocusCard>

      {/* Visual Result Panel */}
      <FocusCard x={650} y={148} w={540} h={488} rx={26} fill="#f5f3ff" stroke="#7c3aed" active={resultActive}>
        <text x="920" y="196" textAnchor="middle" fill="#5b21b6" fontSize="22" fontWeight="800">GÖRSEL SONUÇ</text>
        <rect x="692" y="220" width="456" height="296" rx="20" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2.5" />
        {/* Stylized futuristic city */}
        <rect x="734" y="340" width="66" height="154" rx="8" fill="#4f46e5" />
        <rect x="816" y="290" width="76" height="204" rx="8" fill="#7c3aed" />
        <rect x="910" y="320" width="72" height="174" rx="8" fill="#2563eb" />
        <rect x="1000" y="362" width="62" height="132" rx="8" fill="#0891b2" />
        <circle cx="1050" cy="272" r="24" fill="#f59e0b" />
        <ellipse cx="830" cy="264" rx="34" ry="11" fill="#38bdf8" />
        <ellipse cx="970" cy="296" rx="28" ry="9" fill="#f472b6" />
        <text x="920" y="556" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">
          Komutun açıklığına göre şekillenen çıktı
        </text>
        <text x="920" y="590" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="600">
          Konu + Nesneler + Renkler + Biçim = Net Sonuç
        </text>
      </FocusCard>
    </svg>
  );
}

/* Scene 10 — Komutu Geliştirerek Daha İyi Sonuç Almak */
export function V2Scene10IterativePrompt({ progress, thumbnail }: PreviewSceneProps) {
  const steps = [
    { id: 'first', title: '1. İlk komut', desc: 'İlk isteği araca ilet', icon: '✍️', x: 70, fill: '#eff6ff', stroke: '#2563eb', start: 0.08, end: 0.30 },
    { id: 'output', title: '2. İlk çıktı', desc: 'Sonucu dikkatle incele', icon: '📄', x: 365, fill: '#fffbeb', stroke: '#d97706', start: 0.28, end: 0.50 },
    { id: 'revision', title: '3. Düzeltme komutu', desc: '“Metni yarıya indir”', icon: '🔧', x: 660, fill: '#f5f3ff', stroke: '#7c3aed', start: 0.48, end: 0.72 },
    { id: 'final', title: '4. Geliştirilmiş çıktı', desc: 'İsteğe daha uygun sonuç', icon: '✅', x: 955, fill: '#ecfdf5', stroke: '#10b981', start: 0.70, end: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Komutu Geliştirerek Daha İyi Sonuç Almak">
      <GridBg color="#2563eb" />
      <SceneHeader title="Komutu Geliştirerek Daha İyi Sonuç Almak" subtitle="İlk çıktı yetersizse yeni yönlendirmelerle iyileştir" accent="#1d4ed8" thumbnail={thumbnail} />

      {[325, 620, 915].map((ax, idx) => (
        <g key={ax}>
          <line x1={ax} y1="300" x2={ax + 40} y2="300" stroke="#2563eb" strokeWidth="5" />
          <polygon points={`${ax + 36},292 ${ax + 48},300 ${ax + 36},308`} fill="#2563eb" />
          <text x={ax + 20} y="276" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="800">
            {idx === 0 ? 'Üretim' : idx === 1 ? 'İnceleme' : 'Yeniden'}
          </text>
        </g>
      ))}

      {steps.map((s) => {
        const active = focusWeight(progress, s.start, s.end);
        return (
          <FocusCard key={s.id} x={s.x} y={176} w={255} h={248} rx={22} fill={s.fill} stroke={s.stroke} active={active}>
            <circle cx={s.x + 127} cy={246} r="40" fill="#ffffff" stroke={s.stroke} strokeWidth="2.5" />
            <text x={s.x + 127} y={260} textAnchor="middle" fontSize="38">{s.icon}</text>
            <text x={s.x + 127} y={324} textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">{s.title}</text>
            <foreignObject x={s.x + 16} y={342} width="223" height="64">
              <div style={{ fontSize: '16px', lineHeight: 1.35, color: '#334155', textAlign: 'center', fontWeight: 700 }}>
                {s.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}

      {/* Bottom Human Ownership Banner */}
      <rect x="130" y="482" width="1020" height="148" rx="24" fill="#f8fafc" fillOpacity="0.96" stroke="#0369a1" strokeWidth="3" />
      <text x="640" y="526" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800">YARATICILIKTA İNSAN ROLÜ</text>
      <foreignObject x="164" y="540" width="952" height="74">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '21px', lineHeight: 1.35, color: '#0f172a', fontWeight: 800, textAlign: 'center' }}>
          Yapay zekâ yardımcı olur; ancak hikâyenin karakterlerini, olaylarını ve ana fikrini tasarlayan biziz.
        </div>
      </foreignObject>
    </svg>
  );
}

/* Scene 11 — Güvenli ve Açık Komut Hazırlamak */
export function V2Scene11SafePrompt({ progress, thumbnail }: PreviewSceneProps) {
  const privActive = focusWeight(progress, 0.14, 0.56);
  const clarActive = focusWeight(progress, 0.54, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Güvenli ve Açık Komut Hazırlamak">
      <GridBg color="#dc2626" />
      <SceneHeader title="Güvenli ve Açık Komut Hazırlamak" subtitle="İki temel kural: Gizlilik ve anlaşılırlık" accent="#b91c1c" thumbnail={thumbnail} />

      <FocusCard x={90} y={160} w={520} h={460} rx={26} fill="#fef2f2" stroke="#ef4444" active={privActive}>
        <circle cx="350" cy="252" r="54" fill="#ffffff" stroke="#ef4444" strokeWidth="3" />
        <text x="350" y="270" textAnchor="middle" fontSize="50">🔒</text>
        <text x="350" y="346" textAnchor="middle" fill="#b91c1c" fontSize="26" fontWeight="800">1. Kişisel Verileri Koruma</text>
        <text x="350" y="384" textAnchor="middle" fill="#7f1d1d" fontSize="18" fontWeight="700">Sisteme gelişigüzel paylaşma:</text>

        {[
          '✕ Adın ve soyadın',
          '✕ Ev veya okul adresin',
          '✕ Telefon numaran',
          '✕ Kişisel fotoğrafların',
        ].map((item, idx) => (
          <g key={item}>
            <rect x="148" y={408 + idx * 46} width="404" height="36" rx="12" fill="#ffffff" stroke="#fca5a5" strokeWidth="2" />
            <text x="174" y={432 + idx * 46} fill="#991b1b" fontSize="17" fontWeight="700">{item}</text>
          </g>
        ))}
      </FocusCard>

      <FocusCard x={670} y={160} w={520} h={460} rx={26} fill="#f0f9ff" stroke="#0284c7" active={clarActive}>
        <circle cx="930" cy="252" r="54" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <text x="930" y="270" textAnchor="middle" fontSize="50">💬</text>
        <text x="930" y="346" textAnchor="middle" fill="#0369a1" fontSize="26" fontWeight="800">2. Açık ve Net Komut</text>
        <text x="930" y="384" textAnchor="middle" fill="#1e3a5f" fontSize="18" fontWeight="700">Çelişkili ifadelerden kaçın:</text>

        <rect x="720" y="416" width="420" height="78" rx="16" fill="#fef2f2" stroke="#fca5a5" strokeWidth="2" />
        <text x="744" y="446" fill="#b91c1c" fontSize="15" fontWeight="800">✕ ÇELİŞKİLİ İFADE</text>
        <text x="744" y="474" fill="#0f172a" fontSize="17" fontWeight="700">“Çok uzun ama sadece iki cümlelik yazı yaz”</text>

        <rect x="720" y="512" width="420" height="78" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
        <text x="744" y="542" fill="#047857" fontSize="15" fontWeight="800">✓ AÇIK VE ANLAŞILIR</text>
        <text x="744" y="570" fill="#0f172a" fontSize="17" fontWeight="700">“6. sınıf düzeyinde, 5 maddelik özet hazırla”</text>
      </FocusCard>
    </svg>
  );
}

/* Scene 12 — Bir Komut Tasarlayalım (LearningCheckScene) */
export function V2Scene12DesignPrompt({ progress, thumbnail }: PreviewSceneProps) {
  const ans1 = easeOutBack(segment(progress, 0.36, 0.54));
  const ans2 = easeOutBack(segment(progress, 0.52, 0.70));
  const ans3 = easeOutBack(segment(progress, 0.68, 0.88));
  const thinkingPct = Math.min(1, segment(progress, 0.14, 0.36));

  const parts = [
    { title: 'Halkalı gezegen ve araştırma üssü', tag: 'NESNELER', icon: '🪐', fill: '#f5f3ff', stroke: '#7c3aed', anim: ans1, x: 90 },
    { title: 'Cam fanus ve gezegen yüzeyi', tag: 'MEKÂN & BİÇİM', icon: '🛸', fill: '#f0f9ff', stroke: '#0284c7', anim: ans2, x: 465 },
    { title: 'Mor ve turuncu gökyüzü ışıkları', tag: 'RENK & ATMOSFER', icon: '🌌', fill: '#fffbeb', stroke: '#d97706', anim: ans3, x: 840 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bir Komut Tasarlayalım">
      <GridBg color="#7c3aed" />
      <SceneHeader title="Bir Komut Tasarlayalım" subtitle="Fantastik uzay manzarası için ayrıntılı komut" accent="#6d28d9" thumbnail={thumbnail} />

      <rect x="100" y="138" width="1080" height="160" rx="26" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3.5" />
      <rect x="138" y="162" width="180" height="32" rx="16" fill="#7c3aed" />
      <text x="228" y="184" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">SENARYO GÖREVİ</text>
      <foreignObject x="138" y="206" width="1004" height="78">
        <div style={{ fontSize: '24px', lineHeight: 1.35, color: '#0f172a', fontWeight: 800 }}>
          Fantastik bir uzay manzarası oluşturmak için açık ve ayrıntılı bir komut nasıl yazılır?
        </div>
      </foreignObject>

      <rect x="138" y="320" width="1004" height="12" rx="6" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="138" y="320" width={1004 * thinkingPct} height="12" rx="6" fill="#7c3aed" />
      <text x="640" y="362" textAnchor="middle" fill="#5b21b6" fontSize="17" fontWeight="700">
        {progress < 0.36 ? '💭 Nesneleri, mekânı ve renkleri düşün...' : '✓ Örnek Komut Bileşenleri:'}
      </text>

      {parts.map((p) => (
        <g key={p.tag} transform={`translate(${p.x}, ${394 + (1 - p.anim) * 24})`} opacity={p.anim > 0.04 ? 1 : 0}>
          <rect width="350" height="240" rx="24" fill={p.fill} fillOpacity="0.96" stroke={p.stroke} strokeWidth="3.5" />
          <circle cx="175" cy="72" r="38" fill="#ffffff" stroke={p.stroke} strokeWidth="2.5" />
          <text x="175" y="86" textAnchor="middle" fontSize="36">{p.icon}</text>
          <text x="175" y="138" textAnchor="middle" fill={p.stroke} fontSize="14" fontWeight="800">{p.tag}</text>
          <foreignObject x="24" y="152" width="302" height="70">
            <div style={{ fontSize: '20px', lineHeight: 1.35, color: '#0f172a', textAlign: 'center', fontWeight: 800 }}>
              {p.title}
            </div>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}
