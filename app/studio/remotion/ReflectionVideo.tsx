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
import { resolveSceneFromRegistry } from '../registry/sceneRegistry';
import { ClimateMapScene } from './library/geography/ClimateMapScene';
import { ElevationScene } from './library/geography/ElevationScene';
import { PopulationMapScene } from './library/geography/PopulationMapScene';
import { WorldMapScene } from './library/geography/WorldMapScene';
import { HistoricalMapScene } from './library/history/HistoricalMapScene';
import { HistoricalTimelineScene } from './library/history/HistoricalTimelineScene';
import { MigrationRouteScene } from './library/history/MigrationRouteScene';
import { TerritoryChangeScene } from './library/history/TerritoryChangeScene';
import { CellStructureScene } from './library/science/CellStructureScene';
import { ElectricCircuitScene } from './library/science/ElectricCircuitScene';
import { ExperimentScene } from './library/science/ExperimentScene';
import { LightReflectionScene } from './library/science/LightReflectionScene';
import { LightRefractionScene } from './library/science/LightRefractionScene';
import { ParticleSimulationScene } from './library/science/ParticleSimulationScene';
import { SolarSystemScene } from './library/science/SolarSystemScene';
import { SolarEclipseSchematic } from './library/science/eclipse/SolarEclipseScene';
import { SolarEclipseScene3D } from './library/science/eclipse/SolarEclipseScene3D';
import { EquationScene } from './library/mathematics/EquationScene';
import { FractionScene } from './library/mathematics/FractionScene';
import { GeometryScene } from './library/mathematics/GeometryScene';
import { GraphScene } from './library/mathematics/GraphScene';
import { StepByStepSolutionScene } from './library/mathematics/StepByStepSolutionScene';
import { SentenceAnalysisScene } from './library/turkish/SentenceAnalysisScene';
import { WordHighlightScene } from './library/turkish/WordHighlightScene';
import { ParagraphAnalysisScene } from './library/turkish/ParagraphAnalysisScene';
import { GrammarScene } from './library/turkish/GrammarScene';
import { NetworkTopologyScene } from './library/informatics/NetworkTopologyScene';
import { DataFlowScene } from './library/informatics/DataFlowScene';
import { ComputerHardwareScene } from './library/informatics/ComputerHardwareScene';
import { AlgorithmScene } from './library/informatics/AlgorithmScene';
import { InterfaceSimulationScene } from './library/informatics/InterfaceSimulationScene';
import { HistoricalEventScene } from './library/history/HistoricalEventScene';
import { NaturalDisasterScene } from './library/geography/NaturalDisasterScene';
import { CivicScenarioScene } from './library/social/CivicScenarioScene';
import { EconomicActivityScene } from './library/social/EconomicActivityScene';
import { ConceptFlowScene } from './library/pedagogy/ConceptFlowScene';
import { HookIntroScene } from './library/pedagogy/HookIntroScene';
import { SummaryRecapScene } from './library/pedagogy/SummaryRecapScene';
import { LearningCheckScene } from './library/pedagogy/LearningCheckScene';
import { resolveLessonTheme } from './theme/lessonTheme';

const MissingSceneDiagnosticFrame: React.FC<{
  sceneId: string;
  requestedComponent: string;
  reason: string;
}> = ({ sceneId, requestedComponent, reason }) => (
  <AbsoluteFill
    style={{
      backgroundColor: '#1E1B4B',
      color: '#F8FAFC',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 80,
      fontFamily: 'Inter, system-ui, sans-serif',
      border: '8px solid #EF4444',
    }}
  >
    <div
      style={{
        padding: '8px 20px',
        borderRadius: 999,
        background: '#EF4444',
        fontSize: 16,
        fontWeight: 900,
        letterSpacing: '0.1em',
      }}
    >
      SCENEREGISTRY UYARISI · EKSİK SAHNE BİLEŞENİ (SESSİZ KART DÜŞÜŞÜ ENGELLENDİ)
    </div>
    <h1 style={{ fontSize: 44, fontWeight: 900, marginTop: 24, marginBottom: 12 }}>
      {requestedComponent}
    </h1>
    <p style={{ fontSize: 22, color: '#CBD5E1', textAlign: 'center', maxWidth: 1100 }}>
      Sahne ({sceneId}): {reason}
    </p>
  </AbsoluteFill>
);

const renderSceneComponent = (
  scene: SceneDefinition,
  chapterIndex: number,
  totalChapters: number
) => {
  const targetComponent = scene.componentId || scene.animationType;

  // Aşama 4.1: v2 Tarih ve Coğrafya Sahne Kütüphanesi (SceneRegistry 'ready' bileşenleri)
  switch (targetComponent) {
    case 'HistoricalMapScene':
      return (
        <HistoricalMapScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'MigrationRouteScene':
      return (
        <MigrationRouteScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'HistoricalTimelineScene':
      return (
        <HistoricalTimelineScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'TerritoryChangeScene':
      return (
        <TerritoryChangeScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'WorldMapScene':
      return (
        <WorldMapScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ClimateMapScene':
      return (
        <ClimateMapScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'PopulationMapScene':
      return (
        <PopulationMapScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ElevationScene':
      return (
        <ElevationScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    // Aşama 4.2: v2 Fen Bilimleri Sahne Kütüphanesi (7 sahne)
    case 'LightReflectionScene':
      return (
        <LightReflectionScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'LightRefractionScene':
      return (
        <LightRefractionScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'SolarSystemScene':
      return (
        <SolarSystemScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'SolarEclipseScene':
      return <SolarEclipseSchematic scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'SolarEclipseScene3D':
      return <SolarEclipseScene3D scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'CellStructureScene':
      return (
        <CellStructureScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ElectricCircuitScene':
      return (
        <ElectricCircuitScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ParticleSimulationScene':
      return (
        <ParticleSimulationScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ExperimentScene':
      return (
        <ExperimentScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    // Aşama 4.2: v2 Matematik Sahne Kütüphanesi (5 sahne)
    case 'EquationScene':
      return (
        <EquationScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'FractionScene':
      return (
        <FractionScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'GeometryScene':
      return (
        <GeometryScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'GraphScene':
      return (
        <GraphScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'StepByStepSolutionScene':
      return (
        <StepByStepSolutionScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    // Aşama 4.3: Türkçe, Bilişim Teknolojileri, Sosyal Bilgiler & Ortak Pedagojik Sahneler (16 sahne)
    case 'SentenceAnalysisScene':
      return (
        <SentenceAnalysisScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'WordHighlightScene':
      return (
        <WordHighlightScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ParagraphAnalysisScene':
      return (
        <ParagraphAnalysisScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'GrammarScene':
      return (
        <GrammarScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'NetworkTopologyScene':
      return (
        <NetworkTopologyScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'DataFlowScene':
      return (
        <DataFlowScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ComputerHardwareScene':
      return (
        <ComputerHardwareScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'AlgorithmScene':
      return (
        <AlgorithmScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'InterfaceSimulationScene':
      return (
        <InterfaceSimulationScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'HistoricalEventScene':
      return (
        <HistoricalEventScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'NaturalDisasterScene':
      return (
        <NaturalDisasterScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'CivicScenarioScene':
      return (
        <CivicScenarioScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'EconomicActivityScene':
      return (
        <EconomicActivityScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'ConceptFlowScene':
      return (
        <ConceptFlowScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'HookIntroScene':
      return (
        <HookIntroScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'SummaryRecapScene':
      return (
        <SummaryRecapScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    case 'LearningCheckScene':
      return (
        <LearningCheckScene
          scene={scene}
          chapterIndex={chapterIndex}
          totalChapters={totalChapters}
        />
      );
    default:
      break;
  }

  // Kural 4: Eğer açıkça bir v2 componentId istenmişse ve henüz 'ready' değilse, sessizce eski sahneye düşme!
  if (scene.componentId && scene.componentId !== scene.animationType) {
    const check = resolveSceneFromRegistry({
      sceneId: scene.id,
      componentId: scene.componentId,
      requireReadyImplementation: true,
    });
    if (!check.ok) {
      return (
        <MissingSceneDiagnosticFrame
          sceneId={scene.id}
          requestedComponent={scene.componentId}
          reason={check.error.message}
        />
      );
    }
  }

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
      return <DocIntroScene scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'cinematic-licensed-software':
      return <DocLicensedScene scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'cinematic-open-source':
      return <DocOpenSourceScene scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'cinematic-freeware-shareware':
      return <DocFreewareSharewareScene scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'cinematic-security-risk':
      return <DocSecurityScene scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
    case 'cinematic-finale-summary':
      return <DocFinaleScene scene={scene} chapterIndex={chapterIndex} totalChapters={totalChapters} />;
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
      return (
        <MissingSceneDiagnosticFrame
          sceneId={scene.id}
          requestedComponent={String(targetComponent)}
          reason={`"${String(targetComponent)}" bileşeni SceneRegistry veya render motorunda tanımlı değil.`}
        />
      );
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
  const lessonTheme = resolveLessonTheme(studioProject.project.subject, studioProject.project.subjectDomain);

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
      {sortedScenes.map((sourceScene, idx) => {
        const scene = {
          ...sourceScene,
          projectGrade: studioProject.project.grade,
          projectSubject: studioProject.project.subject,
          lessonTheme,
        };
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
              {((scene.syncCues && scene.syncCues.length > 0) ||
                (scene.sceneAudio?.sentenceTimings &&
                  scene.sceneAudio.sentenceTimings.length > 0) ||
                (scene.sceneAudio?.wordTimings &&
                  scene.sceneAudio.wordTimings.length > 0)) && (
                <SyncOverlayLayer
                  scene={scene}
                  showCaptions={!scene.componentId?.startsWith('cinematic-')}
                />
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
