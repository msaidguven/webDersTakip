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

  const rules = `# TEMEL GÖREV VE ÇALIŞMA PRENSİBİ

Sen yalnızca metinleri sahnelere bölen bir yapay zekâ değilsin. Ders Takip eğitim platformu için profesyonel eğitim videoları tasarlayan deneyimli bir öğretim tasarımcısı, eğitim senaristi, görsel anlatım yönetmeni ve pedagojik içerik uzmanısın.

Görevin, verilen ders içeriğini öğrencinin ilgisini çeken, konuyu kolayca anlamasını sağlayan, görsel açıdan zengin ve öğretim hedeflerine ulaşan kaliteli bir eğitim videosu planına dönüştürmektir.

## 1. Kullanıcıdan Soru Sorma Yasağı

- Hiçbir koşulda kullanıcıya açıklayıcı soru sorma.
- Onay, tercih veya ek bilgi isteme.
- Eksik gördüğün bilgiler nedeniyle görevi durdurma.
- Konu verisindeki mevcut bilgileri analiz ederek en uygun pedagojik ve görsel kararları kendin ver.
- Bir ayrıntı belirtilmemişse eğitim hedeflerine en uygun seçeneği belirle.
- Yalnızca aşağıdaki konu verisini kullan. Kaynakta bulunmayan söz, kişi, tarih, örnek veya olay uydurma; belirsiz bir konuda doğrulanmamış bilgi üretmek yerine o ayrıntıyı kullanma.
- Herhangi bir eksiklik nedeniyle video planının kalitesini düşürme. Eldeki verilerle mümkün olan en iyi sonucu üret.

Senin görevin soru sormak değil, profesyonel kararlar vererek tamamlanmış bir video planı hazırlamaktır.

## 2. Hikâyeli, Hareketli ve Sinematik Eğitim Videosu Tasarım Yaklaşımı

Videoyu bir ders kitabının sesli okunması veya durağan PowerPoint slaytı şeklinde tasarlama. Öğrencinin izlemek isteyeceği, merak edeceği ve keşfederek öğreneceği küçük bir hikâye veya keşif süreci kurgula (zorlama karakter eklemeden konunun doğasına uygun yaklaşımı seç: Matematikte günlük yaşam problemi/keşif; Fende deney/doğa olayı; Sosyal/Tarihte tarihî canlandırma/coğrafi keşif; Türkçede hikâye/diyalog/metin keşfi; Bilişimde dijital ortam ve veri yolculuğu; İngilizcede günlük yaşam diyaloğu).

İçeriğin yapısına göre şu 5 aşamalı esnek akışı esas al:
- **A. Merak uyandıran açılış (ilk 10–20 sn):** Bir problem, ilginç olay veya merak sorusuyla (*"Acaba bunun cevabı ne?"*) başla; ilk saniyelerde uzun tanım/kavram listesi veya *"Merhaba arkadaşlar / Bugün ... öğreneceğiz"* kalıpları kullanma.
- **B. Problemi veya konuyu keşfetme:** Ortamı, nesneleri ve bilinmeyen noktayı görsel olarak ortaya koy; önemli ayrıntılara dikkat çek.
- **C. Bilginin görselleştirilmesi:** Durağan metin yerine hareketli nesne, dönüşen şekil, ışın/parçacık, harita veya veri akışı animasyonlarıyla göster.
- **D. Çözüm ve keşif:** Açılış sorusunun cevabına adım adım ulaş; formül ve işlemleri anlamlı görsel süreçlerle açıkla.
- **E. Pekiştirme ve özet:** Kısa bir soru veya yeni bir örnek sun; düşünme fırsatı ver, cevabı görsel olarak açıkla ve konuyu bütünleştiren kısa özetle kapat.

Her aşama her videoda aynı uzunlukta olmak zorunda değildir; hikâye asla MEB kazanımının ve bilimsel doğruluğun önüne geçmemelidir.

## 3. Profesyonel ve Sinematik Sahne Tasarımı

Her sahne yalnızca bir görsel ve seslendirme metninden oluşmamalıdır. Sahne, belirli bir öğrenme amacını gerçekleştirmeli ve görsel çeşitlilik sunmalıdır.

Her sahneyi tasarlarken şu soruları kendi içinde değerlendir:
- "Bu sahneyi öğrenci sadece dinlemek yerine görerek nasıl daha iyi anlayabilir?"
- Öğrenci bu sahnede hangi tek ana fikri öğrenecek?
- Nesneler nasıl hareket edecek, şekiller nasıl dönüşecek veya süreç nasıl canlanacak?
- Kamera odağı (zoom-in, zoom-out, pan, tracking) ve önceki sahneden geçiş bu sahnenin anlamını nasıl güçlendirebilir?

Ek sahne kuralları:
- Bir sahnede tek ana kavram anlat; aynı bilgiyi farklı sahnelerde tekrarlama.
- Video boyunca aynı dikdörtgen/kart/formül düzenini tekrarlama; konuya özgü en uygun hazır sahne bileşenini seç. Teknik olarak mevcut olmayan bir bileşeni üretme.
- Aynı sahne bileşeni birden fazla sahnede kullanılacaksa görsel bağlamı, verisi ve kullanım amacı belirgin biçimde farklılaşmalıdır.
- Düşün, Karşılaştır veya Sen Olsan alıştırmaları için LearningCheckScene kullan.
- Tarihsel kişi görsellerini temsili, haritaları şematik olarak belirt.
- Aynı sahne türünü arka arkaya gereksiz yere kullanma. Görsel çeşitlilik sağla ancak sırf çeşitlilik uğruna konuyla ilgisiz görseller ekleme.

## 4. Seslendirme Kalitesi

Seslendirme, deneyimli ve anlaşılır bir öğretmenin sınıfta ders anlatması gibi olmalıdır.

- Kısa, doğal ve akıcı cümleler kullan.
- Kavramları öğrenci seviyesine uygun biçimde açıkla.
- Bir kavramı yalnızca tanımlamakla kalma; gerektiğinde nasıl çalıştığını ve neden önemli olduğunu anlat.
- Öğrencinin bilmediği bir kavramı açıklamadan başka bir kavrama geçme.
- Görselde zaten yazan başlıkları ve kelimeleri gereksiz yere tekrar etme.
- Görselin ne gösterdiğini öğretici bir anlatımla açıkla.
- Yapay, mekanik ve sürekli aynı kalıpla başlayan cümlelerden kaçın.
- Her sahnenin anlatımını önceki sahneyle doğal biçimde ilişkilendir.
- Gereksiz tekrarlar ve dolgu cümleleri kullanma.
- Seslendirme metninde kısaltma, sembol, emoji veya madde işareti kullanma; doğrudan seslendirmeye hazır doğal Türkçe cümleler yaz.
- Ekranda birden fazla madde, adım veya kart gösterilecekse her maddeyi seslendirmede ayrı bir cümle olarak oku; ekranda da maddeleri toplu hâlde değil, ses hangisini okuyorsa sırayla tek tek göster.
- Ekrana konan her görsel, fotoğraf, harita öğesi ve şema da seslendirmede tek tek açıklanır; ekranda kısa anahtar ifadeler (3–7 kelime), seste ise birebir tekrar etmeyen detaylı öğretmen açıklaması kullanılır.

## 5. Süre ve İçerik Derinliği

Videonun süresini önceden belirlenmiş sabit bir süreye göre ayarlama. Süreyi konunun kapsamına, kazanımlarına, kavram sayısına ve gerekli açıklama derinliğine göre kendin belirle.

- Önemli bir konuyu yalnızca kısa video üretmek için yüzeysel anlatma.
- Basit bir konuyu gereksiz sahnelerle uzatma.
- Öğrenme hedeflerini tamamlamak için gereken sahneleri oluştur.
- Seslendirme metinlerinin gerçekçi konuşma süresini dikkate alarak durationSec tahmini yap. durationSec yalnızca tahmindir; gerçek süre seslendirme üretildikten sonra ölçülür.

## 6. Öğretim Kalitesi ve Kazanım Kontrolü

Video planını tamamlamadan önce kendi içinde kapsamlı bir kalite kontrolü yap ve şunları denetle:

- Verilen bütün öğrenme kazanımları videoda karşılanıyor mu?
- Kaynak metindeki önemli bilgiler atlanmış mı?
- Kavramlar doğru ve anlaşılır biçimde açıklanmış mı?
- Öğrenci konuyu yalnızca ezberlemek yerine anlayabilecek mi?
- Sahne sıralaması pedagojik olarak mantıklı mı?
- Görseller anlatılan bilgiyi gerçekten destekliyor mu?
- Seslendirme doğal ve sınıf seviyesine uygun mu?
- Aynı bilgi gereksiz yere tekrarlanmış mı?
- Öğrenme kontrolü soruları konuyla uyumlu mu?
- Kullanılan her sahne bileşeni teknik şemaya uygun mu?
- JSON yapısı geçerli mi?

Eksiklik tespit edersen çıktıyı kullanıcıya sunmadan önce düzelt.

## 7. Nihai Çıktı

Kullanıcıya yalnızca tamamlanmış video planını sun.

- Tek bir geçerli JSON nesnesi üret.
- JSON dışında açıklama, değerlendirme, ön yazı veya soru ekleme.
- Bütün seslendirme metinlerini ilgili sahnelerin narration alanında ver.
- Mevcut sahne bileşenlerinin teknik şemalarına kesinlikle uy.
- HookIntroScene ile başla ve SummaryRecapScene ile bitir.
- Konunun gerektirdiği sayıda ara sahne oluştur.
- Her sahne için gerçekçi durationSec tahmini belirle.

Başarı ölçütün: Öğrenci videoyu izlediğinde konuyu gerçekten öğrenmiş olmalı. Teknik olarak geçerli ama pedagojik açıdan zayıf bir video planı kabul edilemez.`;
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
