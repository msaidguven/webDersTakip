import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { TOPIC_VIDEO_PREVIEW_REGISTRY } from '../app/src/video-preview/topicVideoRegistry';

function loadEnvLocal(): void {
  for (const filename of ['.env', '.env.local']) {
    const full = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(full)) continue;
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

function normalizeRoute(route: string): string {
  const withoutOrigin = route.replace(/^https?:\/\/[^/]+/i, '');
  const withoutQuery = withoutOrigin.split(/[?#]/)[0] || '/';
  return withoutQuery.replace(/^\/+|\/+$/g, '');
}

function getArg(name: string): string | null {
  const idx = process.argv.indexOf(name);
  if (idx === -1) return null;
  return process.argv[idx + 1] ?? null;
}

function hasFlag(name: string): boolean {
  return process.argv.includes(name);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabaseClient = SupabaseClient<any, any, any>;

async function resolveTopicIdByRoute(
  supabase: AnySupabaseClient,
  route: string,
): Promise<{ topicId: number; title: string } | null> {
  const parts = normalizeRoute(route).split('/').filter(Boolean);
  if (parts.length !== 4) {
    console.warn(`Geçersiz rota biçimi (4 segment bekleniyor): ${route}`);
    return null;
  }
  const [gradeSlug, lessonSlug, unitSlug, topicSlug] = parts;

  const { data, error } = await supabase
    .from('topics')
    .select(
      'id, title, slug, units!inner(slug, grades!inner(slug), lessons!inner(slug))',
    )
    .eq('slug', topicSlug)
    .eq('units.slug', unitSlug)
    .eq('units.grades.slug', gradeSlug)
    .eq('units.lessons.slug', lessonSlug)
    .maybeSingle();

  if (error) {
    throw new Error(`Rota çözümlenemedi (${route}): ${error.message}`);
  }
  if (!data) {
    return null;
  }
  return {
    topicId: (data as { id: number }).id,
    title: (data as { title: string }).title,
  };
}

async function main() {
  loadEnvLocal();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey =
    process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL veya SUPABASE_SERVICE_KEY eksik.');
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const slugArg = getArg('--slug');
  const routeArg = getArg('--route');
  const valueArg = getArg('--value');
  const backfill = hasFlag('--backfill');
  const nextValue = valueArg ? valueArg.toLowerCase() !== 'false' && valueArg !== '0' : true;

  if (!backfill && !slugArg && !routeArg) {
    console.error(
      'Kullanım:\n' +
        '  npm run mark:video-ready -- --slug <slug>\n' +
        '  npm run mark:video-ready -- --route /6-sinif/ders/unite/konu\n' +
        '  npm run mark:video-ready -- --backfill\n' +
        '  (isteğe bağlı: --value false)',
    );
    process.exit(1);
  }

  const targets: string[] = [];
  if (backfill) {
    for (const item of TOPIC_VIDEO_PREVIEW_REGISTRY) {
      if (item.kind === 'short') continue;
      if (!targets.includes(item.topicRoute)) {
        targets.push(item.topicRoute);
      }
    }
  } else if (slugArg) {
    const match = TOPIC_VIDEO_PREVIEW_REGISTRY.find(
      (item) => item.slug === slugArg && item.kind !== 'short',
    );
    if (!match) {
      throw new Error(`TOPIC_VIDEO_PREVIEW_REGISTRY içinde slug bulunamadı: ${slugArg}`);
    }
    targets.push(match.topicRoute);
  } else if (routeArg) {
    targets.push(routeArg);
  }

  let updated = 0;
  let notFound = 0;

  for (const route of targets) {
    const resolved = await resolveTopicIdByRoute(supabase, route);
    if (!resolved) {
      console.warn(`Konu bulunamadı: ${route}`);
      notFound++;
      continue;
    }

    const { data: rows, error } = await supabase
      .from('topic_contents')
      .update({ has_local_video: nextValue } as never)
      .eq('topic_id', resolved.topicId)
      .select('id, topic_id');

    if (error) {
      throw new Error(`topic_contents güncellenemedi (topic_id=${resolved.topicId}): ${error.message}`);
    }
    if (!rows || rows.length === 0) {
      console.warn(`topic_contents kaydı yok: ${resolved.title} (#${resolved.topicId}) — ${route}`);
      notFound++;
      continue;
    }

    updated++;
    console.log(
      `OK: ${resolved.title} (#${resolved.topicId}) -> has_local_video=${nextValue}`,
    );
  }

  console.log(`\nÖzet: ${updated} güncellendi, ${notFound} bulunamadı/atlandı.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
