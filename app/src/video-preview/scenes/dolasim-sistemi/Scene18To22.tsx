'use client';

import React from 'react';
import { cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CircBackdrop,
  DS_COLORS,
  DS_FONT,
  SceneHeader,
  SimpleHeart,
  ThinkBadge,
} from './shared';

/** Sahne 18: Kalp dostu gün */
export function Scene18KalpDostuGun(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'Yeterince su', fallbackProgress: 0.429 },
    { phrase: 'Sebze, meyve', fallbackProgress: 0.497 },
    { phrase: 'Aşırı şeker', fallbackProgress: 0.687 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kalp dostu gün">
      <CircBackdrop id="s18" accent={DS_COLORS.success} secondary={DS_COLORS.poor} />
      <SceneHeader title="Kalp Dostu Gün" subtitle="Uyku, yeterli su ve dengeli beslenme" accent={DS_COLORS.success} />

      <g transform="translate(88, 198)" fontFamily={DS_FONT}>
        {/* Sleep card */}
        <rect width="344" height="256" rx="26" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="3" />
        <text x="172" y="54" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="26" fontWeight="800">
          Düzenli Uyku
        </text>
        <text x="172" y="106" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
          Çocuk: 8–10 saat
        </text>
        <text x="172" y="142" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
          Yetişkin: 7–9 saat
        </text>
        <text x="172" y="196" textAnchor="middle" fill={DS_COLORS.muted} fontSize="16" fontWeight="600">
          (önerilen yaklaşık süre)
        </text>

        {/* Water card */}
        <g transform="translate(380, 0)">
          <rect width="344" height="256" rx="26" fill={DS_COLORS.tealSoft} stroke={DS_COLORS.teal} strokeWidth="3" />
          <text x="172" y="54" textAnchor="middle" fill={DS_COLORS.tealDark} fontSize="26" fontWeight="800">
            Yeterli Su
          </text>
          <path d="M132,94 L212,94 L200,206 L144,206 Z" fill="#BAE6FD" stroke={DS_COLORS.poor} strokeWidth="3.5" />
          <text x="172" y="236" textAnchor="middle" fill={DS_COLORS.body} fontSize="16" fontWeight="600">
            Gün boyu su iç
          </text>
        </g>

        {/* Balanced plate card */}
        <g transform="translate(760, 0)">
          <rect width="344" height="256" rx="26" fill={DS_COLORS.successSoft} stroke={DS_COLORS.success} strokeWidth="3" />
          <text x="172" y="54" textAnchor="middle" fill={DS_COLORS.successDark} fontSize="26" fontWeight="800">
            Dengeli Tabak
          </text>
          <text x="172" y="112" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
            Sebze • Meyve
          </text>
          <text x="172" y="148" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
            Tam tahıl • Zeytinyağı
          </text>
        </g>
      </g>

      {/* Bottom warning bar */}
      <g transform="translate(88, 486)" fontFamily={DS_FONT}>
        <rect width="1104" height="106" rx="24" fill={st.stage >= 3 ? DS_COLORS.richSoft : DS_COLORS.accentSoft} stroke={st.stage >= 3 ? DS_COLORS.rich : DS_COLORS.accentDark} strokeWidth="3" />
        <text x="552" y="46" textAnchor="middle" fill={st.stage >= 3 ? DS_COLORS.richDark : DS_COLORS.accentDark} fontSize="22" fontWeight="800">
          Dikkat: Aşırı şeker, tuz ve doymuş yağ
        </text>
        <text x="552" y="82" textAnchor="middle" fill={DS_COLORS.ink} fontSize="19" fontWeight="700">
          Tansiyon ve kalp rahatsızlıklarına zemin hazırlayabilir.
        </text>
      </g>
    </svg>
  );
}

/** Sahne 19: Hareket zamanı */
export function Scene19HareketZamani(props: PreviewSceneProps) {
  const showTip = hasReachedCue(props, 'Örneğin kırk beş', 0.364);
  const showHarm = hasReachedCue(props, 'Sigara ve alkol', 0.785);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Hareket zamanı">
      <CircBackdrop id="s19" accent={DS_COLORS.accentDark} secondary={DS_COLORS.rich} />
      <SceneHeader title="Hareket Zamanı" subtitle="Mola ver, hareket et • Zararlı alışkanlıklardan kaçın" accent={DS_COLORS.accentDark} />

      <g fontFamily={DS_FONT}>
        {/* Left: Screen inactivity vs movement */}
        <g transform="translate(88, 198)">
          <rect width="530" height="360" rx="26" fill={DS_COLORS.card} stroke={showTip ? DS_COLORS.success : DS_COLORS.borderSoft} strokeWidth="3" />
          <text x="265" y="58" textAnchor="middle" fill={showTip ? DS_COLORS.successDark : DS_COLORS.ink} fontSize="26" fontWeight="800">
            {showTip ? '45 dakikada bir mola ver!' : 'Saatlerce ekran başındasın...'}
          </text>
          <text x="265" y="128" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="700">
            {showTip ? 'Yürü • Merdiveni seç' : 'Hangi küçük adımı atabilirsin?'}
          </text>
          {showTip ? (
            <g>
              <rect x="65" y="178" width="400" height="122" rx="20" fill={DS_COLORS.successSoft} stroke={DS_COLORS.success} strokeWidth="2.5" />
              <text x="265" y="222" textAnchor="middle" fill={DS_COLORS.successDark} fontSize="20" fontWeight="800">
                Düzenli egzersiz:
              </text>
              <text x="265" y="256" textAnchor="middle" fill={DS_COLORS.ink} fontSize="18" fontWeight="600">
                Kan akışı hızlanır • Oksijen artar
              </text>
              <text x="265" y="284" textAnchor="middle" fill={DS_COLORS.ink} fontSize="18" fontWeight="600">
                Stresi azaltır
              </text>
            </g>
          ) : null}
        </g>

        {/* Right: Crossed-out smoking & alcohol (no brand) */}
        <g transform="translate(662, 198)">
          <rect width="530" height="360" rx="26" fill={DS_COLORS.richSoft} stroke={showHarm ? DS_COLORS.rich : DS_COLORS.borderSoft} strokeWidth="3" />
          <text x="265" y="58" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="26" fontWeight="800">
            Damarlara Zarar Verenler
          </text>
          <g transform="translate(155, 175)">
            <circle r="58" fill="#FFFFFF" stroke={DS_COLORS.rich} strokeWidth="5" />
            <rect x="-34" y="-8" width="52" height="16" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <rect x="18" y="-8" width="16" height="16" rx="2" fill="#D97706" />
            <line x1="-42" y1="-42" x2="42" y2="42" stroke={DS_COLORS.rich} strokeWidth="8" strokeLinecap="round" />
            <text y="88" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="800">Sigara</text>
          </g>
          <g transform="translate(375, 175)">
            <circle r="58" fill="#FFFFFF" stroke={DS_COLORS.rich} strokeWidth="5" />
            <path d="M-16,-28 L16,-28 L10,2 L10,26 L-10,26 L-10,2 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <line x1="-42" y1="-42" x2="42" y2="42" stroke={DS_COLORS.rich} strokeWidth="8" strokeLinecap="round" />
            <text y="88" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="800">Alkol</text>
          </g>
          <text x="265" y="318" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="19" fontWeight="700">
            Damar duvarlarına zarar verir, riski artırır
          </text>
        </g>
      </g>

      {!showTip ? <ThinkBadge x={353} y={608} /> : null}
    </svg>
  );
}

/** Sahne 20: Bilgi dedektifi (FB.7.3.5) */
export function Scene20BilgiDedektifi(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'Bilgiyi bul', fallbackProgress: 0.452 },
    { phrase: 'Doğruladığın bilgiyi', fallbackProgress: 0.822 },
  ]);

  const cards = [
    { step: '1. Araç Seç', text: 'Ders kitabı • resmî sağlık sitesi • sağlık çalışanı', bg: DS_COLORS.poorSoft, border: DS_COLORS.poor, fg: DS_COLORS.poorDark },
    { step: '2. Bul & Doğrula', text: 'En az bir güvenilir kaynakla karşılaştır', bg: DS_COLORS.accentSoft, border: DS_COLORS.accentDark, fg: DS_COLORS.accentDark },
    { step: '3. Kaydet', text: 'Bilgi • Kaynak • Tarih', bg: DS_COLORS.successSoft, border: DS_COLORS.success, fg: DS_COLORS.successDark },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgi dedektifi">
      <CircBackdrop id="s20" accent={DS_COLORS.poor} secondary={DS_COLORS.success} />
      <SceneHeader title="Bilgi Dedektifi" subtitle="Araç seç → Bul → Doğrula → Kaydet" accent={DS_COLORS.poor} />

      <g transform="translate(88, 188)" fontFamily={DS_FONT}>
        <rect width="1104" height="86" rx="22" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="2.5" />
        <text x="552" y="52" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="22" fontWeight="800">
          Şüpheli mesaj: “Bu içecek damarları hemen temizler.” → Kanıt yoksa paylaşma!
        </text>
      </g>

      <g transform="translate(88, 308)" fontFamily={DS_FONT}>
        {cards.map((c, i) => (
          <g key={c.step} transform={`translate(${i * 380}, 0)`}>
            <rect width="344" height="250" rx="26" fill={c.bg} stroke={st.stage >= i ? c.border : DS_COLORS.borderSoft} strokeWidth="3.5" />
            <text x="172" y="72" textAnchor="middle" fill={c.fg} fontSize="25" fontWeight="800">
              {c.step}
            </text>
            <text x="172" y="148" textAnchor="middle" fill={DS_COLORS.ink} fontSize="19" fontWeight="700">
              {c.text}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 21: Büyük resim */
export function Scene21BuyukResim(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'Küçük dolaşım kana', fallbackProgress: 0.372 },
    { phrase: 'Alyuvar taşır', fallbackProgress: 0.667 },
  ]);

  const groups = [
    { title: 'Kalp • Damar • Kan', line1: 'Kalp pompalar', line2: 'Atar götürür • Toplar getirir • Kılcal alışveriş', color: DS_COLORS.rich, bg: DS_COLORS.richSoft },
    { title: 'Küçük • Büyük Dolaşım', line1: 'Küçük: oksijen kazandırır', line2: 'Büyük: dokuları besler', color: DS_COLORS.poor, bg: DS_COLORS.poorSoft },
    { title: 'Kan Bileşenleri', line1: 'Alyuvar taşır • Akyuvar savunur', line2: 'Pulcuk pıhtılaştırır • Plazma sıvı zemin', color: DS_COLORS.teal, bg: DS_COLORS.tealSoft },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Büyük resim">
      <CircBackdrop id="s21" accent={DS_COLORS.teal} secondary={DS_COLORS.rich} />
      <SceneHeader title="Büyük Resim" subtitle="Dolaşım sistemi özeti" accent={DS_COLORS.teal} />

      <g transform="translate(88, 214)" fontFamily={DS_FONT}>
        {groups.map((g, i) => (
          <g key={g.title} transform={`translate(${i * 380}, 0)`}>
            <rect width="344" height="330" rx="28" fill={g.bg} stroke={st.stage >= i ? g.color : DS_COLORS.borderSoft} strokeWidth="3.5" />
            <text x="172" y="76" textAnchor="middle" fill={g.color} fontSize="24" fontWeight="800">
              {g.title}
            </text>
            <text x="172" y="164" textAnchor="middle" fill={DS_COLORS.ink} fontSize="19" fontWeight="700">
              {g.line1}
            </text>
            <text x="172" y="216" textAnchor="middle" fill={DS_COLORS.body} fontSize="16" fontWeight="600">
              {g.line2}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 22: Son görev (4 tekil soru + kalp biçimli kapanış) */
export function Scene22SonGorev(props: PreviewSceneProps) {
  const q2 = hasReachedCue(props, 'Kanamayı durdurmada', 0.18);
  const q3 = hasReachedCue(props, 'Büyük dolaşım', 0.364);
  const q4 = hasReachedCue(props, 'Sence kan bağışının', 0.543);

  const ans1 = hasReachedCue(props, 'Oksijence zengin', 0.15);
  const ans2 = hasReachedCue(props, 'Kan pulcukları', 0.336);
  const ans3 = hasReachedCue(props, 'Sol tarafından', 0.516);
  const ans4 = hasReachedCue(props, 'Bir yanıt şu olabilir', 0.844);

  const active = q4
    ? { num: 4, q: 'Kan bağışının dayanışma ve güven duygusunu güçlendirmesindeki en belirleyici etken nedir?', a: 'Bir yanıt: Tanımadığın birine karşılık beklemeden yardım etmek. Gerekçeni sen de söyle.', shown: ans4 }
    : q3
      ? { num: 3, q: 'Büyük dolaşım kalbin neresinden başlar?', a: 'Sol tarafından.', shown: ans3 }
      : q2
        ? { num: 2, q: 'Kanamayı durdurmada hangi yapı görevlidir?', a: 'Kan pulcukları.', shown: ans2 }
        : { num: 1, q: 'Akciğer toplardamarı nasıl kan taşır?', a: 'Oksijence zengin.', shown: ans1 };

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Son görev">
      <CircBackdrop id="s22" accent={DS_COLORS.rich} secondary={DS_COLORS.success} />
      <SceneHeader title="Son Görev" subtitle={`Soru ${active.num} / 4 • Kendini değerlendir`} />

      <g transform="translate(88, 198)" fontFamily={DS_FONT}>
        <rect width="1104" height="360" rx="30" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.rich} strokeWidth="3.5" />
        <rect x="44" y="34" width="140" height="40" rx="20" fill={DS_COLORS.rich} />
        <text x="114" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
          Soru {active.num}
        </text>
        <text x="552" y="146" textAnchor="middle" fill={DS_COLORS.ink} fontSize="26" fontWeight="800">
          {active.q}
        </text>

        {active.shown ? (
          <g transform="translate(110, 204)">
            <rect width="884" height="108" rx="22" fill={DS_COLORS.successSoft} stroke={DS_COLORS.success} strokeWidth="3" />
            <text x="442" y="64" textAnchor="middle" fill={DS_COLORS.successDark} fontSize="23" fontWeight="800">
              {active.a}
            </text>
          </g>
        ) : (
          <ThinkBadge x={552} y={266} label="Düşün ve yanıtla..." />
        )}
      </g>

      {ans4 ? <SimpleHeart cx={1140} cy={120} scale={0.34} /> : null}
    </svg>
  );
}
