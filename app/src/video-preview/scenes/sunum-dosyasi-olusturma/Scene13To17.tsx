'use client';

import React from 'react';
import { cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BottomNote, SD_COLORS, SlideHeader, SlideStageBg, StudentCharacter } from './shared';

/** SAHNE 13 – Hazırladığımız Sunum Başarılı mı? */
export function Scene13Evaluation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const criteria = [
    { label: 'İçerik konuya uygun mu?', checked: true },
    { label: 'Görsel ve metin dengesi iyi mi?', checked: true },
    { label: 'Tema tutarlı mı?', checked: true },
    { label: 'Anlatılmak istenen mesaj açık mı?', checked: true },
    { label: 'Animasyonlar ölçülü mü?', checked: false },
    { label: 'Kaynakça eklenmiş mi?', checked: true },
    { label: 'Yazılar okunaklı mı?', checked: true },
    { label: 'Türkçe karakterler doğru mu?', checked: true },
    { label: 'Yazım denetimi yapıldı mı?', checked: true },
    { label: 'Görseller orantılı mı?', checked: true },
    { label: 'Dosya formatı amaca uygun mu?', checked: true },
  ];

  const allShown = hasReachedCue(props, 'kalitesini anlamamıza', 0.85);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sunum değerlendirme ölçütleri">
      <SlideStageBg accent={SD_COLORS.teal} />
      <SlideHeader
        title="Hazırladığımız Sunum Başarılı mı?"
        subtitle="Sunum bittiğinde belirli ölçütlere göre gözden geçirilir"
        thumbnail={thumbnail}
        accent={SD_COLORS.teal}
      />

      {/* Left: Mini deck preview */}
      <g transform="translate(88, 132)">
        <rect width="380" height="470" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.teal} strokeWidth="3" />
        <text x="190" y="42" textAnchor="middle" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
          Çevre Bilinci Sunumu
        </text>
        <rect x="28" y="64" width="324" height="196" rx="14" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="2.5" />
        <rect x="52" y="92" width="180" height="22" rx="8" fill={SD_COLORS.sky} />
        <text x="52" y="142" fill={SD_COLORS.text} fontSize="16" fontWeight="700">
          • Temiz hava ve su
        </text>
        <text x="52" y="172" fill={SD_COLORS.text} fontSize="16" fontWeight="700">
          • Geri dönüşüm alışkanlığı
        </text>
        <circle cx="294" cy="186" r="34" fill="#10B981" fillOpacity="0.25" stroke="#059669" strokeWidth="2.5" />
        <text x="294" y="192" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">
          Orantılı
        </text>

        <rect x="28" y="286" width="324" height="150" rx="16" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2" />
        <text x="190" y="324" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="17" fontWeight="800">
          Değerlendirme Mantığı
        </text>
        <text x="190" y="356" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="600">
          Eksik gördüğün ölçüt varsa
        </text>
        <text x="190" y="382" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="600">
          sunuma geri dönüp iyileştir.
        </text>
      </g>

      {/* Right: Criteria checklist grid */}
      <g transform="translate(504, 132)">
        <rect width="688" height="470" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
        <text x="28" y="42" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
          Değerlendirme Ölçütleri Tablosu
        </text>

        {criteria.map((c, idx) => {
          const col = idx < 6 ? 0 : 1;
          const row = idx < 6 ? idx : idx - 6;
          return (
            <g key={c.label} transform={`translate(${24 + col * 328}, ${64 + row * 64})`}>
              <rect
                width="312"
                height="50"
                rx="12"
                fill={c.checked ? SD_COLORS.tealSoft : SD_COLORS.amberSoft}
                stroke={c.checked ? SD_COLORS.teal : SD_COLORS.amber}
                strokeWidth="1.8"
              />
              <circle cx="26" cy="25" r="12" fill={c.checked ? SD_COLORS.teal : SD_COLORS.amber} />
              <text x="26" y="30" textAnchor="middle" fill={SD_COLORS.white} fontSize="14" fontWeight="900">
                {c.checked ? '✓' : '!'}
              </text>
              <text x="48" y="30" fill={SD_COLORS.text} fontSize="14.5" fontWeight="700">
                {c.label}
              </text>
            </g>
          );
        })}

        {allShown && (
          <text x="500" y="432" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="15" fontWeight="800">
            Örnek inceleme tamamlandı ✓
          </text>
        )}
      </g>

      <BottomNote text="İyi bir sunumu değerlendirmek için içerik, tasarım, okunabilirlik ve etik birlikte kontrol edilir." accent={SD_COLORS.teal} appear={1} />
    </svg>
  );
}

/** SAHNE 14 – Yapıcı Geri Bildirim */
export function Scene14ConstructiveFeedback(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const goodMode = hasReachedCue(props, 'Önce başarılı yönlerini', 0.42);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapıcı geri bildirim">
      <SlideStageBg accent={SD_COLORS.green} />
      <SlideHeader
        title="Yapıcı Geri Bildirim"
        subtitle="Önce başarılı yönleri belirt, sonra geliştirebileceği noktayı nazikçe öner"
        thumbnail={thumbnail}
        accent={SD_COLORS.green}
      />

      {/* Left card: Negative feedback */}
      <g transform="translate(88, 136)">
        <rect width="530" height="456" rx="24" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect x="24" y="22" width="190" height="36" rx="18" fill={SD_COLORS.red} />
        <text x="119" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          ✕ KIRICI YORUM
        </text>

        <rect x="44" y="88" width="442" height="92" rx="20" fill="#FFFFFF" stroke={SD_COLORS.red} strokeWidth="2.5" />
        <text x="265" y="142" textAnchor="middle" fill={SD_COLORS.red} fontSize="22" fontWeight="800">
          “Sunumun çok kötü olmuş.”
        </text>

        <StudentCharacter x={180} y={292} scale={0.9} shirtColor="#64748B" mood="focused" />
        <StudentCharacter x={356} y={292} scale={0.9} shirtColor="#DC2626" hairColor="#3F2718" mood="sad" />

        <text x="265" y="424" textAnchor="middle" fill={SD_COLORS.red} fontSize="17" fontWeight="800">
          Çözüm sunmaz ve arkadaşımızın moralini bozar
        </text>
      </g>

      {/* Right card: Constructive feedback */}
      <g transform="translate(662, 136)">
        <rect width="530" height="456" rx="24" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect x="24" y="22" width="230" height="36" rx="18" fill={SD_COLORS.green} />
        <text x="139" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          ✓ YAPICI GERİ BİLDİRİM
        </text>

        <rect x="44" y="88" width="442" height="114" rx="20" fill="#FFFFFF" stroke={SD_COLORS.green} strokeWidth="2.5" />
        <foreignObject x="62" y="102" width="406" height="86">
          <div style={{ color: SD_COLORS.text, fontSize: '18.5px', fontWeight: 700, lineHeight: 1.4, textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
            “Renk seçimin çok güzel olmuş. Yazıları biraz büyütürsen sunumun daha kolay okunabilir.”
          </div>
        </foreignObject>

        <StudentCharacter x={180} y={292} scale={0.9} shirtColor="#0D9488" mood="happy" />
        <StudentCharacter x={356} y={292} scale={0.9} shirtColor="#2563EB" hairColor="#3F2718" mood="happy" />

        <text x="265" y="424" textAnchor="middle" fill={SD_COLORS.green} fontSize="17" fontWeight="800">
          {goodMode ? 'Hevesini kırmadan gelişmesine yardımcı olur!' : 'Başarılı yön + nazik geliştirme önerisi'}
        </text>
      </g>

      <BottomNote text="Yapıcı geri bildirim = Güçlü yönü söyle + nazikçe geliştirme önerisi ver" accent={SD_COLORS.green} appear={1} />
    </svg>
  );
}

/** SAHNE 15 – Büyük Görev: Bir Sunum Hazırlayalım! */
export function Scene15BigMission(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const steps = [
    '1. Konu ve hedef kitle',
    '2. İçerik taslağı',
    '3. Beş temel bölüm',
    '4. Uyumlu tema',
    '5. Okunaklı başlık ve metin',
    '6. Orantılı görseller',
    '7. Sade animasyonlar',
    '8. Kaynakça ekleme',
    '9. Sunumu değerlendirme',
    '10. Kaydet ve yedekle',
  ];

  const { stage } = cueStage(props, [
    { phrase: 'İçerik taslağımızı', fallbackProgress: 0.16 },
    { phrase: 'Uyumlu bir tema', fallbackProgress: 0.38 },
    { phrase: 'Görsellerimizi doğru', fallbackProgress: 0.56 },
    { phrase: 'Kaynaklarımızı belirtir', fallbackProgress: 0.78 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="10 adımda sunum hazırlama">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Büyük Görev: Bir Sunum Hazırlayalım!"
        subtitle="10 adımda boş bir çalışma alanından eksiksiz sunum dosyasına"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      {/* Left: 10-step checklist */}
      <g transform="translate(88, 126)">
        <rect width="580" height="480" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="3" />
        {steps.map((s, idx) => {
          const col = idx < 5 ? 0 : 1;
          const row = idx < 5 ? idx : idx - 5;
          return (
            <g key={s} transform={`translate(${24 + col * 276}, ${34 + row * 84})`}>
              <rect width="256" height="64" rx="14" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2" />
              <text x="16" y="38" fill={SD_COLORS.text} fontSize="16" fontWeight="800">
                {s}
              </text>
            </g>
          );
        })}
      </g>

      {/* Right: Live evolving product preview */}
      <g transform="translate(704, 126)">
        <rect width="488" height="480" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.teal} strokeWidth="3" />
        <text x="244" y="42" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="20" fontWeight="800">
          Oluşan Dijital Ürün
        </text>

        <g transform="translate(36, 68)">
          <rect width="416" height="260" rx="16" fill={stage >= 2 ? SD_COLORS.skySoft : '#F1F5F9'} stroke={SD_COLORS.sky} strokeWidth="2.5" />
          <rect x="26" y="26" width="240" height="28" rx="8" fill={stage >= 2 ? SD_COLORS.sky : SD_COLORS.border} />
          <text x="146" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
            Temiz Bir Çevre İçin
          </text>
          <text x="28" y="96" fill={SD_COLORS.text} fontSize="17" fontWeight="700">
            • 5 Bölüm hazır
          </text>
          <text x="28" y="130" fill={SD_COLORS.text} fontSize="17" fontWeight="700">
            • Tema ve kontrast uyumlu
          </text>
          <text x="28" y="164" fill={SD_COLORS.text} fontSize="17" fontWeight="700">
            • Kaynakça ve ölçüt kontrolü
          </text>

          {/* Proportional image */}
          <circle cx="332" cy="148" r="46" fill="#10B981" fillOpacity="0.24" stroke="#059669" strokeWidth="3" />
          <text x="332" y="154" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800">
            1:1 Oran
          </text>
        </g>

        <rect x="36" y="354" width="416" height="92" rx="16" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2" />
        <text x="244" y="392" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="800">
          {stage >= 4 ? '✓ Kaydedildi ve Yedeklendi!' : 'Cevre_Bilinci_Sunumu.pptx'}
        </text>
        <text x="244" y="424" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="600">
          Planla → Tasarla → Düzenle → Değerlendir
        </text>
      </g>

      <BottomNote text="İşte başarılı bir sunum dosyası adım adım böyle hazırlanır!" accent={SD_COLORS.blue} appear={1} />
    </svg>
  );
}

interface QuizItem {
  num: string;
  question: string;
  options: [string, string, string];
  correctIdx: number;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    num: 'SORU 1',
    question: 'Sunum hazırlamadan önce aşağıdakilerden hangisi belirlenmelidir?',
    options: ['A) Yalnızca arka plan rengi', 'B) Konu, amaç ve hedef kitle', 'C) Dosyanın boyutu'],
    correctIdx: 1,
    explanation: 'Sunumun içeriği ve anlatım biçimi hedef kitleye ve amaca göre belirlenir.',
  },
  {
    num: 'SORU 2',
    question: 'Bir slayttan diğerine geçerken oluşan harekete ne denir?',
    options: ['A) Animasyon', 'B) Geçiş', 'C) Kaynakça'],
    correctIdx: 1,
    explanation: 'Geçiş slaytlar arasında, animasyon ise slayt içindeki nesnelerde gerçekleşir.',
  },
  {
    num: 'SORU 3',
    question: 'Bir fotoğrafı oranlarını bozmadan büyütmek için nereden tutmalıyız?',
    options: ['A) Yan kenarından', 'B) Üst kenarından', 'C) Köşe tutamacından'],
    correctIdx: 2,
    explanation: 'Köşe tutamaçları görselin en-boy oranının korunmasına yardımcı olur.',
  },
  {
    num: 'SORU 4',
    question: 'Görünümün bozulmadan açılması için hangi formatı tercih edebiliriz?',
    options: ['A) PDF', 'B) PPTX', 'C) ODP'],
    correctIdx: 0,
    explanation: 'PDF sabit belge görünümünü korur ve yazdırmak için uygundur. Animasyonlar PDF’de çalışmaz.',
  },
  {
    num: 'SORU 5',
    question: 'Bir arkadaşımızın sunumunu değerlendirirken nasıl davranmalıyız?',
    options: [
      'A) Yalnızca hatalarını söylemeliyiz',
      'B) Önce başarılı yönlerini belirtip geliştirme önerisi sunmalıyız',
      'C) Hiçbir yorum yapmamalıyız',
    ],
    correctIdx: 1,
    explanation: 'Yapıcı geri bildirim, güçlü yönleri belirterek eksikleri kırmadan ifade etmektir.',
  },
];

/** SAHNE 16 – Öğrendiklerimizi Kontrol Edelim (5 sequential quiz items with pause) */
export function Scene16Quiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'İkinci soru', fallbackProgress: 0.22 },
    { phrase: 'Üçüncü soru', fallbackProgress: 0.42 },
    { phrase: 'Dördüncü soru', fallbackProgress: 0.62 },
    { phrase: 'Beşinci soru', fallbackProgress: 0.82 },
  ]);

  const answerRevealed = [
    hasReachedCue(props, 'Doğru cevap B', 0.14, 1),
    hasReachedCue(props, 'Doğru cevap B', 0.34, 2),
    hasReachedCue(props, 'Doğru cevap C', 0.54, 1),
    hasReachedCue(props, 'Doğru cevap A', 0.74, 1),
    hasReachedCue(props, 'Doğru cevap B', 0.94, 3),
  ];

  const q = QUIZ_ITEMS[Math.min(stage, QUIZ_ITEMS.length - 1)];
  const showAnswer = answerRevealed[Math.min(stage, QUIZ_ITEMS.length - 1)];
  const revealT = easeOutCubic(showAnswer ? 1 : 0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Değerlendirme soruları">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Öğrendiklerimizi Kontrol Edelim"
        subtitle="Soruyu oku, düşün ve doğru seçeneği bul"
        thumbnail={thumbnail}
        accent={SD_COLORS.sky}
      />

      {/* Active question card */}
      <g transform="translate(150, 128)">
        <rect width="980" height="476" rx="26" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="3" />

        {/* Question badge */}
        <rect x="34" y="28" width="136" height="38" rx="19" fill={SD_COLORS.sky} />
        <text x="102" y="53" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="900">
          {q.num}
        </text>
        <text x="944" y="53" textAnchor="end" fill={SD_COLORS.textMuted} fontSize="16" fontWeight="800">
          {stage + 1} / {QUIZ_ITEMS.length}
        </text>

        {/* Question prompt */}
        <foreignObject x="34" y="84" width="912" height="84">
          <div style={{ color: SD_COLORS.text, fontSize: '27px', fontWeight: 800, lineHeight: 1.3, fontFamily: 'system-ui, sans-serif' }}>
            {q.question}
          </div>
        </foreignObject>

        {/* Options */}
        <g transform="translate(34, 178)">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctIdx;
            const highlighted = showAnswer && isCorrect;
            return (
              <g key={opt} transform={`translate(0, ${idx * 68})`}>
                <rect
                  width="912"
                  height="54"
                  rx="14"
                  fill={highlighted ? SD_COLORS.greenSoft : '#F8FAFC'}
                  stroke={highlighted ? SD_COLORS.green : SD_COLORS.border}
                  strokeWidth={highlighted ? 3 : 2}
                />
                <text x="24" y="34" fill={highlighted ? SD_COLORS.tealDark : SD_COLORS.text} fontSize="20" fontWeight="700">
                  {highlighted ? `✓ ${opt}` : opt}
                </text>
              </g>
            );
          })}
        </g>

        {/* Explanation card (hidden until answer reveal cue) */}
        <g transform="translate(34, 392)" opacity={revealT}>
          {showAnswer ? (
            <g>
              <rect width="912" height="62" rx="14" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2" />
              <text x="24" y="38" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="700">
                Açıklama: {q.explanation}
              </text>
            </g>
          ) : (
            <g>
              <rect width="912" height="58" rx="14" fill={SD_COLORS.amberSoft} stroke={SD_COLORS.amber} strokeWidth="2" strokeDasharray="6 4" />
              <text x="456" y="36" textAnchor="middle" fill={SD_COLORS.amber} fontSize="19" fontWeight="800">
                Düşünme zamanı… Sence doğru cevap hangisi?
              </text>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}

/** SAHNE 17 – Kapanış ve Ana Mesaj */
export function Scene17Closing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const quoteCue = hasReachedCue(props, 'Planla', 0.62);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kapanış ve ana mesaj">
      <SlideStageBg accent={SD_COLORS.sky} />

      {/* Clean classroom floor */}
      <rect x="0" y="545" width="1280" height="175" fill="#C7D6EA" />
      <line x1="0" y1="545" x2="1280" y2="545" stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />

      {/* Clean smartboard */}
      <g transform="translate(210, 78)">
        <rect width="860" height="390" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="6" />
        <rect x="36" y="32" width="788" height="326" rx="16" fill={SD_COLORS.skySoft} />
        <text x="430" y="96" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="34" fontWeight="900">
          Temiz Bir Çevre İçin
        </text>
        <line x1="200" y1="120" x2="660" y2="120" stroke={SD_COLORS.sky} strokeWidth="3" />

        {/* Single visual focus + concise message */}
        <g transform="translate(120, 152)">
          <circle cx="96" cy="84" r="64" fill="#10B981" fillOpacity="0.22" stroke="#059669" strokeWidth="3.5" />
          <text x="96" y="92" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="900">
            Sade
          </text>
        </g>
        <g transform="translate(340, 152)">
          <text x="0" y="42" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
            ✓ Doğru bilgi
          </text>
          <text x="0" y="90" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
            ✓ Anlaşılır tasarım
          </text>
          <text x="0" y="138" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
            ✓ Ölçülü hareket
          </text>
        </g>
      </g>

      {/* Happy presenter & attentive students */}
      <StudentCharacter x={135} y={456} scale={0.95} shirtColor="#0284C7" mood="happy" pointing />
      <StudentCharacter x={1095} y={495} scale={0.72} shirtColor="#0D9488" hairColor="#3F2718" mood="happy" />
      <StudentCharacter x={1195} y={505} scale={0.68} shirtColor="#2563EB" hairColor="#1E293B" mood="happy" />

      {/* Main takeaway quote banner */}
      {!thumbnail && (
        <g transform="translate(640, 560)">
          <rect x="-490" y="-56" width="980" height="112" rx="26" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="3.5" />
          <text y="-8" textAnchor="middle" fill={SD_COLORS.text} fontSize="25" fontWeight="800">
            “İyi bir sunum, çok şey göstermek değil;
          </text>
          <text y="28" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="25" fontWeight="900">
            {quoteCue ? 'doğru bilgiyi anlaşılır biçimde anlatmaktır.”' : 'doğru bilgiyi sade ve anlaşılır biçimde anlatmaktır.”'}
          </text>
        </g>
      )}
    </svg>
  );
}
