import React from 'react';
import {
  Zap,
  Lamp,
  Cpu,
  MessageSquare,
  Languages,
  Image as ImageIcon,
  BarChart2,
  Database,
  Wrench,
  FlaskConical,
  CheckCircle2,
} from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { ChapterBumper } from '../components/ChapterBumper';
import { QuizSceneShell } from '../components/QuizSceneShell';
import { clamp, easeInOutCubic, easeOutBack, easeOutCubic, sentenceCue, hasSentenceStarted } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

const ACCENT = '#2563eb';
const ACCENT_SOFT = '#dbeafe';
const COPPER = '#d97706';

export const Chapter1Scene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, sceneProgress, isThinkPause, pauseRemainingSec, pauseTotalSec } = snapshot;

  if (scene.sceneId === 'ch1-bumper') {
    return (
      <ChapterBumper
        chapterNum={1}
        title="Yapay Zekâ Araçları ve Gelişimi"
        accent={ACCENT}
        accentSoft={ACCENT_SOFT}
        progress={sceneProgress}
      />
    );
  }

  if (scene.sceneId === 'ch1-quiz') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#f3f7fe' }}>
        <div className="stage-grid-bg" />
        <QuizSceneShell
          chapterNum={1}
          accent={ACCENT}
          accentSoft={ACCENT_SOFT}
          summaryPoints={[
            'Her araç belirli bir görev için geliştirilir.',
            'Teknoloji altyapıdır, araç uygulamadır.',
            'İnsanlar veriyi seçer, modeli eğitir ve sınar.',
          ]}
          question="Elektrik şebekesi benzetmesinde, kullandığımız çeviri uygulaması neye karşılık gelir?"
          answer="Şebekedeki elektriği kullanan bir ev aletine — yani belirli bir görevi yapan uygulamaya (araca)."
          summaryProgress={sentenceCue(scene, 'ch1-q-01', time, 2.5)}
          questionStarted={hasSentenceStarted(scene, 'ch1-q-02', time)}
          isWaiting={isThinkPause}
          pauseRemainingSec={pauseRemainingSec}
          pauseTotalSec={pauseTotalSec}
          answerProgress={sentenceCue(scene, 'ch1-q-03', time, 0.8)}
          time={time}
        />
      </div>
    );
  }

  // ch1-grid-morph: Elektrik şebekesi -> YZ Altyapısı dönüşümü
  if (scene.sceneId === 'ch1-grid-morph') {
    const morph = easeInOutCubic(sentenceCue(scene, 'ch1-g-04', time, 1.8));
    const showGrid = sentenceCue(scene, 'ch1-g-03', time, 1.0);
    // Clean non-overlapping crossfade between appliances and AI tools
    const appliancesOpacity = morph < 0.3 ? 1 : morph >= 0.48 ? 0 : 1 - (morph - 0.3) / 0.18;
    const toolsOpacity = morph <= 0.52 ? 0 : morph >= 0.72 ? 1 : (morph - 0.52) / 0.2;
    const toolCards = [
      { label: 'Metin', icon: MessageSquare, x: 930, y: 185, col: '#2563eb' },
      { label: 'Görsel', icon: ImageIcon, x: 930, y: 295, col: '#7c3aed' },
      { label: 'Çeviri', icon: Languages, x: 930, y: 405, col: '#d97706' },
      { label: 'Veri Analizi', icon: BarChart2, x: 930, y: 515, col: '#059669' },
    ];
    const appliances = [
      { label: 'Lamba', icon: Lamp, y: 215 },
      { label: 'Isıtıcı', icon: Zap, y: 345 },
      { label: 'Fırın', icon: Cpu, y: 475 },
    ];

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f3f7fe 0%, #fffbeb 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />

        <div style={{ position: 'absolute', top: 76, left: 72, right: 72 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: morph > 0.5 ? ACCENT : COPPER, letterSpacing: 1.5 }}>
            {morph > 0.5 ? 'ALTYAPI → UYGULAMA' : 'BENZETME'}
          </div>
          <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
            {morph > 0.5 ? 'Yapay Zekâ Altyapı, Araç Uygulamadır' : 'Elektrik Şebekesi ve Ev Aletleri'}
          </h2>
        </div>

        <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
          {/* Sol: Kaynak kule (Elektrik -> YZ Altyapısı) */}
          <g transform={`translate(215, 360) scale(${0.92 + showGrid * 0.08})`}>
            <circle r={112} fill={morph > 0.5 ? '#dbeafe' : '#fef3c7'} opacity={0.8} />
            <circle r={88} fill="#ffffff" stroke={morph > 0.5 ? ACCENT : COPPER} strokeWidth={5} />
            <foreignObject x={-36} y={-50} width={72} height={72}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 72, height: 72 }}>
                {morph > 0.5 ? <Cpu size={48} color={ACCENT} /> : <Zap size={48} color={COPPER} />}
              </div>
            </foreignObject>
            <text x={0} y={40} textAnchor="middle" fontSize={16} fontWeight={800} fill="#0f172a">
              {morph > 0.5 ? 'YZ ALTYAPISI' : 'ELEKTRİK'}
            </text>
            <text x={0} y={59} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#475569">
              {morph > 0.5 ? 'Model ve Teknoloji' : 'Görünmez Şebeke'}
            </text>
          </g>

          {/* Enerji / Veri Hatları */}
          {(morph > 0.5 ? toolCards : appliances).map((item, idx) => {
            const targetY = morph > 0.5 ? item.y : appliances[idx].y;
            const targetX = morph > 0.5 ? 770 : 750;
            const lineColor = morph > 0.5 ? ACCENT : COPPER;
            const t = (time * 0.7 + idx * 0.23) % 1;
            const cx1 = 440;
            const cx2 = 590;
            const d = `M 303 360 C ${cx1} 360, ${cx2} ${targetY}, ${targetX} ${targetY}`;
            // Bezier particle approximation
            const px = (1 - t) ** 3 * 303 + 3 * (1 - t) ** 2 * t * cx1 + 3 * (1 - t) * t ** 2 * cx2 + t ** 3 * targetX;
            const py = (1 - t) ** 3 * 360 + 3 * (1 - t) ** 2 * t * 360 + 3 * (1 - t) * t ** 2 * targetY + t ** 3 * targetY;
            return (
              <g key={`wire-${idx}`}>
                <path d={d} fill="none" stroke={lineColor} strokeOpacity={0.28} strokeWidth={6} strokeLinecap="round" />
                <path d={d} fill="none" stroke={lineColor} strokeWidth={2.5} strokeDasharray="10 10" strokeDashoffset={-time * 40} />
                <circle cx={px} cy={py} r={6.5} fill={lineColor} />
              </g>
            );
          })}

          {/* Orta alt: BİT rehberi */}
          <BitRobot x={540} y={515} scale={0.78} accent={morph > 0.5 ? ACCENT : COPPER} time={time} mood="curious" lookDir={1} />
        </svg>

        {/* Sağ: Ev aletleri (çakışma olmadan temiz çıkış) */}
        {appliancesOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 750,
              top: 0,
              bottom: 0,
              width: 440,
              opacity: appliancesOpacity,
              transform: `translateX(${(1 - appliancesOpacity) * -32}px)`,
              pointerEvents: 'none',
            }}
          >
          {appliances.map((ap) => {
            const Icon = ap.icon;
            return (
              <div
                key={ap.label}
                style={{
                  position: 'absolute',
                  top: ap.y - 36,
                  left: 0,
                  width: 310,
                  height: 72,
                  borderRadius: 18,
                  background: '#ffffff',
                  border: `2.5px solid ${COPPER}66`,
                  boxShadow: '0 12px 26px rgba(217, 119, 6, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '0 20px',
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} color={COPPER} />
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>{ap.label}</div>
                  <div style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>Tek bir iş yapan ev aleti</div>
                </div>
              </div>
            );
          })}
          </div>
        )}

        {/* Sağ: YZ Araçları (çakışma olmadan temiz giriş) */}
        {toolsOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 770,
              top: 0,
              bottom: 0,
              width: 440,
              opacity: toolsOpacity,
              transform: `translateX(${(1 - toolsOpacity) * 32}px)`,
              pointerEvents: 'none',
            }}
          >
          {toolCards.map((tc) => {
            const Icon = tc.icon;
            return (
              <div
                key={tc.label}
                style={{
                  position: 'absolute',
                  top: tc.y - 34,
                  left: 0,
                  width: 330,
                  height: 68,
                  borderRadius: 18,
                  background: '#ffffff',
                  border: `2.5px solid ${tc.col}66`,
                  boxShadow: `0 12px 26px ${tc.col}18`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '0 20px',
                }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 12, background: `${tc.col}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color={tc.col} />
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>{tc.label} Aracı</div>
                  <div style={{ fontSize: 12.5, color: '#64748b', fontWeight: 600 }}>Belirli görev için uygulama</div>
                </div>
              </div>
            );
          })}
          </div>
        )}
      </div>
    );
  }

  // ch1-human-loop: İnsanlar veriyi seçer, modeli tasarlar, eğitir ve sınar
  if (scene.sceneId === 'ch1-human-loop') {
    const step1 = sentenceCue(scene, 'ch1-h-01', time, 0.8);
    const step2 = sentenceCue(scene, 'ch1-h-02', time, 0.8);
    const steps = [
      { title: 'Veriyi Seç', desc: 'Doğru ve temiz örnekler', icon: Database, x: 255, y: 315, p: step1, color: '#2563eb' },
      { title: 'Modeli Tasarla', desc: 'Kuralları ve yapıyı kur', icon: Wrench, x: 640, y: 205, p: step2, color: '#0891b2' },
      { title: 'Eğit', desc: 'Örneklerle öğrenme', icon: FlaskConical, x: 1025, y: 315, p: clamp(step2 * 1.4 - 0.3), color: '#7c3aed' },
      { title: 'Sına ve Geliştir', desc: 'Gerçek durumda test et', icon: CheckCircle2, x: 640, y: 495, p: clamp(step2 * 1.8 - 0.6), color: '#059669' },
    ];

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f3f7fe 0%, #eff6ff 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />
        <div style={{ position: 'absolute', top: 76, left: 72 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>İNSAN EMEĞİ</div>
          <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
            Yapay Zekâyı Kim Geliştirir?
          </h2>
        </div>

        <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          {/* Döngü yolu (kartların arkasında kalır, opak kartlar yüzünden yazının üzerinden geçmez) */}
          <path
            d="M 255 315 Q 255 205 640 205 Q 1025 205 1025 315 Q 1025 495 640 495 Q 255 495 255 315"
            fill="none"
            stroke="#2563eb"
            strokeOpacity={0.28}
            strokeWidth={6}
            strokeDasharray="14 10"
            strokeDashoffset={-time * 36}
          />
          <BitRobot x={640} y={348} scale={0.95} accent={ACCENT} time={time} mood="neutral" lookDir={Math.sin(time)} />
        </svg>

        {steps.map((st, idx) => {
          const Icon = st.icon;
          const sc = easeOutBack(clamp(0.65 + st.p * 0.35));
          const isReached = st.p > 0.08;
          return (
            <div
              key={st.title}
              style={{
                position: 'absolute',
                left: st.x - 142,
                top: st.y - 46,
                width: 284,
                padding: '16px 20px',
                borderRadius: 20,
                background: '#ffffff',
                border: `2.5px solid ${isReached ? st.color : '#cbd5e1'}`,
                boxShadow: isReached ? `0 16px 34px ${st.color}1e` : '0 10px 22px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                transform: `scale(${sc})`,
                zIndex: 2,
                transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
              }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 14, background: `${st.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={24} color={isReached ? st.color : '#64748b'} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: isReached ? st.color : '#64748b' }}>ADIM {idx + 1}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: isReached ? '#0f172a' : '#334155' }}>{st.title}</div>
                <div style={{ fontSize: 13, color: '#475569', fontWeight: 500, whiteSpace: 'nowrap' }}>{st.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // ch1-timeline: Alan Turing 1950 -> John McCarthy 1956 -> Fei-Fei Li ImageNet
  const t1 = sentenceCue(scene, 'ch1-t-01', time, 0.8);
  const t2 = sentenceCue(scene, 'ch1-t-02', time, 0.8);
  const t3 = sentenceCue(scene, 'ch1-t-03', time, 0.8);
  const activeIdx = t3 > 0.2 ? 2 : t2 > 0.2 ? 1 : 0;
  const cameraPanX = activeIdx === 0 ? 110 : activeIdx === 1 ? -10 : -130;

  const milestones = [
    {
      year: '1950',
      name: 'Alan Turing',
      initials: 'AT',
      subtitle: '“Makineler düşünebilir mi?”',
      detail: 'Taklit oyunu fikrini ortaya attı.',
      color: '#2563eb',
      p: t1,
      x: 240,
    },
    {
      year: '1956',
      name: 'John McCarthy',
      initials: 'JM',
      subtitle: 'Dartmouth Konferansı',
      detail: '“Yapay zekâ” terimini kullandı.',
      color: '#d97706',
      p: t2,
      x: 640,
    },
    {
      year: '2009+',
      name: 'Fei-Fei Li',
      initials: 'FL',
      subtitle: 'ImageNet Projesi',
      detail: 'Görselleri tanımada büyük sıçrama.',
      color: '#059669',
      p: t3,
      x: 1040,
    },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f3f7fe 0%, #f8fafc 100%)', overflow: 'hidden' }}>
      <div className="stage-grid-bg" />

      <div style={{ position: 'absolute', top: 76, left: 72 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>ÖNCÜLER ZAMAN ÇİZELGESİ</div>
        <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
          Fikirden Görsel Tanımaya Yolculuk
        </h2>
      </div>

      {/* Paralaks kamera hattı */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${cameraPanX * 0.16}px)`,
          transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
          {/* Ana zaman çizgisi */}
          <line x1={120} y1={430} x2={1160} y2={430} stroke="#cbd5e1" strokeWidth={8} strokeLinecap="round" />
          <line
            x1={120}
            y1={430}
            x2={120 + (activeIdx === 0 ? 180 : activeIdx === 1 ? 560 : 980)}
            y2={430}
            stroke={ACCENT}
            strokeWidth={8}
            strokeLinecap="round"
            style={{ transition: 'all 0.8s ease' }}
          />
          {milestones.map((m, i) => (
            <g key={m.year} transform={`translate(${m.x}, 430)`}>
              <circle r={activeIdx === i ? 18 : 13} fill="#ffffff" stroke={m.color} strokeWidth={5} />
              <text x={0} y={44} textAnchor="middle" fontSize={22} fontWeight={800} fill={m.color}>
                {m.year}
              </text>
            </g>
          ))}
        </svg>

        {/* Öncü kartları (Sahte portre YOK — temiz tipografik monogram + sembol) */}
        {milestones.map((m, i) => {
          const isActive = activeIdx === i;
          return (
            <div
              key={m.name}
              style={{
                position: 'absolute',
                left: m.x - 165,
                top: 192,
                width: 330,
                padding: '22px 24px',
                borderRadius: 22,
                background: '#ffffff',
                border: `2.5px solid ${isActive ? m.color : '#cbd5e1'}`,
                boxShadow: isActive ? `0 22px 44px ${m.color}22` : '0 10px 24px rgba(15,23,42,0.05)',
                opacity: Math.max(0.35, m.p),
                transform: `translateY(${isActive ? -8 : 8}px) scale(${isActive ? 1.03 : 0.96})`,
                transition: 'all 0.45s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                {/* Tipografik monogram rozeti (gerçek fotoğraf yoksa sahte portre yok) */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: `${m.color}18`,
                    border: `2px solid ${m.color}55`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    fontWeight: 800,
                    color: m.color,
                    flexShrink: 0,
                  }}
                >
                  {m.initials}
                </div>
                <div>
                  <div style={{ fontSize: 21, fontWeight: 800, color: '#0f172a' }}>{m.name}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: m.color }}>{m.year}</div>
                </div>
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: '#1e293b', marginBottom: 6 }}>
                {m.subtitle}
              </div>
              <div style={{ fontSize: 14.5, color: '#475569', lineHeight: 1.4 }}>
                {m.detail}
              </div>
              {i === 2 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5, marginTop: 12 }}>
                  {['#93c5fd', '#86efac', '#fcd34d', '#f9a8d4'].map((c, idx) => (
                    <div key={idx} style={{ height: 18, borderRadius: 5, background: c, opacity: easeOutCubic(clamp(t3 * 2 - idx * 0.15)) }} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Alt rehber */}
      <svg width="160" height="120" viewBox="-70 -65 140 140" style={{ position: 'absolute', left: 52, bottom: 86 }}>
        <BitRobot x={0} y={8} scale={0.72} accent={ACCENT} time={time} mood="happy" lookDir={1} />
      </svg>
    </div>
  );
};
