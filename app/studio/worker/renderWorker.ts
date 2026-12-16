import type { SupabaseClient } from '@supabase/supabase-js';
import { claimNextRenderJob, markRenderJobFailedOrRetry } from './queueConsumer';
import { closeLocalAssetServer, processRenderJob } from './renderJobProcessor';
import { createWorkerSupabaseClient, getWorkerConfig, type WorkerConfig } from './workerConfig';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface RunWorkerOptions {
  once?: boolean;
  config?: WorkerConfig;
  supabase?: SupabaseClient;
}

export async function runRenderWorker(options: RunWorkerOptions = {}): Promise<{
  processedCount: number;
  succeededCount: number;
  failedCount: number;
}> {
  const config = options.config || getWorkerConfig();
  const supabase = options.supabase || createWorkerSupabaseClient();
  let shuttingDown = false;
  let activeCount = 0;

  const requestShutdown = (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`[RenderWorker:${config.workerId}] ${signal} alındı, güvenli kapanış başlatılıyor...`);
  };

  process.on('SIGINT', () => requestShutdown('SIGINT'));
  process.on('SIGTERM', () => requestShutdown('SIGTERM'));

  console.log(
    `[RenderWorker:${config.workerId}] Başlatıldı (poll=${config.pollIntervalMs}ms, concurrency=${config.maxConcurrentRenders}, remotionThreads=${config.remotionConcurrency})`
  );

  let processedCount = 0;
  let succeededCount = 0;
  let failedCount = 0;

  try {
    while (!shuttingDown) {
      if (activeCount >= config.maxConcurrentRenders) {
        await sleep(500);
        continue;
      }

      let claimed = null;
      try {
        claimed = await claimNextRenderJob(supabase, config.workerId, config.leaseSeconds);
      } catch (err) {
        console.error(`[RenderWorker] Kuyruk okuma hatası:`, err);
        if (options.once) break;
        await sleep(config.pollIntervalMs);
        continue;
      }

      if (!claimed) {
        if (options.once) break;
        await sleep(config.pollIntervalMs);
        continue;
      }

      activeCount++;
      processedCount++;
      console.log(
        `[RenderWorker:${config.workerId}] İş alındı: ${claimed.id} (proje=${claimed.project_id}, deneme=${claimed.attempt_count}/${claimed.max_attempts})`
      );

      try {
        await processRenderJob(supabase, claimed, config, () => shuttingDown);
        succeededCount++;
        console.log(`[RenderWorker:${config.workerId}] İş tamamlandı: ${claimed.id}`);
      } catch (err) {
        failedCount++;
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`[RenderWorker:${config.workerId}] İş hatası (${claimed.id}): ${msg}`);
        const outcome = await markRenderJobFailedOrRetry(supabase, claimed, config.workerId, msg);
        console.log(`[RenderWorker:${config.workerId}] İş durumu (${claimed.id}): ${outcome}`);
      } finally {
        activeCount--;
      }

      if (options.once) break;
    }
  } finally {
    await closeLocalAssetServer();
  }

  return { processedCount, succeededCount, failedCount };
}
