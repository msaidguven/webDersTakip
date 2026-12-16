import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { DEFAULT_REFLECTION_PROJECT } from '../app/studio/data/defaultReflectionProject';
import { normalizeStudioProject } from '../app/studio/schema/projectCompatibility';
import type { StudioProject } from '../app/studio/types/scenePlan';
import { computeRenderCacheKey } from '../app/studio/worker/cacheKey';
import {
  claimNextRenderJob,
  markRenderJobFailedOrRetry,
  renewRenderJobLease,
} from '../app/studio/worker/queueConsumer';
import {
  findActiveRenderJob,
  findValidCachedRenderJob,
  verifyStorageObjectExists,
} from '../app/studio/worker/renderCacheLookup';
import { STUDIO_VIDEOS_BUCKET } from '../app/studio/worker/renderJobTypes';
import { runRenderWorker } from '../app/studio/worker/renderWorker';
import {
  createWorkerSupabaseClient,
  getWorkerConfig,
  loadEnvFiles,
} from '../app/studio/worker/workerConfig';

loadEnvFiles();

function buildShortPilotProject(projectId: string): StudioProject {
  const base = normalizeStudioProject(DEFAULT_REFLECTION_PROJECT);
  const firstScene = base.scenes[0];
  return {
    ...base,
    project: {
      ...base.project,
      id: projectId,
      title: 'Aşama 7 Pilot Render Testi',
      status: 'draft',
      renderQuality: 'preview-720p',
      fps: 30,
      width: 1920,
      height: 1080,
    },
    audio: {
      ...base.audio,
      mode: 'none',
      url: undefined,
      durationInSeconds: 2,
    },
    scenes: [
      {
        ...firstScene,
        startTime: 0,
        duration: 2,
        sceneAudio: undefined,
      },
    ],
  };
}

async function main() {
  const supabase = createWorkerSupabaseClient();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const testProjectId = `phase7-e2e-test-${Date.now()}`;
  const uploadedPathsToClean: string[] = [];

  try {
    console.log('--- Aşama 7 Doğrulama Başlıyor ---');

    // 1. Cache Key Deterministiklik ve Invalidation Testi
    const p1 = buildShortPilotProject(testProjectId);
    const key1 = computeRenderCacheKey(p1, 'preview-720p');
    const key1Repeat = computeRenderCacheKey(structuredClone(p1), 'preview-720p');
    assert.equal(key1, key1Repeat, 'Aynı içerik aynı cache_key üretmelidir');

    const p2 = structuredClone(p1);
    p2.scenes[0].narrationText = 'Değiştirilmiş anlatım metni';
    const key2 = computeRenderCacheKey(p2, 'preview-720p');
    assert.notEqual(key1, key2, 'Sahne metni değiştiğinde cache_key değişmelidir');

    const keyQuality = computeRenderCacheKey(p1, 'hd-1080p');
    assert.notEqual(key1, keyQuality, 'Render kalitesi değiştiğinde cache_key değişmelidir');
    console.log('[1] Cache key deterministiklik & invalidation: BAŞARILI');

    // 2. Yetkisiz Erişim Engeli (Anon client RLS + RPC kontrolü)
    if (anonKey) {
      const anonClient = createClient(supabaseUrl, anonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { data: anonRows } = await anonClient.from('render_jobs').select('id').limit(1);
      assert.equal(
        (anonRows || []).length,
        0,
        'Anonim kullanıcı render_jobs tablosundan kayıt okuyamamalıdır'
      );
      const { error: rpcErr } = await anonClient.rpc('claim_next_render_job', {
        p_worker_id: 'unauthorized-worker',
        p_lease_seconds: 60,
      });
      assert.ok(rpcErr, 'Anonim kullanıcı claim_next_render_job RPC çağıramamalıdır');
    }
    console.log('[2] Yetkisiz erişim & RLS/RPC kilidi: BAŞARILI');

    // 3. Test Projesi Oluşturma & Mükerrer Render Engelleme
    const { error: projErr } = await supabase.from('studio_video_projects').upsert({
      id: testProjectId,
      title: p1.project.title,
      grade: p1.project.grade,
      subject: p1.project.subject,
      unit: p1.project.unit,
      topic: p1.project.topic,
      status: 'draft',
      project_json: p1,
      rendered_video_url: null,
    });
    assert.ifError(projErr);

    const { data: job1, error: j1Err } = await supabase
      .from('render_jobs')
      .insert({
        project_id: testProjectId,
        status: 'queued',
        progress: 0,
        priority: 8,
        cache_key: key1,
        quality: 'preview-720p',
      })
      .select('*')
      .single();
    assert.ifError(j1Err);
    assert.ok(job1?.id);

    const { error: dupErr } = await supabase.from('render_jobs').insert({
      project_id: testProjectId,
      status: 'queued',
      progress: 0,
      cache_key: key1,
      quality: 'preview-720p',
    });
    assert.equal(dupErr?.code, '23505', 'Aynı proje için ikinci aktif iş DB tarafından reddedilmeli');

    const activeFound = await findActiveRenderJob(supabase, testProjectId, key1);
    assert.equal(activeFound?.id, job1.id, 'findActiveRenderJob mevcut aktif işi döndürmelidir');
    console.log('[3] Yeni job & mükerrer render engeli: BAŞARILI');

    // 4. Atomik Worker Sahipliği & Çift Worker Yarış Testi
    const claimedA = await claimNextRenderJob(supabase, 'worker-A', 300);
    assert.ok(claimedA, 'Worker A kuyruktaki işi alabilmeli');
    assert.equal(claimedA.id, job1.id);
    assert.equal(claimedA.status, 'processing');
    assert.equal(claimedA.attempt_count, 1);

    const claimedB = await claimNextRenderJob(supabase, 'worker-B', 300);
    assert.notEqual(
      claimedB?.id,
      job1.id,
      'Worker B, Worker A tarafından alınan işi alamamalıdır'
    );

    const leaseCheck = await renewRenderJobLease(supabase, {
      jobId: job1.id,
      workerId: 'worker-B',
      leaseSeconds: 300,
      progress: 50,
    });
    assert.equal(leaseCheck.stillOwned, false, 'Sahipliği olmayan worker lease yenileyememelidir');
    console.log('[4] Atomik worker sahipliği & kilit koruması: BAŞARILI');

    // 5. Hata & Retry Mekanizması Testi
    const retryOutcome = await markRenderJobFailedOrRetry(
      supabase,
      claimedA,
      'worker-A',
      'Simüle edilmiş geçici hata'
    );
    assert.equal(retryOutcome, 'requeued', 'max_attempts dolmadığı için iş yeniden kuyruğa alınmalı');

    // 6. Worker Çökmesi / Süre Aşımı Sonrası Kurtarma Testi
    const expiredClaim = await claimNextRenderJob(supabase, 'worker-crashed', 300);
    assert.equal(expiredClaim?.id, job1.id);
    await supabase
      .from('render_jobs')
      .update({ lease_expires_at: new Date(Date.now() - 60_000).toISOString() })
      .eq('id', job1.id);

    const recoveredClaim = await claimNextRenderJob(supabase, 'worker-recovery', 300);
    assert.equal(recoveredClaim?.id, job1.id, 'Süresi dolmuş iş başka worker tarafından kurtarılabilmeli');
    assert.equal(recoveredClaim?.attempt_count, 3);

    // Şimdi max_attempts (3) dolduğunda failed olmasını test et
    const finalFailOutcome = await markRenderJobFailedOrRetry(
      supabase,
      recoveredClaim!,
      'worker-recovery',
      'Maksimum deneme testi'
    );
    assert.equal(finalFailOutcome, 'failed', 'attempt_count == max_attempts iken kalıcı failed olmalı');
    console.log('[5] Retry, lease timeout kurtarma & max_attempts sınırı: BAŞARILI');

    // 7. Gerçek Worker ile Uçtan Uca Pilot MP4 Render + FFmpeg + Storage Upload
    const { data: realJob, error: realJobErr } = await supabase
      .from('render_jobs')
      .insert({
        project_id: testProjectId,
        status: 'queued',
        progress: 0,
        priority: 10,
        cache_key: key1,
        quality: 'preview-720p',
      })
      .select('*')
      .single();
    assert.ifError(realJobErr);

    const workerSummary = await runRenderWorker({
      once: true,
      config: { ...getWorkerConfig(), workerId: 'verify-phase7-worker' },
      supabase,
    });
    assert.equal(workerSummary.succeededCount, 1, 'Gerçek pilot render başarıyla tamamlanmalı');

    const { data: completedJob } = await supabase
      .from('render_jobs')
      .select('*')
      .eq('id', realJob.id)
      .single();

    assert.equal(completedJob?.status, 'completed');
    assert.equal(completedJob?.progress, 100);
    assert.ok(completedJob?.output_url, 'output_url dolu olmalıdır');
    assert.ok((completedJob?.output_size || 0) > 10 * 1024, 'output_size > 10KB olmalıdır');
    if (completedJob?.storage_path) {
      uploadedPathsToClean.push(completedJob.storage_path);
    }

    // studio_video_projects.rendered_video_url güncellenmiş mi?
    const { data: updatedProj } = await supabase
      .from('studio_video_projects')
      .select('rendered_video_url')
      .eq('id', testProjectId)
      .single();
    assert.equal(
      updatedProj?.rendered_video_url,
      completedJob?.output_url,
      'studio_video_projects.rendered_video_url otomatik güncellenmelidir'
    );

    // Public URL HTTP Range / HEAD doğrulaması
    const headRes = await fetch(completedJob.output_url, { method: 'HEAD' });
    assert.equal(headRes.ok, true, 'Storage MP4 URL HTTP 200 dönmelidir');
    console.log(
      `[6] Gerçek Remotion + FFmpeg + Storage MP4 üretimi (${Math.round((completedJob.output_size || 0) / 1024)} KB): BAŞARILI`
    );

    // 8. Cache Hit ve Storage Silinince Cache Miss Doğrulaması
    const cacheHit = await findValidCachedRenderJob(supabase, key1);
    assert.equal(cacheHit?.id, realJob.id, 'Aynı cache_key için geçerli önbellek bulunmalıdır');

    // Storage'dan sil ve tekrar kontrol et
    await supabase.storage.from(STUDIO_VIDEOS_BUCKET).remove([completedJob.storage_path]);
    const existsAfterDelete = await verifyStorageObjectExists(supabase, completedJob.storage_path);
    assert.equal(existsAfterDelete.exists, false, 'Silinen dosya Storage kontrolünde false dönmelidir');

    const cacheAfterDelete = await findValidCachedRenderJob(supabase, key1);
    assert.equal(
      cacheAfterDelete,
      null,
      'Storage dosyası silindiyse cache hit dönmemeli (yeniden render yapılabilmeli)'
    );
    console.log('[7] Cache hit & eksik Storage dosyası durumunda cache miss: BAŞARILI');

    // 9. StudentScenePlayer Mod Geçiş Kontrolü (kod kontratı)
    const playerSource = fs
      .readFileSync(
        path.resolve(process.cwd(), 'app/studio/components/StudentScenePlayer.tsx'),
        'utf8'
      )
      .replace(/\s+/g, ' ');
    assert.ok(
      playerSource.includes("renderedVideoUrl ? (preferredSourceMode ?? 'mp4') : 'remotion'"),
      'StudentScenePlayer renderedVideoUrl varsa mp4, yoksa remotion moduna geçmelidir'
    );
    console.log('[8] StudentScenePlayer MP4/Remotion geçiş kontratı: BAŞARILI');

    console.log('=== TÜM AŞAMA 7 TESTLERİ BAŞARIYLA GEÇTİ ===');
  } finally {
    if (uploadedPathsToClean.length > 0) {
      await supabase.storage.from(STUDIO_VIDEOS_BUCKET).remove(uploadedPathsToClean).catch(() => {});
    }
    await supabase.from('render_jobs').delete().eq('project_id', testProjectId);
    await supabase.from('studio_video_projects').delete().eq('id', testProjectId);
  }
}

main().catch((err) => {
  console.error('Aşama 7 doğrulama hatası:', err);
  process.exit(1);
});
