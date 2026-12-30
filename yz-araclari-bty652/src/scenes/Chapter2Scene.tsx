import React from 'react';
import {
  FileText,
  Image as ImageIcon,
  Languages,
  Mic,
  Music,
  BarChart3,
  Headphones,
  Sparkles,
  AlertTriangle,
  Gauge,
  Shield,
  Globe,
  UserCheck,
  Smile,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { ChapterBumper } from '../components/ChapterBumper';
import { QuizSceneShell } from '../components/QuizSceneShell';
import { clamp, easeOutBack, easeOutCubic, hasSentenceStarted, sentenceCue } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

const ACCENT = '#059669';
const ACCENT_SOFT = '#d1fae5';

export const Chapter2Scene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, sceneProgress, isThinkPause, pauseRemainingSec, pauseTotalSec } = snapshot;

  if (scene.sceneId === 'ch2-bumper') {
    return (
      <ChapterBumper
        chapterNum={2}
        title="Amaca Uygun Aracı Belirleme"
        accent={ACCENT}
        accentSoft={ACCENT_SOFT}
        progress={sceneProgress}
      />
    );
  }

  if (scene.sceneId === 'ch2-quiz') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#f2faf6' }}>
        <div className="stage-grid-bg" />
        <QuizSceneShell
          chapterNum={2}
          accent={ACCENT}
          accentSoft={ACCENT_SOFT}
          summaryPoints={[
            'Önce ihtiyacı belirle, sonra aracı seç.',
            'Çeviride deyimler hata verebilir, kontrol et.',
            'Popüler olmak tek başına seçme nedeni değildir.',
          ]}
          question="Çevre panosu için bir afiş tasarlamak istiyorsan ilk olarak hangi araç türünü seçersin?"
          answer="Afiş gibi görsel bir ürün için görsel üretici araç en doğru başlangıçtır."
          summaryProgress={sentenceCue(scene, 'ch2-q-01', time, 2.2)}
          questionStarted={hasSentenceStarted(scene, 'ch2-q-02', time)}
          isWaiting={isThinkPause}
          pauseRemainingSec={pauseRemainingSec}
          pauseTotalSec={pauseTotalSec}
          answerProgress={sentenceCue(scene, 'ch2-q-03', time, 0.8)}
          time={time}
        />
      </div>
    );
  }

  // ch2-board-build: "Çevre Kirliliği" panosu adım adım tamamlanır
  if (scene.sceneId === 'ch2-board-build') {
    const pText = sentenceCue(scene, 'ch2-p-02', time, 0.7);
    const pTrans = sentenceCue(scene, 'ch2-p-03', time, 0.8);
    const pMedia = sentenceCue(scene, 'ch2-p-04', time, 0.8);
    const pDaily = sentenceCue(scene, 'ch2-p-05', time, 0.8);
    const pDone = sentenceCue(scene, 'ch2-p-06', time, 0.8);

    const tools = [
      { id: 'metin', name: 'Metin Üretici', icon: FileText, color: '#2563eb', active: pText > 0.1 },
      { id: 'gorsel', name: 'Görsel Üretici', icon: ImageIcon, color: '#7c3aed', active: pText > 0.45 },
      { id: 'ceviri', name: 'Çeviri Aracı', icon: Languages, color: '#d97706', active: pTrans > 0.1 },
      { id: 'ses', name: 'Seslendirme', icon: Mic, color: '#059669', active: pMedia > 0.1 },
      { id: 'muzik', name: 'Müzik Aracı', icon: Music, color: '#ec4899', active: pMedia > 0.35 },
      { id: 'veri', name: 'Veri Analizi', icon: BarChart3, color: '#0891b2', active: pMedia > 0.55 },
      { id: 'asistan', name: 'Sesli Asistan', icon: Headphones, color: '#4f46e5', active: pDaily > 0.1 },
      { id: 'oneri', name: 'Öneri Sistemi', icon: Sparkles, color: '#b45309', active: pDaily > 0.45 },
    ];

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(150deg, #f2faf6 0%, #fefce8 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />

        <div style={{ position: 'absolute', top: 72, left: 60 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>
            ÖNCE İHTİYAÇ, SONRA ARAÇ
          </div>
          <h2 className="display-font" style={{ fontSize: 34, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>
            Çevre Kirliliği Panosu Hazırlanıyor
          </h2>
        </div>

        {/* Sol: 8 Araç Kutusu */}
        <div
          style={{
            position: 'absolute',
            left: 60,
            top: 158,
            width: 300,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '9px 14px',
                  borderRadius: 14,
                  background: t.active ? '#ffffff' : 'rgba(255,255,255,0.55)',
                  border: `2px solid ${t.active ? t.color : '#cbd5e1'}`,
                  transform: `translateX(${t.active ? 10 : 0}px)`,
                  boxShadow: t.active ? `0 8px 18px ${t.color}22` : 'none',
                  transition: 'all 0.35s ease',
                }}
              >
                <Icon size={20} color={t.active ? t.color : '#64748b'} />
                <span style={{ fontSize: 14.5, fontWeight: 700, color: t.active ? '#0f172a' : '#64748b' }}>
                  {t.name}
                </span>
                {t.active && <CheckCircle2 size={16} color={t.color} style={{ marginLeft: 'auto' }} />}
              </div>
            );
          })}
        </div>

        {/* Sağ: Canlı Okul Panosu */}
        <div
          style={{
            position: 'absolute',
            left: 400,
            top: 148,
            width: 820,
            height: 460,
            borderRadius: 24,
            background: '#fef3c7',
            border: '10px solid #b45309',
            boxShadow: '0 24px 48px rgba(15, 23, 42, 0.14)',
            padding: 20,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: 14,
          }}
        >
          {/* Kart 1: Metin */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 14,
              padding: 14,
              boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
              transform: `scale(${easeOutBack(clamp(0.4 + pText * 0.6))}) rotate(-1.5deg)`,
              opacity: Math.max(0.25, pText),
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: '#2563eb' }}>METİN ARACI</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', marginTop: 6 }}>
              Temiz Doğa, Temiz Gelecek
            </div>
            <p style={{ fontSize: 12.5, color: '#475569', marginTop: 6, lineHeight: 1.4 }}>
              Plastik atıkları azaltarak suyu ve toprağı koruyabiliriz.
            </p>
          </div>

          {/* Kart 2: Görsel Afiş */}
          <div
            style={{
              background: 'linear-gradient(135deg, #dcfce7, #bae6fd)',
              borderRadius: 14,
              padding: 14,
              boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
              transform: `scale(${easeOutBack(clamp(0.4 + pText * 0.6))}) rotate(1deg)`,
              opacity: Math.max(0.25, pText),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="120" height="84" viewBox="0 0 120 84">
              <circle cx={60} cy={42} r={30} fill="#0ea5e9" />
              <path d="M 42 36 Q 55 20 70 30 Q 82 40 66 56 Q 48 60 42 36 Z" fill="#22c55e" />
              <path d="M 60 12 L 64 4 L 68 12" fill="none" stroke="#15803d" strokeWidth={3} strokeLinecap="round" />
            </svg>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#065f46' }}>Afiş: Dünyamızı Koru</div>
          </div>

          {/* Kart 3: Çeviri (Deyim uyarısı!) */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 14,
              padding: 14,
              border: pTrans > 0.2 ? '2px solid #d97706' : '2px solid transparent',
              boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
              transform: `scale(${easeOutBack(clamp(0.3 + pTrans * 0.7))}) rotate(-1deg)`,
              opacity: Math.max(0.25, pTrans),
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: '#d97706' }}>ÇEVİRİ + KONTROL</div>
            <div style={{ fontSize: 12.5, color: '#334155', marginTop: 6, fontWeight: 600 }}>
              “Drop in the ocean”
            </div>
            <div style={{ fontSize: 12, color: '#991b1b', marginTop: 4 }}>
              ✗ “Okyanusta damla” (eksik)
            </div>
            <div style={{ fontSize: 12, color: '#065f46', marginTop: 2, fontWeight: 700 }}>
              ✓ “Devede kulak” (deyim)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6, fontSize: 11, color: '#b45309', fontWeight: 700 }}>
              <AlertTriangle size={13} /> Deyim kontrolü şart
            </div>
          </div>

          {/* Kart 4: Seslendirme & Müzik */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 14,
              padding: 14,
              boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
              opacity: Math.max(0.25, pMedia),
              transform: `scale(${easeOutBack(clamp(0.3 + pMedia * 0.7))}) rotate(1.5deg)`,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: '#059669' }}>SES & MÜZİK</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 64, marginTop: 14, justifyContent: 'center' }}>
              {[22, 48, 36, 56, 28, 44, 34, 52, 26].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 10,
                    height: pMedia > 0.1 ? Math.max(12, h * (0.65 + 0.35 * Math.sin(time * 6 + i))) : 12,
                    borderRadius: 5,
                    background: i % 2 === 0 ? '#059669' : '#ec4899',
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 12.5, color: '#475569', textAlign: 'center', fontWeight: 600 }}>
              Sunum sesi & fon müziği
            </div>
          </div>

          {/* Kart 5: Veri Analizi Grafiği */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 14,
              padding: 14,
              boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
              opacity: Math.max(0.25, pMedia),
              transform: `scale(${easeOutBack(clamp(0.3 + pMedia * 0.7))}) rotate(-0.8deg)`,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: '#0891b2' }}>VERİ ANALİZİ</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 84, marginTop: 10, paddingLeft: 10 }}>
              {[
                { l: 'Plastik', v: 78, c: '#0891b2' },
                { l: 'Kâğıt', v: 46, c: '#059669' },
                { l: 'Cam', v: 32, c: '#d97706' },
              ].map((b) => (
                <div key={b.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
                  <div style={{ width: '100%', height: b.v * clamp(pMedia * 1.4), background: b.c, borderRadius: '6px 6px 0 0' }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#334155' }}>{b.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kart 6: Günlük Araçlar */}
          <div
            style={{
              background: pDone > 0.2 ? '#ecfdf5' : '#ffffff',
              borderRadius: 14,
              padding: 14,
              border: pDone > 0.2 ? '2px solid #059669' : '2px solid transparent',
              boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
              opacity: Math.max(0.25, pDaily),
              transform: `scale(${easeOutBack(clamp(0.3 + pDaily * 0.7))}) rotate(1deg)`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: '#4f46e5' }}>GÜNLÜK HAYAT</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>• Sesli asistan: hatırlatma</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>• Öneri sistemi: kaynak öneri</div>
            {pDone > 0.3 && (
              <div style={{ marginTop: 6, fontSize: 12.5, fontWeight: 800, color: '#059669' }}>
                ✓ Pano tamamlandı!
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ch2-criteria: 6 ölçüt & popülerlik tek başına neden değil
  const c1 = sentenceCue(scene, 'ch2-c-01', time, 0.9);
  const c2 = sentenceCue(scene, 'ch2-c-02', time, 0.8);
  const c3 = sentenceCue(scene, 'ch2-c-03', time, 0.7);
  const criteria = [
    { label: 'Kullanım Kolaylığı', icon: Smile, col: '#059669' },
    { label: 'Hız', icon: Gauge, col: '#0284c7' },
    { label: 'Doğruluk', icon: CheckCircle2, col: '#2563eb' },
    { label: 'Desteklenen Dil', icon: Globe, col: '#d97706' },
    { label: 'Yaş Sınırı', icon: UserCheck, col: '#7c3aed' },
    { label: 'Veri ve Gizlilik', icon: Shield, col: '#9f1239' },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f2faf6 0%, #f8fafc 100%)', overflow: 'hidden' }}>
      <div className="stage-grid-bg" />

      <div style={{ position: 'absolute', top: 76, left: 72 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>SEÇİM ÖLÇÜTLERİ</div>
        <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
          En Uygun Aracı Nasıl Seçeriz?
        </h2>
      </div>

      {/* 6 ölçüt ızgarası */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 185,
          width: 740,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }}
      >
        {criteria.map((cr, idx) => {
          const Icon = cr.icon;
          const p = easeOutCubic(clamp(c1 * 1.4 - idx * 0.14));
          return (
            <div
              key={cr.label}
              style={{
                background: '#ffffff',
                borderRadius: 20,
                padding: '22px 18px',
                border: `2.5px solid ${cr.col}55`,
                boxShadow: '0 14px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                transform: `translateY(${(1 - p) * 18}px)`,
                opacity: Math.max(0.3, p),
              }}
            >
              <div style={{ width: 50, height: 50, borderRadius: 15, background: `${cr.col}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={26} color={cr.col} />
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', textAlign: 'center' }}>
                {cr.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sağ: Popülerlik uyarısı */}
      <div
        style={{
          position: 'absolute',
          right: 72,
          top: 185,
          width: 340,
          background: '#fff1f2',
          border: '2.5px solid #e11d48',
          borderRadius: 24,
          padding: 26,
          boxShadow: '0 18px 36px rgba(225, 29, 72, 0.12)',
          opacity: Math.max(0.3, c2),
          transform: `translateX(${(1 - c2) * 28}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#be123c', fontWeight: 800, fontSize: 15 }}>
          <XCircle size={24} /> DİKKAT
        </div>
        <div className="display-font" style={{ fontSize: 25, fontWeight: 700, color: '#881337', marginTop: 12, lineHeight: 1.25 }}>
          Popüler olmak tek başına seçme nedeni değildir!
        </div>
        <div style={{ marginTop: 14, fontSize: 14.5, color: '#4c0519', lineHeight: 1.45, opacity: Math.max(0.4, c3) }}>
          Türkçe desteği zayıf ya da gizliliğini korumayan popüler bir araç doğru seçim olmaz.
        </div>
      </div>

      <svg width="160" height="115" viewBox="-70 -65 140 135" style={{ position: 'absolute', left: 365, bottom: 72 }}>
        <BitRobot x={0} y={8} scale={0.72} accent={ACCENT} time={time} mood={c3 > 0.2 ? 'alert' : 'neutral'} lookDir={1} />
      </svg>
    </div>
  );
};
