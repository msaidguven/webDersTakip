'use client';
import React from 'react';
import { cueProgress, easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  IconEye,
  IconLips,
  IconMagnifier,
  IconScale,
  IconShadow,
  IconUser,
} from './VectorIcons';

function GridBg({ color = '#0284c7' }: { color?: string }) {
  return (
    <g opacity="0.09">
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke={color} strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke={color} strokeWidth="1" />
      ))}
    </g>
  );
}

/* Scene 16 — Eleştirel İnceleme ve İki Yanılgı */
export function Scene16CriticalReview({ progress, thumbnail }: PreviewSceneProps) {
  const topIn = easeOutCubic(segment(progress, 0.04, 0.28));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Eleştirel İnceleme ve İki Yanılgı">
      <GridBg color="#b91c1c" />
      {!thumbnail && (
        <g transform="translate(640, 72)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Eleştirel İnceleme ve İki Yanılgı</text>
          <text y="30" fill="#b91c1c" fontSize="19" fontWeight="600">İlk çıktıyı doğrudan kabul etmeyiz</text>
        </g>
      )}

      {/* Top check bar */}
      <g transform={`translate(90, 128) scale(${0.96 + topIn * 0.04})`}>
        <rect width="536" height="106" rx="22" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3" />
        <IconMagnifier x={44} y={36} size={22} color="#1e40af" />
        <text x="64" y="42" fill="#1e40af" fontSize="15" fontWeight="800">METİN DENETİMİ</text>
        <text x="34" y="78" fill="#0f172a" fontSize="24" fontWeight="800">“Bilgiler doğru mu?”</text>
      </g>
      <g transform={`translate(654, 128) scale(${0.96 + topIn * 0.04})`}>
        <rect width="536" height="106" rx="22" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3" />
        <IconMagnifier x={44} y={36} size={22} color="#5b21b6" />
        <text x="64" y="42" fill="#5b21b6" fontSize="15" fontWeight="800">GÖRSEL DENETİMİ</text>
        <text x="34" y="78" fill="#0f172a" fontSize="24" fontWeight="800">“İstenen ayrıntılar eksiksiz mi?”</text>
      </g>

      {/* Misconception 1 (concise Mayer-friendly anchor phrases) */}
      <g transform="translate(90, 272)">
        <rect width="536" height="332" rx="26" fill="#fef2f2" fillOpacity="0.98" stroke="#ef4444" strokeWidth="3" />
        <rect x="34" y="28" width="144" height="34" rx="17" fill="#ef4444" />
        <text x="106" y="51" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">YANILGI 1</text>
        <text x="34" y="108" fill="#7f1d1d" fontSize="24" fontWeight="800">“%100 doğru ve tarafsızdır”</text>
        <line x1="34" y1="150" x2="502" y2="150" stroke="#fca5a5" strokeWidth="2" />
        <text x="34" y="194" fill="#047857" fontSize="18" fontWeight="800">✓ GERÇEK</text>
        <text x="34" y="234" fill="#0f172a" fontSize="21" fontWeight="700">Önyargı ve hata içerebilir.</text>
        <text x="34" y="286" fill="#047857" fontSize="21" fontWeight="800">→ Güvenilir kaynaktan teyit et!</text>
      </g>

      {/* Misconception 2 (concise Mayer-friendly anchor phrases) */}
      <g transform="translate(654, 272)">
        <rect width="536" height="332" rx="26" fill="#fffbeb" fillOpacity="0.98" stroke="#d97706" strokeWidth="3" />
        <rect x="34" y="28" width="144" height="34" rx="17" fill="#d97706" />
        <text x="106" y="51" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">YANILGI 2</text>
        <text x="34" y="108" fill="#78350f" fontSize="24" fontWeight="800">“İnsan yaratıcılığının yerini alır”</text>
        <line x1="34" y1="150" x2="502" y2="150" stroke="#fcd34d" strokeWidth="2" />
        <text x="34" y="194" fill="#047857" fontSize="18" fontWeight="800">✓ GERÇEK</text>
        <text x="34" y="234" fill="#0f172a" fontSize="21" fontWeight="700">Karar, komut ve denetim insandadır.</text>
        <text x="34" y="286" fill="#047857" fontSize="21" fontWeight="800">→ Yöneten her zaman insandır!</text>
      </g>
    </svg>
  );
}

/* Scene 17 — Kişisel Veriler ve Telif Hakkı */
export function Scene17PrivacyCopyright({ progress, thumbnail }: PreviewSceneProps) {
  const userIn = easeOutBack(segment(progress, 0.0, 0.22));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kişisel Veriler ve Telif Hakkı">
      <GridBg color="#0284c7" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Kişisel Veriler ve Telif Hakkı</text>
          <text y="32" fill="#0369a1" fontSize="20" fontWeight="600">Mahremiyet ve eser sahibine saygı</text>
        </g>
      )}

      {/* Connections */}
      <path d="M388 338 C490 338, 520 250, 668 250" fill="none" stroke="#ef4444" strokeWidth="5" strokeDasharray="10 8" />
      <path d="M388 338 C490 338, 520 448, 668 448" fill="none" stroke="#10b981" strokeWidth="5" />

      {/* Badges on connections */}
      <rect x="444" y="228" width="184" height="36" rx="18" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
      <text x="536" y="252" textAnchor="middle" fill="#b91c1c" fontSize="14" fontWeight="800">✕ Gelişigüzel girme</text>

      <rect x="462" y="432" width="154" height="36" rx="18" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="539" y="456" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">✓ İzin kontrolü</text>

      {/* Left: User */}
      <g transform={`translate(90, 224) scale(${0.92 + userIn * 0.08})`}>
        <rect width="298" height="228" rx="26" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3.5" />
        <circle cx="149" cy="84" r="42" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
        <IconUser x={149} y={84} size={42} color="#2563eb" />
        <text x="149" y="164" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800">Kullanıcı</text>
        <text x="149" y="196" textAnchor="middle" fill="#1e40af" fontSize="17" fontWeight="600">Aracı kullanan kişi</text>
      </g>

      {/* Top right: Personal data blocked */}
      <g transform="translate(668, 152)">
        <rect width="522" height="196" rx="26" fill="#fef2f2" fillOpacity="0.98" stroke="#ef4444" strokeWidth="3" />
        <text x="34" y="44" fill="#b91c1c" fontSize="16" fontWeight="800">✕ MAHREMİYET İHLALİ</text>
        <text x="34" y="88" fill="#0f172a" fontSize="25" fontWeight="800">Ad, adres, telefon, kişisel fotoğraf</text>
        <text x="34" y="128" fill="#7f1d1d" fontSize="18" fontWeight="600">Başkalarının verilerini ya da görüntülerini</text>
        <text x="34" y="156" fill="#7f1d1d" fontSize="18" fontWeight="600">izinsiz kullanmak yasak ve yanlıştır.</text>
      </g>

      {/* Bottom right: Copyright */}
      <g transform="translate(668, 376)">
        <rect width="522" height="206" rx="26" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <text x="34" y="44" fill="#047857" fontSize="16" fontWeight="800">✓ TELİF HAKKI VE ETİK</text>
        <text x="34" y="88" fill="#0f172a" fontSize="25" fontWeight="800">İzin ve Eser Sahibine Saygı</text>
        <text x="34" y="128" fill="#065f46" fontSize="18" fontWeight="600">Çıktıyı tamamen kendi emeğimiz gibi sunmak</text>
        <text x="34" y="156" fill="#065f46" fontSize="18" fontWeight="600">etik ve hukuki açıdan yanlıştır.</text>
        <text x="34" y="186" fill="#047857" fontSize="16" fontWeight="800">EBA sınıf duvarı paylaşımlarında izin denetlenir.</text>
      </g>
    </svg>
  );
}

/* Scene 18 — Deepfake ve Manipülasyon */
export function Scene18DeepfakeManipulation({ progress, thumbnail }: PreviewSceneProps) {
  const fakeIn = easeOutBack(segment(progress, 0.0, 0.34));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Deepfake ve Manipülasyon">
      <GridBg color="#dc2626" />
      {!thumbnail && (
        <g transform="translate(640, 76)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Deepfake ve Manipülasyon</text>
          <text y="32" fill="#b91c1c" fontSize="20" fontWeight="600">Sahte ve yanıltıcı içeriklerle karşılaşınca ne yapmalıyız?</text>
        </g>
      )}

      {/* Connections */}
      <path d="M510 380 C590 380, 610 218, 706 218" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeDasharray="10 8" />
      <path d="M510 380 L706 380" fill="none" stroke="#2563eb" strokeWidth="4.5" />
      <path d="M510 380 C590 380, 610 542, 706 542" fill="none" stroke="#10b981" strokeWidth="4.5" />

      {/* Left: Definition card */}
      <g transform={`translate(88, 178) scale(${0.92 + fakeIn * 0.08})`}>
        <rect width="422" height="404" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="34" y="48" fill="#b45309" fontSize="16" fontWeight="800">⚠ ŞÜPHELİ İÇERİK</text>
        <text x="34" y="96" fill="#0f172a" fontSize="25" fontWeight="800">Deepfake</text>
        <text x="34" y="130" fill="#475569" fontSize="18" fontWeight="600">Yüz veya sesin yapay zekâ ile</text>
        <text x="34" y="156" fill="#475569" fontSize="18" fontWeight="600">taklit edildiği sahte içerik.</text>

        <line x1="34" y1="194" x2="388" y2="194" stroke="#fcd34d" strokeWidth="2" />

        <text x="34" y="238" fill="#0f172a" fontSize="25" fontWeight="800">Manipülasyon</text>
        <text x="34" y="272" fill="#475569" fontSize="18" fontWeight="600">Düşünceleri etkilemek için</text>
        <text x="34" y="298" fill="#475569" fontSize="18" fontWeight="600">bilgilerin yanıltıcı sunulması.</text>

        <rect x="34" y="330" width="354" height="44" rx="14" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
        <text x="211" y="358" textAnchor="middle" fill="#b91c1c" fontSize="16" fontWeight="800">Kişileri yanıltabilir, itibarı zedeleyebilir</text>
      </g>

      {/* Right actions */}
      <g transform="translate(706, 152)">
        <rect width="484" height="132" rx="24" fill="#fef2f2" fillOpacity="0.98" stroke="#ef4444" strokeWidth="3" />
        <circle cx="62" cy="66" r="30" fill="#ef4444" />
        <text x="62" y="76" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800">✕</text>
        <text x="114" y="54" fill="#b91c1c" fontSize="15" fontWeight="800">YAPILMAMALI</text>
        <text x="114" y="88" fill="#0f172a" fontSize="27" fontWeight="800">Paylaşma</text>
      </g>

      <g transform="translate(706, 314)">
        <rect width="484" height="132" rx="24" fill="#eff6ff" fillOpacity="0.98" stroke="#2563eb" strokeWidth="3" />
        <circle cx="62" cy="66" r="30" fill="#2563eb" />
        <IconMagnifier x={62} y={66} size={26} color="#ffffff" />
        <text x="114" y="54" fill="#1e40af" fontSize="15" fontWeight="800">SORGULA</text>
        <text x="114" y="88" fill="#0f172a" fontSize="27" fontWeight="800">Güvenilir kaynaktan sor</text>
      </g>

      <g transform="translate(706, 476)">
        <rect width="484" height="132" rx="24" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <circle cx="62" cy="66" r="30" fill="#10b981" />
        <text x="62" y="76" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800">✓</text>
        <text x="114" y="54" fill="#047857" fontSize="15" fontWeight="800">BİLDİR</text>
        <text x="114" y="88" fill="#0f172a" fontSize="27" fontWeight="800">Bir yetişkine bildir</text>
      </g>
    </svg>
  );
}

/* Scene 19 — Düşün: Deepfake İpuçları */
export function Scene19CheckDeepfakeClues(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const thinkPct = Math.min(1, progress / 0.38);
  const c1 = easeOutBack(cueProgress(props, 'dudak', 0.42, 0.62, 0.8));
  const c2 = easeOutBack(cueProgress(props, 'göz', 0.6, 0.8, 0.8));
  const c3 = easeOutBack(cueProgress(props, 'gölge', 0.78, 0.96, 0.8));
  const scanY = 58 + ((progress * 2.4) % 1) * 196;

  const clues = [
    { Icon: IconLips, color: '#ef4444', title: 'Dudak-Ses Uyumsuzluğu', desc: 'Dudak hareketleri ile çıkan ses birbirini tutmayabilir.', p: c1, y: 292 },
    { Icon: IconEye, color: '#d97706', title: 'Anormal Göz Kırpma', desc: 'Göz kırpma sıklığı veya biçimi doğal görünmeyebilir.', p: c2, y: 406 },
    { Icon: IconShadow, color: '#7c3aed', title: 'Yüz Çevresi Gölge Hataları', desc: 'Işık ve gölge geçişlerinde bozulmalar görülebilir.', p: c3, y: 520 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün: Deepfake İpuçları">
      <GridBg color="#d97706" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <rect x="-160" y="-34" width="320" height="36" rx="18" fill="#d97706" />
          <text y="-10" fill="#ffffff" fontSize="16" fontWeight="800">DÜŞÜN: İPUÇLARINI BUL</text>
        </g>
      )}

      <g transform="translate(110, 108)">
        <rect width="1060" height="146" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="530" y="54" textAnchor="middle" fill="#0f172a" fontSize="27" fontWeight="800">
          Bir videonun deepfake veya manipülasyon olduğunu
        </text>
        <text x="530" y="92" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="800">
          hangi görsel ve işitsel ipuçlarından anlayabiliriz?
        </text>
        <rect x="210" y="114" width="640" height="12" rx="6" fill="#fde68a" />
        <rect x="210" y="114" width={640 * thinkPct} height="12" rx="6" fill="#d97706" />
      </g>

      {/* Left: Video frame diagram with live scan line */}
      <g transform="translate(110, 292)">
        <rect width="380" height="328" rx="26" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="3.5" />
        <circle cx="190" cy="154" r="88" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
        {/* Eyes */}
        <circle cx="158" cy="134" r="10" fill="#0369a1" />
        <circle cx="222" cy="134" r="10" fill="#0369a1" />
        {c2 > 0.2 && <circle cx="190" cy="134" r="46" fill="none" stroke="#d97706" strokeWidth="3" strokeDasharray="6 6" />}
        {/* Mouth */}
        <path d="M158 186 Q190 206 222 186" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        {c1 > 0.2 && <ellipse cx="190" cy="192" rx="44" ry="18" fill="none" stroke="#ef4444" strokeWidth="3" />}
        {/* Shadow marker */}
        {c3 > 0.2 && <circle cx="190" cy="154" r="98" fill="none" stroke="#7c3aed" strokeWidth="4" strokeDasharray="10 8" />}
        {/* Animated scan line */}
        {!thumbnail && (
          <line x1="48" y1={scanY} x2="332" y2={scanY} stroke="#0284c7" strokeWidth="3" opacity="0.6" strokeDasharray="8 5" />
        )}
        <text x="190" y="294" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800">
          Şüpheli Video İnceleme
        </text>
      </g>

      {/* Right: 3 Clues */}
      {clues.map((c) => (
        <g key={c.title} transform={`translate(534, ${c.y + (1 - c.p) * 14})`} opacity={c.p > 0.04 ? 1 : 0}>
          <rect width="636" height="98" rx="22" fill="#f8fafc" fillOpacity="0.96" stroke="#ef4444" strokeWidth="3" />
          <circle cx="52" cy="49" r="24" fill="#ffffff" stroke={c.color} strokeWidth="2.5" />
          <c.Icon x={52} y={49} size={28} color={c.color} />
          <text x="92" y="42" fill="#0f172a" fontSize="23" fontWeight="800">{c.title}</text>
          <text x="92" y="72" fill="#475569" fontSize="18" fontWeight="600">{c.desc}</text>
        </g>
      ))}

      {progress < 0.4 && (
        <text x="850" y="454" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="700">
          İpuçlarını düşün...
        </text>
      )}
    </svg>
  );
}

/* Scene 20 — Yapay Zekâ ve Hukuk: Sorumluluk */
export function Scene20AiLawResponsibility({ progress, thumbnail }: PreviewSceneProps) {
  const caseIn = easeOutBack(segment(progress, 0.0, 0.28));
  const nodes = [
    { x: 240, y: 224, title: 'Teknoloji Şirketi', sub: 'Güvenli üretimden sorumlu', color: '#2563eb', bg: '#eff6ff', s: 0.34, e: 0.54 },
    { x: 1040, y: 224, title: 'Kullanıcı', sub: 'Kontrol yapmaktan sorumlu', color: '#059669', bg: '#ecfdf5', s: 0.48, e: 0.72 },
    { x: 240, y: 454, title: 'Yasa Koyucu', sub: 'Adalet ve kurallar bağlamı', color: '#4338ca', bg: '#eef2ff', s: 0.22, e: 0.42 },
    { x: 1040, y: 454, title: 'Mağdur', sub: 'Zararın giderilmesi bağlamı', color: '#d97706', bg: '#fffbeb', s: 0.26, e: 0.46 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ ve Hukuk: Sorumluluk">
      <GridBg color="#4338ca" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Yapay Zekâ ve Hukuk: Sorumluluk</text>
          <text y="30" fill="#4338ca" fontSize="19" fontWeight="600">Adalet, telif ve zarardan sorumluluk</text>
        </g>
      )}

      {/* Lines */}
      {nodes.map((n) => (
        <line
          key={`l-${n.title}`}
          x1="640"
          y1="340"
          x2={n.x}
          y2={n.y}
          stroke={n.color}
          strokeWidth="4"
          opacity={progress >= n.s ? 0.9 : 0.25}
        />
      ))}

      {/* Center hub */}
      <g transform={`translate(640, 340) scale(${0.92 + caseIn * 0.08})`}>
        <circle r="110" fill="#eef2ff" stroke="#4338ca" strokeWidth="5" />
        <IconScale x={0} y={-28} size={36} color="#4338ca" />
        <text y="16" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">Hatalı Karar</text>
        <text y="44" textAnchor="middle" fill="#4338ca" fontSize="20" fontWeight="700">veya Zarar</text>
      </g>

      {/* Outer actor cards */}
      {nodes.map((n) => (
        <g key={n.title} transform={`translate(${n.x}, ${n.y})`}>
          <rect x="-164" y="-66" width="328" height="132" rx="24" fill={n.bg} fillOpacity="0.98" stroke={n.color} strokeWidth="3" />
          <text y="-10" textAnchor="middle" fill="#0f172a" fontSize="25" fontWeight="800">{n.title}</text>
          <text y="24" textAnchor="middle" fill={n.color} fontSize="18" fontWeight="700">{n.sub}</text>
        </g>
      ))}

      {/* Bottom rule banner */}
      <g transform="translate(640, 616)" textAnchor="middle">
        <rect x="-500" y="-38" width="1000" height="72" rx="36" fill="#4338ca" />
        <text y="-4" fill="#e0e7ff" fontSize="18" fontWeight="700">
          “Bilgisayar öyle dedi” mazereti kullanıcıyı yasal sorumluluktan kurtarmaz.
        </text>
        <text y="22" fill="#ffffff" fontSize="21" fontWeight="800">
          Sorumluluk, sistemi üreten ve kullanan insanlardadır!
        </text>
      </g>
    </svg>
  );
}

/* Scene 21 — Dersin Özeti (10 kart, sıralı onay rozeti) */
export function Scene21SummaryRecap({ progress, thumbnail }: PreviewSceneProps) {
  const items = [
    { n: '1', t: 'Yapay Zekâ Araçları', d: 'Belirli görevler için dijital yardımcı yazılımlar', c: '#0284c7', bg: '#f0f9ff' },
    { n: '2', t: 'Alan Turing (1950)', d: 'Taklit oyunu testi', c: '#0369a1', bg: '#eff6ff' },
    { n: '3', t: 'John McCarthy', d: '“Yapay zekâ” terimini ilk kez kullandı', c: '#4338ca', bg: '#eef2ff' },
    { n: '4', t: 'Fei-Fei Li', d: 'ImageNet ile görüntü tanıma', c: '#7c3aed', bg: '#f5f3ff' },
    { n: '5', t: 'Komut (Prompt)', d: 'Açık yönlendirme metni', c: '#9333ea', bg: '#faf5ff' },
    { n: '6', t: 'Verimlilik', d: 'Az düzeltmeyle doğru sonuç', c: '#059669', bg: '#ecfdf5' },
    { n: '7', t: 'Doğruluk Denetimi', d: 'Güvenilir kaynaklardan teyit', c: '#0891b2', bg: '#ecfeff' },
    { n: '8', t: 'Deepfake', d: 'Yüz veya ses taklidi (sahte içerik)', c: '#dc2626', bg: '#fef2f2' },
    { n: '9', t: 'Manipülasyon', d: 'Bilgilerin kasıtlı değiştirilmesi', c: '#d97706', bg: '#fffbeb' },
    { n: '10', t: 'Yapay Zekâ ve Hukuk', d: 'Adalet, telif ve sorumluluk', c: '#1d4ed8', bg: '#eff6ff' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Dersin Özeti">
      <GridBg color="#0369a1" />
      {!thumbnail && (
        <g transform="translate(640, 68)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Dersin Özeti</text>
          <text y="30" fill="#0369a1" fontSize="19" fontWeight="600">Yapay zekâ araçlarını amaca uygun, verimli ve sorumlu kullanmak</text>
        </g>
      )}

      {items.map((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 74 : 656;
        const y = 128 + row * 108;
        const stamped = progress >= (idx + 1) * 0.085;

        return (
          <g key={item.n} transform={`translate(${x}, ${y})`}>
            <rect
              width="550"
              height="90"
              rx="20"
              fill={item.bg}
              fillOpacity="0.98"
              stroke={item.c}
              strokeWidth="3"
            />
            <circle cx="48" cy="45" r="22" fill={item.c} />
            <text x="48" y="52" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">{item.n}</text>
            <text x="86" y="39" fill="#0f172a" fontSize="22" fontWeight="800">{item.t}</text>
            <text x="86" y="68" fill="#475569" fontSize="17" fontWeight="600">{item.d}</text>
            {stamped && (
              <g transform="translate(514, 45)">
                <circle r="14" fill="#10b981" />
                <text y="5" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">✓</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
