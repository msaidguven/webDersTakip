import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { generateGeminiJson } from '@/app/src/lib/geminiJsonGen';
import type { GeminiWorkerProfile } from '@/app/src/lib/geminiWorkerProfile';
import type { LessonDefinitionV3 } from './typesV3';

// Supabase schema types are generated outside this package; keep this worker compatible with the existing service client.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supabase = SupabaseClient<any, any, any>;
const BUCKET = 'topic-content-images';
const MAX_SVG = 18_000;

function cleanSvg(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const start = value.indexOf('<svg');
  const end = value.lastIndexOf('</svg>');
  if (start < 0 || end < start) return null;
  let svg = value.slice(start, end + 6).replace(/<\/?(script|style|foreignObject|image|use)\b[^>]*>/gi, '');
  svg = svg.replace(/\s(on\w+|href|xlink:href)\s*=\s*(['"]).*?\2/gi, '');
  return svg.length <= MAX_SVG && /^<svg\b[\s\S]*<\/svg>$/.test(svg) ? svg : null;
}

export async function addV33SvgVisuals(
  supabase: Supabase,
  lesson: LessonDefinitionV3,
  profile: GeminiWorkerProfile,
  opts: { deadlineAt?: number } = {},
): Promise<LessonDefinitionV3> {
  const beats = lesson.sections.flatMap((section) =>
    section.beats.filter((beat) => !beat.imageUrl).map((beat) => ({ sectionId: section.sectionId, beat })),
  );
  if (!beats.length) return lesson;
  if (opts.deadlineAt && Date.now() > opts.deadlineAt - 45_000) return lesson;

  const prompt = `Ortaokul etkileşimli dersindeki her beat için sade, okunaklı bir eğitim infografiği SVG'si üret.
Konu: ${lesson.courseLabel}. SVG'ler 800x450 viewBox kullansın; açık arka plan, 2-4 kutu/ikon, kısa Türkçe metin ve yüksek kontrast kullansın.
Metni beat'in fact bilgisinden türet ama cümleyi aynen kopyalama. Harici görsel, CSS, script, foreignObject, image veya use kullanma.
ÇIKTI SADECE JSON: {"images":[{"id":"...","svg":"<svg ...>...</svg>"}]}
BEATLER:
${beats.map(({ beat }) => `- ${beat.id} | ${beat.title} | ${beat.fact.replace(/\*\*/g, '')}`).join('\n')}`;
  const out = await generateGeminiJson(prompt, profile);
  const images = (out.data as { images?: { id?: unknown; svg?: unknown }[] })?.images ?? [];
  const byId = new Map(images.map((image) => [String(image.id), cleanSvg(image.svg)]));
  const next = structuredClone(lesson);
  for (const section of next.sections) {
    for (const beat of section.beats) {
      const svg = byId.get(beat.id);
      if (!svg) continue;
      const path = `interactive-v33/${lesson.topicId}/${section.sectionId}-${beat.id}.svg`;
      const { error } = await supabase.storage.from(BUCKET).upload(path, svg, {
        contentType: 'image/svg+xml', cacheControl: '31536000', upsert: true,
      });
      if (error) continue;
      beat.imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
      beat.imageAlt = beat.title;
    }
  }
  return next;
}
