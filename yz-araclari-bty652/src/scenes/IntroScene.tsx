import React from 'react';
import {
  FileText,
  Image as ImageIcon,
  Mic,
  Languages,
  BarChart3,
  Cpu,
  Compass,
  Terminal,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { clamp, easeInOutCubic, easeOutBack, easeOutCubic, sentenceCue } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

const DOMAINS = [
  { label: 'Metin', color: '#2563eb', icon: FileText, angle: -140, desc: 'Özet, taslak, soru' },
  { label: 'Görsel', color: '#7c3aed', icon: ImageIcon, angle: -70, desc: 'Afiş, çizim, sahne' },
  { label: 'Ses', color: '#059669', icon: Mic, angle: 0, desc: 'Seslendirme, müzik' },
  { label: 'Çeviri', color: '#d97706', icon: Languages, angle: 70, desc: 'Diller arası aktarım' },
  { label: 'Grafik', color: '#e11d48', icon: BarChart3, angle: 140, desc: 'Veri ve tablo analizi' },
];

const ROADMAP = [
  { num: 1, title: 'Araçlar ve Gelişimi', color: '#2563eb', icon: Cpu },
  { num: 2, title: 'Doğru Aracı Seçme', color: '#059669', icon: Compass },
  { num: 3, title: 'Komut (Prompt) Yazımı', color: '#7c3aed', icon: Terminal },
  { num: 4, title: 'Değerlendirme ve Yanılgılar', color: '#4f46e5', icon: Scale },
  { num: 5, title: 'Etik, Telif ve Hukuk', color: '#9f1239', icon: ShieldCheck },
];

export const IntroScene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, sceneProgress } = snapshot;

  if (scene.sceneId === 'intro-roadmap') {
    const enter = easeOutCubic(clamp(sceneProgress * 2.2));
    const travel = easeInOutCubic(clamp((sceneProgress - 0.12) / 0.78));

    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, #f0f9ff 0%, #f8fafc 58%, #eef2ff 100%)',
          overflow: 'hidden',
        }}
      >
        <div className="stage-grid-bg" />

        {/* Başlık */}
        <div
          style={{
            position: 'absolute',
            top: 84,
            left: 72,
            right: 72,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `translateY(${(1 - enter) * -18}px)`,
            opacity: enter,
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#0284c7', letterSpacing: 1.6 }}>
              5 DURAKLI YOL HARİTASI
            </div>
            <h2 className="display-font" style={{ fontSize: 38, color: '#0f172a', fontWeight: 700, marginTop: 4 }}>
              Bugün Neleri Keşfedeceğiz?
            </h2>
          </div>
          <div
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              background: '#e0f2fe',
              color: '#0369a1',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            6. Sınıf · Bilişim Teknolojileri
          </div>
        </div>

        {/* Kıvrımlı yol + hareket eden BİT */}
        <svg
          width="1280"
          height="720"
          viewBox="0 0 1280 720"
          style={{ position: 'absolute', inset: 0 }}
        >
          <path
            d="M 110 420 C 310 280, 470 500, 640 360 C 810 220, 970 460, 1170 330"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M 110 420 C 310 280, 470 500, 640 360 C 810 220, 970 460, 1170 330"
            fill="none"
            stroke="#0284c7"
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="1400"
            strokeDashoffset={1400 * (1 - travel)}
          />

          {/* 5 durak noktası */}
          {ROADMAP.map((stop, idx) => {
            const x = 140 + idx * 250;
            const y = idx % 2 === 0 ? 405 : 315;
            const p = easeOutBack(clamp((sceneProgress - idx * 0.11) / 0.25));
            const Icon = stop.icon;
            const isAbove = idx % 2 === 0;
            return (
              <g key={stop.num} transform={`translate(${x}, ${y}) scale(${Math.max(0.01, p)})`}>
                <circle r={34} fill="#ffffff" stroke={stop.color} strokeWidth={5} />
                <circle r={26} fill={`${stop.color}18`} />
                <foreignObject x={-14} y={-14} width={28} height={28}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28 }}>
                    <Icon size={22} color={stop.color} />
                  </div>
                </foreignObject>
                <g transform={`translate(0, ${isAbove ? 72 : -72})`}>
                  <rect x={-106} y={-32} width={212} height={64} rx={16} fill="#ffffff" stroke={`${stop.color}44`} strokeWidth={2} />
                  <text
                    x={0}
                    y={-8}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={800}
                    fill={stop.color}
                    letterSpacing={1}
                  >
                    BÖLÜM {stop.num}
                  </text>
                  <text
                    x={0}
                    y={15}
                    textAnchor="middle"
                    fontSize={15}
                    fontWeight={700}
                    fill="#0f172a"
                  >
                    {stop.title}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Yol boyunca kayan BİT rehberi */}
          <BitRobot
            x={140 + travel * 1000}
            y={220 + Math.sin(travel * Math.PI * 3) * 18}
            scale={0.72}
            accent="#0284c7"
            time={time}
            mood="happy"
            lookDir={1}
            label
          />
        </svg>
      </div>
    );
  }

  // intro-world: "Yapay zekâ her işi aynı şekilde mi yapar?"
  const c2 = sentenceCue(scene, 'intro-02', time, 1.1);
  const c3 = sentenceCue(scene, 'intro-03', time, 0.9);
  const camScale = 1 + Math.sin(clamp(sceneProgress) * Math.PI) * 0.06;
  const orbitAngle = time * 0.35;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at 50% 44%, #ffffff 0%, #eaf4fc 60%, #dbeafe 100%)',
        overflow: 'hidden',
      }}
    >
      <div className="stage-grid-bg" />

      {/* Camera rig */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: '640px 350px',
        }}
      >
        <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
          {/* 2.5D yörünge halkaları */}
          <ellipse cx={640} cy={380} rx={395} ry={142} fill="none" stroke="#0284c7" strokeOpacity={0.18} strokeWidth={2} strokeDasharray="10 10" />
          <ellipse cx={640} cy={380} rx={270} ry={96} fill="none" stroke="#38bdf8" strokeOpacity={0.25} strokeWidth={1.8} />

          {/* Merkez bağlantıları */}
          {DOMAINS.map((d, i) => {
            const rad = ((d.angle * Math.PI) / 180) + Math.sin(orbitAngle + i) * 0.06;
            const px = 640 + Math.cos(rad) * 380;
            const py = 380 + Math.sin(rad) * 140;
            return (
              <line
                key={`l-${d.label}`}
                x1={640}
                y1={360}
                x2={px}
                y2={py}
                stroke={d.color}
                strokeWidth={2.5}
                strokeOpacity={0.35 * (0.3 + c2 * 0.7)}
                strokeDasharray="6 6"
                strokeDashoffset={-time * 28}
              />
            );
          })}

          {/* Hareketli veri parçacıkları */}
          {DOMAINS.map((d, i) => {
            const rad = ((d.angle * Math.PI) / 180) + Math.sin(orbitAngle + i) * 0.06;
            const px = 640 + Math.cos(rad) * 380;
            const py = 380 + Math.sin(rad) * 140;
            const t = (time * 0.6 + i * 0.21) % 1;
            return (
              <circle
                key={`p-${d.label}`}
                cx={640 + (px - 640) * t}
                cy={360 + (py - 360) * t}
                r={5.5}
                fill={d.color}
                opacity={c2 * 0.9}
              />
            );
          })}

          {/* Merkezde BİT rehberi */}
          <BitRobot
            x={640}
            y={360}
            scale={1.32}
            accent="#0284c7"
            time={time}
            mood={c3 > 0.2 ? 'happy' : 'curious'}
            lookDir={Math.sin(time * 0.8)}
            showScanner={c2 > 0.1}
            label
          />
        </svg>

        {/* 5 alan düğümü (Metin, Görsel, Ses, Çeviri, Grafik) */}
        {DOMAINS.map((d, i) => {
          const rad = ((d.angle * Math.PI) / 180) + Math.sin(orbitAngle + i) * 0.06;
          const px = 640 + Math.cos(rad) * 380;
          const py = 380 + Math.sin(rad) * 140;
          const Icon = d.icon;
          const reveal = easeOutBack(clamp(0.4 + c2 * 0.6));
          return (
            <div
              key={d.label}
              style={{
                position: 'absolute',
                left: px - 86,
                top: py - 38,
                width: 172,
                padding: '12px 14px',
                borderRadius: 18,
                background: '#ffffff',
                border: `2.5px solid ${d.color}55`,
                boxShadow: `0 16px 32px ${d.color}1e`,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                transform: `scale(${reveal})`,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: `${d.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={22} color={d.color} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', lineHeight: 1.15 }}>
                  {d.label}
                </div>
                <div style={{ fontSize: 11.5, color: '#475569', fontWeight: 600 }}>
                  {d.desc}
                </div>
              </div>
            </div>
          );
        })}

        {/* Açılış merak sorusu */}
        <div
          style={{
            position: 'absolute',
            top: 80,
            left: 80,
            right: 80,
            textAlign: 'center',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '6px 14px',
              borderRadius: 999,
              background: '#0284c718',
              color: '#0369a1',
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.4,
              marginBottom: 10,
            }}
          >
            BAŞLAYALIM
          </span>
          <h1
            className="display-font"
            style={{
              fontSize: 44,
              fontWeight: 700,
              color: '#0f172a',
              letterSpacing: '-0.02em',
            }}
          >
            Yapay zekâ her işi aynı şekilde mi yapar?
          </h1>
          <div
            style={{
              marginTop: 8,
              fontSize: 18,
              color: '#334155',
              fontWeight: 600,
              opacity: c3,
              transform: `translateY(${(1 - c3) * 10}px)`,
            }}
          >
            Her araç belirli bir görev için tasarlanmıştır.
          </div>
        </div>
      </div>
    </div>
  );
};
