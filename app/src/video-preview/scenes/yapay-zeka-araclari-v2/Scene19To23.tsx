'use client';

import React from 'react';
import { easeOutBack, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { FocusCard, focusWeight, GridBg, SceneHeader } from './shared';

/* Scene 19 — Deepfake Nedir? */
export function V2Scene19Deepfake({ progress, thumbnail }: PreviewSceneProps) {
  const cards = [
    { id: 'original', title: 'Gerçek görüntü', desc: 'Kişinin gerçek yüzü ve sesi', icon: '👤', x: 80, fill: '#f0f9ff', stroke: '#0284c7', badge: '#0369a1', start: 0.14, end: 0.40 },
    { id: 'ai', title: 'Yapay zekâ ile taklit', desc: 'Yüz veya ses özelliklerinin taklit edilmesi', icon: '🎭', x: 465, fill: '#f5f3ff', stroke: '#7c3aed', badge: '#5b21b6', start: 0.38, end: 0.68 },
    { id: 'fake', title: 'Deepfake', desc: 'Hiç söylenmemiş sözleri söylüyormuş gibi gösteren sahte içerik', icon: '⚠️', x: 850, fill: '#fef2f2', stroke: '#ef4444', badge: '#b91c1c', start: 0.66, end: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Deepfake Nedir?">
      <GridBg color="#7c3aed" />
      <SceneHeader title="Deepfake Nedir?" subtitle="Yüz ve ses taklidiyle oluşturulan sahte içerikler" accent="#6d28d9" thumbnail={thumbnail} />

      {[430, 815].map((ax) => (
        <g key={ax}>
          <line x1={ax} y1="330" x2={ax + 35} y2="330" stroke="#7c3aed" strokeWidth="5" />
          <polygon points={`${ax + 32},322 ${ax + 44},330 ${ax + 32},338`} fill="#7c3aed" />
        </g>
      ))}

      {cards.map((c) => {
        const active = focusWeight(progress, c.start, c.end);
        return (
          <FocusCard key={c.id} x={c.x} y={170} w={350} h={320} rx={26} fill={c.fill} stroke={c.stroke} active={active}>
            <circle cx={c.x + 175} cy={250} r="48" fill="#ffffff" stroke={c.stroke} strokeWidth="3" />
            <text x={c.x + 175} y={266} textAnchor="middle" fontSize="44">{c.icon}</text>
            <text x={c.x + 175} y={338} textAnchor="middle" fill={c.badge} fontSize="24" fontWeight="800">{c.title}</text>
            <foreignObject x={c.x + 24} y={358} width="302" height="110">
              <div style={{ fontSize: '17px', lineHeight: 1.4, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                {c.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}

      <rect x="110" y="532" width="1060" height="96" rx="22" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="3" />
      <foreignObject x="134" y="544" width="1012" height="72">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            fontSize: '19px',
            lineHeight: 1.35,
            color: '#991b1b',
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          İnsanlar yanıltılabilir ve kişilerin itibarları zarar görebilir → Şüpheli videoları hemen doğru kabul etme!
        </div>
      </foreignObject>
    </svg>
  );
}

/* Scene 20 — Manipülasyon ve Sahte İçerikleri Fark Etmek */
export function V2Scene20Manipulation({ progress, thumbnail }: PreviewSceneProps) {
  const clues = [
    { id: 'lips', title: 'Dudak ve ses uyumu', desc: 'Konuşma ile ses arasındaki uyumsuzluk', icon: '👄', x: 100, y: 156, fill: '#fef2f2', stroke: '#ef4444', start: 0.22, end: 0.42 },
    { id: 'eyes', title: 'Göz hareketleri', desc: 'Doğal görünmeyen göz kırpma', icon: '👀', x: 660, y: 156, fill: '#fffbeb', stroke: '#d97706', start: 0.40, end: 0.60 },
    { id: 'shadows', title: 'Yüz ve gölgeler', desc: 'Yüz çevresindeki gölge hataları', icon: '🌗', x: 100, y: 368, fill: '#f5f3ff', stroke: '#7c3aed', start: 0.58, end: 0.78 },
    { id: 'action', title: 'Güvenli davranış', desc: 'Paylaşma, doğrula ve bir yetişkine bildir', icon: '🛡️', x: 660, y: 368, fill: '#ecfdf5', stroke: '#10b981', start: 0.76, end: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Manipülasyon ve Sahte İçerikleri Fark Etmek">
      <GridBg color="#dc2626" />
      <SceneHeader title="Manipülasyon ve Sahte İçerikleri Fark Etmek" subtitle="Yanıltıcı içeriklerde dikkat edilecek ayrıntılar" accent="#b91c1c" thumbnail={thumbnail} />

      {clues.map((c) => {
        const active = focusWeight(progress, c.start, c.end);
        return (
          <FocusCard key={c.id} x={c.x} y={c.y} w={520} h={176} rx={24} fill={c.fill} stroke={c.stroke} active={active}>
            <circle cx={c.x + 80} cy={c.y + 88} r="46" fill="#ffffff" stroke={c.stroke} strokeWidth="2.5" />
            <text x={c.x + 80} y={c.y + 104} textAnchor="middle" fontSize="42">{c.icon}</text>
            <text x={c.x + 152} y={c.y + 76} fill="#0f172a" fontSize="25" fontWeight="800">{c.title}</text>
            <foreignObject x={c.x + 152} y={c.y + 92} width="340" height="66">
              <div style={{ fontSize: '18px', lineHeight: 1.38, color: '#334155', fontWeight: 600 }}>
                {c.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}

      <rect x="140" y="576" width="1000" height="64" rx="18" fill="#f8fafc" stroke="#0369a1" strokeWidth="2.5" />
      <text x="640" y="615" textAnchor="middle" fill="#0369a1" fontSize="19" fontWeight="800">
        Manipülasyon: Düşünce ve kararları etkilemek için bilgilerin yanıltıcı sunulmasıdır.
      </text>
    </svg>
  );
}

/* Scene 21 — Yapay Zekâ Kullanımında Sorumluluk */
export function V2Scene21Responsibility({ progress, thumbnail }: PreviewSceneProps) {
  const roles = [
    { id: 'company', title: 'Teknoloji şirketi', desc: 'Güvenli sistem geliştirme sorumluluğu', icon: '🏢', x: 70, fill: '#f0f9ff', stroke: '#0284c7', start: 0.16, end: 0.38 },
    { id: 'law', title: 'Yasa koyucu', desc: 'Kuralları ve sınırları belirleme', icon: '⚖️', x: 365, fill: '#f5f3ff', stroke: '#7c3aed', start: 0.34, end: 0.54 },
    { id: 'user', title: 'Kullanıcı', desc: 'Çıktıları kontrol etme ve sorumlu davranma', icon: '🧑‍💻', x: 660, fill: '#ecfdf5', stroke: '#10b981', start: 0.52, end: 0.78 },
    { id: 'affected', title: 'Mağdur', desc: 'Ortaya çıkan zarardan etkilenen kişi', icon: '🩹', x: 955, fill: '#fef2f2', stroke: '#ef4444', start: 0.76, end: 0.96 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Kullanımında Sorumluluk">
      <GridBg color="#0369a1" />
      <SceneHeader title="Yapay Zekâ Kullanımında Sorumluluk" subtitle="Yapay zekâ tek başına yasal sorumlu değildir" thumbnail={thumbnail} />

      {roles.map((r) => {
        const active = focusWeight(progress, r.start, r.end);
        return (
          <FocusCard key={r.id} x={r.x} y={168} w={255} h={280} rx={24} fill={r.fill} stroke={r.stroke} active={active}>
            <circle cx={r.x + 127} cy={246} r="44" fill="#ffffff" stroke={r.stroke} strokeWidth="2.5" />
            <text x={r.x + 127} y={262} textAnchor="middle" fontSize="42">{r.icon}</text>
            <text x={r.x + 127} y={328} textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">{r.title}</text>
            <foreignObject x={r.x + 16} y={346} width="223" height="84">
              <div style={{ fontSize: '16px', lineHeight: 1.4, color: '#334155', textAlign: 'center', fontWeight: 600 }}>
                {r.desc}
              </div>
            </foreignObject>
          </FocusCard>
        );
      })}

      <rect x="110" y="492" width="1060" height="136" rx="24" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3" />
      <text x="640" y="542" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="800">UNUTMA!</text>
      <text x="640" y="584" textAnchor="middle" fill="#0f172a" fontSize="23" fontWeight="800">
        “Bilgisayar böyle söyledi” demek, kullanıcının sorumluluğunu ortadan kaldırmaz.
      </text>
    </svg>
  );
}

/* Scene 22 — Hızlı Bir Çalışma Verimli midir? (LearningCheckScene) */
export function V2Scene22CheckEfficiency({ progress, thumbnail }: PreviewSceneProps) {
  const ans1 = easeOutBack(segment(progress, 0.48, 0.64));
  const ans2 = easeOutBack(segment(progress, 0.62, 0.78));
  const ans3 = easeOutBack(segment(progress, 0.76, 0.94));
  const thinkingPct = Math.min(1, segment(progress, 0.22, 0.48));

  const answers = [
    { text: 'Hayır, hız tek başına yeterli değildir.', tag: 'SONUÇ', icon: '✕', fill: '#fef2f2', stroke: '#ef4444', anim: ans1, x: 80 },
    { text: 'Bilimsel hatalar ve yanlış bilgiler kontrol edilmelidir.', tag: 'DOĞRULUK', icon: '🔍', fill: '#fffbeb', stroke: '#d97706', anim: ans2, x: 465 },
    { text: 'Düzeltme süresi de verimlilik değerlendirmesine katılmalıdır.', tag: 'VERİMLİLİK', icon: '⏱️', fill: '#ecfdf5', stroke: '#10b981', anim: ans3, x: 850 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Hızlı Bir Çalışma Verimli midir?">
      <GridBg color="#d97706" />
      <SceneHeader title="Hızlı Bir Çalışma Verimli midir?" subtitle="10 saniyede hazırlanan ama hatalı fen ödevi" accent="#b45309" thumbnail={thumbnail} />

      <rect x="100" y="138" width="1080" height="164" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
      <rect x="138" y="162" width="190" height="32" rx="16" fill="#d97706" />
      <text x="233" y="184" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">ÖRNEK OLAY</text>
      <foreignObject x="138" y="206" width="1004" height="82">
        <div style={{ fontSize: '24px', lineHeight: 1.35, color: '#0f172a', fontWeight: 800 }}>
          Bir yapay zekâ aracının ödevi on saniyede hazırlaması, kesinlikle verimli çalıştığını gösterir mi?
        </div>
      </foreignObject>

      <rect x="138" y="324" width="1004" height="12" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
      <rect x="138" y="324" width={1004 * thinkingPct} height="12" rx="6" fill="#d97706" />
      <text x="640" y="366" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="700">
        {progress < 0.48 ? '💭 Düşün: Metinde bilimsel hatalar varsa ne olur?' : '✓ Değerlendirme:'}
      </text>

      {answers.map((a) => (
        <g key={a.tag} transform={`translate(${a.x}, ${398 + (1 - a.anim) * 24})`} opacity={a.anim > 0.04 ? 1 : 0}>
          <rect width="350" height="236" rx="24" fill={a.fill} fillOpacity="0.96" stroke={a.stroke} strokeWidth="3.5" />
          <circle cx="175" cy="70" r="36" fill="#ffffff" stroke={a.stroke} strokeWidth="2.5" />
          <text x="175" y="83" textAnchor="middle" fontSize="34" fill={a.stroke} fontWeight="800">{a.icon}</text>
          <text x="175" y="132" textAnchor="middle" fill={a.stroke} fontSize="14" fontWeight="800">{a.tag}</text>
          <foreignObject x="24" y="146" width="302" height="76">
            <div style={{ fontSize: '18px', lineHeight: 1.38, color: '#0f172a', textAlign: 'center', fontWeight: 800 }}>
              {a.text}
            </div>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}

/* Scene 23 — Yapay Zekâ Araçlarını Bilinçli Kullanmak (SummaryRecapScene) */
export function V2Scene23SummaryRecap({ progress, thumbnail }: PreviewSceneProps) {
  const summaries = [
    { text: 'Yapay zekâ araçları belirli görevler için geliştirilir.', fill: '#f0f9ff', stroke: '#0284c7', start: 0.06, end: 0.20 },
    { text: 'Araç seçimi ihtiyaca göre yapılır.', fill: '#ecfdf5', stroke: '#10b981', start: 0.18, end: 0.32 },
    { text: 'Açık komutlar daha uygun sonuçlar sağlar.', fill: '#f5f3ff', stroke: '#7c3aed', start: 0.30, end: 0.44 },
    { text: 'Çıktılar doğruluk ve verimlilik açısından denetlenir.', fill: '#fffbeb', stroke: '#d97706', start: 0.42, end: 0.58 },
    { text: 'Kişisel veriler ve telif hakları korunur.', fill: '#fef2f2', stroke: '#ef4444', start: 0.56, end: 0.72 },
    { text: 'Deepfake ve manipülasyon içeriklerine karşı dikkatli olunur.', fill: '#fdf2f8', stroke: '#db2777', start: 0.70, end: 0.85 },
    { text: 'Yapay zekâ kullanımında insan sorumluluğu devam eder.', fill: '#eff6ff', stroke: '#2563eb', start: 0.83, end: 1.0 },
  ];

  const items = summaries.map((s, idx) => {
    const isLast = idx === 6;
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = isLast ? 240 : col === 0 ? 80 : 660;
    const y = 136 + row * 116;
    const w = isLast ? 800 : 540;
    const active = focusWeight(progress, s.start, s.end);
    return { ...s, idx, x, y, w, active };
  });

  const sorted = [...items].sort((a, b) => a.active - b.active);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Araçlarını Bilinçli Kullanmak">
      <GridBg color="#059669" />
      <SceneHeader title="Yapay Zekâ Araçlarını Bilinçli Kullanmak" subtitle="Bugün öğrendiğimiz 7 temel ilke" accent="#047857" thumbnail={thumbnail} />

      {sorted.map((s) => (
        <FocusCard key={s.idx} x={s.x} y={s.y} w={s.w} h={94} rx={20} fill={s.fill} stroke={s.stroke} active={s.active}>
          <circle cx={s.x + 48} cy={s.y + 47} r="24" fill={s.stroke} />
          <text x={s.x + 48} y={s.y + 55} textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">
            {s.idx + 1}
          </text>
          <text x={s.x + 90} y={s.y + 54} fill="#0f172a" fontSize="19" fontWeight="800">
            {s.text}
          </text>
        </FocusCard>
      ))}

      <rect x="200" y="576" width="880" height="54" rx="20" fill="#ecfdf5" fillOpacity="0.96" stroke="#059669" strokeWidth="3" />
      <text x="640" y="610" textAnchor="middle" fill="#047857" fontSize="21" fontWeight="800">
        🌟 Yapay zekâyı doğru ve güvenli kullanan kişi bilinçli kullanıcıdır!
      </text>
    </svg>
  );
}
