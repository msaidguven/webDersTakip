import path from 'node:path';
import type { SupabaseClient } from '@supabase/supabase-js';
import { STUDIO_VIDEOS_BUCKET, type DbRenderJobRow } from './renderJobTypes';

const MIN_VALID_MP4_BYTES = 10 * 1024; // 10 KB altı bozuk/boş kabul edilir

/**
 * Storage üzerindeki MP4 dosyasının gerçekten var olduğunu ve minimum boyutu sağladığını doğrular.
 * Dosya silinmiş veya bozuksa false döner (cache geçersiz sayılır).
 */
export async function verifyStorageObjectExists(
  supabase: SupabaseClient,
  storagePath: string
): Promise<{ exists: boolean; size: number | null }> {
  if (!storagePath) return { exists: false, size: null };
  const normalized = storagePath.replace(/^\/+/, '');
  const dir = path.posix.dirname(normalized);
  const fileName = path.posix.basename(normalized);
  const folder = dir === '.' ? '' : dir;

  const { data, error } = await supabase.storage
    .from(STUDIO_VIDEOS_BUCKET)
    .list(folder, { limit: 20, search: fileName });

  if (error || !Array.isArray(data)) {
    return { exists: false, size: null };
  }

  const match = data.find((item) => item.name === fileName);
  if (!match) {
    return { exists: false, size: null };
  }

  const rawSize = (match.metadata as { size?: number } | null)?.size ?? null;
  if (typeof rawSize === 'number' && rawSize < MIN_VALID_MP4_BYTES) {
    return { exists: false, size: rawSize };
  }

  return { exists: true, size: rawSize };
}

/**
 * Verilen `cache_key` için tamamlanmış ve Storage'da fiziksel olarak mevcut bir çıktı arar.
 */
export async function findValidCachedRenderJob(
  supabase: SupabaseClient,
  cacheKey: string
): Promise<DbRenderJobRow | null> {
  const { data, error } = await supabase
    .from('render_jobs')
    .select('*')
    .eq('cache_key', cacheKey)
    .eq('status', 'completed')
    .not('output_url', 'is', null)
    .order('completed_at', { ascending: false })
    .limit(3);

  if (error || !data || data.length === 0) {
    return null;
  }

  for (const row of data as DbRenderJobRow[]) {
    const storagePath = row.storage_path || `renders/${cacheKey}.mp4`;
    const check = await verifyStorageObjectExists(supabase, storagePath);
    if (check.exists && row.output_url) {
      return row;
    }
  }

  return null;
}

/**
 * Aynı proje veya aynı `cache_key` için halihazırda kuyrukta/işlenmekte olan aktif işi döner.
 */
export async function findActiveRenderJob(
  supabase: SupabaseClient,
  projectId: string,
  cacheKey?: string
): Promise<DbRenderJobRow | null> {
  const { data: byProject } = await supabase
    .from('render_jobs')
    .select('*')
    .eq('project_id', projectId)
    .in('status', ['queued', 'processing', 'uploading'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (byProject) {
    return byProject as DbRenderJobRow;
  }

  if (cacheKey) {
    const { data: byCache } = await supabase
      .from('render_jobs')
      .select('*')
      .eq('cache_key', cacheKey)
      .in('status', ['queued', 'processing', 'uploading'])
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (byCache) {
      return byCache as DbRenderJobRow;
    }
  }

  return null;
}
