import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface WorkerConfig {
  workerId: string;
  pollIntervalMs: number;
  leaseSeconds: number;
  heartbeatIntervalMs: number;
  maxConcurrentRenders: number;
  remotionConcurrency: number;
  tempDir: string;
  cleanupTempFiles: boolean;
  publicDir: string;
  entryPoint: string;
}

export function loadEnvFiles(): void {
  const candidates = ['.env.local', '.env'];
  for (const fileName of candidates) {
    const envPath = path.resolve(process.cwd(), fileName);
    if (!fs.existsSync(envPath)) continue;
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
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

export function getWorkerConfig(): WorkerConfig {
  loadEnvFiles();
  const rootDir = process.cwd();
  const cpuCount = os.cpus().length || 2;
  const defaultRemotionConcurrency = Math.max(1, Math.min(4, Math.floor(cpuCount / 2)));

  const tempDir = path.resolve(
    rootDir,
    process.env.STUDIO_RENDER_TMP_DIR || path.join('.cache', 'studio-render-tmp')
  );
  fs.mkdirSync(tempDir, { recursive: true });

  return {
    workerId:
      process.env.STUDIO_WORKER_ID ||
      `studio-worker-${os.hostname().toLowerCase().replace(/[^a-z0-9-]+/g, '-')}-${process.pid}`,
    pollIntervalMs: Math.max(1000, Number(process.env.STUDIO_WORKER_POLL_MS || 3000)),
    leaseSeconds: Math.max(120, Number(process.env.STUDIO_WORKER_LEASE_SEC || 600)),
    heartbeatIntervalMs: Math.max(5000, Number(process.env.STUDIO_WORKER_HEARTBEAT_MS || 15000)),
    maxConcurrentRenders: Math.max(1, Number(process.env.STUDIO_WORKER_CONCURRENCY || 1)),
    remotionConcurrency: Math.max(
      1,
      Number(process.env.REMOTION_CONCURRENCY || defaultRemotionConcurrency)
    ),
    tempDir,
    cleanupTempFiles: process.env.STUDIO_CLEANUP_TEMP !== 'false',
    publicDir: path.join(rootDir, 'public'),
    entryPoint: path.join(rootDir, 'app', 'studio', 'remotion', 'index.ts'),
  };
}

export function createWorkerSupabaseClient(): SupabaseClient {
  loadEnvFiles();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey =
    process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error(
      'Worker Supabase yapılandırması eksik: NEXT_PUBLIC_SUPABASE_URL ve SUPABASE_SERVICE_KEY gerekli.'
    );
  }

  return createClient(supabaseUrl, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
