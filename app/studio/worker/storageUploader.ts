import fs from 'node:fs';
import type { SupabaseClient } from '@supabase/supabase-js';
import { verifyStorageObjectExists } from './renderCacheLookup';
import { STUDIO_VIDEOS_BUCKET } from './renderJobTypes';

export interface StorageUploadResult {
  storagePath: string;
  publicUrl: string;
  sizeBytes: number;
  reusedExisting: boolean;
}

/**
 * MP4 dosyasını içerik-adresli (`renders/<cacheKey>.mp4`) yola yükler.
 * Aynı cacheKey dosyası Storage'da zaten sağlamsa tekrar upload yapmaz.
 */
export async function uploadRenderedMp4(
  supabase: SupabaseClient,
  localFilePath: string,
  cacheKey: string
): Promise<StorageUploadResult> {
  if (!fs.existsSync(localFilePath)) {
    throw new Error(`Yüklenecek MP4 dosyası bulunamadı: ${localFilePath}`);
  }

  const stat = fs.statSync(localFilePath);
  if (stat.size < 10 * 1024) {
    throw new Error(`Üretilen MP4 dosyası geçersiz/boş (${stat.size} bayt).`);
  }

  const storagePath = `renders/${cacheKey}.mp4`;

  // Aynı içerik Storage'da zaten sağlamsa tekrar yükleme
  const existing = await verifyStorageObjectExists(supabase, storagePath);
  if (existing.exists) {
    const { data: pub } = supabase.storage.from(STUDIO_VIDEOS_BUCKET).getPublicUrl(storagePath);
    return {
      storagePath,
      publicUrl: pub.publicUrl,
      sizeBytes: existing.size || stat.size,
      reusedExisting: true,
    };
  }

  const fileBuffer = fs.readFileSync(localFilePath);

  const { error: uploadError } = await supabase.storage
    .from(STUDIO_VIDEOS_BUCKET)
    .upload(storagePath, fileBuffer, {
      contentType: 'video/mp4',
      cacheControl: '31536000',
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Supabase Storage yükleme hatası: ${uploadError.message}`);
  }

  const verify = await verifyStorageObjectExists(supabase, storagePath);
  if (!verify.exists) {
    throw new Error(`Yüklenen MP4 Storage üzerinde doğrulanamadı: ${storagePath}`);
  }

  const { data: pub } = supabase.storage.from(STUDIO_VIDEOS_BUCKET).getPublicUrl(storagePath);

  return {
    storagePath,
    publicUrl: pub.publicUrl,
    sizeBytes: verify.size || stat.size,
    reusedExisting: false,
  };
}

/**
 * Hiçbir aktif/son proje veya render işi tarafından referans edilmeyen eski MP4 dosyalarını temizler.
 */
export async function cleanupUnusedStorageVideos(
  supabase: SupabaseClient,
  olderThanHours = 168
): Promise<{ removed: string[]; kept: number }> {
  const { data: files, error } = await supabase.storage
    .from(STUDIO_VIDEOS_BUCKET)
    .list('renders', { limit: 500 });

  if (error || !files) {
    return { removed: [], kept: 0 };
  }

  const { data: projects } = await supabase
    .from('studio_video_projects')
    .select('rendered_video_url')
    .not('rendered_video_url', 'is', null);

  const activeUrls = new Set(
    (projects || [])
      .map((p) => String((p as { rendered_video_url?: string }).rendered_video_url || ''))
      .filter(Boolean)
  );

  const cutoffMs = Date.now() - olderThanHours * 3600 * 1000;
  const toRemove: string[] = [];
  let kept = 0;

  for (const file of files) {
    if (!file.name.endsWith('.mp4')) continue;
    const storagePath = `renders/${file.name}`;
    const { data: pub } = supabase.storage.from(STUDIO_VIDEOS_BUCKET).getPublicUrl(storagePath);
    if (activeUrls.has(pub.publicUrl)) {
      kept++;
      continue;
    }

    const updatedMs = file.updated_at ? Date.parse(file.updated_at) : Date.now();
    if (Number.isFinite(updatedMs) && updatedMs < cutoffMs) {
      toRemove.push(storagePath);
    } else {
      kept++;
    }
  }

  if (toRemove.length > 0) {
    await supabase.storage.from(STUDIO_VIDEOS_BUCKET).remove(toRemove);
  }

  return { removed: toRemove, kept };
}
