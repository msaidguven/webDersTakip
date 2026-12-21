'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { FocusCard, focusWeight, GridBg, SceneHeader } from './shared';

/* Scene 13 — Yapay Zekâ Aracını Nasıl Değerlendiririz? */
export function V2Scene13EvaluateTool({ progress, thumbnail }: PreviewSceneProps) {
  const criteria = [
    { id: 'purpose', title: 'Amaca uygunluk', desc: 'İstenen görevi yerine getirdi mi?', icon: '🎯', x: 110, y: 156, fill: '#f0f9ff', stroke: '#0284c7', start: 0.16, end: 0.36 },
    { id: 'accuracy', title: 'Doğruluk', desc: 'Hatalar ve yanlış bilgiler var mı?', icon: '✓', x: 660, y: 156, fill: '#ecfdf5', stroke: '#10b981', start: 0.34, end: 0.56 },
    { id: 'ease', title: 'Kullanım kolaylığı', desc: 'Araç rahat kullanılabiliyor mu?', icon: '✨', x: 110, y: 344, fill: '#f5f3ff', stroke: '#7c3aed', start: 0.54, end: 0.74 },
    { id: 'speed', title: 'İşlem süresi', desc: 'Sonuca ne kadar sürede ulaştı?', icon: '⏱️', x: 660, y: 344, fill: '#fffbeb', stroke: '#d97706', start: 0.72, end: 0.92 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Aracını Nasıl Değerlendiririz?">
      <GridBg color="#0284c7" />
      <SceneHeader title="Yapay Zekâ Aracını Nasıl Değerlendiririz?" subtitle="Sonucu 4 temel ölçütle kontrol et" thumbnail={thumbnail} />

      {criteria.map((c) => {
        const active = focusWeight(progress, c.start, c.end);
        return (
          <FocusCard key={c.id} x={c.x} y={c.y} w={510} h={158} rx={24} fill={c.fill} stroke={c.stroke} active={active}>
            <circle cx={c.x + 74} cy={c.y + 79} r="42" fill="#ffffff" stroke={c.stroke} strokeWidth="2.5" />
            <text x={c.x + 74} y={c.y + 93} textAnchor="middle" fontSize="38" fill={c.stroke} fontWeight="800">{c.icon}</text>
            <text x={c.x + 138} y={c.y + 72} fill="#0f172a" fontSize="24" fontWeight="800">{c.title}</text>
            <text x={c.x + 138} y={c.y + 106} fill="#334155" fontSize="18" fontWeight="600">{c.desc}</text>
          </FocusCard>
        );
      })}

      <rect x="160" y="544" width="960" height="84" rx="22" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="3" />
      <text x="640" y="594" textAnchor="middle" fill="#b91c1c" fontSize="22" fontWeight="800">
        ⚠ Sadece hızlı çalışması, bir aracın başarılı olduğunu göstermez!
      </text>
    </svg>
  );
}

/* Scene 14 — Hızlı Olmak Her Zaman Verimli Olmak mıdır? */
export function V2Scene14FastVsEfficient({ progress, thumbnail }: PreviewSceneProps) {
  const fastActive = focusWeight(progress, 0.16, 0.48);
  const slowActive = focusWeight(progress, 0.46, 0.76);
  const evalActive = focusWeight(progress, 0.74, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Hızlı Olmak Her Zaman Verimli Olmak mıdır?">
      <GridBg color="#d97706" />
      <SceneHeader title="Hızlı Olmak Her Zaman Verimli Olmak mıdır?" subtitle="Doğruluk ve düzeltme süresini birlikte değerlendir" accent="#b45309" thumbnail={thumbnail} />

      <FocusCard x={90} y={156} w={520} h={310} rx={26} fill="#fef2f2" stroke="#ef4444" active={fastActive}>
        <rect x="126" y="186" width="170" height="34" rx="17" fill="#dc2626" />
        <text x="211" y="209" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">⚡ HIZLI ÇIKTI</text>
        <text x="126" y="264" fill="#0f172a" fontSize="26" fontWeight="800">Saniyeler içinde uzun metin</text>
        <text x="126" y="308" fill="#7f1d1d" fontSize="19" fontWeight="700">✕ Çok sayıda yanlış bilgi içeriyor</text>
        <text x="126" y="346" fill="#7f1d1d" fontSize="19" fontWeight="700">✕ Düzeltmek için uzun zaman gerekir</text>
        <rect x="126" y="384" width="448" height="52" rx="14" fill="#ffffff" stroke="#fca5a5" strokeWidth="2" />
        <text x="350" y="416" textAnchor="middle" fill="#b91c1c" fontSize="18" fontWeight="800">Toplam Süre: Üretim + Uzun Düzeltme</text>
      </FocusCard>

      <FocusCard x={670} y={156} w={520} h={310} rx={26} fill="#ecfdf5" stroke="#10b981" active={slowActive}>
        <rect x="706" y="186" width="196" height="34" rx="17" fill="#059669" />
        <text x="804" y="209" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">✓ DAHA DOĞRU ÇIKTI</text>
        <text x="706" y="264" fill="#0f172a" fontSize="26" fontWeight="800">Biraz daha yavaş ama tutarlı</text>
        <text x="706" y="308" fill="#065f46" fontSize="19" fontWeight="700">✓ Amaca uygun ve doğru bilgi</text>
        <text x="706" y="346" fill="#065f46" fontSize="19" fontWeight="700">✓ Çok az düzeltme gerektirir</text>
        <rect x="706" y="384" width="448" height="52" rx="14" fill="#ffffff" stroke="#6ee7b7" strokeWidth="2" />
        <text x="930" y="416" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800">Toplam Süre: Daha Kısa ve Verimli</text>
      </FocusCard>

      <FocusCard x={160} y={504} w={960} h={124} rx={24} fill="#fffbeb" stroke="#d97706" active={evalActive}>
        <text x="640" y="540" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="800">VERİMLİLİK KURALI</text>
        <foreignObject x="190" y="550" width="900" height="66">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '20px', lineHeight: 1.3, color: '#0f172a', fontWeight: 800, textAlign: 'center' }}>
            İki aracı karşılaştırırken hangisinin daha az düzeltmeyle başarılı sonuca ulaştığına bakmalıyız.
          </div>
        </foreignObject>
      </FocusCard>
    </svg>
  );
}

/* Scene 15 — Yapay Zekâ Çıktılarına Her Zaman Güvenebilir miyiz? */
export function V2Scene15TrustAndVerify({ progress, thumbnail }: PreviewSceneProps) {
  const steps = [
    { id: 'output', label: 'Yapay zekâ çıktısı', desc: 'Üretilen metin veya görsel', icon: '🤖', x: 70, fill: '#f8fafc', stroke: '#475569', start: 0.12, end: 0.34 },
    { id: 'review', label: 'Eleştirel inceleme', desc: 'Bilgileri ve ayrıntıları kontrol et', icon: '🔍', x: 365, fill: '#fffbeb', stroke: '#d97706', start: 0.32, end: 0.56 },
    { id: 'sources', label: 'Güvenilir kaynaklar', desc: 'Bilgilerin doğruluğunu teyit et', icon: '📚', x: 660, fill: '#f0f9ff', stroke: '#0284c7', start: 0.54, end: 0.78 },
    { id: 'decision', label: 'Son değerlendirme', desc: 'Kontrol edilen sonucu kullan', icon: '✅', x: 955, fill: '#ecfdf5', stroke: '#10b981', start: 0.76, end: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Çıktılarına Her Zaman Güvenebilir miyiz?">
      <GridBg color="#059669" />
      <SceneHeader title="Yapay Zekâ Çıktılarına Her Zaman Güvenebilir miyiz?" subtitle="İlk sonucu düşünmeden kabul etme, doğrula" accent="#047857" thumbnail={thumbnail} />

      {[325, 620, 915].map((ax, idx) => (
        <g key={ax}>
          <line x1={ax} y1="296" x2={ax + 40} y2="296" stroke="#059669" strokeWidth="5" />
          <polygon points={`${ax + 36},288 ${ax + 48},296 ${ax + 36},304`} fill="#059669" />
          <text x={ax + 20} y="274" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">
            {idx === 0 ? 'İncele' : idx === 1 ? 'Doğrula' : 'Onay'}
          </text>
        </g>
      ))}

      {steps.map((s) => {
        const active = focusWeight(progress, s.start, s.end);
        return (
          <FocusCard key={s.id} x={s.x} y={172} w={255} h={248} rx={22} fill={s.fill} stroke={s.stroke} active={active}>
            <circle cx={s.x + 127} cy={244} r="40" fill="#ffffff" stroke={s.stroke} strokeWidth="2.5" />
            <text x={s.x + 127} y={258} textAnchor="middle" fontSize="38">{s.icon}</text>
            <text x={s.x + 127} y={320} textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">{s.label}</text>
            <foreignObject x={s.x + 16} y={338} width="223" height="64">
              <div style={{ fontSize: '15px', lineHeight: 1.35, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                {s.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}

      <rect x="130" y="476" width="1020" height="148" rx="24" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="3" />
      <text x="640" y="514" textAnchor="middle" fill="#b91c1c" fontSize="18" fontWeight="800">DİKKAT EDİLECEK RİSKLER</text>
      <foreignObject x="160" y="524" width="960" height="58">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '19px', lineHeight: 1.3, color: '#0f172a', fontWeight: 800, textAlign: 'center' }}>
          Gerçekte olmayan bilgiler doğruymuş gibi sunulabilir • Eğitim verilerindeki önyargılar yansıyabilir
        </div>
      </foreignObject>
      <text x="640" y="606" textAnchor="middle" fill="#7f1d1d" fontSize="17" fontWeight="700">
        Metinleri güvenilir kaynaklardan, görselleri ise istediğin ayrıntılara göre kontrol et.
      </text>
    </svg>
  );
}

/* Scene 16 — Yapay Zekâ İnsan Yaratıcılığının Yerini Alır mı? */
export function V2Scene16HumanCreativity({ progress, thumbnail }: PreviewSceneProps) {
  const humanActive = focusWeight(progress, 0.14, 0.46);
  const aiActive = focusWeight(progress, 0.44, 0.72);
  const resActive = focusWeight(progress, 0.70, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ İnsan Yaratıcılığının Yerini Alır mı?">
      <GridBg color="#7c3aed" />
      <SceneHeader title="Yapay Zekâ İnsan Yaratıcılığının Yerini Alır mı?" subtitle="Karar veren ve yöneten insandır" accent="#6d28d9" thumbnail={thumbnail} />

      <FocusCard x={80} y={180} w={340} h={310} rx={26} fill="#eff6ff" stroke="#2563eb" active={humanActive}>
        <circle cx="250" cy="264" r="46" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
        <text x="250" y="280" textAnchor="middle" fontSize="44">🧑‍🎨</text>
        <text x="250" y="348" textAnchor="middle" fill="#1e40af" fontSize="25" fontWeight="800">İnsan</text>
        <foreignObject x="106" y="366" width="288" height="106">
          <div style={{ fontSize: '17px', lineHeight: 1.4, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
            Fikir geliştirir, komutu yazar, sonucu inceler ve düzeltir.
          </div>
        </foreignObject>
      </FocusCard>

      <text x="454" y="346" textAnchor="middle" fill="#7c3aed" fontSize="44" fontWeight="900">+</text>

      <FocusCard x={488} y={180} w={320} h={310} rx={26} fill="#f5f3ff" stroke="#7c3aed" active={aiActive}>
        <circle cx="648" cy="264" r="46" fill="#ffffff" stroke="#7c3aed" strokeWidth="3" />
        <text x="648" y="280" textAnchor="middle" fontSize="44">🤖</text>
        <text x="648" y="348" textAnchor="middle" fill="#5b21b6" fontSize="25" fontWeight="800">Yapay Zekâ</text>
        <foreignObject x="514" y="366" width="268" height="106">
          <div style={{ fontSize: '17px', lineHeight: 1.4, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
            Verilen komuta göre içerik taslakları üreterek destek olur.
          </div>
        </foreignObject>
      </FocusCard>

      <text x="842" y="346" textAnchor="middle" fill="#059669" fontSize="44" fontWeight="900">=</text>

      <FocusCard x={876} y={180} w={324} h={310} rx={26} fill="#ecfdf5" stroke="#10b981" active={resActive}>
        <circle cx="1038" cy="264" r="46" fill="#ffffff" stroke="#10b981" strokeWidth="3" />
        <text x="1038" y="280" textAnchor="middle" fontSize="44">🤝</text>
        <text x="1038" y="348" textAnchor="middle" fill="#047857" fontSize="25" fontWeight="800">Ortak Çalışma</text>
        <foreignObject x="902" y="366" width="272" height="106">
          <div style={{ fontSize: '17px', lineHeight: 1.4, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
            İnsan yönlendirmesiyle geliştirilen özgün ve güvenli içerik.
          </div>
        </foreignObject>
      </FocusCard>

      <rect x="130" y="534" width="1020" height="96" rx="22" fill="#f8fafc" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3" />
      <foreignObject x="160" y="544" width="960" height="76">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '20px', lineHeight: 1.35, color: '#0f172a', fontWeight: 800, textAlign: 'center' }}>
          Yapay zekâ yaratıcı çalışmalarımızı destekler; ama düşünme ve karar verme sorumluluğu insandadır.
        </div>
      </foreignObject>
    </svg>
  );
}

/* Scene 17 — Kişisel Verileri ve Mahremiyeti Korumak */
export function V2Scene17Privacy({ progress, thumbnail }: PreviewSceneProps) {
  const cards = [
    { id: 'personal', title: 'Kişisel bilgiler', desc: 'Ad, adres ve telefon numarası gibi verileri gelişigüzel paylaşma.', icon: '🪪', x: 80, fill: '#fef2f2', stroke: '#ef4444', badge: '#b91c1c', start: 0.14, end: 0.44 },
    { id: 'photos', title: 'Kişisel fotoğraflar', desc: 'Kendine veya başkalarına ait fotoğrafları izinsiz yükleme.', icon: '📸', x: 465, fill: '#fffbeb', stroke: '#d97706', badge: '#b45309', start: 0.42, end: 0.72 },
    { id: 'privacy', title: 'Mahremiyet', desc: 'Kendinin ve başkalarının özel bilgilerine saygı göster.', icon: '🛡️', x: 850, fill: '#ecfdf5', stroke: '#10b981', badge: '#047857', start: 0.70, end: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kişisel Verileri ve Mahremiyeti Korumak">
      <GridBg color="#dc2626" />
      <SceneHeader title="Kişisel Verileri ve Mahremiyeti Korumak" subtitle="Özel bilgilerimizi ve başkalarının haklarını koruyalım" accent="#b91c1c" thumbnail={thumbnail} />

      {cards.map((c) => {
        const active = focusWeight(progress, c.start, c.end);
        return (
          <FocusCard key={c.id} x={c.x} y={170} w={350} h={390} rx={26} fill={c.fill} stroke={c.stroke} active={active}>
            <circle cx={c.x + 175} cy={266} r="54" fill="#ffffff" stroke={c.stroke} strokeWidth="3" />
            <text x={c.x + 175} y={284} textAnchor="middle" fontSize="50">{c.icon}</text>
            <text x={c.x + 175} y={366} textAnchor="middle" fill={c.badge} fontSize="25" fontWeight="800">{c.title}</text>
            <foreignObject x={c.x + 28} y={388} width="294" height="140">
              <div style={{ fontSize: '18px', lineHeight: 1.45, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                {c.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}
    </svg>
  );
}

/* Scene 18 — Telif Hakkı ve Emeğe Saygı */
export function V2Scene18Copyright({ progress, thumbnail }: PreviewSceneProps) {
  const cards = [
    { id: 'work', title: 'Başkalarının eserleri', desc: 'Bir başkasının eserini izinsiz kullanmak doğru değildir.', icon: '🎨', x: 80, fill: '#fef2f2', stroke: '#ef4444', badge: '#b91c1c', start: 0.14, end: 0.42 },
    { id: 'ai-work', title: 'Yapay zekâ çalışması', desc: 'Katkımız yokken tamamen kendi emeğimiz gibi sunmak etik değildir.', icon: '🤖', x: 465, fill: '#fffbeb', stroke: '#d97706', badge: '#b45309', start: 0.40, end: 0.72 },
    { id: 'permission', title: 'Telif ve izin kontrolü', desc: 'Pano ve raporlarda paylaşmadan önce kullanım haklarını kontrol et.', icon: '📜', x: 850, fill: '#ecfdf5', stroke: '#10b981', badge: '#047857', start: 0.70, end: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Telif Hakkı ve Emeğe Saygı">
      <GridBg color="#b45309" />
      <SceneHeader title="Telif Hakkı ve Emeğe Saygı" subtitle="Kullanım haklarına ve dürüst emeğe özen göster" accent="#b45309" thumbnail={thumbnail} />

      {cards.map((c) => {
        const active = focusWeight(progress, c.start, c.end);
        return (
          <FocusCard key={c.id} x={c.x} y={170} w={350} h={390} rx={26} fill={c.fill} stroke={c.stroke} active={active}>
            <circle cx={c.x + 175} cy={266} r="54" fill="#ffffff" stroke={c.stroke} strokeWidth="3" />
            <text x={c.x + 175} y={284} textAnchor="middle" fontSize="50">{c.icon}</text>
            <text x={c.x + 175} y={366} textAnchor="middle" fill={c.badge} fontSize="24" fontWeight="800">{c.title}</text>
            <foreignObject x={c.x + 28} y={388} width="294" height="140">
              <div style={{ fontSize: '18px', lineHeight: 1.45, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                {c.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}
    </svg>
  );
}
