import {
  auditProjectWithSceneRegistry,
  inferSubjectDomain,
  ProjectRegistryAuditReport,
} from '../registry/sceneRegistry';
import { cleanLessonText, cleanNestedLessonText } from '../engine/cleanLessonText';
import { SceneDefinition, SceneParams, StudioProject } from '../types/scenePlan';
import { validateScenePlan } from './scenePlanSchema';

/**
 * 1. Kuşak sahnelerin (`SpecularReflectionScene` vb.) `scene.params` alanını doğrudan okuyan
 * yapısını hiç bozmadan, v2 sahnelerde gereksiz optik alan yazma zorunluluğunu ortadan kaldıran
 * geriye dönük uyumlu varsayılan parametre seti.
 */
export const DEFAULT_COMPAT_SCENE_PARAMS: SceneParams = {
  incidenceAngleDeg: 40,
  rayCount: 3,
  raySpeed: 1,
  surfaceType: 'mirror',
  showNormal: true,
  showAngles: true,
  showLabels: true,
  showComparison: false,
  showMoonExample: false,
  incidentColor: '#FEF08A',
  reflectedColor: '#22D3EE',
  primaryColor: '#38BDF8',
  fontSize: 26,
  objectScale: 1,
  offsetX: 0,
  offsetY: 0,
  direction: 'down-right',
};

function objectiveHasSceneContext(scene: SceneDefinition, objective: string): boolean {
  const tokens = (value: string) =>
    new Set(cleanLessonText(value).toLocaleLowerCase('tr-TR').match(/[\p{L}\p{N}]{4,}/gu) || []);
  const objectiveTokens = tokens(objective);
  const sceneTokens = tokens(
    `${scene.title} ${scene.narrationText || ''} ${scene.keyInfo || ''} ${scene.overlays?.explanationText || ''}`
  );
  for (const token of objectiveTokens) {
    if (sceneTokens.has(token)) return true;
  }
  return false;
}

/**
 * Hem eski (v1: PRESET_PROJECTS ve veritabanındaki mevcut studio_video_projects kayıtları)
 * hem yeni (v2: SceneRegistry + componentConfig tabanlı) projeleri kayıpsız normalize eder.
 *
 * - Eski projelerin `animationType`, `params`, `overlays`, `audio`, `sceneAudio` verilerine DOKUNMAZ.
 * - Eksikse `schemaVersion` (varsayılan 1), `subjectDomain` ve her sahnenin `componentId` alanını tamamlar.
 */
export function normalizeStudioProject(input: StudioProject): StudioProject {
  const cloned = structuredClone(input);
  const inferredDomain =
    cloned.project.subjectDomain || inferSubjectDomain(cloned.project.subject || '');
  const hasV2Features =
    cloned.project.schemaVersion === 2 ||
    cloned.scenes?.some(
      (s) =>
        Boolean(s.componentConfig) ||
        (Boolean(s.componentId) && s.componentId !== s.animationType)
    );

  const schemaVersion: 1 | 2 = hasV2Features ? 2 : cloned.project.schemaVersion ?? 1;

  const normalizedScenes: SceneDefinition[] = (cloned.scenes || []).map((scene) => {
    const resolvedComponentId = scene.componentId || scene.animationType;
    const cleanObjective = cleanLessonText(scene.learningObjective || '');
    return {
      ...scene,
      title: cleanLessonText(scene.title || ''),
      section: cleanLessonText(scene.section || ''),
      narrationText: scene.narrationText ? cleanLessonText(scene.narrationText) : undefined,
      keyInfo: scene.keyInfo ? cleanLessonText(scene.keyInfo) : undefined,
      learningObjective:
        cleanObjective && objectiveHasSceneContext(scene, cleanObjective) ? cleanObjective : undefined,
      visualDirection: scene.visualDirection ? cleanLessonText(scene.visualDirection) : undefined,
      visualPrompt: scene.visualPrompt ? cleanLessonText(scene.visualPrompt) : undefined,
      onScreenTexts: scene.onScreenTexts?.map(cleanLessonText),
      highlights: scene.highlights?.map(cleanLessonText),
      overlays: cleanNestedLessonText(scene.overlays),
      componentConfig: scene.componentConfig
        ? cleanNestedLessonText(scene.componentConfig)
        : undefined,
      visualPayload: scene.visualPayload ? cleanNestedLessonText(scene.visualPayload) : undefined,
      reinforcementQuestion: scene.reinforcementQuestion
        ? cleanNestedLessonText(scene.reinforcementQuestion)
        : undefined,
      componentId: resolvedComponentId,
      subjectDomain: scene.subjectDomain || inferredDomain,
      params: {
        ...DEFAULT_COMPAT_SCENE_PARAMS,
        ...(scene.params || {}),
      },
      elements: Array.isArray(scene.elements) ? scene.elements : [],
    };
  });

  return {
    ...cloned,
    project: {
      ...cloned.project,
      title: cleanLessonText(cloned.project.title || ''),
      subject: cleanLessonText(cloned.project.subject || ''),
      unit: cleanLessonText(cloned.project.unit || ''),
      topic: cleanLessonText(cloned.project.topic || ''),
      outcomes: (cloned.project.outcomes || []).map(cleanLessonText),
      schemaVersion,
      subjectDomain: inferredDomain,
    },
    scenes: normalizedScenes,
  };
}

export interface FullProjectValidationResult {
  valid: boolean;
  schemaValid: boolean;
  registryAudit?: ProjectRegistryAuditReport;
  normalizedProject?: StudioProject;
  errors: string[];
  warnings: string[];
}

/**
 * Bir ders projesini hem Zod şeması hem de SceneRegistry kurallarıyla (Kural 2 & Kural 4) doğrular.
 */
export function validateProjectWithCompatibility(
  rawInput: unknown,
  options?: { requireReadyImplementation?: boolean }
): FullProjectValidationResult {
  if (!rawInput || typeof rawInput !== 'object') {
    return {
      valid: false,
      schemaValid: false,
      errors: ['Proje verisi geçerli bir JSON nesnesi değil.'],
      warnings: [],
    };
  }

  const hydrated = normalizeStudioProject(rawInput as StudioProject);
  const parsed = validateScenePlan(hydrated);

  if (!parsed.success) {
    return {
      valid: false,
      schemaValid: false,
      errors: parsed.error.issues.map(
        (iss) => `${iss.path.join('.') || 'root'}: ${iss.message}`
      ),
      warnings: [],
    };
  }

  const normalizedProject = parsed.data;
  const registryAudit = auditProjectWithSceneRegistry(normalizedProject, {
    requireReadyImplementation: options?.requireReadyImplementation ?? true,
  });

  return {
    valid: registryAudit.ok,
    schemaValid: true,
    registryAudit,
    normalizedProject,
    errors: registryAudit.errors.map((e) => e.message),
    warnings: registryAudit.warnings.map((w) => w.message),
  };
}
