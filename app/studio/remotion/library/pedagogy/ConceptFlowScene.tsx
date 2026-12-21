'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import {
  ConceptFlowAccent,
  ConceptFlowIcon,
  ConceptFlowNode,
  ConceptFlowSceneConfig,
} from '../../../types/sceneLibraryModels';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import { useSyncedTrigger } from '../../engine/syncTimelineEngine';
import { CONCEPT_FLOW_DARK_PALETTE } from '../../theme/lessonTheme';
import { NarrationBand } from '../shared/NarrationBand';

interface ConceptFlowSceneProps {
  scene: SceneDefinition;
  chapterIndex: number;
  totalChapters: number;
}

const renderNodeIcon = (icon: ConceptFlowIcon, accent: ConceptFlowAccent, size = 160) => {
  const palette = CONCEPT_FLOW_DARK_PALETTE.accents[accent];
  const stroke = palette.stroke;
  const fill = palette.softBg;

  switch (icon) {
    case 'army':
      // Asker kaskı silüeti (düz renk, basit)
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M12 36C12 22.5 21 13 33 13C44.5 13 52 21.5 52 34V37.5L56 41H8L12 36Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M16 41V48C16 50.5 18 52 20.5 52H26"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M21 25C24.5 20.5 29.5 18.5 36 18.5"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 8L50 15V30C50 42 42 51.5 32 56C22 51.5 14 42 14 30V15L32 8Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M24 32L29.5 37.5L41 25.5"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ship':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 10V36M32 13L47 29H32"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 38H53L47 48H17L11 38Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 54C16 52 20 52 24 54C28 56 32 56 36 54C40 52 44 52 52 54"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'pin':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 55C32 55 47 40.5 47 27C47 18.5 40.3 11.5 32 11.5C23.7 11.5 17 18.5 17 27C17 40.5 32 55 32 55Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="26.5" r="6" stroke={stroke} strokeWidth="2.8" />
        </svg>
      );
    case 'document':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M17 10H39L48 19V54H17V10Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M39 10V19H48" stroke={stroke} strokeWidth="2.8" strokeLinejoin="round" />
          <path
            d="M24 30H41M24 38H41M24 46H34"
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'antenna':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M32 26V54M22 54H42" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32" cy="23" r="4.5" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <path
            d="M21 14C16.5 19 16.5 27 21 32M43 14C47.5 19 47.5 27 43 32"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M14.5 9C8 16.5 8 29.5 14.5 37M49.5 9C56 16.5 56 29.5 49.5 37"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
    case 'flag':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M17 11V54" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path
            d="M17 14H48L42 24L48 34H17V14Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fort':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M14 21V13H21V18H28V13H36V18H43V13H50V21L47 26V51H17V26L14 21Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M26.5 51V39C26.5 36 29 33.5 32 33.5C35 33.5 37.5 36 37.5 39V51"
            stroke={stroke}
            strokeWidth="2.6"
          />
        </svg>
      );
    case 'people':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <circle cx="24" cy="22" r="7" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <circle cx="42" cy="25" r="5.5" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <path
            d="M11 49C11 41.5 16.5 36.5 24 36.5C31.5 36.5 37 41.5 37 49"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M37 49C37 43 40.8 39 45.5 39C50.2 39 53 43 53 49"
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

const FlowArrow: React.FC<{
  progress: number;
  width: number;
  accent: ConceptFlowAccent;
}> = ({ progress, width, accent }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.01) {
    return <div style={{ width, flexShrink: 0 }} />;
  }

  const accentPalette = CONCEPT_FLOW_DARK_PALETTE.accents[accent];
  const lineLength = Math.max(24, width - 22);
  const drawProgress = interpolate(clamped, [0, 0.75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const headOpacity = interpolate(clamped, [0.55, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        flexShrink: 0,
        alignSelf: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={width}
        height="40"
        viewBox={`0 0 ${width} 40`}
        fill="none"
        style={{ filter: `drop-shadow(0 0 10px ${accentPalette.glow})` }}
      >
        <line
          x1="4"
          y1="20"
          x2={4 + lineLength * drawProgress}
          y2="20"
          stroke={accentPalette.stroke}
          strokeWidth="4"
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
        <path
          d={`M ${width - 18} 9 L ${width - 4} 20 L ${width - 18} 31`}
          stroke={accentPalette.stroke}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={headOpacity}
        />
      </svg>
    </div>
  );
};

const FlowNodeCard: React.FC<{
  scene: SceneDefinition;
  node: ConceptFlowNode;
  index: number;
  cardWidth: number;
  arrowWidth: number;
  iconSize: number;
  titleSize: number;
  titleMinHeight: number;
  lineSize: number;
  showConnector: boolean;
}> = ({
  scene,
  node,
  index,
  cardWidth,
  arrowWidth,
  iconSize,
  titleSize,
  titleMinHeight,
  lineSize,
  showConnector,
}) => {
  const { progress } = useSyncedTrigger(scene, node.trigger);
  const isVisible = progress > 0.01;

  const opacity = interpolate(progress, [0, 0.45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const translateY = interpolate(progress, [0, 0.55], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const accentPalette = CONCEPT_FLOW_DARK_PALETTE.accents[node.accent];

  return (
    <React.Fragment>
      {index > 0 && showConnector && (
        <FlowArrow progress={progress} width={arrowWidth} accent={node.accent} />
      )}
      <div
        style={{
          width: cardWidth,
          minHeight: 380,
          borderRadius: 24,
          backgroundColor: CONCEPT_FLOW_DARK_PALETTE.cardBg,
          border: `2px solid ${isVisible ? accentPalette.stroke : CONCEPT_FLOW_DARK_PALETTE.cardBorder}`,
          boxShadow: isVisible ? `0 18px 46px ${accentPalette.glow}` : 'none',
          padding: iconSize < 140 ? '28px 20px' : '32px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          textAlign: 'center',
          opacity: isVisible ? opacity : 0,
          transform: `translateY(${translateY}px)`,
          boxSizing: 'border-box',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        {node.dateLabel && (
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              lineHeight: 1.2,
              color: accentPalette.stroke,
              backgroundColor: accentPalette.softBg,
              border: `1.5px solid ${accentPalette.stroke}`,
              borderRadius: 999,
              padding: '6px 18px',
              marginBottom: 14,
              maxWidth: '100%',
              whiteSpace: 'nowrap',
            }}
          >
            {node.dateLabel}
          </div>
        )}

        <div
          style={{
            height: iconSize < 140 ? 140 : 184,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: iconSize < 140 ? 14 : 18,
            filter: `drop-shadow(0 0 18px ${accentPalette.glow})`,
          }}
        >
          {renderNodeIcon(node.icon, node.accent, iconSize)}
        </div>

        <div
          style={{
            fontSize: titleSize,
            fontWeight: 750,
            lineHeight: 1.2,
            minHeight: titleMinHeight,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: CONCEPT_FLOW_DARK_PALETTE.titleText,
            marginBottom: 16,
            maxWidth: '100%',
            overflowWrap: 'break-word',
          }}
        >
          {node.title}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            width: '100%',
          }}
        >
          {node.lines.slice(0, 3).map((line, lineIdx) => (
            <div
              key={lineIdx}
              style={{
                fontSize: lineSize,
                lineHeight: 1.38,
                color: CONCEPT_FLOW_DARK_PALETTE.bodyText,
                overflowWrap: 'break-word',
                wordBreak: 'break-word',
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </React.Fragment>
  );
};

const DUST_PARTICLES = Array.from({ length: 14 }, (_, idx) => ({
  x: ((idx * 137) % 92) + 4,
  y: ((idx * 89) % 88) + 6,
  size: (idx % 3) + 2,
  speed: 0.12 + (idx % 4) * 0.05,
  opacity: 0.12 + (idx % 3) * 0.05,
}));

const DocumentaryBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const gridOffsetX = (frame * 0.35) % 120;
  const gridOffsetY = (frame * 0.2) % 120;
  const compassAngle = frame * 0.08;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Yavaş kayan enlem-boylam harita ızgarası */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <pattern
            id="doc-history-grid"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridOffsetX} ${gridOffsetY})`}
          >
            <path
              d="M 120 0 L 0 0 0 120"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1"
              strokeOpacity="0.06"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#doc-history-grid)" />
      </svg>

      {/* Silik dönen pusula / koordinat halkaları */}
      <svg
        width="760"
        height="760"
        viewBox="0 0 400 400"
        fill="none"
        style={{
          position: 'absolute',
          right: -140,
          bottom: -160,
          transform: `rotate(${compassAngle}deg)`,
          opacity: 0.07,
        }}
      >
        <circle cx="200" cy="200" r="180" stroke="#FBBF24" strokeWidth="1.2" strokeDasharray="6 10" />
        <circle cx="200" cy="200" r="135" stroke="#22D3EE" strokeWidth="1" />
        <circle cx="200" cy="200" r="85" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 8" />
        <path d="M200 10V390M10 200H390" stroke="#94A3B8" strokeWidth="1" />
      </svg>

      {/* Hafif süzülen belgesel ışık parçacıkları */}
      {DUST_PARTICLES.map((p, idx) => {
        const yPos = (p.y - frame * p.speed + 100) % 100;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: idx % 2 === 0 ? '#FBBF24' : '#22D3EE',
              opacity: p.opacity,
            }}
          />
        );
      })}
    </div>
  );
};

export const ConceptFlowScene: React.FC<ConceptFlowSceneProps> = ({
  scene,
  chapterIndex,
  totalChapters,
}) => {
  const config: ConceptFlowSceneConfig =
    scene.componentConfig?.kind === 'ConceptFlowScene'
      ? scene.componentConfig
      : {
          kind: 'ConceptFlowScene',
          heading: scene.title,
          nodes: [],
        };

  const nodes = config.nodes.slice(0, 5);
  const count = nodes.length;
  const showConnector = (config.connector ?? 'arrow') === 'arrow';
  const arrowWidth = count <= 2 ? 100 : count === 3 ? 96 : count === 4 ? 56 : 36;
  const gapBetweenCards = showConnector ? 0 : 28;
  const totalGap = Math.max(0, count - 1) * (showConnector ? arrowWidth : gapBetweenCards);
  const cardWidth =
    count <= 2
      ? 640
      : count === 3
        ? 500
        : Math.floor((1920 - 160 - totalGap) / Math.max(1, count));
  const iconSize = count >= 5 ? 120 : 160;
  const titleSize = count >= 5 ? 34 : 40;
  const lineSize = count >= 5 ? 22 : 26;
  const maxCharsPerLine = Math.max(10, Math.floor((cardWidth - 48) / (titleSize * 0.56)));
  const maxTitleLines = nodes.reduce((max, n) => {
    const estimated = Math.max(1, Math.ceil(n.title.length / maxCharsPerLine));
    return Math.min(3, Math.max(max, estimated));
  }, 1);
  const titleMinHeight = Math.round(maxTitleLines * titleSize * 1.22);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
      theme="legacy-dark"
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: CONCEPT_FLOW_DARK_PALETTE.backgroundRadial,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 60,
          padding: '84px 80px 220px',
          boxSizing: 'border-box',
        }}
      >
        <DocumentaryBackdrop />
        <h2
          style={{
            margin: 0,
            fontSize: 56,
            fontWeight: 750,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            color: CONCEPT_FLOW_DARK_PALETTE.titleText,
            textAlign: 'center',
            maxWidth: 1640,
          }}
        >
          {config.heading}
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            justifyContent: 'center',
            gap: gapBetweenCards,
          }}
        >
          {nodes.map((node, index) => (
            <FlowNodeCard
              key={node.id}
              scene={scene}
              node={node}
              index={index}
              cardWidth={cardWidth}
              arrowWidth={arrowWidth}
              iconSize={iconSize}
              titleSize={titleSize}
              titleMinHeight={titleMinHeight}
              lineSize={lineSize}
              showConnector={showConnector}
            />
          ))}
        </div>
        <NarrationBand
          scene={scene}
          accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
        />
      </div>
    </DocumentaryShell>
  );
};
