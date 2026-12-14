'use client';
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, useVideoConfig } from 'remotion';
import { DEFAULT_REFLECTION_PROJECT } from '../data/defaultReflectionProject';
import { SceneDefinition, StudioProject } from '../types/scenePlan';
import { ConceptAiEthicsScene } from './animations/ConceptAiEthicsScene';
import { ConceptComparisonMatrixScene } from './animations/ConceptComparisonMatrixScene';
import { ConceptCopyrightScene } from './animations/ConceptCopyrightScene';
import { ConceptLicenseCardsScene } from './animations/ConceptLicenseCardsScene';
import { ConceptSecurityAlertScene } from './animations/ConceptSecurityAlertScene';
import { DiffuseReflectionScene } from './animations/DiffuseReflectionScene';
import { DocFinaleScene } from './animations/doc/DocFinaleScene';
import { DocFreewareSharewareScene } from './animations/doc/DocFreewareSharewareScene';
import { DocIntroScene } from './animations/doc/DocIntroScene';
import { DocLicensedScene } from './animations/doc/DocLicensedScene';
import { DocOpenSourceScene } from './animations/doc/DocOpenSourceScene';
import { DocSecurityScene } from './animations/doc/DocSecurityScene';
import { DocHistoryArtifactsScene } from './animations/history/DocHistoryArtifactsScene';
import { DocHistoryIntroScene } from './animations/history/DocHistoryIntroScene';
import { DocHistoryIslamScene } from './animations/history/DocHistoryIslamScene';
import { DocHistoryMapScene } from './animations/history/DocHistoryMapScene';
import { DocHistoryStatesScene } from './animations/history/DocHistoryStatesScene';
import { DocHistoryTimelineScene } from './animations/history/DocHistoryTimelineScene';
import { DocGeographyMapScene } from './animations/modes/DocGeographyMapScene';
import { DocMathStepScene } from './animations/modes/DocMathStepScene';
import { HistoryCultureArtifactsScene } from './animations/HistoryCultureArtifactsScene';
import { HistoryEmevilerAbbasilerScene } from './animations/HistoryEmevilerAbbasilerScene';
import { HistoryIslamInstitutionsScene } from './animations/HistoryIslamInstitutionsScene';
import { HistoryMapTurkistanScene } from './animations/HistoryMapTurkistanScene';
import { HistoryStateTimelineScene } from './animations/HistoryStateTimelineScene';
import { LinearPropagationScene } from './animations/LinearPropagationScene';
import { PerpendicularRayScene } from './animations/PerpendicularRayScene';
import { ReflectionElementsScene } from './animations/ReflectionElementsScene';
import { SpecularReflectionScene } from './animations/SpecularReflectionScene';
import { DynamicLessonScene } from './animations/DynamicLessonScene';
import { SyncOverlayLayer } from './components/SyncOverlayLayer';

const renderSceneComponent = (
  scene: SceneDefinition,
  chapterIndex: number,
  totalChapters: number
) => {
  switch (scene.animationType) {
    // 7. Dinamik AI Sahne Planlayıcı Sahnesi
    case 'dynamic-lesson-scene':
      return (
        <DynamicLessonScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    // 1. Bilimsel Animasyon
    case 'linear-propagation':
      return <LinearPropagationScene scene={scene} />;
    case 'specular-reflection':
      return <SpecularReflectionScene scene={scene} />;
    case 'diffuse-reflection':
      return <DiffuseReflectionScene scene={scene} />;
    case 'reflection-elements':
    case 'custom-ray-lab':
      return <ReflectionElementsScene scene={scene} />;
    case 'perpendicular-ray':
      return <PerpendicularRayScene scene={scene} />;
    // 2. Kavram ve Hikâye Animasyonu
    case 'concept-copyright':
      return <ConceptCopyrightScene scene={scene} />;
    case 'concept-license-cards':
      return <ConceptLicenseCardsScene scene={scene} />;
    case 'concept-comparison-matrix':
      return <ConceptComparisonMatrixScene scene={scene} />;
    case 'concept-security-alert':
      return <ConceptSecurityAlertScene scene={scene} />;
    case 'concept-ai-ethics':
      return <ConceptAiEthicsScene scene={scene} />;
    // 3. Tarihî Belgesel ve Harita Animasyonu
    case 'history-map-turkistan':
      return <HistoryMapTurkistanScene scene={scene} />;
    case 'history-state-timeline':
      return <HistoryStateTimelineScene scene={scene} />;
    case 'history-culture-artifacts':
      return <HistoryCultureArtifactsScene scene={scene} />;
    case 'history-islam-institutions':
      return <HistoryIslamInstitutionsScene scene={scene} />;
    case 'history-emeviler-abbasiler':
      return <HistoryEmevilerAbbasilerScene scene={scene} />;
    // 4. Sinematik Eğitim Belgeseli (Professional Edition)
    case 'cinematic-doc-intro':
      return <DocIntroScene scene={scene} />;
    case 'cinematic-licensed-software':
      return <DocLicensedScene scene={scene} />;
    case 'cinematic-open-source':
      return <DocOpenSourceScene scene={scene} />;
    case 'cinematic-freeware-shareware':
      return <DocFreewareSharewareScene scene={scene} />;
    case 'cinematic-security-risk':
      return <DocSecurityScene scene={scene} />;
    case 'cinematic-finale-summary':
      return <DocFinaleScene scene={scene} />;
    // 5. Katmanlı Tarih & Medeniyet Belgeseli (Pro)
    case 'doc-history-intro':
      return <DocHistoryIntroScene scene={scene} />;
    case 'doc-history-map':
      return <DocHistoryMapScene scene={scene} />;
    case 'doc-history-states':
      return <DocHistoryStatesScene scene={scene} />;
    case 'doc-history-artifacts':
      return <DocHistoryArtifactsScene scene={scene} />;
    case 'doc-history-islam':
      return <DocHistoryIslamScene scene={scene} />;
    case 'doc-history-timeline':
      return <DocHistoryTimelineScene scene={scene} />;
    // 6. Coğrafya & Matematik Modları (Pro)
    case 'doc-geography-map':
      return <DocGeographyMapScene scene={scene} />;
    case 'doc-math-step':
      return <DocMathStepScene scene={scene} />;
    default:
      return <ReflectionElementsScene scene={scene} />;
  }
};

export interface ReflectionVideoProps {
  studioProject?: StudioProject;
}

export const ReflectionVideo: React.FC<ReflectionVideoProps> = ({
  studioProject = DEFAULT_REFLECTION_PROJECT,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const sortedScenes = [...studioProject.scenes].sort((a, b) => a.startTime - b.startTime);

  const narrationVol = studioProject.audio.volume ?? 0.95;
  const musicTrack = studioProject.audio.musicTrack;
  const sfxMaster = studioProject.audio.sfxMasterVolume ?? 0.34;
  const isMuted = narrationVol === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#040A18' }}>
      {/* Channel 1: Foreground Voiceover Narration (Azure Neural TTS) */}
      {studioProject.audio.url && (
        <Audio src={studioProject.audio.url} volume={narrationVol} />
      )}

      {/* Channel 2: Ambient Documentary Underscore with smooth intro/outro fade & voice ducking */}
      {musicTrack?.enabled && musicTrack.url && !isMuted && (
        <Audio
          src={musicTrack.url}
          volume={(f) => {
            const baseVol = musicTrack.volume ?? 0.16;
            const fadeIn = interpolate(f, [0, Math.round(fps * 1.5)], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const fadeOut = interpolate(
              f,
              [Math.max(0, durationInFrames - Math.round(fps * 2.5)), durationInFrames],
              [1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return baseVol * fadeIn * fadeOut;
          }}
        />
      )}

      {/* Visual Scenes + Channel 3: Per-Scene Synchronized Audio & SFX */}
      {sortedScenes.map((scene, idx) => {
        const from = Math.max(0, Math.round(scene.startTime * fps));
        const sceneDurFrames = Math.max(1, Math.round(scene.duration * fps));
        const cue = scene.audioCue;
        const primarySfxOffset = Math.max(0, Math.round((cue?.sfxAtSec ?? 0.1) * fps));
        const secondarySfxOffset = Math.max(0, Math.round((cue?.secondarySfxAtSec ?? 0) * fps));
        const hasPerSceneAudio = Boolean(scene.sceneAudio?.url) && !studioProject.audio.url;

        return (
          <React.Fragment key={scene.id}>
            <Sequence from={from} durationInFrames={sceneDurFrames}>
              {renderSceneComponent(scene, idx + 1, sortedScenes.length)}
              {scene.animationType !== 'dynamic-lesson-scene' &&
                ((scene.syncCues && scene.syncCues.length > 0) ||
                  (scene.sceneAudio?.sentenceTimings &&
                    scene.sceneAudio.sentenceTimings.length > 0)) && (
                  <SyncOverlayLayer scene={scene} />
                )}
              {hasPerSceneAudio && scene.sceneAudio?.url && (
                <Audio src={scene.sceneAudio.url} volume={narrationVol} />
              )}
            </Sequence>

            {!isMuted && cue?.sfxUrl && (
              <Sequence from={from + primarySfxOffset} durationInFrames={Math.round(fps * 3)}>
                <Audio src={cue.sfxUrl} volume={(cue.sfxVolume ?? 0.65) * sfxMaster} />
              </Sequence>
            )}

            {!isMuted && cue?.secondarySfxUrl && (
              <Sequence from={from + secondarySfxOffset} durationInFrames={Math.round(fps * 3)}>
                <Audio src={cue.secondarySfxUrl} volume={(cue.sfxVolume ?? 0.6) * sfxMaster} />
              </Sequence>
            )}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
