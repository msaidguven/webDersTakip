'use client';
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { NarrativeStyleDefinition, VisualLayoutArchetype } from '../../types/narrativeLibrary';
import { SceneDefinition } from '../../types/scenePlan';

interface WidgetProps {
  scene: SceneDefinition;
  styleDef: NarrativeStyleDefinition;
  onScreenTexts: string[];
  activeItemIndex: number;
  titleText: string;
}

export const ScienceSimulationWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const combined = `${titleText} ${scene.narrationText || ''} ${onScreenTexts.join(' ')}`.toLowerCase();
  const isOptics = /(ışık|yansıma|ayna|gelme açısı|normal|düzgün|dağınık)/.test(combined);
  const isCell = /(hücre|mitoz|mayoz|bölünme|kromozom|çekirdek)/.test(combined);

  const pulse = Math.sin(frame * 0.12) * 0.5 + 0.5;
  const rayProgress = (frame % 90) / 90;
  const phaseStep = Math.floor((frame / 55) % 4);

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'rgba(255, 255, 255, 0.96)',
        border: `1.5px solid ${styleDef.palette.primary}33`,
        boxShadow: '0 22px 52px rgba(2, 132, 199, 0.14)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top animated simulation canvas */}
      <div
        style={{
          height: 310,
          background: 'linear-gradient(160deg, #0F172A 0%, #1E293B 65%, #0F2942 100%)',
          position: 'relative',
          padding: 16,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 18,
            padding: '5px 12px',
            borderRadius: 999,
            background: 'rgba(56, 189, 248, 0.18)',
            border: '1px solid rgba(56, 189, 248, 0.45)',
            color: '#7DD3FC',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '0.06em',
          }}
        >
          {isOptics
            ? 'OPTİK SİMÜLASYON · GELME VE YANSIMA'
            : isCell
              ? 'MİKROSKOBİK SÜREÇ · HÜCRE EVRELERİ'
              : 'BİLİMSEL SÜREÇ SİMÜLASYONU'}
        </div>

        <svg viewBox="0 0 800 280" style={{ width: '100%', height: '100%' }}>
          {isOptics ? (
            <>
              {/* Mirror surface */}
              <line x1={120} y1={225} x2={680} y2={225} stroke="#94A3B8" strokeWidth={6} strokeLinecap="round" />
              {Array.from({ length: 18 }).map((_, i) => (
                <line
                  key={i}
                  x1={135 + i * 30}
                  y1={228}
                  x2={125 + i * 30}
                  y2={242}
                  stroke="#64748B"
                  strokeWidth={2}
                />
              ))}
              {/* Normal line */}
              <line x1={400} y1={40} x2={400} y2={225} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="8 6" />
              <text x={412} y={58} fill="#7DD3FC" fontSize={15} fontWeight={700}>
                Normal (N)
              </text>
              {/* Incident ray */}
              <line x1={190} y1={55} x2={400} y2={225} stroke="#FBBF24" strokeWidth={4.5} />
              <circle
                cx={interpolate(rayProgress, [0, 0.5], [190, 400], { extrapolateRight: 'clamp' })}
                cy={interpolate(rayProgress, [0, 0.5], [55, 225], { extrapolateRight: 'clamp' })}
                r={rayProgress <= 0.5 ? 7 : 0}
                fill="#FEF08A"
              />
              {/* Reflected ray */}
              <line x1={400} y1={225} x2={610} y2={55} stroke="#22D3EE" strokeWidth={4.5} />
              <circle
                cx={interpolate(rayProgress, [0.5, 1], [400, 610], { extrapolateLeft: 'clamp' })}
                cy={interpolate(rayProgress, [0.5, 1], [225, 55], { extrapolateLeft: 'clamp' })}
                r={rayProgress >= 0.5 ? 7 : 0}
                fill="#A5F3FC"
              />
              {/* Angle arcs & labels */}
              <path d="M 355 188 A 56 56 0 0 1 400 169" fill="none" stroke="#FBBF24" strokeWidth={2.5} />
              <path d="M 400 169 A 56 56 0 0 1 445 188" fill="none" stroke="#22D3EE" strokeWidth={2.5} />
              <text x={245} y={132} fill="#FDE68A" fontSize={15} fontWeight={700}>
                Gelen Işın (i)
              </text>
              <text x={505} y={132} fill="#A5F3FC" fontSize={15} fontWeight={700}>
                Yansıyan Işın (r)
              </text>
              <text x={400} y={265} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={700}>
                Düzlem Ayna Yüzeyi · Gelme Açısı = Yansıma Açısı
              </text>
            </>
          ) : isCell ? (
            <>
              {/* Cell division stages animated */}
              {[0, 1, 2, 3].map((stage) => {
                const cx = 130 + stage * 180;
                const active = stage === phaseStep;
                const sep = stage === 2 ? 14 : stage === 3 ? 30 : 0;
                return (
                  <g key={stage} opacity={active ? 1 : 0.45}>
                    {stage === 3 ? (
                      <>
                        <circle cx={cx - 24} cy={145} r={42} fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth={3} />
                        <circle cx={cx + 24} cy={145} r={42} fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth={3} />
                        <circle cx={cx - 24} cy={145} r={14} fill="#818CF8" />
                        <circle cx={cx + 24} cy={145} r={14} fill="#818CF8" />
                      </>
                    ) : (
                      <>
                        <ellipse
                          cx={cx}
                          cy={145}
                          rx={54 + sep * 0.5}
                          ry={52 - sep * 0.15}
                          fill="rgba(56,189,248,0.16)"
                          stroke={active ? '#22D3EE' : '#64748B'}
                          strokeWidth={active ? 3.5 : 2}
                        />
                        <circle cx={cx - sep} cy={145} r={12} fill="#FBBF24" />
                        <circle cx={cx + sep} cy={145} r={12} fill="#818CF8" />
                      </>
                    )}
                    <text x={cx} y={232} textAnchor="middle" fill={active ? '#7DD3FC' : '#94A3B8'} fontSize={14} fontWeight={800}>
                      Evre {stage + 1}
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            <>
              {/* Generic dynamic scientific flow */}
              {[0, 1, 2].map((nodeIdx) => {
                const cx = 170 + nodeIdx * 230;
                const active = nodeIdx === activeItemIndex % 3;
                return (
                  <g key={nodeIdx}>
                    {nodeIdx < 2 && (
                      <line
                        x1={cx + 68}
                        y1={145}
                        x2={cx + 162}
                        y2={145}
                        stroke="#38BDF8"
                        strokeWidth={3.5}
                        strokeDasharray="8 6"
                        strokeDashoffset={-frame * 1.4}
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={145}
                      r={active ? 56 + pulse * 4 : 50}
                      fill={active ? 'rgba(14,165,233,0.28)' : 'rgba(30,41,59,0.8)'}
                      stroke={active ? '#38BDF8' : '#475569'}
                      strokeWidth={3}
                    />
                    <text x={cx} y={151} textAnchor="middle" fill="#F8FAFC" fontSize={22} fontWeight={900}>
                      0{nodeIdx + 1}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>

      {/* Bottom synchronized steps */}
      <div style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {onScreenTexts.slice(0, 3).map((txt, idx) => {
          const active = idx === activeItemIndex;
          return (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
                border: active ? `2px solid ${styleDef.palette.primary}` : '1px solid #E2E8F0',
                fontSize: 20,
                fontWeight: active ? 700 : 500,
                color: '#0F172A',
              }}
            >
              {txt}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ExperimentLabWidget: React.FC<WidgetProps> = ({
  styleDef,
  onScreenTexts,
  activeItemIndex,
}) => {
  const steps = ['Amaç', 'Düzenek', 'Gözlem', 'Sonuç'];
  const activeStage = Math.min(3, activeItemIndex);

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'rgba(255,255,255,0.97)',
        border: `1.5px solid ${styleDef.palette.primary}40`,
        boxShadow: '0 22px 52px rgba(3, 105, 161, 0.14)',
        padding: '26px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {steps.map((label, idx) => {
          const active = idx <= activeStage;
          return (
            <div
              key={label}
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                background: active
                  ? `linear-gradient(135deg, ${styleDef.palette.primary}, ${styleDef.palette.secondary})`
                  : '#F1F5F9',
                color: active ? '#FFFFFF' : '#64748B',
                fontSize: 15,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              {idx + 1}. {label}
            </div>
          );
        })}
      </div>

      {onScreenTexts.map((txt, idx) => {
        const active = idx === activeItemIndex;
        return (
          <div
            key={idx}
            style={{
              padding: '18px 22px',
              borderRadius: 14,
              background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
              borderLeft: `6px solid ${active ? styleDef.palette.primary : '#CBD5E1'}`,
              fontSize: 22,
              fontWeight: active ? 700 : 500,
              color: '#0F172A',
            }}
          >
            {txt}
          </div>
        );
      })}
    </div>
  );
};

export const MathStepBoardWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
}) => {
  const frame = useCurrentFrame();
  const mathPayload = scene.visualPayload?.mathVisual;
  const combined = `${scene.narrationText || ''} ${onScreenTexts.join(' ')}`;
  const fractionMatch = combined.match(/(\d+)\s*\/\s*(\d+)/);
  const num = mathPayload?.fraction
    ? Math.min(12, Math.max(0, mathPayload.fraction.numerator))
    : fractionMatch
      ? Math.min(12, Math.max(1, Number(fractionMatch[1])))
      : 3;
  const den = mathPayload?.fraction
    ? Math.min(12, Math.max(1, mathPayload.fraction.denominator))
    : fractionMatch
      ? Math.min(12, Math.max(num, Number(fractionMatch[2])))
      : 4;

  const fillReveal = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const steps =
    mathPayload?.steps && mathPayload.steps.length > 0
      ? mathPayload.steps.map((s) => (s.note ? `${s.expr} — ${s.note}` : s.expr))
      : onScreenTexts;

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: '#FFFFFF',
        backgroundImage:
          'linear-gradient(to right, rgba(124, 58, 237, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 58, 237, 0.06) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        border: `2px solid ${styleDef.palette.primary}33`,
        boxShadow: '0 22px 52px rgba(91, 33, 182, 0.13)',
        padding: '26px 30px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {mathPayload?.formula && (
        <div
          style={{
            padding: '12px 18px',
            borderRadius: 14,
            background: 'linear-gradient(135deg, #5B21B6, #2563EB)',
            color: '#FFFFFF',
            fontSize: 24,
            fontWeight: 800,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          {mathPayload.formula}
        </div>
      )}

      {/* Visual Fraction / Number Line Strip */}
      <div
        style={{
          padding: '16px 20px',
          borderRadius: 16,
          background: '#F5F3FF',
          border: '1.5px solid #DDD6FE',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 800, color: '#5B21B6' }}>
          <span>{mathPayload?.fraction?.label || 'GÖRSEL MODELLEME'}</span>
          <span>
            {num} / {den} Parça
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${den}, 1fr)`, gap: 6, height: 38 }}>
          {Array.from({ length: den }).map((_, i) => {
            const filled = i < num;
            return (
              <div
                key={i}
                style={{
                  borderRadius: 8,
                  background: filled ? '#7C3AED' : '#FFFFFF',
                  border: '2px solid #7C3AED',
                  opacity: filled ? fillReveal : 0.7,
                }}
              />
            );
          })}
        </div>
      </div>

      {steps.map((txt, idx) => {
        const active = idx === activeItemIndex;
        return (
          <div
            key={idx}
            style={{
              padding: '16px 20px',
              borderRadius: 14,
              background: active ? '#EDE9FE' : 'rgba(248, 250, 252, 0.92)',
              border: active ? '2px solid #7C3AED' : '1.5px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontSize: 23,
              fontWeight: active ? 700 : 600,
              color: '#0F172A',
            }}
          >
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 8,
                background: active ? '#7C3AED' : '#DDD6FE',
                color: active ? '#FFFFFF' : '#5B21B6',
                fontSize: 14,
                fontWeight: 900,
              }}
            >
              Adım {idx + 1}
            </span>
            <span>{txt}</span>
          </div>
        );
      })}
    </div>
  );
};

export const ComparisonMatrixWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
}) => {
  const compPayload = scene.visualPayload?.comparisonVisual;
  const rows =
    compPayload?.rows && compPayload.rows.length > 0
      ? compPayload.rows
      : onScreenTexts.map((line, idx) => {
          const parts = line.split(/[:|]/);
          return {
            label: parts[0]?.trim() || `Kriter ${idx + 1}`,
            left: parts[1]?.trim() || line,
            right: parts.slice(2).join(' ').trim() || '',
          };
        });

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'rgba(255,255,255,0.97)',
        border: `1.5px solid ${styleDef.palette.primary}38`,
        boxShadow: '0 22px 52px rgba(13, 148, 136, 0.14)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: compPayload?.rightTitle ? '0.32fr 0.34fr 0.34fr' : '0.42fr 0.58fr',
          background: `linear-gradient(135deg, ${styleDef.palette.primary}, ${styleDef.palette.secondary})`,
          color: '#FFFFFF',
          padding: '14px 24px',
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: '0.05em',
        }}
      >
        <span>{compPayload?.leftTitle ? 'ÖLÇÜT' : 'KAVRAM / ÖLÇÜT'}</span>
        <span>{compPayload?.leftTitle || 'KARŞILAŞTIRMA & ÖZELLİK'}</span>
        {compPayload?.rightTitle && <span>{compPayload.rightTitle}</span>}
      </div>
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map((row, idx) => {
          const active = idx === activeItemIndex;
          return (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: compPayload?.rightTitle ? '0.32fr 0.34fr 0.34fr' : '0.42fr 0.58fr',
                gap: 14,
                padding: '16px 18px',
                borderRadius: 14,
                background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
                border: active ? `2px solid ${styleDef.palette.primary}` : '1.5px solid #E2E8F0',
                alignItems: 'center',
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 800, color: styleDef.palette.badgeText }}>{row.label}</div>
              <div style={{ fontSize: 19, fontWeight: active ? 700 : 500, color: '#0F172A' }}>{row.left}</div>
              {compPayload?.rightTitle && (
                <div style={{ fontSize: 19, fontWeight: active ? 700 : 500, color: '#334155' }}>{row.right}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const System3DFlowWidget: React.FC<WidgetProps> = ({
  styleDef,
  onScreenTexts,
  activeItemIndex,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const orbit = frame * 0.04;

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'linear-gradient(155deg, #1E1B4B 0%, #0F172A 100%)',
        border: '1.5px solid rgba(129, 140, 248, 0.35)',
        boxShadow: '0 24px 56px rgba(30, 27, 75, 0.28)',
        padding: '24px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: '#A5B4FC', fontSize: 13, fontWeight: 800, letterSpacing: '0.08em' }}>
          3B SİSTEM MİMARİSİ & BİLEŞEN AKIŞI
        </span>
        <span style={{ color: '#67E8F9', fontSize: 13, fontWeight: 700 }}>{titleText.slice(0, 28)}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        {onScreenTexts.map((txt, idx) => {
          const active = idx === activeItemIndex;
          const floatY = Math.sin(orbit + idx * 1.4) * 3;
          return (
            <div
              key={idx}
              style={{
                transform: `translateY(${floatY}px)`,
                padding: '16px 20px',
                borderRadius: 16,
                background: active ? 'rgba(79, 70, 229, 0.34)' : 'rgba(30, 41, 59, 0.72)',
                border: active ? '2px solid #22D3EE' : '1px solid rgba(148, 163, 184, 0.25)',
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontSize: 21,
                fontWeight: active ? 700 : 500,
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: active ? '#22D3EE' : 'rgba(129, 140, 248, 0.25)',
                  color: active ? '#0F172A' : '#E0E7FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 16,
                }}
              >
                {idx + 1}
              </span>
              <span>{txt}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const StoryScenarioWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const story = scene.visualPayload?.storyVisual;
  const beats =
    story?.dialogue && story.dialogue.length > 0
      ? story.dialogue
      : onScreenTexts.map((line, idx) => {
          const colonIdx = line.indexOf(':');
          if (colonIdx > 1 && colonIdx < 24) {
            return { speaker: line.slice(0, colonIdx).trim(), line: line.slice(colonIdx + 1).trim() };
          }
          return { speaker: idx % 2 === 0 ? 'Anlatıcı' : 'Öğrenci', line };
        });

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'rgba(255, 255, 255, 0.97)',
        border: `1.5px solid ${styleDef.palette.primary}38`,
        boxShadow: '0 22px 52px rgba(234, 88, 12, 0.14)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          padding: '14px 24px',
          background: `linear-gradient(135deg, ${styleDef.palette.primary}, ${styleDef.palette.secondary})`,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 15,
          fontWeight: 800,
        }}
      >
        <span>HİKÂYE & SENARYO SAHNESİ</span>
        <span>{story?.setting || titleText.slice(0, 32)}</span>
      </div>

      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {beats.map((beat, idx) => {
          const active = idx === activeItemIndex;
          const isRight = idx % 2 === 1;
          const pop = interpolate(frame, [idx * 5, idx * 5 + 12], [0.92, 1], { extrapolateRight: 'clamp' });
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: isRight ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
                gap: 12,
                transform: `scale(${active ? 1.02 : pop})`,
              }}
            >
              <div
                style={{
                  minWidth: 92,
                  padding: '8px 12px',
                  borderRadius: 12,
                  background: active ? styleDef.palette.primary : styleDef.palette.surfaceTint,
                  color: active ? '#FFFFFF' : styleDef.palette.badgeText,
                  fontSize: 14,
                  fontWeight: 800,
                  textAlign: 'center',
                  flexShrink: 0,
                }}
              >
                {beat.speaker}
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 16,
                  background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
                  border: active ? `2px solid ${styleDef.palette.primary}` : '1.5px solid #E2E8F0',
                  fontSize: 20,
                  fontWeight: active ? 700 : 500,
                  color: '#0F172A',
                  lineHeight: 1.4,
                }}
              >
                {beat.line}
              </div>
            </div>
          );
        })}

        {story?.takeaway && (
          <div
            style={{
              marginTop: 4,
              padding: '12px 16px',
              borderRadius: 12,
              background: '#FEF3C7',
              border: '1.5px solid #F59E0B',
              color: '#92400E',
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            Ana Çıkarım: {story.takeaway}
          </div>
        )}
      </div>
    </div>
  );
};

export const DocumentaryArchiveWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const archive = scene.visualPayload?.archiveVisual;
  const facts =
    archive?.facts && archive.facts.length > 0
      ? archive.facts
      : onScreenTexts.map((line, idx) => {
          const colonIdx = line.indexOf(':');
          return colonIdx > 1 && colonIdx < 28
            ? { label: line.slice(0, colonIdx).trim(), value: line.slice(colonIdx + 1).trim() }
            : { label: `Belge Notu ${idx + 1}`, value: line };
        });

  const reveal = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'linear-gradient(155deg, #FFFBEB 0%, #FEF3C7 100%)',
        border: '2px solid #D9770644',
        boxShadow: '0 22px 52px rgba(146, 64, 14, 0.14)',
        overflow: 'hidden',
        opacity: reveal,
      }}
    >
      <div
        style={{
          padding: '14px 24px',
          background: 'linear-gradient(135deg, #92400E, #B45309)',
          color: '#FEF3C7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 15,
          fontWeight: 800,
        }}
      >
        <span>{archive?.documentTitle || 'TARİHÎ BELGE & ARŞİV DOSYASI'}</span>
        <span
          style={{
            padding: '4px 10px',
            borderRadius: 8,
            background: 'rgba(255,255,255,0.16)',
            fontSize: 13,
          }}
        >
          {archive?.dateBadge || titleText.slice(0, 24)}
        </span>
      </div>

      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {archive?.quote && (
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.8)',
              borderLeft: '5px solid #B45309',
              fontSize: 19,
              fontStyle: 'italic',
              fontWeight: 700,
              color: '#78350F',
            }}
          >
            “{archive.quote}”
          </div>
        )}

        {facts.map((fact, idx) => {
          const active = idx === activeItemIndex;
          return (
            <div
              key={idx}
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: active ? '#FFFFFF' : 'rgba(255,255,255,0.68)',
                border: active ? `2px solid ${styleDef.palette.primary}` : '1px solid #FDE68A',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 900, color: '#B45309', textTransform: 'uppercase' }}>
                {fact.label}
              </span>
              <span style={{ fontSize: 20, fontWeight: active ? 700 : 500, color: '#1E293B' }}>{fact.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const TimelineRailWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
}) => {
  const frame = useCurrentFrame();
  const tl = scene.visualPayload?.timelineVisual;
  const events: { date: string; title: string; detail?: string }[] =
    tl?.events && tl.events.length > 0
      ? tl.events
      : onScreenTexts.map((line, idx) => {
          const colonIdx = line.indexOf(':');
          return colonIdx > 1 && colonIdx < 24
            ? { date: line.slice(0, colonIdx).trim(), title: line.slice(colonIdx + 1).trim() }
            : { date: `Aşama ${idx + 1}`, title: line };
        });

  const railProgress = interpolate(frame, [0, 35], [0, 100], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'rgba(255,255,255,0.97)',
        border: `1.5px solid ${styleDef.palette.primary}38`,
        boxShadow: '0 22px 52px rgba(15, 23, 42, 0.12)',
        padding: '22px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 15, fontWeight: 900, color: styleDef.palette.badgeText, letterSpacing: '0.06em' }}>
          KRONOLOJİK ZAMAN ŞERİDİ
        </span>
        {tl?.eraLabel && (
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              background: styleDef.palette.surfaceTint,
              color: styleDef.palette.badgeText,
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            {tl.eraLabel}
          </span>
        )}
      </div>

      <div style={{ position: 'relative', paddingLeft: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          style={{
            position: 'absolute',
            left: 9,
            top: 8,
            bottom: 8,
            width: 4,
            borderRadius: 4,
            background: '#E2E8F0',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: `${railProgress}%`,
              background: `linear-gradient(180deg, ${styleDef.palette.primary}, ${styleDef.palette.secondary})`,
            }}
          />
        </div>

        {events.map((ev, idx) => {
          const active = idx === activeItemIndex;
          return (
            <div key={idx} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  position: 'absolute',
                  left: -24,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: active ? styleDef.palette.primary : '#FFFFFF',
                  border: `3px solid ${styleDef.palette.primary}`,
                  boxShadow: active ? `0 0 0 5px ${styleDef.palette.primary}33` : 'none',
                }}
              />
              <div
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 14,
                  background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
                  border: active ? `2px solid ${styleDef.palette.primary}` : '1.5px solid #E2E8F0',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, color: styleDef.palette.primary }}>{ev.date}</div>
                <div style={{ fontSize: 20, fontWeight: active ? 700 : 600, color: '#0F172A' }}>{ev.title}</div>
                {ev.detail && <div style={{ fontSize: 16, color: '#475569', marginTop: 2 }}>{ev.detail}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ConceptInfographicWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const info = scene.visualPayload?.infographicVisual;
  const pillars =
    info?.pillars && info.pillars.length > 0
      ? info.pillars
      : onScreenTexts.map((line, idx) => {
          const colonIdx = line.indexOf(':');
          return colonIdx > 1 && colonIdx < 28
            ? { title: line.slice(0, colonIdx).trim(), detail: line.slice(colonIdx + 1).trim() }
            : { title: `Anahtar Nokta ${idx + 1}`, detail: line };
        });

  const pulse = Math.sin(frame * 0.1) * 0.03 + 1;

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: 'rgba(255,255,255,0.97)',
        border: `1.5px solid ${styleDef.palette.primary}38`,
        boxShadow: '0 22px 52px rgba(37, 99, 235, 0.12)',
        padding: '22px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div
        style={{
          padding: '14px 20px',
          borderRadius: 16,
          background: `linear-gradient(135deg, ${styleDef.palette.primary}, ${styleDef.palette.secondary})`,
          color: '#FFFFFF',
          textAlign: 'center',
          fontSize: 22,
          fontWeight: 900,
          transform: `scale(${pulse})`,
        }}
      >
        {info?.centerConcept || titleText}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        {pillars.map((p, idx) => {
          const active = idx === activeItemIndex;
          return (
            <div
              key={idx}
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
                border: active ? `2px solid ${styleDef.palette.primary}` : '1.5px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: active ? styleDef.palette.primary : styleDef.palette.surfaceTint,
                  color: active ? '#FFFFFF' : styleDef.palette.badgeText,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                {idx + 1}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: styleDef.palette.badgeText }}>{p.title}</div>
                <div style={{ fontSize: 19, fontWeight: active ? 700 : 500, color: '#0F172A' }}>{p.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AnimatedMapWidget: React.FC<WidgetProps> = ({
  scene,
  styleDef,
  onScreenTexts,
  activeItemIndex,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const mapData = scene.visualPayload?.mapVisual;
  const points =
    mapData?.points && mapData.points.length > 0
      ? mapData.points
      : [
          { label: 'Başlangıç', lon: 32.86, lat: 39.93, role: 'origin' as const },
          { label: 'Merkez', lon: 39.61, lat: 37.5, role: 'milestone' as const },
          { label: 'Hedef', lon: 44.36, lat: 33.31, role: 'capital' as const },
        ];

  const project = (lon: number, lat: number): [number, number] => [
    ((lon + 12) / 125) * 720 + 40,
    ((56 - lat) / 42) * 230 + 25,
  ];
  const dashOffset = interpolate(frame, [0, 45], [240, 0], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 24,
        background: '#FFFFFF',
        border: `1.5px solid ${styleDef.palette.primary}38`,
        boxShadow: '0 22px 52px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ height: 270, background: '#DCE8F2', position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 16,
            padding: '5px 12px',
            borderRadius: 999,
            background: '#0F172A',
            color: '#F8FAFC',
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          {mapData?.regionTitle || titleText.slice(0, 34)}
        </div>
        <svg viewBox="0 0 800 280" style={{ width: '100%', height: '100%' }}>
          <path
            d="M 50 120 Q 150 85 260 105 Q 370 120 480 95 Q 600 75 740 85 L 750 210 Q 600 225 480 205 Q 350 245 260 215 Q 140 190 60 175 Z"
            fill="#EAE4D3"
            stroke="#94A3B8"
            strokeWidth={2}
          />
          {points.length >= 2 && (
            <polyline
              fill="none"
              stroke={styleDef.palette.primary}
              strokeWidth={4}
              strokeDasharray="10 6"
              strokeDashoffset={dashOffset}
              points={points.map((p) => project(p.lon, p.lat).join(',')).join(' ')}
            />
          )}
          {points.map((pt, idx) => {
            const [cx, cy] = project(pt.lon, pt.lat);
            const active = idx === activeItemIndex % points.length;
            return (
              <g key={pt.label}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={active ? 16 + Math.sin(frame * 0.2) * 4 : 9}
                  fill={`${styleDef.palette.primary}33`}
                />
                <circle cx={cx} cy={cy} r={active ? 7 : 5} fill={styleDef.palette.primary} stroke="#FFF" strokeWidth={2} />
                <rect x={cx - 52} y={cy - 36} width={104} height={24} rx={6} fill={active ? styleDef.palette.primary : '#1E293B'} />
                <text x={cx} y={cy - 20} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={800}>
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {onScreenTexts.slice(0, 3).map((txt, idx) => {
          const active = idx === activeItemIndex;
          return (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: active ? styleDef.palette.surfaceTint : '#F8FAFC',
                border: active ? `2px solid ${styleDef.palette.primary}` : '1px solid #E2E8F0',
                fontSize: 19,
                fontWeight: active ? 700 : 500,
                color: '#0F172A',
              }}
            >
              {txt}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export function renderNarrativeArchetypeWidget(
  archetype: VisualLayoutArchetype,
  props: WidgetProps
): React.ReactNode | null {
  switch (archetype) {
    case 'science-simulation':
      return <ScienceSimulationWidget {...props} />;
    case 'experiment-lab':
      return <ExperimentLabWidget {...props} />;
    case 'math-step-board':
      return <MathStepBoardWidget {...props} />;
    case 'comparison-matrix':
      return <ComparisonMatrixWidget {...props} />;
    case 'system-3d-flow':
      return <System3DFlowWidget {...props} />;
    case 'story-scenario':
      return <StoryScenarioWidget {...props} />;
    case 'documentary-archive':
      return <DocumentaryArchiveWidget {...props} />;
    case 'timeline-rail':
      return <TimelineRailWidget {...props} />;
    case 'concept-infographic':
      return <ConceptInfographicWidget {...props} />;
    case 'animated-map':
    case 'climate-geo-layer':
      return <AnimatedMapWidget {...props} />;
    default:
      return null;
  }
}
