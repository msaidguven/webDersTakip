'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BottomNote, MouseCursor, SD_COLORS, SlideHeader, SlideStageBg, StudentCharacter } from './shared';

/** SAHNE 1 – Bir Sunum Neden Başarısız Olur? */
export function Scene01Problem(props: PreviewSceneProps) {
  const { thumbnail, sceneTime } = props;
  const askCue = hasReachedCue(props, 'anlayabiliyor musun', 0.56);
  const secretCue = hasReachedCue(props, 'bir sırrı var', 0.8);
  const zoomT = easeInOutCubic(cueProgress(props, 'anlayabiliyor musun', 0.52, 0.72, 1.0));
  const jitter = askCue ? 0 : Math.sin(sceneTime * 4.5);
  const jitter2 = askCue ? 0 : Math.cos(sceneTime * 3.8);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Karmaşık sunum problemi">
      <SlideStageBg accent={SD_COLORS.amber} />

      {/* Classroom floor & wall line */}
      <rect x="0" y="545" width="1280" height="175" fill="#C7D6EA" />
      <line x1="0" y1="545" x2="1280" y2="545" stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />

      {/* Smartboard with camera zoom on question */}
      <g
        transform={`translate(640, 315) scale(${lerp(1, 1.12, zoomT)}) translate(-640, -315)`}
      >
        {/* Board frame */}
        <rect x="210" y="78" width="860" height="420" rx="22" fill="#FFFFFF" stroke="#334155" strokeWidth="10" />
        <rect x="224" y="92" width="832" height="392" rx="14" fill="#FEF9C3" />

        {/* Chaotic slide elements */}
        <g transform={`translate(${jitter * 8}, ${jitter2 * 5})`}>
          <rect x="255" y="118" width="290" height="62" rx="10" fill="#F97316" transform="rotate(-6 400 149)" />
          <text x="400" y="157" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" transform="rotate(-6 400 149)">
            ÇEVRE KİRLİLİĞİ!!
          </text>
        </g>

        <g transform={`translate(${-jitter2 * 9}, ${jitter * 6})`}>
          <rect x="650" y="128" width="330" height="72" rx="12" fill="#EC4899" transform="rotate(5 815 164)" />
          <text x="815" y="158" textAnchor="middle" fill="#FEF08A" fontSize="14" fontWeight="800" transform="rotate(5 815 164)">
            Çok küçük ve okunması çok zor uzun açıklama
          </text>
          <text x="815" y="178" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" transform="rotate(5 815 164)">
            satırlarca metin üst üste binmiş durumda...
          </text>
        </g>

        {/* Overlapping chaotic images */}
        <g transform={`translate(${jitter * 6}, ${-jitter * 6})`}>
          <rect x="300" y="220" width="250" height="175" rx="12" fill="#22D3EE" stroke="#DC2626" strokeWidth="4" transform="rotate(4 425 307)" />
          <circle cx="380" cy="285" r="36" fill="#FACC15" />
          <rect x="460" y="250" width="240" height="165" rx="12" fill="#A855F7" fillOpacity="0.86" stroke="#16A34A" strokeWidth="4" transform="rotate(-5 580 332)" />
          <polygon points="520,380 580,275 640,380" fill="#4ADE80" />
          <rect x="680" y="235" width="260" height="170" rx="12" fill="#EF4444" fillOpacity="0.85" stroke="#2563EB" strokeWidth="4" transform="rotate(7 810 320)" />
          <text x="810" y="325" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" transform="rotate(7 810 320)">
            EFEKT! EFEKT!
          </text>
        </g>

        {/* Tiny illegible footer */}
        <text x="640" y="458" textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="600">
          Çöp atmayalım, geri dönüşüm yapalım, suları kirletmeyelim, havayı koruyalım, ağaç dikelim...
        </text>

        {/* Presenter + Audience */}
        {!askCue && (
          <g>
            <rect x="200" y="498" width="880" height="16" rx="8" fill="#64748B" />
          </g>
        )}
      </g>

      {/* Presenter student on left */}
      <StudentCharacter x={135} y={456} scale={0.95} shirtColor="#2563EB" mood={askCue ? 'confused' : 'focused'} pointing={!askCue} />

      {/* Audience students at desks */}
      <StudentCharacter x={1095} y={495} scale={0.72} shirtColor="#0D9488" hairColor="#3F2718" mood="confused" />
      <StudentCharacter x={1195} y={505} scale={0.68} shirtColor="#EA580C" hairColor="#1E293B" mood="confused" />

      {/* Pause Question Card */}
      {askCue && !thumbnail && (
        <g transform="translate(640, 315)">
          <rect x="-410" y="-88" width="820" height="176" rx="26" fill={SD_COLORS.panel} stroke={SD_COLORS.amber} strokeWidth="4" />
          <rect x="-140" y="-110" width="280" height="38" rx="19" fill={SD_COLORS.amber} />
          <text y="-85" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
            DÜŞÜNME SORUSU
          </text>
          <text y="-16" textAnchor="middle" fill={SD_COLORS.text} fontSize="29" fontWeight="800">
            Bir sunumu güzel yapan şey
          </text>
          <text y="24" textAnchor="middle" fill={SD_COLORS.text} fontSize="29" fontWeight="800">
            gerçekten çok fazla görsel ve efekt midir?
          </text>
          {secretCue && (
            <text y="64" textAnchor="middle" fill={SD_COLORS.sky} fontSize="19" fontWeight="700">
              İyi bir sunumun sırrını birlikte keşfedelim →
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

/** SAHNE 2 – Sunum ve Sunum Dosyası Aynı Şey mi? */
export function Scene02PresentationVsFile(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fileCue = cueProgress(props, 'Sunum dosyası ise', 0.4, 0.6, 0.9);
  const joinCue = cueProgress(props, 'ifade eder', 0.78, 0.95, 0.8);
  const clickT = easeOutCubic(fileCue);
  const linkT = easeOutCubic(joinCue);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sunum ve sunum dosyası farkı">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Sunum ve Sunum Dosyası Aynı Şey mi?"
        subtitle="Biri anlatım sürecidir, diğeri bilgisayardaki dijital dosyadır"
        thumbnail={thumbnail}
        accent={SD_COLORS.sky}
      />

      {/* Left card: Live Presentation */}
      <g transform="translate(88, 132)">
        <rect width="510" height="470" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="3" />
        <rect x="24" y="22" width="180" height="36" rx="18" fill={SD_COLORS.sky} />
        <text x="114" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
          SUNUM
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
          Anlatımın bütünü
        </text>
        <text x="24" y="120" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
          Konuşma + slaytlar + görseller + izleyici etkileşimi
        </text>

        {/* Mini board */}
        <rect x="200" y="155" width="276" height="175" rx="14" fill={SD_COLORS.skySoft} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
        <rect x="222" y="180" width="150" height="16" rx="8" fill={SD_COLORS.sky} />
        <rect x="222" y="210" width="220" height="10" rx="5" fill={SD_COLORS.border} />
        <rect x="222" y="232" width="190" height="10" rx="5" fill={SD_COLORS.border} />
        <circle cx="428" cy="285" r="24" fill="#10B981" fillOpacity="0.25" stroke="#059669" strokeWidth="2.5" />

        {/* Speech waves */}
        <path d="M168,215 Q184,228 168,242" fill="none" stroke={SD_COLORS.sky} strokeWidth="3" strokeLinecap="round" />
        <path d="M178,204 Q202,228 178,252" fill="none" stroke={SD_COLORS.sky} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

        {/* Presenter */}
        <StudentCharacter x={112} y={292} scale={0.92} shirtColor={SD_COLORS.sky} mood="happy" pointing />

        <rect x="24" y="395" width="462" height="50" rx="14" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="1.5" />
        <text x="255" y="427" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="18" fontWeight="800">
          Canlı anlatım süreci
        </text>
      </g>

      {/* Right card: Presentation File */}
      <g transform="translate(682, 132)">
        <rect width="510" height="470" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.teal} strokeWidth="3" />
        <rect x="24" y="22" width="220" height="36" rx="18" fill={SD_COLORS.teal} />
        <text x="134" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
          SUNUM DOSYASI
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
          Bilgisayarda kayıtlı slaytlar
        </text>
        <text x="24" y="120" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
          Düzenlenebilir, saklanabilir ve paylaşılabilir dijital dosya
        </text>

        {/* Computer monitor frame */}
        <rect x="85" y="155" width="340" height="196" rx="16" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
        <rect x="101" y="171" width="308" height="164" rx="8" fill={SD_COLORS.panel} />
        <rect x="220" y="351" width="70" height="16" fill="#64748B" />
        <rect x="180" y="365" width="150" height="10" rx="5" fill="#475569" />

        {/* File icon turning into slides */}
        <g transform="translate(152, 210)">
          <rect x="0" y="0" width="74" height="88" rx="10" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2.5" />
          <polygon points="50,0 74,24 50,24" fill={SD_COLORS.teal} />
          <text x="37" y="60" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="15" fontWeight="900">
            .PPTX
          </text>
        </g>

        {/* Opened slide thumbnails */}
        <g transform={`translate(${248 + (1 - clickT) * 16}, 196)`} opacity={0.35 + clickT * 0.65}>
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(0, ${idx * 42})`}>
              <rect width="136" height="34" rx="6" fill={idx === 0 ? SD_COLORS.tealSoft : '#F1F5F9'} stroke={SD_COLORS.teal} strokeWidth="1.8" />
              <rect x="10" y="9" width="60" height="6" rx="3" fill={SD_COLORS.teal} />
              <rect x="10" y="20" width="96" height="5" rx="2.5" fill={SD_COLORS.border} />
            </g>
          ))}
        </g>

        <MouseCursor x={lerp(205, 192, clickT)} y={lerp(305, 258, clickT)} clicking={clickT > 0.25 && clickT < 0.7} />

        <rect x="24" y="395" width="462" height="50" rx="14" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="1.5" />
        <text x="255" y="427" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="800">
          Kaydedilmiş dijital çalışma
        </text>
      </g>

      {/* Connector between concepts */}
      <g transform="translate(640, 365)">
        <line x1="-42" y1="0" x2="42" y2="0" stroke={SD_COLORS.borderStrong} strokeWidth="4" strokeDasharray="6 6" />
        <circle r="24" fill={SD_COLORS.panel} stroke={linkT > 0.2 ? SD_COLORS.blue : SD_COLORS.borderStrong} strokeWidth="3" />
        <text y="7" textAnchor="middle" fill={SD_COLORS.text} fontSize="22" fontWeight="900">
          ≠
        </text>
      </g>

      <BottomNote text="Sunum bir anlatım sürecidir; sunum dosyası bu anlatımın bilgisayardaki dijital hâlidir." accent={SD_COLORS.teal} appear={linkT > 0.05 ? 1 : 0} />
    </svg>
  );
}

/** SAHNE 3 – Sunuma Başlamadan Önce Plan Yap! */
export function Scene03PlanFirst(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'hangi konuyu', fallbackProgress: 0.2 },
    { phrase: 'beşinci sınıf arkadaşlarına', fallbackProgress: 0.45 },
    { phrase: 'kâğıda not ederek', fallbackProgress: 0.72 },
  ]);

  const cards = [
    { num: '1', q: 'Ne anlatacağım?', a: 'Konu: Çevre Bilinci', color: SD_COLORS.sky, bg: SD_COLORS.skySoft },
    { num: '2', q: 'Kime anlatacağım?', a: 'Hedef kitle: 5. Sınıf', color: SD_COLORS.teal, bg: SD_COLORS.tealSoft },
    { num: '3', q: 'Amacım ne?', a: 'Farkındalık oluşturmak', color: SD_COLORS.purple, bg: SD_COLORS.purpleSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sunum planlama aşaması">
      <SlideStageBg accent={SD_COLORS.teal} />
      <SlideHeader
        title="Sunuma Başlamadan Önce Plan Yap!"
        subtitle="Konu, amaç ve hedef kitle belirlenmeden slayt hazırlanmaz"
        thumbnail={thumbnail}
        accent={SD_COLORS.teal}
      />

      {/* Top row: 3 constant-opacity planning question cards */}
      <g transform="translate(88, 120)">
        {cards.map((c, idx) => (
          <g key={c.num} transform={`translate(${idx * 380}, 0)`}>
            <rect width="344" height="128" rx="20" fill={c.bg} stroke={c.color} strokeWidth="2.8" />
            <circle cx="38" cy="40" r="20" fill={c.color} />
            <text x="38" y="47" textAnchor="middle" fill={SD_COLORS.white} fontSize="20" fontWeight="900">
              {c.num}
            </text>
            <text x="72" y="48" fill={SD_COLORS.text} fontSize="23" fontWeight="800">
              {c.q}
            </text>
            <rect x="24" y="72" width="296" height="36" rx="10" fill={SD_COLORS.panel} stroke={c.color} strokeWidth="1.5" />
            <text x="172" y="96" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="17" fontWeight="700">
              {c.a}
            </text>
          </g>
        ))}
      </g>

      {/* Middle-bottom left: Target audience comparison */}
      <g transform="translate(88, 286)">
        <rect width="535" height="310" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
        <text x="26" y="40" fill={SD_COLORS.text} fontSize="21" fontWeight="800">
          Hedef Kitleye Göre Tasarım Değişir
        </text>

        {/* 5th grade */}
        <g transform="translate(24, 62)">
          <rect width="234" height="222" rx="16" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2.5" />
          <text x="117" y="34" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="800">
            5. Sınıf Arkadaşları
          </text>
          <text x="22" y="76" fill={SD_COLORS.text} fontSize="16" fontWeight="700">• Kısa ifadeler</text>
          <text x="22" y="114" fill={SD_COLORS.text} fontSize="16" fontWeight="700">• Renkli çizimler</text>
          <text x="22" y="152" fill={SD_COLORS.text} fontSize="16" fontWeight="700">• Basit örnekler</text>
          <rect x="22" y="176" width="190" height="28" rx="14" fill={SD_COLORS.teal} />
          <text x="117" y="195" textAnchor="middle" fill={SD_COLORS.white} fontSize="14" fontWeight="800">Samimi ve canlı</text>
        </g>

        {/* Principal */}
        <g transform="translate(277, 62)">
          <rect width="234" height="222" rx="16" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2.5" />
          <text x="117" y="34" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="18" fontWeight="800">
            Okul Müdürü
          </text>
          <text x="22" y="76" fill={SD_COLORS.text} fontSize="16" fontWeight="700">• Daha resmî dil</text>
          <text x="22" y="114" fill={SD_COLORS.text} fontSize="16" fontWeight="700">• Ayrıntılı açıklama</text>
          <text x="22" y="152" fill={SD_COLORS.text} fontSize="16" fontWeight="700">• Düzenli ve sade</text>
          <rect x="22" y="176" width="190" height="28" rx="14" fill={SD_COLORS.blue} />
          <text x="117" y="195" textAnchor="middle" fill={SD_COLORS.white} fontSize="14" fontWeight="800">Ciddi ve düzenli</text>
        </g>
      </g>

      {/* Middle-bottom right: Paper outline to digital slides */}
      <g transform="translate(657, 286)">
        <rect width="535" height="310" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.amber} strokeWidth="2.5" />
        <text x="26" y="40" fill={SD_COLORS.text} fontSize="21" fontWeight="800">
          Kâğıt Taslak → Dijital Slaytlar
        </text>

        {/* Paper notepad */}
        <g transform="translate(28, 68)">
          <rect width="190" height="214" rx="12" fill={SD_COLORS.amberSoft} stroke={SD_COLORS.amber} strokeWidth="2" />
          <text x="95" y="30" textAnchor="middle" fill={SD_COLORS.amber} fontSize="15" fontWeight="800">
            İÇERİK TASLAĞI
          </text>
          {['1. Başlık', '2. Neden önemli?', '3. Çözüm yolları', '4. Kısa özet', '5. Kaynakça'].map((line, i) => (
            <g key={line} transform={`translate(18, ${54 + i * 31})`}>
              <rect width="154" height="22" rx="6" fill={SD_COLORS.panel} stroke="#E2E8F0" strokeWidth="1" />
              <text x="10" y="16" fill={SD_COLORS.text} fontSize="13" fontWeight="700">
                {line}
              </text>
            </g>
          ))}
        </g>

        {/* Arrow */}
        <g transform="translate(232, 175)">
          <path d="M0,0 L46,0" stroke={SD_COLORS.amber} strokeWidth="5" strokeLinecap="round" />
          <polygon points="44,-10 62,0 44,10" fill={SD_COLORS.amber} />
        </g>

        {/* Resulting digital slides */}
        <g transform="translate(310, 68)">
          {[0, 1, 2, 3].map((idx) => (
            <g key={idx} transform={`translate(${idx * 10}, ${idx * 42})`}>
              <rect width="168" height="44" rx="10" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="2" />
              <rect x="12" y="11" width="76" height="8" rx="4" fill={SD_COLORS.sky} />
              <rect x="12" y="26" width="124" height="6" rx="3" fill={SD_COLORS.border} />
            </g>
          ))}
        </g>
      </g>

      <BottomNote
        text={stage >= 2 ? 'İçerik taslağı oluşturmak, sunumun düzenli ve mantıklı ilerlemesini sağlar.' : 'Önce konu, amaç ve hedef kitle belirlenir.'}
        accent={SD_COLORS.teal}
        appear={1}
      />
    </svg>
  );
}

/** SAHNE 4 – İyi Bir Sunumun Beş Bölümü */
export function Scene04FiveSections(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const deckReady = hasReachedCue(props, 'Kaynakçada ise', 0.78);

  const sections = [
    { num: '1', title: 'Başlık Slaydı', desc: 'Konuyu tanıtır', mini: 'Temiz Bir Çevre İçin', color: SD_COLORS.blue, bg: SD_COLORS.blueSoft },
    { num: '2', title: 'Giriş', desc: 'Konuya hazırlar', mini: 'Kirlilik sorunu', color: SD_COLORS.sky, bg: SD_COLORS.skySoft },
    { num: '3', title: 'Gelişme', desc: 'Önemli bilgileri açıklar', mini: 'Neden & Çözüm', color: SD_COLORS.teal, bg: SD_COLORS.tealSoft },
    { num: '4', title: 'Özet', desc: 'Temel noktalar', mini: '3 Ana Mesaj', color: SD_COLORS.purple, bg: SD_COLORS.purpleSoft },
    { num: '5', title: 'Kaynakça', desc: 'Kaynakları belirtir', mini: 'Bilgi & Görsel', color: SD_COLORS.amber, bg: SD_COLORS.amberSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İyi bir sunumun beş bölümü">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="İyi Bir Sunumun Beş Bölümü"
        subtitle="Örnek: Temiz Bir Çevre İçin sunum yapısı"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      {/* Connector timeline behind cards */}
      <line x1="160" y1="312" x2="1120" y2="312" stroke={deckReady ? SD_COLORS.blue : SD_COLORS.borderStrong} strokeWidth="6" strokeDasharray={deckReady ? undefined : '10 8'} />

      {/* Five slide cards side by side, always clear opacity=1 */}
      <g transform="translate(64, 152)">
        {sections.map((s, i) => (
          <g key={s.num} transform={`translate(${i * 236}, 0)`}>
            <rect width="208" height="330" rx="22" fill={SD_COLORS.panel} stroke={s.color} strokeWidth="3" />
            <circle cx="104" cy="36" r="22" fill={s.color} />
            <text x="104" y="44" textAnchor="middle" fill={SD_COLORS.white} fontSize="22" fontWeight="900">
              {s.num}
            </text>
            <text x="104" y="88" textAnchor="middle" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
              {s.title}
            </text>

            {/* Mini slide preview inside card */}
            <rect x="20" y="108" width="168" height="122" rx="12" fill={s.bg} stroke={s.color} strokeWidth="1.8" />
            {i === 0 && (
              <g>
                <rect x="38" y="138" width="132" height="16" rx="8" fill={s.color} />
                <text x="104" y="182" textAnchor="middle" fill={SD_COLORS.text} fontSize="13" fontWeight="800">
                  Temiz Bir Çevre
                </text>
                <rect x="64" y="196" width="80" height="8" rx="4" fill={SD_COLORS.border} />
              </g>
            )}
            {i === 1 && (
              <g>
                <circle cx="72" cy="170" r="26" fill="#0EA5E9" fillOpacity="0.3" stroke={s.color} strokeWidth="2" />
                <polygon points="102,196 130,145 158,196" fill="#10B981" />
                <rect x="36" y="124" width="90" height="10" rx="5" fill={s.color} />
              </g>
            )}
            {i === 2 && (
              <g>
                <rect x="34" y="126" width="66" height="86" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
                <rect x="108" y="126" width="66" height="86" rx="8" fill="#DCFCE7" stroke="#059669" strokeWidth="1.5" />
                <text x="67" y="174" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="800">Neden</text>
                <text x="141" y="174" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">Çözüm</text>
              </g>
            )}
            {i === 3 && (
              <g>
                {[0, 1, 2].map((b) => (
                  <g key={b} transform={`translate(36, ${130 + b * 28})`}>
                    <circle cx="8" cy="8" r="6" fill={s.color} />
                    <rect x="22" y="3" width="110" height="10" rx="5" fill={SD_COLORS.borderStrong} />
                  </g>
                ))}
              </g>
            )}
            {i === 4 && (
              <g>
                <rect x="34" y="128" width="140" height="12" rx="6" fill={s.color} />
                <rect x="34" y="154" width="128" height="7" rx="3.5" fill={SD_COLORS.border} />
                <rect x="34" y="172" width="110" height="7" rx="3.5" fill={SD_COLORS.border} />
                <rect x="34" y="190" width="136" height="7" rx="3.5" fill={SD_COLORS.border} />
              </g>
            )}

            <text x="104" y="266" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="700">
              {s.desc}
            </text>
            <rect x="28" y="282" width="152" height="30" rx="15" fill={s.bg} stroke={s.color} strokeWidth="1.5" />
            <text x="104" y="302" textAnchor="middle" fill={SD_COLORS.text} fontSize="13" fontWeight="800">
              {s.mini}
            </text>
          </g>
        ))}
      </g>

      <BottomNote text="Başlık • Giriş • Gelişme • Özet • Kaynakça = Bütünlüklü sunum dosyası" accent={SD_COLORS.blue} appear={1} />
    </svg>
  );
}
