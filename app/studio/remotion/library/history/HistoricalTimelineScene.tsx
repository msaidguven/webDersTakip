'use client';
import React from 'react';
import { HistoricalTimelineSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import {
  AnimatedVectorArrow,
  computeTriggerProgressAtSec,
  LayeredStageComposer,
  SvgPathDraw,
  useSceneSyncClock,
} from '../../engine';
import { getLessonTheme } from '../../theme/lessonTheme';

export interface HistoricalTimelineSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const HistoricalTimelineScene: React.FC<HistoricalTimelineSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress, frame } = useSceneSyncClock(scene);
  const theme = getLessonTheme(scene.lessonTheme || 'legacy-light');

  const config: HistoricalTimelineSceneConfig =
    scene.componentConfig?.kind === 'HistoricalTimelineScene'
      ? scene.componentConfig
      : {
          kind: 'HistoricalTimelineScene',
          eraTitle: scene.overlays.titleText || scene.title,
          events: [
            {
              id: 'ev-1',
              dateLabel: 'MÖ 220',
              title: 'Asya Hun Devleti',
              summary: 'Teoman tarafından Ötüken merkezli kurulan bilinen ilk teşkilatlı Türk devleti.',
              causeEffectLinkToNext: 'Boylar federasyonu geleneği',
            },
            {
              id: 'ev-2',
              dateLabel: 'MS 552',
              title: 'I. Göktürk Devleti',
              summary: 'Bumin Kağan önderliğinde Türk adını resmî devlet adı olarak kullanan ilk devlet.',
              causeEffectLinkToNext: 'Yazılı kültür ve Orhun mirası',
            },
            {
              id: 'ev-3',
              dateLabel: 'MS 744',
              title: 'Uygur Devleti',
              summary: 'Karabalgasun merkezli yerleşik şehir kültürü, mimari ve matbaa gelişimi.',
            },
          ],
        };

  const events = config.events.slice(0, 6);
  if (frame === 0) console.info('[trigger-starts]', scene.id, events.map((ev) => ({ item: ev.title, startSec: ev.trigger ? computeTriggerProgressAtSec({ currentSec: 0, trigger: ev.trigger, audio: scene.sceneAudio, scene }).window.startSec : null })));
  const count = Math.max(2, events.length);
  const startX = 210;
  const endX = 1710;
  const railY = 540;
  const stepX = (endX - startX) / (count - 1);

  const railProgress = Math.min(1, sceneProgress / 0.35);

  const activeIdx = (() => {
    let latest = 0;
    for (let i = 0; i < events.length; i++) {
      const tr = events[i].trigger;
      const p = tr
        ? computeTriggerProgressAtSec({
            currentSec,
            trigger: tr,
            audio: scene.sceneAudio,
            scene,
          }).progress
        : sceneProgress >= (i / count) * 0.82
          ? 1
          : 0;
      if (p > 0.1) latest = i;
    }
    return latest;
  })();

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor="#B45309"
      theme={scene.lessonTheme || 'legacy-light'}
    >
      <CinematicCameraRig
        camera={scene.camera}
        keyframes={scene.cameraTimeline}
        audio={scene.sceneAudio}
        scene={scene}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#B45309"
        theme={scene.lessonTheme || 'legacy-light'}
      >
        <LayeredStageComposer
          scene={scene}
          backgroundStyle={{
            background:
              'radial-gradient(circle at 50% 35%, #FFFBEB 0%, #F7EFE1 55%, #EDE4D3 100%)',
          }}
          layers={[
            {
              id: 'timeline-svg-rail',
              kind: 'diagram',
              zIndex: 2,
              render: (
                <svg width={1920} height={1080} viewBox="0 0 1920 1080">
                  {/* Arka plan dekoratif dönem çizgileri */}
                  {[220, 540, 860].map((y) => (
                    <line
                      key={y}
                      x1={96}
                      y1={y}
                      x2={1824}
                      y2={y}
                      stroke="rgba(180, 83, 9, 0.10)"
                      strokeDasharray="6 8"
                    />
                  ))}

                  {/* Ana Zaman Rayı */}
                  <line
                    x1={startX - 50}
                    y1={railY}
                    x2={endX + 50}
                    y2={railY}
                    stroke="rgba(146, 64, 14, 0.22)"
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                  <SvgPathDraw
                    d={`M ${startX - 50} ${railY} L ${endX + 50} ${railY}`}
                    progress={railProgress}
                    stroke="#B45309"
                    strokeWidth={8}
                  />

                  {/* Olaylar Arası Neden-Sonuç Yay Okları */}
                  {events.slice(0, -1).map((ev, idx) => {
                    const x1 = startX + idx * stepX;
                    const x2 = startX + (idx + 1) * stepX;
                    const nextEv = events[idx + 1];
                    const linkProg = nextEv.trigger
                      ? computeTriggerProgressAtSec({
                          currentSec,
                          trigger: nextEv.trigger,
                          audio: scene.sceneAudio,
                          scene,
                        }).progress
                      : Math.min(1, Math.max(0, (sceneProgress - ((idx + 1) / count) * 0.78) / 0.18));

                    return (
                      <AnimatedVectorArrow
                        key={`link-${ev.id}`}
                        from={{ x: x1 + 24, y: railY }}
                        to={{ x: x2 - 24, y: railY }}
                        arcHeight={idx % 2 === 0 ? -74 : 74}
                        progress={linkProg}
                        color="#D97706"
                        strokeWidth={3.2}
                        dashed={true}
                        label={ev.causeEffectLinkToNext}
                      />
                    );
                  })}

                  {/* Tarih Düğümleri */}
                  {events.map((ev, idx) => {
                    const cx = startX + idx * stepX;
                    const isTop = idx % 2 === 0;
                    const isActive = idx === activeIdx;
                    const nodeProg = ev.trigger
                      ? computeTriggerProgressAtSec({
                          currentSec,
                          trigger: ev.trigger,
                          audio: scene.sceneAudio,
                          scene,
                        }).progress
                      : Math.min(1, Math.max(0, (sceneProgress - (idx / count) * 0.78) / 0.18));

                    const stemY = isTop ? railY - 95 : railY + 95;

                    return (
                      <g key={ev.id} opacity={nodeProg}>
                        <line
                          x1={cx}
                          y1={railY}
                          x2={cx}
                          y2={stemY}
                          stroke={isActive ? '#B45309' : '#94A3B8'}
                          strokeWidth={3}
                        />
                        {isActive && (
                          <circle
                            cx={cx}
                            cy={railY}
                            r={26}
                            fill="#F59E0B"
                            fillOpacity={0.25}
                          />
                        )}
                        <circle
                          cx={cx}
                          cy={railY}
                          r={isActive ? 15 : 11}
                          fill={isActive ? '#B45309' : '#FFFBEB'}
                          stroke="#B45309"
                          strokeWidth={4}
                        />
                      </g>
                    );
                  })}
                </svg>
              ),
            },
            {
              id: 'timeline-cards-layer',
              kind: 'typography',
              zIndex: 4,
              render: (
                <div style={{ position: 'absolute', inset: 0 }}>
                  {/* Başlık Bandı */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 86,
                      left: 72,
                      right: 72,
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 900,
                        letterSpacing: '0.18em',
                        color: '#B45309',
                        textTransform: 'uppercase',
                      }}
                    >
                      KRONOLOJİK DÖNEM ŞERİDİ
                    </div>
                    <h1
                      style={{
                        margin: '6px 0 0',
                        fontSize: 42,
                        fontWeight: 900,
                          color: theme.text,
                      }}
                    >
                      {config.eraTitle}
                    </h1>
                  </div>

                  {/* Dönem Kartları (Üst ve Alt Dengeli Yerleşim) */}
                  {events.map((ev, idx) => {
                    const cx = startX + idx * stepX;
                    const isTop = idx % 2 === 0;
                    const isActive = idx === activeIdx;
                    const cardW = Math.min(340, Math.max(240, stepX - 24));
                    const cardProg = ev.trigger
                      ? computeTriggerProgressAtSec({
                          currentSec,
                          trigger: ev.trigger,
                          audio: scene.sceneAudio,
                          scene,
                        }).progress
                      : Math.min(1, Math.max(0, (sceneProgress - (idx / count) * 0.78) / 0.18));

                    return (
                      <div
                        key={ev.id}
                        style={{
                          position: 'absolute',
                          left: Math.max(48, Math.min(1920 - 48 - cardW, cx - cardW / 2)),
                          top: isTop ? 205 : 648,
                          width: cardW,
                          opacity: cardProg,
                          transform: `translateY(${(1 - cardProg) * (isTop ? -18 : 18)}px) scale(${isActive ? 1.03 : 1})`,
                          padding: '16px 20px',
                          borderRadius: 16,
                          background: isActive ? theme.surface : theme.surfaceRaised,
                          border: isActive ? `2.5px solid ${theme.accent}` : `1.5px solid ${theme.border}`,
                          boxShadow: isActive
                            ? '0 16px 36px rgba(180, 83, 9, 0.18)'
                            : '0 6px 18px rgba(15, 23, 42, 0.07)',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-block',
                            padding: '4px 10px',
                            borderRadius: 8,
                            background: isActive ? '#B45309' : '#FEF3C7',
                            color: isActive ? '#FFFFFF' : '#92400E',
                            fontSize: 13,
                            fontWeight: 900,
                            letterSpacing: '0.06em',
                          }}
                        >
                          {ev.dateLabel}
                        </div>
                        <div
                          style={{
                            fontSize: 21,
                            fontWeight: 900,
                            color: '#0F172A',
                            marginTop: 8,
                            lineHeight: 1.25,
                          }}
                        >
                          {ev.title}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ),
            },
          ]}
        />
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
