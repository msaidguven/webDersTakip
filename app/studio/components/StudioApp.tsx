'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PlayerRef } from '@remotion/player';
import {
  AudioLines,
  Code2,
  Database,
  ExternalLink,
  Film,
  Globe,
  Loader2,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { PRESET_PROJECTS } from '../data/presetProjects';
import { recalculateSceneTimeline } from '../engine/sceneGenerator';
import { computeTotalDurationSec } from '../remotion/Root';
import {
  AudioBookmark,
  AudioConfig,
  MediaAssetLibraryItem,
  ProjectMetadata,
  RenderJobStatus,
  RenderQualityPreset,
  SceneDefinition,
  SceneParams,
  StudioProject,
} from '../types/scenePlan';
import { runStudioQualityCheck } from '../utils/qualityControl';
import { AssetLibraryModal } from './AssetLibraryModal';
import { AudioSyncModal } from './AudioSyncModal';
import { AutoGenerateModal } from './AutoGenerateModal';
import { BottomTimelinePanel } from './BottomTimelinePanel';
import { CenterPreviewPanel } from './CenterPreviewPanel';
import { JsonPlanModal } from './JsonPlanModal';
import { LeftProjectPanel } from './LeftProjectPanel';
import { QualityCheckModal } from './QualityCheckModal';
import { RenderExportModal } from './RenderExportModal';
import { RightInspectorPanel } from './RightInspectorPanel';

const WORKER_URL = process.env.NEXT_PUBLIC_STUDIO_WORKER_URL || 'http://localhost:3100';

export function StudioApp() {
  const searchParams = useSearchParams();
  const [project, setProject] = useState<StudioProject>(PRESET_PROJECTS[0].project);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(PRESET_PROJECTS[0].id);
  const [selectedSceneId, setSelectedSceneId] = useState<string>(
    PRESET_PROJECTS[0].project.scenes[0].id
  );
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [waveformBars, setWaveformBars] = useState<number[]>([]);

  const [showJsonModal, setShowJsonModal] = useState(false);
  const [showAudioModal, setShowAudioModal] = useState(false);
  const [showQcModal, setShowQcModal] = useState(false);
  const [showAutoGenModal, setShowAutoGenModal] = useState(false);
  const [showAssetLibModal, setShowAssetLibModal] = useState(false);
  const [renderJob, setRenderJob] = useState<RenderJobStatus | null>(null);
  const [lastCompletedRender, setLastCompletedRender] = useState<RenderJobStatus | null>(null);
  const [savingProject, setSavingProject] = useState(false);
  const [sceneTtsLoadingId, setSceneTtsLoadingId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [savedProjects, setSavedProjects] = useState<
    { id: string; title: string; status: 'draft' | 'published'; updated_at: string }[]
  >([]);

  const qcReport = useMemo(() => runStudioQualityCheck(project), [project]);

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const refreshSavedProjects = async () => {
    try {
      const res = await fetch('/api/studio/projects');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.projects)) {
        setSavedProjects(data.projects);
      }
    } catch {
      // silent fallback
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/studio/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.projects)) {
          setSavedProjects(data.projects);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);


  const playerRef = useRef<PlayerRef | null>(null);
  const lastSpokenSceneRef = useRef<string | null>(null);

  const fps = project.project.fps || 30;
  const totalDurationSec = useMemo(() => computeTotalDurationSec(project), [project]);
  const totalFrames = Math.max(1, Math.round(totalDurationSec * fps));

  const selectedScene =
    project.scenes.find((s) => s.id === selectedSceneId) || project.scenes[0];

  // Extract SSML segment for a scene or fall back to its explanation text
  const getSceneSpeechText = (scene: SceneDefinition): string => {
    const ssml = project.audio.ssmlText || '';
    const marker = new RegExp(`<bookmark\\s+mark=["']${scene.id}["']\\s*\\/>([\\s\\S]*?)(?=<bookmark|<\\/voice|<\\/speak|$)`, 'i');
    const match = ssml.match(marker);
    if (match && match[1]) {
      const cleaned = match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (cleaned) return cleaned;
    }
    return `${scene.overlays.titleText}. ${scene.overlays.explanationText}`;
  };

  // Browser Web Speech API sync when audio.mode === 'browser-tts'
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (project.audio.mode !== 'browser-tts' || !isPlaying) {
      window.speechSynthesis.cancel();
      lastSpokenSceneRef.current = null;
      return;
    }

    const currentSec = currentFrame / fps;
    const activeScene = project.scenes.find(
      (s) => currentSec >= s.startTime && currentSec < s.startTime + s.duration
    );

    if (activeScene && activeScene.id !== lastSpokenSceneRef.current) {
      lastSpokenSceneRef.current = activeScene.id;
      window.speechSynthesis.cancel();
      const text = getSceneSpeechText(activeScene);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'tr-TR';
      utterance.volume = isMuted ? 0 : volume;
      utterance.rate = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const trVoice = voices.find((v) => v.lang.toLowerCase().startsWith('tr'));
      if (trVoice) utterance.voice = trVoice;
      window.speechSynthesis.speak(utterance);
    }
  }, [project.audio.mode, project.audio.ssmlText, project.scenes, isPlaying, currentFrame, fps, volume, isMuted]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => setCurrentFrame(e.detail.frame);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    player.addEventListener('frameupdate', onFrameUpdate);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    player.addEventListener('ended', onEnded);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
      player.removeEventListener('ended', onEnded);
    };
  }, []);

  const mapApiJobToRenderStatus = (
    apiJob: {
      id: string;
      projectId: string;
      status: RenderJobStatus['status'];
      progress: number;
      statusMessage?: string | null;
      errorMessage?: string | null;
      quality?: RenderJobStatus['quality'];
      outputUrl?: string | null;
      outputSize?: number | null;
      cacheKey?: string;
      attemptCount?: number;
      maxAttempts?: number;
      completedAt?: string | null;
    },
    extra?: { cacheHit?: boolean; deduplicated?: boolean; message?: string }
  ): RenderJobStatus => ({
    jobId: apiJob.id,
    projectId: apiJob.projectId,
    status: apiJob.status,
    progress: apiJob.progress ?? 0,
    message: extra?.message || apiJob.statusMessage || 'Render işleniyor...',
    outputUrl: apiJob.outputUrl || undefined,
    downloadUrl: apiJob.outputUrl || undefined,
    outputSize: apiJob.outputSize ?? null,
    error: apiJob.errorMessage || undefined,
    quality: apiJob.quality,
    cacheKey: apiJob.cacheKey,
    cacheHit: extra?.cacheHit,
    deduplicated: extra?.deduplicated,
    attemptCount: apiJob.attemptCount,
    maxAttempts: apiJob.maxAttempts,
    completedAt: apiJob.completedAt ?? null,
  });

  useEffect(() => {
    const pid = project.project.id;
    if (!pid) return;
    let cancelled = false;
    fetch(`/api/studio/render-jobs?projectId=${encodeURIComponent(pid)}&limit=3`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (data.latestCompletedJob) {
          setLastCompletedRender(mapApiJobToRenderStatus(data.latestCompletedJob));
        } else {
          setLastCompletedRender(null);
        }
        if (data.activeJob) {
          setRenderJob(mapApiJobToRenderStatus(data.activeJob));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [project.project.id]);

  useEffect(() => {
    if (
      !renderJob ||
      renderJob.status === 'done' ||
      renderJob.status === 'completed' ||
      renderJob.status === 'error' ||
      renderJob.status === 'failed' ||
      renderJob.status === 'cancelled' ||
      renderJob.jobId === 'baslatiliyor' ||
      renderJob.jobId === 'hata' ||
      renderJob.jobId === 'baglanti-hatasi'
    ) {
      return;
    }

    const isLegacyLocalJob = renderJob.jobId.startsWith('job_') || renderJob.jobId === 'tek-sahne';
    const timer = setInterval(async () => {
      try {
        if (isLegacyLocalJob) {
          const res = await fetch(`${WORKER_URL}/api/render/${renderJob.jobId}`);
          if (!res.ok) return;
          const data: RenderJobStatus = await res.json();
          setRenderJob({
            ...data,
            outputUrl: data.outputUrl ? `${WORKER_URL}${data.outputUrl}` : undefined,
            downloadUrl: data.downloadUrl ? `${WORKER_URL}${data.downloadUrl}` : undefined,
          });
        } else {
          const res = await fetch(`/api/studio/render-jobs/${encodeURIComponent(renderJob.jobId)}`);
          if (!res.ok) return;
          const data = await res.json();
          if (data?.job) {
            const mapped = mapApiJobToRenderStatus(data.job);
            setRenderJob(mapped);
            if (mapped.status === 'completed') {
              setLastCompletedRender(mapped);
            }
          }
        }
      } catch {
        // ignore transient poll error
      }
    }, isLegacyLocalJob ? 900 : 2000);

    return () => clearInterval(timer);
  }, [renderJob]);

  const handleSeekFrame = (frame: number) => {
    const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(frame)));
    setCurrentFrame(clamped);
    playerRef.current?.seekTo(clamped);
  };

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) player.pause();
    else player.play();
  };

  const handleUpdateMetadata = (patch: Partial<ProjectMetadata>) => {
    setProject((prev) => ({
      ...prev,
      project: { ...prev.project, ...patch },
    }));
  };

  const handleUpdateScene = (sceneId: string, patch: Partial<SceneDefinition>) => {
    setProject((prev) => ({
      ...prev,
      scenes: prev.scenes.map((s) => (s.id === sceneId ? { ...s, ...patch } : s)),
    }));
  };

  const handleUpdateParams = (sceneId: string, patch: Partial<SceneParams>) => {
    setProject((prev) => ({
      ...prev,
      scenes: prev.scenes.map((s) =>
        s.id === sceneId ? { ...s, params: { ...s.params, ...patch } } : s
      ),
    }));
  };

  const handleAddScene = () => {
    const lastEnd = project.scenes.reduce((max, s) => Math.max(max, s.startTime + s.duration), 0);
    const nextIdx = project.scenes.length + 1;
    const newScene: SceneDefinition = {
      id: `scene_${Date.now().toString().slice(-4)}`,
      title: `${nextIdx}. Yeni Optik Sahne`,
      section: '3. Yansıma Elemanları ve Yansıma Kanunları',
      animationType: 'reflection-elements',
      startTime: Number(lastEnd.toFixed(1)),
      duration: 6,
      params: {
        incidenceAngleDeg: 35,
        rayCount: 1,
        raySpeed: 1,
        surfaceType: 'mirror',
        showNormal: true,
        showAngles: true,
        showLabels: true,
        showComparison: false,
        showMoonExample: false,
        incidentColor: '#FEF08A',
        reflectedColor: '#22D3EE',
        primaryColor: '#38BDF8',
        fontSize: 27,
        objectScale: 1,
        offsetX: 0,
        offsetY: 0,
        direction: 'down-right',
      },
      overlays: {
        titleText: 'Yeni Optik Yansıma Sahnesi',
        explanationText: 'Gelme açısı ve yansıma açısı her zaman eşittir.',
        badgeText: 'Özel Sahne',
        highlightFormula: 'i = r = 35°',
      },
      elements: [],
    };
    setProject((prev) => ({ ...prev, scenes: [...prev.scenes, newScene] }));
    setSelectedSceneId(newScene.id);
  };

  const handleDeleteScene = (sceneId: string) => {
    if (project.scenes.length <= 1) return;
    setProject((prev) => {
      const next = prev.scenes.filter((s) => s.id !== sceneId);
      if (selectedSceneId === sceneId && next[0]) setSelectedSceneId(next[0].id);
      return { ...prev, scenes: next };
    });
  };

  const handleMoveScene = (sceneId: string, dir: -1 | 1) => {
    setProject((prev) => {
      const idx = prev.scenes.findIndex((s) => s.id === sceneId);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= prev.scenes.length) return prev;
      const copy = [...prev.scenes];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      let cursor = 0;
      const reordered = copy.map((s) => {
        const updated = { ...s, startTime: Number(cursor.toFixed(2)) };
        cursor += s.duration;
        return updated;
      });
      return { ...prev, scenes: reordered };
    });
  };

  const handleUpdateAudio = (patch: Partial<AudioConfig>, bars?: number[]) => {
    if (bars) setWaveformBars(bars);
    setProject((prev) => ({
      ...prev,
      audio: { ...prev.audio, ...patch },
    }));
  };

  const handleSyncScenesToBookmarks = (bookmarks: AudioBookmark[], totalAudioSec?: number) => {
    setProject((prev) => {
      const sortedBm = [...bookmarks].sort((a, b) => a.timeSec - b.timeSec);
      const total = totalAudioSec || computeTotalDurationSec(prev);
      const updatedScenes = prev.scenes.map((scene, idx) => {
        const bm = sortedBm.find((b) => b.sceneId === scene.id) || sortedBm[idx];
        if (!bm) return scene;
        const nextBm = sortedBm[sortedBm.indexOf(bm) + 1];
        const endSec = nextBm ? nextBm.timeSec : Math.max(bm.timeSec + 3, total);
        return {
          ...scene,
          startTime: Number(bm.timeSec.toFixed(2)),
          duration: Math.max(1, Number((endSec - bm.timeSec).toFixed(2))),
        };
      });
      return { ...prev, scenes: updatedScenes };
    });
  };

  const handleRegenerateScene = (sceneId: string) => {
    const preset = PRESET_PROJECTS.find((p) => p.id === selectedPresetId);
    const original = preset?.project.scenes.find((s) => s.id === sceneId);
    if (!original) return;
    handleUpdateScene(sceneId, structuredClone(original));
  };

  const handlePreviewScene = (sceneId: string) => {
    const sc = project.scenes.find((s) => s.id === sceneId);
    if (!sc) return;
    setSelectedSceneId(sceneId);
    handleSeekFrame(sc.startTime * fps);
    playerRef.current?.play();
  };

  const handleAttachLibraryAsset = (item: MediaAssetLibraryItem) => {
    if (item.category === 'music') {
      handleUpdateAudio({
        musicTrack: {
          enabled: true,
          url: item.previewUrl,
          label: item.name,
          volume: project.audio.musicTrack?.volume ?? 0.16,
        },
      });
      return;
    }
    if (item.category === 'sfx') {
      handleUpdateScene(selectedScene.id, {
        audioCue: {
          ...selectedScene.audioCue,
          sfxUrl: item.previewUrl,
          sfxAtSec: selectedScene.audioCue?.sfxAtSec ?? 0.2,
          sfxVolume: selectedScene.audioCue?.sfxVolume ?? 0.65,
        },
      });
      return;
    }
    const existing = selectedScene.assets || [];
    handleUpdateScene(selectedScene.id, {
      assets: [
        ...existing,
        {
          id: `${item.id}-${Date.now().toString().slice(-3)}`,
          role: 'backdrop',
          src: item.previewUrl,
          alt: item.name,
          opacity: 1,
        },
      ],
    });
  };

  const handleStartRender = async () => {
    if (!qcReport.publishable) {
      setShowQcModal(true);
      return;
    }
    try {
      setRenderJob({
        jobId: 'baslatiliyor',
        projectId: project.project.id,
        status: 'queued',
        progress: 2,
        quality: project.project.renderQuality || 'hd-1080p',
        message: 'Render talebi kuyruğa gönderiliyor...',
      });
      const res = await fetch('/api/studio/render-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: project.project.id,
          project,
          quality: project.project.renderQuality || 'hd-1080p',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.job) {
        setRenderJob({
          jobId: 'hata',
          projectId: project.project.id,
          status: 'failed',
          progress: 0,
          message: 'Render başlatılamadı.',
          error: data?.error || 'Bilinmeyen sunucu hatası',
        });
        return;
      }
      const mapped = mapApiJobToRenderStatus(data.job, {
        cacheHit: Boolean(data.cacheHit),
        deduplicated: Boolean(data.deduplicated),
        message: data.message,
      });
      setRenderJob(mapped);
      if (mapped.status === 'completed') {
        setLastCompletedRender(mapped);
      }
    } catch (err) {
      setRenderJob({
        jobId: 'baglanti-hatasi',
        projectId: project.project.id,
        status: 'failed',
        progress: 0,
        message: 'Render API bağlantısı kurulamadı.',
        error: err instanceof Error ? err.message : String(err),
      });
    }
  };

  const handleCancelRenderJob = async (jobId: string) => {
    try {
      const res = await fetch(`/api/studio/render-jobs/${encodeURIComponent(jobId)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'cancel' }),
      });
      const data = await res.json();
      if (res.ok && data?.job) {
        setRenderJob(mapApiJobToRenderStatus(data.job, { message: data.message }));
      }
    } catch {
      showNotice('Render iptal edilemedi.');
    }
  };

  const handleRetryRenderJob = async (jobId: string) => {
    try {
      const res = await fetch(`/api/studio/render-jobs/${encodeURIComponent(jobId)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'retry' }),
      });
      const data = await res.json();
      if (res.ok && data?.job) {
        setRenderJob(mapApiJobToRenderStatus(data.job, { message: data.message }));
      }
    } catch {
      showNotice('Render yeniden başlatılamadı.');
    }
  };

  const handleGenerateSceneTts = async (sceneId: string, provider: 'azure' | 'gemini') => {
    const target = project.scenes.find((s) => s.id === sceneId);
    if (!target) return;
    const narration = (target.narrationText || target.overlays.explanationText || '').trim();
    if (!narration) {
      showNotice('Seslendirmek için önce sahne anlatım metnini doldurun.');
      return;
    }

    setSceneTtsLoadingId(sceneId);
    try {
      const res = await fetch('/api/studio/scene-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneId,
          narrationText: narration,
          provider,
          onScreenTexts: target.onScreenTexts || [],
          highlights: target.highlights || [],
          existingHash: target.sceneAudio?.textHash,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showNotice(data.error || data.message || 'Sahne seslendirmesi üretilemedi.');
        return;
      }

      if (data.skipped) {
        showNotice(data.message || 'Sahne metni değişmedi, mevcut ses korundu.');
        return;
      }

      let audioUrl = `data:${data.mimeType || 'audio/mpeg'};base64,${data.audioBase64}`;
      try {
        const binary = atob(data.audioBase64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const ext = (data.mimeType || '').includes('wav') ? 'wav' : 'mp3';
        const blob = new Blob([bytes], { type: data.mimeType || 'audio/mpeg' });
        const formData = new FormData();
        formData.append('audio', blob, `${sceneId}.${ext}`);
        const uploadRes = await fetch(`${WORKER_URL}/api/audio/upload`, {
          method: 'POST',
          body: formData,
        });
        if (uploadRes.ok) {
          const uploaded = await uploadRes.json();
          if (uploaded.url) audioUrl = `${WORKER_URL}${uploaded.url}`;
        }
      } catch {
        // Worker offline: keep data URL so browser preview works immediately
      }

      setProject((prev) => {
        const nextScenes = prev.scenes.map((s) =>
          s.id === sceneId
            ? {
                ...s,
                duration: Number(data.durationSec) || s.duration,
                syncCues: Array.isArray(data.syncCues) ? data.syncCues : s.syncCues,
                sceneAudio: {
                  url: audioUrl,
                  durationSec: Number(data.durationSec),
                  voice: data.voice,
                  provider: data.provider,
                  textHash: data.textHash,
                  timingSource: data.timingSource,
                  sentenceTimings: data.sentenceTimings || [],
                  generatedAt: new Date().toISOString(),
                },
              }
            : s
        );
        const linked = recalculateSceneTimeline(nextScenes);
        const totalDur = linked.reduce((acc, s) => acc + s.duration, 0);
        return {
          ...prev,
          audio: {
            ...prev.audio,
            url: undefined,
            mode: 'tts',
            durationInSeconds: Number(totalDur.toFixed(2)),
            timingSource: data.timingSource,
            bookmarks: linked.map((s) => ({
              id: s.id,
              timeSec: s.startTime,
              sceneId: s.id,
              label: s.title,
            })),
          },
          scenes: linked,
        };
      });

      showNotice(data.message || 'Sahne seslendirmesi ve senkron zamanlaması güncellendi.');
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Sahne TTS bağlantı hatası.');
    } finally {
      setSceneTtsLoadingId(null);
    }
  };

  const handleRenderSingleScene = async (sceneId: string) => {
    try {
      setRenderJob({
        jobId: 'tek-sahne',
        status: 'queued',
        progress: 4,
        message: 'Tek sahne render worker kuyruğuna gönderiliyor...',
      });
      const res = await fetch(`${WORKER_URL}/api/render-scene`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studioProject: project, sceneId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRenderJob({
          jobId: 'hata',
          status: 'error',
          progress: 0,
          message: 'Tek sahne render başlatılamadı.',
          error: data.error || 'Bilinmeyen hata',
        });
        return;
      }
      setRenderJob(data);
    } catch (err) {
      setRenderJob({
        jobId: 'baglanti-hatasi',
        status: 'error',
        progress: 0,
        message: `Render Worker (${WORKER_URL}) çalışmıyor.`,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  };

  const handleSaveProject = async (targetStatus: 'draft' | 'published') => {
    if (targetStatus === 'published' && !qcReport.publishable) {
      setShowQcModal(true);
      showNotice('Yayınlamadan önce Kalite Kontrol (QC) hataları giderilmelidir.');
      return;
    }
    setSavingProject(true);
    try {
      const res = await fetch('/api/studio/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project, status: targetStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        showNotice(data.error || 'Proje kaydedilemedi.');
        return;
      }
      if (data.project) {
        setProject(data.project);
      }
      showNotice(data.message || 'Kaydedildi.');
      await refreshSavedProjects();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Kayıt hatası.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleLoadSavedProject = async (projectId: string) => {
    try {
      const res = await fetch(`/api/studio/projects/${encodeURIComponent(projectId)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.project && Array.isArray(data.project.scenes)) {
        playerRef.current?.pause();
        setIsPlaying(false);
        setSelectedPresetId(`saved:${projectId}`);
        setProject(data.project);
        if (data.project.scenes[0]) setSelectedSceneId(data.project.scenes[0].id);
        setWaveformBars([]);
        setCurrentFrame(0);
        playerRef.current?.seekTo(0);
        showNotice(`"${data.project.project.title}" yüklendi (${data.status === 'published' ? 'Yayında' : 'Taslak'}).`);
      }
    } catch {
      showNotice('Kayıtlı proje yüklenemedi.');
    }
  };

  useEffect(() => {
    const projectId = searchParams.get('projectId');
    if (projectId) void Promise.resolve().then(() => handleLoadSavedProject(projectId));
    // Load the project named by the initial deep link only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectPreset = (presetId: string) => {
    if (presetId.startsWith('saved:')) {
      handleLoadSavedProject(presetId.slice('saved:'.length));
      return;
    }
    const found = PRESET_PROJECTS.find((p) => p.id === presetId);
    if (!found) return;
    playerRef.current?.pause();
    setIsPlaying(false);
    setSelectedPresetId(found.id);
    setProject(structuredClone(found.project));
    setSelectedSceneId(found.project.scenes[0].id);
    setWaveformBars([]);
    setCurrentFrame(0);
    playerRef.current?.seekTo(0);
  };

  return (
    <div className="studio-root">
      <div className="studio-shell">
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            background: 'var(--bg-panel-alt)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #06B6D4, #2563EB)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Sparkles size={16} color="#FFFFFF" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: '-0.01em' }}>
                Ders Takip AI Video Studio
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                {project.project.grade}. Sınıf {project.project.subject} · {project.project.topic}
              </div>
            </div>
            <span className="badge">
              {project.project.outcomes[0]?.split(':')[0] || `${project.project.grade}. Sınıf`}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <select
              value={selectedPresetId}
              onChange={(e) => handleSelectPreset(e.target.value)}
              title="Hazır Ders Projesi Seç"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--accent-cyan)',
                fontWeight: 600,
                maxWidth: 290,
              }}
            >
              <optgroup label="Yeni Video">
                {PRESET_PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    [{p.modeLabel}] {p.label}
                  </option>
                ))}
              </optgroup>
              {savedProjects.length > 0 && (
                <optgroup label="Kayıtlı Stüdyo Projeleri (DB)">
                  {savedProjects.map((sp) => (
                    <option key={sp.id} value={`saved:${sp.id}`}>
                      [{sp.status === 'published' ? 'YAYINDA' : 'TASLAK'}] {sp.title}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            <button
              className="btn"
              disabled={savingProject}
              title="Taslak olarak veritabanına kaydet"
              onClick={() => handleSaveProject('draft')}
            >
              {savingProject ? <Loader2 size={13} className="spin" /> : <Save size={13} color="#38BDF8" />}
              Taslak Kaydet
            </button>
            <button
              className="btn"
              disabled={savingProject}
              title="Yönetici onayıyla öğrenci oynatıcısında yayınla"
              onClick={() =>
                handleSaveProject(project.project.status === 'published' ? 'draft' : 'published')
              }
              style={{
                borderColor:
                  project.project.status === 'published'
                    ? 'rgba(52,211,153,0.6)'
                    : 'rgba(251,191,36,0.5)',
                color: project.project.status === 'published' ? '#34D399' : '#FBBF24',
              }}
            >
              <Globe size={13} />
              {project.project.status === 'published' ? 'Yayında' : 'Yayınla'}
            </button>
            {project.project.id && savedProjects.some((sp) => sp.id === project.project.id) && (
              <a
                href={`/studio/izle/${encodeURIComponent(project.project.id)}`}
                target="_blank"
                rel="noreferrer"
                className="btn"
                title="Öğrenci Sahne Oynatıcısında Aç"
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={13} color="#22D3EE" />
                Öğrenci İzle
              </a>
            )}
            <select
              value={project.project.renderQuality || 'hd-1080p'}
              onChange={(e) =>
                handleUpdateMetadata({ renderQuality: e.target.value as RenderQualityPreset })
              }
              title="Render Kalitesi"
              style={{ width: 132, background: 'var(--bg-card)', fontSize: 11 }}
            >
              <option value="preview-720p">720p Hızlı</option>
              <option value="hd-1080p">1080p HD</option>
              <option value="master-1080p">1080p Master</option>
            </select>
            <button
              className="btn"
              onClick={() => setShowQcModal(true)}
              style={{
                borderColor: qcReport.publishable ? 'rgba(52,211,153,0.45)' : 'rgba(251,113,133,0.6)',
                color: qcReport.publishable ? '#34D399' : '#FB7185',
              }}
            >
              {qcReport.publishable ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
              QC %{qcReport.score}
            </button>
            <button
              className="btn"
              onClick={() => setShowAutoGenModal(true)}
              style={{ borderColor: 'rgba(34,211,238,0.55)', color: '#22D3EE' }}
            >
              <Wand2 size={14} />
              AI Sahne Üret
            </button>
            <button className="btn" onClick={() => setShowAssetLibModal(true)}>
              <Database size={14} color="#FBBF24" />
              Varlıklar
            </button>
            <button className="btn" onClick={() => setShowAudioModal(true)}>
              <AudioLines size={14} color="#34D399" />
              Ses Kanalları
            </button>
            <button className="btn" onClick={() => setShowJsonModal(true)}>
              <Code2 size={14} color="#A78BFA" />
              JSON Plan
            </button>
            <button className="btn btn-primary" onClick={handleStartRender}>
              <Film size={14} />
              MP4 Dışa Aktar
            </button>
          </div>
        </header>

        <main className="studio-main">
          <LeftProjectPanel
            metadata={project.project}
            scenes={project.scenes}
            selectedSceneId={selectedScene.id}
            onUpdateMetadata={handleUpdateMetadata}
            onSelectScene={(id) => {
              setSelectedSceneId(id);
              const sc = project.scenes.find((s) => s.id === id);
              if (sc) handleSeekFrame(sc.startTime * fps);
            }}
            onAddScene={handleAddScene}
            onDeleteScene={handleDeleteScene}
            onMoveScene={handleMoveScene}
          />

          <CenterPreviewPanel
            project={{
              ...project,
              audio: {
                ...project.audio,
                volume: isMuted ? 0 : volume,
              },
            }}
            playerRef={playerRef}
            isPlaying={isPlaying}
            currentFrame={currentFrame}
            totalFrames={totalFrames}
            volume={volume}
            isMuted={isMuted}
            onTogglePlay={handleTogglePlay}
            onSeekFrame={handleSeekFrame}
            onVolumeChange={(v) => {
              setVolume(v);
              if (v > 0 && isMuted) setIsMuted(false);
            }}
            onToggleMute={() => setIsMuted((m) => !m)}
          />

          <RightInspectorPanel
            scene={selectedScene}
            onUpdateScene={handleUpdateScene}
            onUpdateParams={handleUpdateParams}
            onPreviewScene={handlePreviewScene}
            onRegenerateScene={handleRegenerateScene}
            onGenerateSceneTts={handleGenerateSceneTts}
            onRenderSingleScene={handleRenderSingleScene}
            sceneTtsLoadingId={sceneTtsLoadingId}
          />
        </main>

        {statusNotice && (
          <div
            style={{
              position: 'fixed',
              bottom: 18,
              right: 18,
              zIndex: 130,
              padding: '10px 16px',
              borderRadius: 10,
              background: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(34, 211, 238, 0.55)',
              color: '#F8FAFC',
              fontSize: 12,
              fontWeight: 600,
              boxShadow: '0 14px 32px rgba(0,0,0,0.5)',
            }}
          >
            {statusNotice}
          </div>
        )}

        <BottomTimelinePanel
          project={project}
          currentFrame={currentFrame}
          totalDurationSec={totalDurationSec}
          selectedSceneId={selectedScene.id}
          waveformBars={waveformBars}
          onSeekToSec={(sec) => handleSeekFrame(sec * fps)}
          onSelectScene={setSelectedSceneId}
          onOpenAudioModal={() => setShowAudioModal(true)}
        />

        {showJsonModal && (
          <JsonPlanModal
            project={project}
            onClose={() => setShowJsonModal(false)}
            onApplyProject={(next) => {
              setProject(next);
              if (next.scenes[0]) setSelectedSceneId(next.scenes[0].id);
              handleSeekFrame(0);
            }}
          />
        )}

        {showAudioModal && (
          <AudioSyncModal
            audio={project.audio}
            scenes={project.scenes}
            onClose={() => setShowAudioModal(false)}
            onUpdateAudio={handleUpdateAudio}
            onSyncScenesToBookmarks={handleSyncScenesToBookmarks}
          />
        )}

        {showQcModal && (
          <QualityCheckModal report={qcReport} onClose={() => setShowQcModal(false)} />
        )}

        {showAutoGenModal && (
          <AutoGenerateModal
            onClose={() => setShowAutoGenModal(false)}
            onGenerated={(generatedProject) => {
              playerRef.current?.pause();
              setIsPlaying(false);
              setProject(generatedProject);
              if (generatedProject.scenes[0]) setSelectedSceneId(generatedProject.scenes[0].id);
              handleSeekFrame(0);
            }}
          />
        )}

        {showAssetLibModal && (
          <AssetLibraryModal
            onClose={() => setShowAssetLibModal(false)}
            onAttachAsset={handleAttachLibraryAsset}
          />
        )}

        {lastCompletedRender?.outputUrl && !renderJob && (
          <div
            style={{
              position: 'fixed',
              right: 16,
              bottom: 16,
              zIndex: 40,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px',
              borderRadius: 8,
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid rgba(52, 211, 153, 0.35)',
              fontSize: 11,
              color: '#A7F3D0',
            }}
          >
            <span>Son MP4 hazır</span>
            <button
              type="button"
              className="btn"
              style={{ padding: '2px 8px', fontSize: 11 }}
              onClick={() => setRenderJob(lastCompletedRender)}
            >
              Aç / İndir
            </button>
          </div>
        )}

        <RenderExportModal
          job={renderJob}
          onClose={() => setRenderJob(null)}
          onCancel={handleCancelRenderJob}
          onRetry={handleRetryRenderJob}
        />
      </div>
    </div>
  );
}
