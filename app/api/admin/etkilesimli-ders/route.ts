import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { expireTag } from '@/app/src/lib/cacheInvalidation';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { interactiveLessonTag } from '@/app/src/lib/interactiveLesson/hydrate';
import { HAND_WRITTEN_TOPIC_IDS, getLessonDefinition } from '@/app/src/lib/interactiveLesson/registry';
import { isLessonV2 } from '@/app/src/lib/interactiveLesson/typesV2';
import { isLessonV3 } from '@/app/src/lib/interactiveLesson/typesV3';
import { revalidateTopicPage } from '@/app/src/lib/topicPageRevalidation';

// Admin anasayfası "Etkileşimli dersler" (2026-11-03): üretim durumu + kullanım; toplulaştırma
// admin_interactive_lesson_stats RPC'sinde (bkz. supabase/migrations/interactive_lesson_progress_and_stats.sql).
// Konu linkleri (href) ve elle yazılmış v1/v2 dersleri burada eklenir.
export const dynamic = 'force-dynamic';

type TopicSlugRow = {
  id: number;
  title: string;
  slug: string | null;
  units: {
    slug: string | null;
    grades: { name: string; slug: string | null } | null;
    lessons: { name: string; slug: string | null } | null;
  } | null;
};

function buildHref(row: TopicSlugRow): string | null {
  const g = row.units?.grades?.slug;
  const l = row.units?.lessons?.slug;
  const u = row.units?.slug;
  const t = row.slug;
  return g && l && u && t ? `/${g}/${l}/${u}/${t}` : null;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const supabase = createServiceClient();
  const { data, error } = await supabase.rpc('admin_interactive_lesson_stats');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const stats = data as {
    recent?: { topic_id: number; title: string; grade: string; lesson: string; status: string; voice_done: boolean; updated_at: string }[];
    top?: { topic_id: number; title: string; grade: string; lesson: string; opens: number; finishes: number }[];
    [k: string]: unknown;
  };

  // RPC geçmişte yalnızca 8 kayıt döndürüyor. Admin raporu daha kullanışlı olsun diye
  // ayrıntılı son üretim listesini burada 20 kayıt olarak tamamlıyoruz.
  const { data: recentRows } = await supabase
    .from('interactive_lessons')
    .select('topic_id, status, voice_done, updated_at, created_at, runs, last_message, lesson')
    .order('updated_at', { ascending: false })
    .limit(20);
  const recentReport = ((recentRows ?? []) as {
    topic_id: number;
    status: string;
    voice_done: boolean;
    updated_at: string;
    created_at: string;
    runs: number;
    last_message: string | null;
    lesson: Record<string, unknown> | null;
  }[]).map((row) => ({
    ...row,
    title: '',
    grade: '',
    lesson_name: '',
  }));

  const allIds = Array.from(
    new Set([
      ...HAND_WRITTEN_TOPIC_IDS,
      ...recentReport.map((x) => x.topic_id),
      ...(stats.top ?? []).map((x) => x.topic_id),
    ]),
  );

  const topicMap = new Map<number, { title: string; grade: string; lesson: string; href: string | null }>();
  if (allIds.length > 0) {
    const { data: topicRows } = await supabase
      .from('topics')
      .select('id, title, slug, units(slug, grades(name, slug), lessons(name, slug))')
      .in('id', allIds);
    for (const row of (topicRows ?? []) as unknown as TopicSlugRow[]) {
      topicMap.set(row.id, {
        title: row.title,
        grade: row.units?.grades?.name ?? '',
        lesson: row.units?.lessons?.name ?? '',
        href: buildHref(row),
      });
    }
  }

  const recentIds = recentReport.map((x) => x.topic_id);
  const lessonMeta = new Map<number, { created_at: string; runs: number; last_message: string | null; lesson: Record<string, unknown> | null }>();
  if (recentIds.length > 0) {
    const { data: metaRows } = await supabase
      .from('interactive_lessons')
      .select('topic_id, created_at, runs, last_message, lesson')
      .in('topic_id', recentIds);
    for (const row of (metaRows ?? []) as { topic_id: number; created_at: string; runs: number; last_message: string | null; lesson: Record<string, unknown> | null }[]) {
      lessonMeta.set(row.topic_id, row);
    }
  }
  const versionMap = new Map<number, '3.4' | '3.3' | '3.2' | '3.1' | '3' | '2' | '1' | null>();
  if (recentIds.length > 0) {
    const { data: lessonRows } = await supabase
      .from('interactive_lessons')
      .select('topic_id, lesson')
      .in('topic_id', recentIds);
    for (const row of (lessonRows ?? []) as { topic_id: number; lesson: Record<string, unknown> | null }[]) {
      const l = row.lesson;
      if (!l || typeof l !== 'object') {
        versionMap.set(row.topic_id, null);
      } else if (l.version === 3 && l.schemaVersion === '3.4') {
        versionMap.set(row.topic_id, '3.4');
      } else if (l.version === 3 && l.schemaVersion === '3.3') {
        versionMap.set(row.topic_id, '3.3');
      } else if (l.version === 3 && l.schemaVersion === '3.2') {
        versionMap.set(row.topic_id, '3.2');
      } else if (l.version === 3 && l.schemaVersion === '3.1') {
        versionMap.set(row.topic_id, '3.1');
      } else if (l.version === 3) {
        versionMap.set(row.topic_id, '3');
      } else if (l.version === 2) {
        versionMap.set(row.topic_id, '2');
      } else {
        versionMap.set(row.topic_id, '1');
      }
    }
  }

  const handwritten = HAND_WRITTEN_TOPIC_IDS.map((id) => {
    const def = getLessonDefinition(id);
    const info = topicMap.get(id);
    return {
      topic_id: id,
      title: info?.title ?? `Konu #${id}`,
      grade: info?.grade ?? '',
      lesson: info?.lesson ?? '',
      href: info?.href ?? null,
      version: isLessonV3(def) ? 3 : isLessonV2(def) ? 2 : 1,
    };
  }).sort((a, b) => b.version - a.version || b.topic_id - a.topic_id);

  return NextResponse.json(
    {
      ...stats,
      handwritten,
      recent: recentReport.map((x) => {
        const meta = lessonMeta.get(x.topic_id);
        const nextAction = x.status === 'failed'
          ? 'Hata nedeni incelenmeli; tekrar üretim bekliyor.'
          : x.status === 'partial'
            ? 'Kalan bölümler worker tarafından tamamlanacak.'
            : x.status === 'generating'
              ? 'AI üretimi devam ediyor; kilitlenirse yeniden denenecek.'
              : x.status === 'ready' && !x.voice_done
                ? 'Azure seslendirmesi yapılacak; tamamlanınca yayınlanacak.'
                : x.status === 'ready'
                  ? 'Yayında; yeni sürüm sırasını bekliyor.'
                  : 'Worker sırasını bekliyor.';
        return {
          topic_id: x.topic_id,
          title: topicMap.get(x.topic_id)?.title ?? `Konu #${x.topic_id}`,
          grade: topicMap.get(x.topic_id)?.grade ?? '',
          lesson: topicMap.get(x.topic_id)?.lesson ?? '',
          status: x.status,
          voice_done: x.voice_done,
          updated_at: x.updated_at,
          href: topicMap.get(x.topic_id)?.href ?? null,
          schema_version: versionMap.get(x.topic_id) ?? null,
          created_at: meta?.created_at ?? null,
          attempts: meta?.runs ?? 0,
          error_reason: x.status === 'failed' ? meta?.last_message ?? 'Hata nedeni kaydedilmemiş.' : null,
          last_message: meta?.last_message ?? null,
          next_action: nextAction,
        };
      }),
      top: (stats.top ?? []).map((x) => ({ ...x, href: topicMap.get(x.topic_id)?.href ?? null })),
    },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const body = (await request.json().catch(() => null)) as { action?: string; topicId?: unknown } | null;
  const topicId = Number(body?.topicId);
  const validAction = body?.action === 'regenerate_v33' || body?.action === 'regenerate_v32' || body?.action === 'regenerate_v31';
  if (!validAction || !Number.isInteger(topicId) || topicId <= 0) {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }
  if (HAND_WRITTEN_TOPIC_IDS.includes(topicId)) {
    return NextResponse.json({ error: 'Elle yazılmış dersler yeniden üretilemez' }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { error } = await supabase
    .from('interactive_lessons')
    .update({
      status: 'partial',
      lesson: null,
      runs: 0,
      voice_done: false,
      last_message: `Admin tarafından ${body?.action === 'regenerate_v31' ? 'v3.1' : 'v3.3'} ile yeniden üretim sırasına alındı`,
      updated_at: new Date().toISOString(),
    })
    .eq('topic_id', topicId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  expireTag(interactiveLessonTag(topicId));
  await revalidateTopicPage(supabase, topicId).catch(() => {});

  return NextResponse.json({ ok: true, topicId });
}
