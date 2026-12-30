import React from 'react';
import {
  Type,
  Image as ImageIcon,
  Mic,
  ArrowRight,
  Cpu,
  Sparkles,
  Lock,
  Scissors,
  Lightbulb,
} from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { ChapterBumper } from '../components/ChapterBumper';
import { QuizSceneShell } from '../components/QuizSceneShell';
import { clamp, easeInOutCubic, easeOutBack, hasSentenceStarted, sentenceCue } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

const ACCENT = '#7c3aed';
const ACCENT_SOFT = '#ede9fe';
const CYAN = '#0891b2';

export const Chapter3Scene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, sceneProgress, isThinkPause, pauseRemainingSec, pauseTotalSec } = snapshot;

  if (scene.sceneId === 'ch3-bumper') {
    return (
      <ChapterBumper
        chapterNum={3}
        title="Kullanma ve Komut (Prompt) Yazımı"
        accent={ACCENT}
        accentSoft={ACCENT_SOFT}
        progress={sceneProgress}
      />
    );
  }

  if (scene.sceneId === 'ch3-quiz') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#f7f4fe' }}>
        <div className="stage-grid-bg" />
        <QuizSceneShell
          chapterNum={3}
          accent={ACCENT}
          accentSoft={ACCENT_SOFT}
          summaryPoints={[
            'Girdi → İşlem → Çıktı sırasıyla çalışır.',
            'Konu, biçim, ton ve sınırlamalar açık olmalı.',
            'Komuta kişisel veri yazılmaz; fikir insana aittir.',
          ]}
          question="“Hem çok kısa olsun hem de on sayfa sürsün” komutundaki sorun nedir?"
          answer="İki istek birbiriyle çelişir; araç net bir sınırlama bulamadığı için beklenen çıktıyı veremez."
          summaryProgress={sentenceCue(scene, 'ch3-q-01', time, 2.2)}
          questionStarted={hasSentenceStarted(scene, 'ch3-q-02', time)}
          isWaiting={isThinkPause}
          pauseRemainingSec={pauseRemainingSec}
          pauseTotalSec={pauseTotalSec}
          answerProgress={sentenceCue(scene, 'ch3-q-03', time, 0.8)}
          time={time}
        />
      </div>
    );
  }

  // ch3-ipo-machine: Girdi -> İşlem -> Çıktı
  if (scene.sceneId === 'ch3-ipo-machine') {
    const p2 = sentenceCue(scene, 'ch3-i-02', time, 0.8);
    const p3 = sentenceCue(scene, 'ch3-i-03', time, 0.8);
    const flowT = (time * 0.55) % 1;

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f7f4fe 0%, #ecfeff 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />
        <div style={{ position: 'absolute', top: 76, left: 72 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>ÇALIŞMA DÜZENİ</div>
          <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
            Girdi → İşlem → Çıktı
          </h2>
        </div>

        <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
          {/* Akış bandı */}
          <line x1={260} y1={310} x2={1020} y2={310} stroke="#cbd5e1" strokeWidth={18} strokeLinecap="round" />
          <line x1={260} y1={310} x2={1020} y2={310} stroke={ACCENT} strokeOpacity={0.3} strokeWidth={8} strokeDasharray="16 14" strokeDashoffset={-time * 60} />

          {/* Hareket eden paket */}
          <circle cx={260 + flowT * 760} cy={310} r={10} fill={flowT < 0.5 ? CYAN : ACCENT} />

          {/* İşlem çekirdeği dişlisi */}
          <g transform={`translate(640, 310) rotate(${time * 28})`}>
            <circle r={66} fill="#ffffff" stroke={ACCENT} strokeWidth={5} strokeDasharray="18 10" />
          </g>
          <circle cx={640} cy={310} r={52} fill={ACCENT} />
          <foreignObject x={612} y={282} width={56} height={56}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56 }}>
              <Cpu size={34} color="#ffffff" />
            </div>
          </foreignObject>
          <text x={640} y={405} textAnchor="middle" fontSize={18} fontWeight={800} fill="#0f172a">
            İŞLEM
          </text>
          <text x={640} y={427} textAnchor="middle" fontSize={13.5} fontWeight={600} fill="#475569">
            Model veriyi işler
          </text>

          <BitRobot x={110} y={470} scale={0.72} accent={ACCENT} time={time} mood="happy" lookDir={1} />
        </svg>

        {/* Girdi kutusu */}
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 230,
            width: 280,
            padding: 20,
            borderRadius: 22,
            background: '#ffffff',
            border: `2.5px solid ${CYAN}`,
            boxShadow: '0 16px 34px rgba(8, 145, 178, 0.14)',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, color: CYAN, letterSpacing: 1.2 }}>GİRDİ</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>Komut & İçerik</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 12, opacity: Math.max(0.5, p2) }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, padding: '5px 9px', borderRadius: 999, background: '#ecfeff', color: '#0e7490' }}>
              <Type size={13} /> Metin
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, padding: '5px 9px', borderRadius: 999, background: '#ecfeff', color: '#0e7490' }}>
              <ImageIcon size={13} /> Görsel
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, padding: '5px 9px', borderRadius: 999, background: '#ecfeff', color: '#0e7490' }}>
              <Mic size={13} /> Ses
            </span>
          </div>
        </div>

        {/* Çıktı kutusu */}
        <div
          style={{
            position: 'absolute',
            right: 96,
            top: 230,
            width: 280,
            padding: 20,
            borderRadius: 22,
            background: '#ffffff',
            border: `2.5px solid ${ACCENT}`,
            boxShadow: '0 16px 34px rgba(124, 58, 237, 0.14)',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.2 }}>ÇIKTI</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>Üretilen Sonuç</div>
          <div style={{ fontSize: 14, color: '#475569', marginTop: 8, fontWeight: 600 }}>
            Yazı, çizim, çeviri, ses veya tablo özeti.
          </div>
        </div>

        {/* İyi komutun 4 öğesi */}
        <div
          style={{
            position: 'absolute',
            left: 200,
            right: 96,
            bottom: 100,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 14,
            opacity: Math.max(0.3, p3),
            transform: `translateY(${(1 - p3) * 18}px)`,
          }}
        >
          {[
            { t: 'Konu', d: 'Ne hakkında?' },
            { t: 'Biçim', d: 'Afiş, liste, özet?' },
            { t: 'Ton', d: 'Sade, eğlenceli, resmî?' },
            { t: 'Sınırlama', d: 'Çelişki olmadan sınırla' },
          ].map((b) => (
            <div
              key={b.t}
              style={{
                background: '#ffffff',
                borderRadius: 16,
                padding: '14px 16px',
                border: `2px solid ${ACCENT}44`,
                boxShadow: '0 10px 22px rgba(15,23,42,0.06)',
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 800, color: ACCENT }}>{b.t}</div>
              <div style={{ fontSize: 13, color: '#475569', marginTop: 2, fontWeight: 600 }}>{b.d}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ch3-prompt-city: "Şehir çiz" -> Gelecekteki şehir dönüşümü!
  if (scene.sceneId === 'ch3-prompt-city') {
    const s2 = sentenceCue(scene, 'ch3-city-02', time, 1.0); // yüksek binalar
    const s3 = sentenceCue(scene, 'ch3-city-03', time, 1.0); // uçan araçlar
    const s4 = sentenceCue(scene, 'ch3-city-04', time, 1.1); // parlak renkler

    const buildings = [
      { x: 90, w: 92, baseH: 85, fullH: 250, col: '#7c3aed' },
      { x: 205, w: 110, baseH: 110, fullH: 310, col: '#0891b2' },
      { x: 340, w: 120, baseH: 95, fullH: 355, col: '#ec4899' },
      { x: 485, w: 96, baseH: 75, fullH: 270, col: '#f59e0b' },
      { x: 605, w: 115, baseH: 105, fullH: 330, col: '#0ea5e9' },
      { x: 745, w: 88, baseH: 80, fullH: 235, col: '#10b981' },
    ];

    const skyBg = s4 > 0.05
      ? `linear-gradient(180deg, rgba(14,165,233,${0.25 + s4 * 0.5}) 0%, rgba(251,191,36,${0.1 + s4 * 0.4}) 60%, rgba(236,72,153,${s4 * 0.25}) 100%)`
      : '#e2e8f0';

    return (
      <div style={{ position: 'absolute', inset: 0, background: '#f7f4fe', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />

        {/* Üst: Canlı Prompt Çubuğu */}
        <div
          style={{
            position: 'absolute',
            top: 72,
            left: 72,
            right: 72,
            background: '#ffffff',
            borderRadius: 20,
            padding: '14px 22px',
            border: `2.5px solid ${s4 > 0.3 ? ACCENT : '#94a3b8'}`,
            boxShadow: '0 14px 32px rgba(15,23,42,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <Sparkles size={22} color={ACCENT} style={{ flexShrink: 0 }} />
          <div style={{ fontSize: 19, fontWeight: 700, color: '#0f172a', display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span style={{ opacity: s2 > 0.1 ? 0.4 : 1, textDecoration: s2 > 0.1 ? 'line-through' : 'none', color: '#475569' }}>
              “Şehir çiz”
            </span>
            {s2 > 0.1 && (
              <>
                <ArrowRight size={18} color={ACCENT} />
                <span style={{ color: '#0f172a', opacity: s2 }}>
                  “Gelecekteki şehri <span style={{ background: '#ede9fe', color: '#5b21b6', padding: '1px 7px', borderRadius: 6 }}>yüksek binalar</span>
                </span>
              </>
            )}
            {s3 > 0.1 && (
              <span style={{ color: '#0f172a', opacity: s3 }}>
                ve <span style={{ background: '#cffafe', color: '#155e75', padding: '1px 7px', borderRadius: 6 }}>uçan araçlarla</span>
              </span>
            )}
            {s4 > 0.1 && (
              <span style={{ color: '#0f172a', opacity: s4 }}>
                <span style={{ background: '#fef3c7', color: '#92400e', padding: '1px 7px', borderRadius: 6 }}>parlak renklerde</span> tasvir et.”
              </span>
            )}
          </div>
        </div>

        {/* Sahne Penceresi: Canlı Şehir Tuvali */}
        <div
          style={{
            position: 'absolute',
            left: 190,
            right: 190,
            top: 162,
            height: 446,
            borderRadius: 24,
            background: skyBg,
            border: '3px solid #1e293b',
            overflow: 'hidden',
            boxShadow: '0 24px 52px rgba(15, 23, 42, 0.16)',
            transition: 'background 0.8s ease',
          }}
        >
          <svg width="900" height="446" viewBox="0 0 900 446">
            {/* Güneş */}
            <circle
              cx={760}
              cy={110 - s4 * 18}
              r={36 + s4 * 18}
              fill={s4 > 0.2 ? '#fde047' : '#cbd5e1'}
              opacity={0.45 + s4 * 0.55}
            />

            {/* Binalar */}
            {buildings.map((b, i) => {
              const h = b.baseH + (b.fullH - b.baseH) * easeInOutCubic(s2);
              const fill = s4 > 0.2 ? b.col : '#94a3b8';
              const winRows = Math.floor(h / 28);
              return (
                <g key={i}>
                  <rect
                    x={b.x}
                    y={446 - h}
                    width={b.w}
                    height={h}
                    rx={s2 > 0.3 ? 12 : 2}
                    fill={fill}
                    fillOpacity={s4 > 0.2 ? 0.92 : 0.45}
                    stroke={s4 > 0.2 ? '#0f172a' : '#475569'}
                    strokeWidth={2}
                  />
                  {/* Işıklı pencereler */}
                  {s2 > 0.3 &&
                    Array.from({ length: Math.min(9, winRows - 1) }).map((_, r) => (
                      <rect
                        key={r}
                        x={b.x + 14}
                        y={446 - h + 18 + r * 26}
                        width={b.w - 28}
                        height={10}
                        rx={3}
                        fill={s4 > 0.2 ? '#fef9c3' : '#f1f5f9'}
                        opacity={0.4 + s4 * 0.55}
                      />
                    ))}
                </g>
              );
            })}

            {/* Gökyüzü köprüleri */}
            {s2 > 0.55 && (
              <>
                <line x1={182} y1={280} x2={205} y2={265} stroke={s4 > 0.2 ? '#ffffff' : '#64748b'} strokeWidth={5} opacity={s2} />
                <line x1={315} y1={240} x2={340} y2={240} stroke={s4 > 0.2 ? '#ffffff' : '#64748b'} strokeWidth={5} opacity={s2} />
                <line x1={460} y1={295} x2={485} y2={285} stroke={s4 > 0.2 ? '#ffffff' : '#64748b'} strokeWidth={5} opacity={s2} />
              </>
            )}

            {/* Uçan araçlar */}
            {s3 > 0.05 &&
              [0, 1, 2].map((idx) => {
                const vx = ((time * (95 + idx * 32) + idx * 310) % 1020) - 60;
                const vy = 95 + idx * 62 + Math.sin(time * 3 + idx) * 8;
                return (
                  <g key={idx} transform={`translate(${vx}, ${vy})`} opacity={s3}>
                    <line x1={-34} y1={6} x2={-4} y2={6} stroke={s4 > 0.2 ? '#fde047' : '#cbd5e1'} strokeWidth={3} strokeLinecap="round" />
                    <rect x={-16} y={-8} width={44} height={18} rx={9} fill={s4 > 0.2 ? '#ffffff' : '#64748b'} stroke="#0f172a" strokeWidth={2} />
                    <rect x={2} y={-4} width={16} height={8} rx={4} fill={s4 > 0.2 ? '#38bdf8' : '#cbd5e1'} />
                  </g>
                );
              })}

            {/* Zemin */}
            <rect x={0} y={426} width={900} height={20} fill={s4 > 0.2 ? '#0f172a' : '#64748b'} />
          </svg>
        </div>

        <svg width="140" height="115" viewBox="-70 -65 140 135" style={{ position: 'absolute', left: 36, bottom: 100 }}>
          <BitRobot x={0} y={8} scale={0.72} accent={ACCENT} time={time} mood={s4 > 0.4 ? 'happy' : 'curious'} lookDir={1} />
        </svg>
      </div>
    );
  }

  // ch3-refine-privacy: "Metni yarıya indir" + Kişisel veri kalkanı
  if (scene.sceneId === 'ch3-refine-privacy') {
    const pShort = easeInOutCubic(sentenceCue(scene, 'ch3-r-01', time, 1.4));
    const pPriv = sentenceCue(scene, 'ch3-r-02', time, 0.9);
    const keepLines = pShort > 0.45 ? 3 : 6;

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f7f4fe 0%, #fff1f2 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />
        <div style={{ position: 'absolute', top: 76, left: 72 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>AŞAMALI DÜZELTME & GÜVENLİK</div>
          <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
            İyileştir, Ama Kişisel Veri Paylaşma
          </h2>
        </div>

        {/* Sol: Aşamalı düzeltme */}
        <div
          style={{
            position: 'absolute',
            left: 72,
            top: 190,
            width: 530,
            background: '#ffffff',
            borderRadius: 24,
            padding: 28,
            border: `2.5px solid ${ACCENT}66`,
            boxShadow: '0 18px 40px rgba(15,23,42,0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: ACCENT, fontWeight: 800, fontSize: 15 }}>
            <Scissors size={20} /> AŞAMALI DÜZELTME
          </div>
          <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 12, background: '#ede9fe', color: '#5b21b6', fontWeight: 700, fontSize: 16 }}>
            “Metni yarıya indir.”
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
            {[
              'Geri dönüşüm doğayı korumaya yardımcı olur.',
              'Plastik, kâğıt ve cam ayrı kutulara atılır.',
              'Enerji tasarrufu için gereksiz ışıklar kapatılır.',
              'Kısa mesafelerde yürümek havayı temiz tutar.',
              'Okulda her sınıf kendi atık kutusunu kontrol eder.',
              'Bilinçli adımlar büyük değişimler oluşturur.',
            ].map((line, i) => {
              const hidden = i >= keepLines;
              return (
                <div
                  key={i}
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#1e293b',
                    padding: '6px 10px',
                    borderRadius: 8,
                    background: '#f8fafc',
                    opacity: hidden ? 0.14 : 1,
                    textDecoration: hidden ? 'line-through' : 'none',
                    transform: hidden ? 'scaleY(0.75)' : 'scaleY(1)',
                    transition: 'all 0.45s ease',
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sağ: Kişisel veri engeli */}
        <div
          style={{
            position: 'absolute',
            right: 72,
            top: 190,
            width: 530,
            background: '#ffffff',
            borderRadius: 24,
            padding: 28,
            border: '2.5px solid #e11d48',
            boxShadow: '0 18px 40px rgba(225,29,72,0.1)',
            opacity: Math.max(0.35, pPriv),
            transform: `translateX(${(1 - pPriv) * 26}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#be123c', fontWeight: 800, fontSize: 15 }}>
            <Lock size={20} /> KOMUTA YAZILMAZ
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginTop: 10 }}>
            Kişisel Verileri Koru
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
            {['Ad ve Soyad', 'Okul Adı', 'Ev Adresi', 'Telefon Numarası'].map((item) => (
              <div
                key={item}
                style={{
                  padding: '16px 14px',
                  borderRadius: 14,
                  background: '#fff1f2',
                  border: '2px dashed #fb7185',
                  color: '#881337',
                  fontWeight: 800,
                  fontSize: 15,
                  textAlign: 'center',
                }}
              >
                🔒 {item}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, fontSize: 14.5, color: '#475569', fontWeight: 600 }}>
            Bu bilgiler yerine genel ifadeler kullan (ör. “Bir 6. sınıf öğrencisi…”).
          </div>
        </div>
      </div>
    );
  }

  // ch3-creativity: Yaratıcı fikir insana aittir (rüya gören robot & fantastik tavşan)
  const c2 = sentenceCue(scene, 'ch3-cr-02', time, 0.9);

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f7f4fe 0%, #dbeafe 100%)', overflow: 'hidden' }}>
      <div className="stage-grid-bg" />
      <div style={{ position: 'absolute', top: 76, left: 72 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>YARATICILIK</div>
        <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
          Hayal Gücü İnsana Aittir
        </h2>
      </div>

      {/* Sol: İnsan kıvılcımı */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: 230,
          width: 300,
          padding: 26,
          borderRadius: 24,
          background: '#ffffff',
          border: `2.5px solid ${ACCENT}`,
          boxShadow: '0 18px 36px rgba(124,58,237,0.14)',
          textAlign: 'center',
        }}
      >
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#fef3c7', margin: '0 auto 14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Lightbulb size={34} color="#d97706" />
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>İnsan Fikri</div>
        <div style={{ fontSize: 14.5, color: '#475569', marginTop: 8, lineHeight: 1.45 }}>
          Hikâyeyi, duyguyu ve amacı sen belirlersin. Yapay zekâ fikri görünür kılar.
        </div>
      </div>

      {/* İki hayal balonu */}
      <div
        style={{
          position: 'absolute',
          left: 440,
          right: 72,
          top: 190,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          opacity: Math.max(0.4, c2),
          transform: `scale(${easeOutBack(clamp(0.6 + c2 * 0.4))})`,
        }}
      >
        {/* Rüya gören robot */}
        <div style={{ background: '#1e1b4b', borderRadius: 26, padding: 24, color: '#ffffff', border: '3px solid #7c3aed', boxShadow: '0 20px 44px rgba(30,27,75,0.28)' }}>
          <svg width="310" height="210" viewBox="0 0 310 210">
            {[
              [40, 32], [110, 22], [240, 36], [275, 76], [70, 88],
            ].map(([sx, sy], i) => (
              <circle key={i} cx={sx} cy={sy} r={2.5 + Math.sin(time * 3 + i) * 1} fill="#fde047" />
            ))}
            <circle cx={255} cy={46} r={20} fill="#fef08a" />
            <circle cx={246} cy={42} r={16} fill="#1e1b4b" />
            <BitRobot x={155} y={132} scale={1.0} accent="#a78bfa" time={time} mood="happy" lookDir={0} />
          </svg>
          <div style={{ fontSize: 19, fontWeight: 800, textAlign: 'center', marginTop: 6 }}>
            “Yıldızlar altında rüya gören robot”
          </div>
        </div>

        {/* Fantastik tavşan */}
        <div style={{ background: 'linear-gradient(160deg, #cffafe 0%, #e0e7ff 60%, #fae8ff 100%)', borderRadius: 26, padding: 24, color: '#0f172a', border: '3px solid #0891b2', boxShadow: '0 20px 44px rgba(8,145,178,0.18)' }}>
          <svg width="310" height="210" viewBox="0 0 310 210">
            {/* Bulutlar */}
            <g transform={`translate(${Math.sin(time * 0.8) * 10}, 0)`}>
              <ellipse cx={155} cy={165} rx={78} ry={22} fill="#ffffff" />
              <ellipse cx={118} cy={156} rx={34} ry={20} fill="#ffffff" />
              <ellipse cx={192} cy={156} rx={34} ry={20} fill="#ffffff" />
            </g>
            {/* Stilize tavşan */}
            <g transform={`translate(155, ${102 + Math.sin(time * 2) * 8})`}>
              <ellipse cx={-12} cy={-44} rx={8} ry={26} fill="#ffffff" stroke="#0891b2" strokeWidth={2.5} transform="rotate(-10 -12 -44)" />
              <ellipse cx={12} cy={-44} rx={8} ry={26} fill="#ffffff" stroke="#0891b2" strokeWidth={2.5} transform="rotate(10 12 -44)" />
              <circle cx={0} cy={-8} r={24} fill="#ffffff" stroke="#0891b2" strokeWidth={2.5} />
              <circle cx={-8} cy={-12} r={3} fill="#0f172a" />
              <circle cx={8} cy={-12} r={3} fill="#0f172a" />
              <path d="M -26 4 Q -52 -6 -48 20 Q -30 22 -20 12 Z" fill="#f5d0fe" stroke="#7c3aed" strokeWidth={2} />
              <path d="M 26 4 Q 52 -6 48 20 Q 30 22 20 12 Z" fill="#f5d0fe" stroke="#7c3aed" strokeWidth={2} />
              <ellipse cx={0} cy={26} rx={20} ry={22} fill="#ffffff" stroke="#0891b2" strokeWidth={2.5} />
            </g>
          </svg>
          <div style={{ fontSize: 19, fontWeight: 800, textAlign: 'center', marginTop: 6 }}>
            “Bulutlarda süzülen fantastik tavşan”
          </div>
        </div>
      </div>

      {/* Bağlantı okları */}
      <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <path d="M 388 330 L 434 330" stroke={ACCENT} strokeWidth={4} strokeDasharray="8 6" />
        <polygon points="432,322 446,330 432,338" fill={ACCENT} />
      </svg>
    </div>
  );
};
