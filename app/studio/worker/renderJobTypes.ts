import type { RenderQualityPreset } from '../types/scenePlan';

export type DbRenderJobStatus =
  | 'queued'
  | 'processing'
  | 'uploading'
  | 'completed'
  | 'failed'
  | 'cancelled';

export interface DbRenderJobRow {
  id: string;
  project_id: string;
  user_id: string | null;
  status: DbRenderJobStatus;
  progress: number;
  status_message: string | null;
  priority: number;
  attempt_count: number;
  max_attempts: number;
  error_message: string | null;
  worker_id: string | null;
  cache_key: string;
  quality: RenderQualityPreset;
  output_url: string | null;
  output_size: number | null;
  storage_path: string | null;
  lease_expires_at: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface RenderQualitySpec {
  preset: RenderQualityPreset;
  width: number;
  height: number;
  scale: number;
  crf: number;
  codec: 'h264';
  label: string;
}

export const STUDIO_VIDEOS_BUCKET = 'studio-videos';
export const COMPOSITION_VERSION = 'v2.2.0';

export function getRenderQualitySpec(quality?: RenderQualityPreset | string): RenderQualitySpec {
  switch (quality) {
    case 'preview-720p':
      return {
        preset: 'preview-720p',
        width: 1280,
        height: 720,
        scale: 1280 / 1920,
        crf: 24,
        codec: 'h264',
        label: '1280×720 Önizleme',
      };
    case 'master-1080p':
      return {
        preset: 'master-1080p',
        width: 1920,
        height: 1080,
        scale: 1,
        crf: 14,
        codec: 'h264',
        label: '1920×1080 Master',
      };
    case 'hd-1080p':
    default:
      return {
        preset: 'hd-1080p',
        width: 1920,
        height: 1080,
        scale: 1,
        crf: 18,
        codec: 'h264',
        label: '1920×1080 HD',
      };
  }
}
