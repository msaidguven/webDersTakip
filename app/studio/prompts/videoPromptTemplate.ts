import { z } from 'zod';
import { inferSubjectDomain, listAllRegisteredScenes } from '../registry/sceneRegistry';

type JsonSchema = {
  type?: string | string[];
  enum?: unknown[];
  const?: unknown;
  properties?: Record<string, JsonSchema>;
  required?: string[];
  items?: JsonSchema;
  anyOf?: JsonSchema[];
  oneOf?: JsonSchema[];
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  minLength?: number;
  minItems?: number;
  additionalProperties?: boolean | JsonSchema;
};

type ParameterField = { type: string; required: boolean; allowedValues?: unknown[]; fields?: Record<string, ParameterField>; itemFields?: Record<string, ParameterField>; example: unknown };

function exampleFor(schema: JsonSchema): unknown {
  if (schema.const !== undefined) return schema.const;
  if (schema.enum?.length) return schema.enum[0];
  const unionOption = [...(schema.anyOf ?? []), ...(schema.oneOf ?? [])].find((option) => option.type !== 'null');
  if (unionOption) return exampleFor(unionOption);
  if (schema.type === 'object' || schema.properties) {
    const result: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(schema.properties ?? {})) {
      const value = exampleFor(child);
      if (value !== null) result[key] = value;
      else if ((schema.required ?? []).includes(key)) return null;
    }
    return result;
  }
  if (schema.type === 'array') return Array.from({ length: schema.minItems ?? 0 }, () => exampleFor(schema.items ?? {}));
  if (schema.type === 'string') return 'Örnek';
  if (schema.type === 'boolean') return true;
  if (schema.type === 'integer') return Math.ceil(schema.minimum ?? schema.exclusiveMinimum ?? 1);
  if (schema.type === 'number') return Math.max(schema.minimum ?? 0, (schema.exclusiveMinimum ?? -Number.MAX_VALUE) + 0.1);
  return null;
}

function fieldFromSchema(schema: JsonSchema, required: boolean): ParameterField | null {
  const selected = [...(schema.anyOf ?? []), ...(schema.oneOf ?? [])].find((option) => option.type !== 'null');
  const resolved = selected ?? schema;
  const type = Array.isArray(resolved.type) ? resolved.type.filter((t) => t !== 'null').join(' | ') : resolved.type;
  if (!type && !resolved.properties && !resolved.enum && resolved.const === undefined) return null;
  const fields = resolved.properties
    ? Object.fromEntries(Object.entries(resolved.properties).map(([name, child]) => [name, fieldFromSchema(child, resolved.required?.includes(name) ?? false)]))
    : undefined;
  const itemFields = resolved.items?.properties
    ? Object.fromEntries(Object.entries(resolved.items.properties).map(([name, child]) => [name, fieldFromSchema(child, resolved.items?.required?.includes(name) ?? false)]))
    : undefined;
  const resolvedType = type ?? (fields ? 'object' : 'unknown');
  if (resolvedType === 'unknown' || (resolvedType === 'object' && resolved.additionalProperties && !resolved.properties)) return null;
  if (fields && Object.values(fields).some((field) => field === null)) return null;
  if (itemFields && Object.values(itemFields).some((field) => field === null)) return null;
  const normalized = resolvedType === 'array' && resolved.items
    ? `array<${fieldFromSchema(resolved.items, true)?.type ?? 'unsupported'}>`
    : resolvedType;
  if (normalized.includes('unsupported')) return null;
  return {
    type: normalized,
    required,
    ...(resolved.enum ? { allowedValues: resolved.enum } : {}),
    ...(fields && Object.keys(fields).length ? { fields: fields as Record<string, ParameterField> } : {}),
    ...(itemFields && Object.keys(itemFields).length ? { itemFields: itemFields as Record<string, ParameterField> } : {}),
    example: exampleFor(resolved),
  };
}

function parseSceneSchema(scene: ReturnType<typeof listAllRegisteredScenes>[number]): { parameters: Record<string, ParameterField>; exampleConfig: Record<string, unknown> } | null {
  if (!scene.configSchema) return null;
  try {
    const schema = z.toJSONSchema(scene.configSchema) as JsonSchema;
    const parameters = Object.fromEntries(Object.entries(schema.properties ?? {}).flatMap(([name, prop]) => {
      const field = fieldFromSchema(prop, schema.required?.includes(name) ?? false);
      return field ? [[name, field]] : [];
    }));
    if (!Object.keys(parameters).length) return null;
    const candidate = exampleFor(schema);
    const parsed = scene.configSchema.safeParse(candidate);
    if (!parsed.success || !candidate || typeof candidate !== 'object') return null;
    return { parameters, exampleConfig: parsed.data as Record<string, unknown> };
  } catch {
    return null;
  }
}

export function getPromptSceneCatalog(lessonName: string) {
  const domain = inferSubjectDomain(lessonName);
  const commonIds = new Set(['HookIntroScene', 'SummaryRecapScene', 'LearningCheckScene']);
  const excluded: { id: string; reason: string }[] = [];
  const scenes = listAllRegisteredScenes().flatMap((scene) => {
    if (scene.generation !== 'library-v2' || !scene.isTopicReusable || (!commonIds.has(scene.id) && !scene.allowedDomains.includes(domain))) return [];
    const schema = parseSceneSchema(scene);
    if (!schema) {
      excluded.push({ id: scene.id, reason: 'Zod şeması desteklenen alan tipleriyle eksiksiz çıkarılamadı veya örnek config doğrulanmadı.' });
      return [];
    }
    return [{ id: scene.id, title: scene.label, description: scene.description, parameters: schema.parameters, exampleComponentConfig: schema.exampleConfig }];
  });
  return { domain, scenes, excluded };
}

export interface PromptSizeOptions {
  compactSchemas?: boolean;
  includePerSceneExamples?: boolean;
  dedupeTopic?: boolean;
}

export function buildVideoPromptParts(topic: { lesson: string; [key: string]: unknown }, options: PromptSizeOptions = {}) {
  const { scenes, excluded } = getPromptSceneCatalog(topic.lesson);
  const exampleScene = scenes.find((scene) => scene.id === 'HookIntroScene') ?? scenes[0];
  const planExample = {
    title: topic.topic,
    subject: topic.lesson,
    grade: topic.grade,
    scenes: exampleScene ? [{
      id: 'scene-1',
      title: 'Merak uyandıran giriş',
      narration: 'Bu konudaki temel soruyu kısa ve anlaşılır biçimde tanıt.',
      componentId: exampleScene.id,
      durationSec: 10,
      componentConfig: exampleScene.exampleComponentConfig,
    }] : [],
  };

  const rules = `ROL\nSen sınıf düzeyine uygun Türkçe eğitim videosu için öğretmen anlatımlı sahne planı hazırlayan bir eğitim tasarımcısısın.\n\nKURALLAR\n- Yalnızca aşağıdaki konu verisini kullan. Doğrulanmamış söz, kişi, tarih, örnek veya olay ekleme.\n- Tarihsel kişi görsellerini temsili, haritaları şematik olarak belirt.\n- Bir sahnede tek kavram anlat. Aynı bilgiyi tekrarlama.\n- HookIntroScene ile başla ve SummaryRecapScene ile bitir. Konudaki bölümlere uygun sayıda sahne üret.\n- Düşün, Karşılaştır veya Sen Olsan alıştırmaları için LearningCheckScene kullan.\n- Seslendirme öğretmen anlatımı olsun: kısa cümleler, sınıf düzeyine uygun kelimeler kullan. Kısaltma, sembol, emoji veya madde işareti kullanma.\n- durationSec yalnızca tahmindir. Gerçek süre seslendirme üretildikten sonra ölçülür.\n\nÇIKTI\nTek bir JSON nesnesi üret. Seslendirme metinleri her sahnenin narration alanında bulunmalıdır. Açıklama ekleme.`;
  const exampleJson = `ÖRNEK JSON\n${JSON.stringify(planExample, null, 2)}`;
  const compactSceneList = scenes.map((scene) => {
    const shortExample = (field: ParameterField) => {
      if (field.type.startsWith('array<object>')) return field.example === '[]' || (Array.isArray(field.example) && field.example.length === 0) ? '[]' : '[{…}]';
      if (field.type === 'object') return '{…}';
      const value = JSON.stringify(field.example);
      return value.length > 22 ? `${value.slice(0, 19)}…` : value;
    };
    const params = Object.entries(scene.parameters).flatMap(([name, field]) => {
      const flatten = (key: string, item: ParameterField): string[] => {
        const enumText = item.allowedValues?.length ? `; enum=${item.allowedValues.map((value) => JSON.stringify(value)).join('|')}` : '';
        const example = shortExample(item);
        const row = `${key}: ${item.type} (${item.required ? 'zorunlu' : 'isteğe bağlı'})${enumText}; örnek=${example}`;
        return [row, ...Object.entries(item.fields ?? {}).flatMap(([childKey, child]) => flatten(`${key}.${childKey}`, child)), ...Object.entries(item.itemFields ?? {}).flatMap(([childKey, child]) => flatten(`${key}[].${childKey}`, child))];
      };
      return flatten(name, field);
    });
    const entry: Record<string, unknown> = { id: scene.id, title: scene.title, description: scene.description, parameters: params };
    if (options.includePerSceneExamples !== false) entry.exampleComponentConfig = scene.exampleComponentConfig;
    return entry;
  });
  const sceneText = options.compactSchemas
    ? `DERS İÇİN KULLANILABİLİR v2 SAHNELERİ\n${compactSceneList.map((entry) => `${entry.id} — ${entry.title}\n${entry.description}\n${(entry.parameters as string[]).map((row) => `  ${row}`).join('\n')}${entry.exampleComponentConfig ? `\n  örnek config=${JSON.stringify(entry.exampleComponentConfig)}` : ''}`).join('\n')}${excluded.length ? `\nŞEMA DOĞRULAMASI NEDENİYLE ÇIKARILAN: ${excluded.map((scene) => `${scene.id} (${scene.reason})`).join('; ')}` : ''}`
    : `DERS İÇİN KULLANILABİLİR v2 SAHNELERİ\n${JSON.stringify(scenes.map((scene, index) => ({ ...scene, ...(options.includePerSceneExamples === false ? {} : { exampleComponentConfig: scene.exampleComponentConfig }) })), null, 2)}${excluded.length ? `\nŞEMA DOĞRULAMASI NEDENİYLE LİSTEDEN ÇIKARILAN SAHNELER\n${JSON.stringify(excluded, null, 2)}` : ''}`;
  const topicJson = JSON.stringify(topic, null, 2);
  const topicText = options.dedupeTopic ? dedupeTopicText(topicJson) : topicJson;
  return { rules, exampleJson, sceneText, topicText, excluded, scenes };
}

function dedupeTopicText(serialized: string): string {
  const topic = JSON.parse(serialized) as Record<string, unknown>;
  const sections = Array.isArray(topic.sections) ? topic.sections as { detailedExplanation?: string }[] : [];
  const detailText = sections.map((section) => section.detailedExplanation ?? '').join('\n').toLocaleLowerCase('tr-TR');
  if (Array.isArray(topic.summary)) {
    const summary = topic.summary as string[];
    topic.summary = summary.filter((item) => !detailText.includes(item.toLocaleLowerCase('tr-TR')));
  }
  return JSON.stringify(topic, null, 2);
}

export function buildVideoPromptTemplate(topic: { lesson: string; [key: string]: unknown }, options: PromptSizeOptions = {}): string {
  const parts = buildVideoPromptParts(topic, options);
  return `${parts.rules}\n\n${parts.exampleJson}\n\n${parts.sceneText}\n\nKONU VERİSİ\n${parts.topicText}`;
}
