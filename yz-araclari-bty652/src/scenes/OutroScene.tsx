import React from 'react';
import { Compass, Terminal, CheckCircle2, HelpCircle } from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { clamp, easeOutBack, easeOutCubic, hasSentenceStarted, sentenceCue } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

const ACCENT = '#0d9488';

export const OutroScene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, isThinkPause, pauseRemainingSec, pauseTotalSec } = snapshot;

  const qStarted = hasSentenceStarted(scene, 'outro-02', time);
  const ansP = sentenceCue(scene, 'outro-03', time, 0.9);
  const showAnswer = ansP > 0.01;
  const countdownRatio = pauseTotalSec > 0 ? clamp(pauseRemainingSec / pauseTotalSec) : 0;
  const circ = 2 * Math.PI * 30;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at 50% 40%, #ffffff 0%, #f0fdfa 58%, #ccfbf1 100%)',
        overflow: 'hidden',
      }}
    >
      <div className="stage-grid-bg" />

      {/* 5 bölümün renk halkası */}
      <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        {['#2563eb', '#059669', '#7c3aed', '#4f46e5', '#9f1239'].map((col, idx) => (
          <circle
            key={col}
            cx={640}
            cy={360}
            r={220 + idx * 46}
            fill="none"
            stroke={col}
            strokeOpacity={0.12}
            strokeWidth={2}
            strokeDasharray="18 14"
            transform={`rotate(${time * (idx % 2 === 0 ? 5 : -4)} 640 360)`}
          />
        ))}
        <BitRobot x={640} y={162} scale={0.92} accent={ACCENT} time={time} mood={showAnswer ? 'happy' : 'curious'} lookDir={0} label />
      </svg>

      {/* Final sorusu */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 160,
          right: 160,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 16px',
            borderRadius: 999,
            background: '#ccfbf1',
            color: '#0f766e',
            fontSize: 13.5,
            fontWeight: 800,
            letterSpacing: 1.4,
            marginBottom: 12,
          }}
        >
          <HelpCircle size={17} /> {qStarted ? 'SON SORU' : 'TOPARLAMA'}
        </div>
        <h1 className="display-font" style={{ fontSize: 42, fontWeight: 700, color: '#0f172a', lineHeight: 1.18 }}>
          {qStarted ? 'İyi sonuç için en önemli şey nedir?' : '5 Bölümde Neler Öğrendik?'}
        </h1>
      </div>

      {/* 4 sn bekleme sayacı */}
      {isThinkPause && !showAnswer && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 418,
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            background: '#ffffff',
            padding: '14px 28px',
            borderRadius: 999,
            border: `2.5px solid ${ACCENT}`,
            boxShadow: '0 14px 30px rgba(13, 148, 136, 0.16)',
          }}
        >
          <svg width="72" height="72" viewBox="0 0 72 72">
            <circle cx={36} cy={36} r={30} fill="none" stroke="#e2e8f0" strokeWidth={6} />
            <circle
              cx={36}
              cy={36}
              r={30}
              fill="none"
              stroke={ACCENT}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - countdownRatio)}
              transform="rotate(-90 36 36)"
            />
            <text x={36} y={43} textAnchor="middle" fontSize={24} fontWeight={800} fill="#0f172a">
              {Math.ceil(pauseRemainingSec)}
            </text>
          </svg>
          <span style={{ fontSize: 19, fontWeight: 700, color: '#0f172a' }}>Düşünme süresi…</span>
        </div>
      )}

      {/* 3 altın adım */}
      {showAnswer && (
        <div
          style={{
            position: 'absolute',
            left: 110,
            right: 110,
            top: 410,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
        >
          {[
            { n: '1', t: 'Doğru Aracı Seç', d: 'Önce ihtiyaca ve ölçütlere bak.', icon: Compass, col: '#059669' },
            { n: '2', t: 'Açık Komut Ver', d: 'Konu, biçim, ton ve sınırları yaz.', icon: Terminal, col: '#7c3aed' },
            { n: '3', t: 'Çıktıyı Denetle', d: 'Doğrula, etik ve telife uy.', icon: CheckCircle2, col: '#9f1239' },
          ].map((s, idx) => {
            const Icon = s.icon;
            const p = easeOutBack(clamp(ansP * 1.4 - idx * 0.2));
            return (
              <div
                key={s.n}
                style={{
                  background: '#ffffff',
                  borderRadius: 22,
                  padding: '24px 22px',
                  border: `2.5px solid ${s.col}`,
                  boxShadow: '0 18px 36px rgba(15, 23, 42, 0.08)',
                  textAlign: 'center',
                  transform: `scale(${Math.max(0.01, p)}) translateY(${(1 - easeOutCubic(ansP)) * 20}px)`,
                }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 16, background: `${s.col}18`, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={26} color={s.col} />
                </div>
                <div style={{ fontSize: 21, fontWeight: 800, color: '#0f172a' }}>{s.t}</div>
                <div style={{ fontSize: 14.5, color: '#475569', marginTop: 6, fontWeight: 600 }}>{s.d}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
