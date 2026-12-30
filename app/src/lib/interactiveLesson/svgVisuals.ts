import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { generateGeminiJson } from '@/app/src/lib/geminiJsonGen';
import type { GeminiWorkerProfile } from '@/app/src/lib/geminiWorkerProfile';
import { getPublicStorageUrl } from '@/app/src/lib/r2PublicUrl';
import { isR2Configured, uploadToR2 } from '@/app/src/lib/r2Storage';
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

  const prompt = `Ortaokul etkileşimli dersindeki her beat için 800x450 viewBox'lu, konuyu tek bakışta öğreten yüksek kaliteli bir eğitim illüstrasyonu/diyagramı SVG'si üret.
Konu: ${lesson.courseLabel}.

ORTAK GÖRSEL DİL (ÇOK ÖNEMLİ):
- ASLA anlamsız 2-3 çizgili/noktalı soyut ikonlar ve boş beyaz kartlar çizme!
- Sıcak krem/fildişi arka plan (#FFF9EE), koyu net çerçeveler (#1E293B, stroke-width="2", rx="14"), pastel dolgu renkleri (açık mavi #DBEAFE, yeşil #DCFCE7, turuncu #FFEDD5, mor #F3E8FF) ve yüksek kontrastlı Türkçe yazılar (font-family="system-ui, -apple-system, sans-serif") kullan.
- Üstte ortalanmış koyu bir ana başlık olsun. Metinler kutu dışına ASLA taşmasın; gerekirse <tspan> ile 2 satıra böl.

HER BEAT İÇİN İÇERİĞE EN UYGUN 3 KALIPLARDAN BİRİNİ SEÇ:
1) İŞARET ÇİZGİLİ DİYAGRAM (bir nesne, kesit, devre veya düzeneğin parçaları anlatılıyorsa):
   - Ortada gerçek somut nesneyi/kesiti/devreyi net ve detaylı çiz (ör. bakır telli kablo kesiti, pil-ampul-test uçlu devre, priz-fiş).
   - Parçalardan kesikli işaret çizgileri (stroke-dasharray="5,4") çıkarıp kenarlardaki numaralı renkli etiket kutularına bağla.
2) GÖRSEL KARŞILAŞTIRMA PANELİ (iki durum, "iletir vs iletmez", "olursa vs olmazsa" anlatılıyorsa):
   - Üstte ortak senaryoyu/soruyu gösteren bir şerit veya düzenek çiz.
   - Altta yan yana 2 büyük panel koy: Sol panel yeşil ("Doğru / İletir / Kullanılırsa"), sağ panel turuncu-turuncu/kırmızı ("Yanlış / İletmez / Kullanılmazsa"); her panelin içinde sonucu gösteren gerçekçi küçük sahne/nesne çizimleri (ampulün yanması vs sönük kalması gibi) ve altta net özet etiket olsun.
3) BAŞLIK ŞERİTLİ 2×2 KATEGORİ MATRİSİ (3-4 farklı örnek, kullanım alanı veya madde grubu sınıflandırılıyorsa):
   - 2×2 (veya 3'lü) koyu çerçeveli kartlar çiz; her kartın üstünde renkli başlık bandı, ortasında kalın renkli örnek başlığı, altında tek kısa açıklayıcı satır olsun.

KURALLAR:
- Metni beat'in fact bilgisinden türet ama cümleyi kelime kelime kopyalama.
- Harici görsel, CSS (<style>), <script>, <foreignObject>, <image> veya <use> kullanma. Elemanlar üst üste binmesin.

ÇIKTI SADECE JSON: {"images":[{"id":"...","svg":"<svg ...>...</svg>"}]}
BEATLER:
${beats.map(({ beat }) => `- ${beat.id} | ${beat.title} | görsel türü: ${beat.visual?.kind ?? 'diagram'} | ${beat.fact.replace(/\*\*/g, '')}`).join('\n')}`;
  const out = await generateGeminiJson(prompt, profile);
  const images = (out.data as { images?: { id?: unknown; svg?: unknown }[] })?.images ?? [];
  const byId = new Map(images.map((image) => [String(image.id), cleanSvg(image.svg)]));
  const next = structuredClone(lesson);
  for (const section of next.sections) {
    for (const beat of section.beats) {
      const svg = byId.get(beat.id);
      if (!svg) continue;
      const path = `interactive-v33/${lesson.topicId}/${section.sectionId}-${beat.id}.svg`;
      if (isR2Configured()) {
        await uploadToR2(`${BUCKET}/${path}`, Buffer.from(svg, 'utf8'), 'image/svg+xml', 'public, max-age=31536000, immutable');
        beat.imageUrl = getPublicStorageUrl(BUCKET, path);
      } else {
        const { error } = await supabase.storage.from(BUCKET).upload(path, svg, {
          contentType: 'image/svg+xml', cacheControl: '31536000', upsert: true,
        });
        if (error) continue;
        beat.imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
      }
      beat.imageAlt = beat.title;
    }
  }
  return next;
}
