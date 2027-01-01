'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioLines, CheckCircle2, Flag, Loader2, Play, RotateCcw, Send, X } from 'lucide-react';
import {
  SharedVideoPlayerShell,
  sharedPlayerStyles as styles,
} from './SharedVideoPlayerShell';
import { useSharedVideoAudio } from './useSharedVideoAudio';
import { useMobileLandscapeFullscreen } from './useMobileLandscapeFullscreen';
import { useVideoWatchProgress } from './useVideoWatchProgress';
import { compileVideoTimeline, getVideoFrameContext } from './timeline';
import { getTransitionStyle } from './motion/cueSync';
import { useAuth } from '@/app/src/context/AuthContext';
import {
  AZURE_VIDEO_VOICES,
  DEFAULT_VIDEO_TTS_RATE,
  DEFAULT_VIDEO_VOICE,
  type VideoLessonDefinition,
  type VideoLessonStatus,
  type VideoWordTiming,
} from './types';

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

const VIDEO_ISSUE_REASONS = [
  { value: 'audio', label: 'Ses / telaffuz hatası' },
  { value: 'visual', label: 'Görüntü / kayma' },
  { value: 'content', label: 'Bilgi yanlış' },
  { value: 'subtitle', label: 'Altyazı hatası' },
  { value: 'other', label: 'Diğer' },
] as const;

type VideoIssueReason = (typeof VIDEO_ISSUE_REASONS)[number]['value'];

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export interface VideoLessonPlayerProps {
  definition: VideoLessonDefinition;
  /** Önizleme ve yayınlama kontrolleri yalnızca önizleme modunda + admin ise gösterilir. */
  previewMode?: boolean;
  isAdmin?: boolean;
  initialStatus?: VideoLessonStatus;
  initialVoice?: string;
  playSignal?: number;
}

export function VideoLessonPlayer({
  definition,
  previewMode = false,
  isAdmin = false,
  initialStatus = 'draft',
  initialVoice,
  playSignal = 0,
}: VideoLessonPlayerProps) {
  const { viewAs } = useAuth();
  const effectiveIsAdmin = isAdmin && !viewAs;
  const [selectedVoice, setSelectedVoice] = useState(
    initialVoice || definition.defaultVoice || DEFAULT_VIDEO_VOICE,
  );
  const [status, setStatus] = useState<VideoLessonStatus>(initialStatus);
  const [savingStatus, setSavingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [ttsRunning, setTtsRunning] = useState(false);
  const [ttsProgress, setTtsProgress] = useState({ done: 0, total: definition.sentences.length });
  const [ttsError, setTtsError] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState<VideoIssueReason>('audio');
  const [reportNote, setReportNote] = useState('');
  const [reportTimeSec, setReportTimeSec] = useState(0);
  const [reportChapterTitle, setReportChapterTitle] = useState('');
  const [reportBusy, setReportBusy] = useState(false);
  const [reportDone, setReportDone] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const {
    isFullscreen,
    toggleFullscreen: handleToggleFullscreen,
    rotatedStyle,
  } = useMobileLandscapeFullscreen(containerRef);
  const lastTickRef = useRef<number | null>(null);
  const [audioDurations, setAudioDurations] = useState<Record<string, number>>({});
  const [audioWordTimings, setAudioWordTimings] = useState<Record<string, VideoWordTiming[]>>({});

  const handleAudioDuration = useCallback((sentenceId: string, durationSec: number) => {
    setAudioDurations((prev) =>
      prev[sentenceId] === durationSec ? prev : { ...prev, [sentenceId]: durationSec },
    );
  }, []);

  const handleAudioWordTimings = useCallback((sentenceId: string, timings: VideoWordTiming[]) => {
    if (!timings.length) return;
    setAudioWordTimings((prev) =>
      prev[sentenceId] === timings ? prev : { ...prev, [sentenceId]: timings },
    );
  }, []);

  const timeline = useMemo(
    () => compileVideoTimeline(definition.chapters, definition.sentences, audioDurations),
    [definition.chapters, definition.sentences, audioDurations],
  );

  const watchProgress = useVideoWatchProgress({
    videoId: definition.slug,
    durationSec: timeline.totalDurationSec,
    currentTimeSec,
    isPlaying,
    enabled: !previewMode,
  });

  const frame = useMemo(
    () => getVideoFrameContext(timeline, currentTimeSec, isPlaying, audioWordTimings),
    [timeline, currentTimeSec, isPlaying, audioWordTimings],
  );

  const activeTimedSentence = useMemo(
    () => timeline.sentences.find((s) => s.sentence.id === frame.sentence?.id) ?? null,
    [frame.sentence?.id, timeline.sentences],
  );

  const activeSentenceTimeSec = activeTimedSentence
    ? Math.max(0, currentTimeSec - activeTimedSentence.startSec)
    : 0;
  const isPausedAfterSentence = Boolean(
    activeTimedSentence && currentTimeSec >= activeTimedSentence.speechEndSec,
  );

  const {
    audioElementProps,
    isBuffering,
    cachedCountForVoice,
    ensureSentenceAudio,
  } = useSharedVideoAudio({
    sentences: definition.sentences,
    sceneIdPrefix: definition.slug,
    activeVoice: selectedVoice,
    rate: DEFAULT_VIDEO_TTS_RATE,
    playing: isPlaying,
    muted,
    volume,
    speed,
    activeSentence: frame.sentence,
    sentenceTimeSec: activeSentenceTimeSec,
    isPausedAfterSentence,
    allowOnDemandTts: true,
    probeR2OnMount: Boolean(isAdmin),
    onAudioDuration: handleAudioDuration,
    onAudioWordTimings: handleAudioWordTimings,
  });

  // Oynatma zamanlayıcısı — ses yüklenirken (isBuffering) zaman çizelgesi bekler.
  useEffect(() => {
    if (!isPlaying || isBuffering) {
      lastTickRef.current = null;
      return;
    }
    let rafId = 0;
    const step = (now: number) => {
      if (lastTickRef.current === null) lastTickRef.current = now;
      const dt = Math.min(0.1, (now - lastTickRef.current) / 1000) * speed;
      lastTickRef.current = now;
      setCurrentTimeSec((prev) => {
        const next = prev + dt;
        if (next >= timeline.totalDurationSec) {
          setIsPlaying(false);
          return timeline.totalDurationSec;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isBuffering, isPlaying, speed, timeline.totalDurationSec]);

  useEffect(() => {
    if (playSignal <= 0) return;
    const id = requestAnimationFrame(() => setIsPlaying(true));
    return () => cancelAnimationFrame(id);
  }, [playSignal]);

  const handleTogglePlay = useCallback(() => {
    if (currentTimeSec >= timeline.totalDurationSec) {
      setCurrentTimeSec(0);
    }
    setIsPlaying((p) => !p);
  }, [currentTimeSec, timeline.totalDurationSec]);

  const handleSeekByDelta = useCallback(
    (deltaSec: number) => {
      setCurrentTimeSec((prev) =>
        Math.min(timeline.totalDurationSec, Math.max(0, prev + deltaSec)),
      );
    },
    [timeline.totalDurationSec],
  );

  // Klavye kısayolları: Sol/Sağ oklarla 5 sn geri/ileri, Boşluk ile oynat/duraklat.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSeekByDelta(-5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSeekByDelta(5);
      } else if (e.key === ' ' && tag !== 'button') {
        e.preventDefault();
        handleTogglePlay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSeekByDelta, handleTogglePlay]);

  const handleStepChapter = useCallback(
    (delta: number) => {
      const idx = timeline.chapters.findIndex((c) => c.meta.id === frame.chapterId);
      const nextIdx = Math.max(0, Math.min(timeline.chapters.length - 1, idx + delta));
      const target = timeline.chapters[nextIdx];
      if (target) setCurrentTimeSec(target.startSec);
    },
    [frame.chapterId, timeline.chapters],
  );

  const handleCycleSpeed = useCallback(() => {
    setSpeed((prev) => {
      const idx = SPEEDS.indexOf(prev);
      return SPEEDS[(idx + 1) % SPEEDS.length];
    });
  }, []);

  const handleGenerateAllAudio = useCallback(async () => {
    if (ttsRunning) return;
    setTtsRunning(true);
    setTtsError(null);
    setTtsProgress({ done: 0, total: definition.sentences.length });
    let failed = 0;

    for (let i = 0; i < definition.sentences.length; i++) {
      const s = definition.sentences[i];
      try {
        const result = await ensureSentenceAudio(s, selectedVoice);
        if (!result) failed++;
      } catch {
        failed++;
      }
      setTtsProgress({ done: i + 1, total: definition.sentences.length });
    }

    setTtsRunning(false);
    if (failed > 0) setTtsError(`${failed} cümle seslendirilemedi.`);
  }, [definition.sentences, ensureSentenceAudio, selectedVoice, ttsRunning]);

  const handleSavePublishState = useCallback(
    async (nextStatus: VideoLessonStatus) => {
      setSavingStatus(true);
      setStatusMessage(null);
      try {
        const res = await fetch(`/api/video-lessons/${encodeURIComponent(definition.slug)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: nextStatus,
            voice: selectedVoice,
            topicRoute: definition.topicRoute,
            title: definition.title,
          }),
        });
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as { error?: string };
          setStatusMessage(body.error || 'Kaydedilemedi.');
          return;
        }
        setStatus(nextStatus);
        setStatusMessage(
          nextStatus === 'published'
            ? 'Video yayınlandı. Konu sayfasında artık bu video gösterilir.'
            : 'Video taslağa alındı. Konu sayfasında varsa eski video gösterilmeye devam eder.',
        );
      } catch {
        setStatusMessage('Bağlantı hatası oluştu.');
      } finally {
        setSavingStatus(false);
      }
    },
    [definition.slug, definition.title, definition.topicRoute, selectedVoice],
  );

  const cachedCount = cachedCountForVoice;
  const Scene = definition.SceneComponent;
  const segments = useMemo(
    () =>
      timeline.chapters.map((ch) => ({
        id: ch.meta.id,
        startSec: ch.startSec,
        endSec: ch.endSec,
        durationSec: ch.durationSec,
        title: `${ch.meta.id}. ${ch.meta.title} (${formatClock(ch.startSec)})`,
      })),
    [timeline.chapters],
  );

  const handleOpenReport = useCallback(() => {
    setIsPlaying(false);
    setReportTimeSec(Math.max(0, Math.floor(currentTimeSec)));
    const activeChapter = timeline.chapters.find((ch) => ch.meta.id === frame.chapterId);
    setReportChapterTitle(activeChapter?.meta.title || '');
    setReportError(null);
    setReportDone(false);
    setReportOpen(true);
  }, [currentTimeSec, frame.chapterId, timeline.chapters]);

  const handleSubmitReport = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (reportBusy) return;
      setReportBusy(true);
      setReportError(null);

      const reasonLabel =
        VIDEO_ISSUE_REASONS.find((item) => item.value === reportReason)?.label || 'Diğer';
      const tsLabel = formatClock(reportTimeSec);
      const chapterPart = reportChapterTitle ? ` · ${reportChapterTitle}` : '';
      const detail = reportNote.trim();
      const message = `[Video · ${tsLabel}${chapterPart}] ${reasonLabel}${detail ? ` — ${detail}` : ''}`;

      try {
        const res = await fetch('/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: 'bug',
            area: 'konu_anlatimi',
            source: 'video_player',
            pagePath: definition.topicRoute || (typeof window !== 'undefined' ? window.location.pathname : null),
            message,
            context: {
              videoSlug: definition.slug,
              videoTitle: definition.title,
              timestampSec: reportTimeSec,
              timestampLabel: tsLabel,
              chapterTitle: reportChapterTitle || undefined,
              viewport: typeof window !== 'undefined' && window.innerWidth < 1024 ? 'mobile' : 'desktop',
            },
          }),
        });
        if (!res.ok) {
          const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
          setReportError(errJson?.error || 'Bildirim gönderilemedi, lütfen biraz sonra tekrar dene.');
          return;
        }
        setReportDone(true);
        setReportNote('');
      } catch {
        setReportError('Bağlantı hatası oluştu.');
      } finally {
        setReportBusy(false);
      }
    },
    [definition.slug, definition.title, definition.topicRoute, reportBusy, reportChapterTitle, reportNote, reportReason, reportTimeSec],
  );

  const stageTransitionStyle = useMemo(
    () =>
      frame.previousCue === null
        ? {}
        : getTransitionStyle(frame.sentence?.transition, frame.cueElapsedSec),
    [frame.previousCue, frame.sentence?.transition, frame.cueElapsedSec],
  );
  const hasStageTransition = Object.keys(stageTransitionStyle).length > 0;

  return (
    <SharedVideoPlayerShell
      rootRef={containerRef}
      rootStyle={rotatedStyle}
      audioSlot={<audio {...audioElementProps} />}
      stageContent={
        hasStageTransition ? (
          <div style={{ width: '100%', height: '100%', ...stageTransitionStyle }}>
            <Scene {...frame} />
          </div>
        ) : (
          <Scene {...frame} />
        )
      }
      subtitleSlot={
        <>
          {!previewMode && watchProgress.resumePromptSec !== null && !isPlaying && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-900/95 px-3.5 py-2 text-xs text-white">
              <span className="font-semibold text-slate-200">
                Kaldığın yer:{' '}
                <span className="font-mono text-sky-300">{formatClock(watchProgress.resumePromptSec)}</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const target = watchProgress.resumePromptSec ?? 0;
                    watchProgress.dismissResumePrompt();
                    setCurrentTimeSec(Math.min(timeline.totalDurationSec, target));
                    setIsPlaying(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1 text-[11px] font-bold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <Play size={11} fill="currentColor" aria-hidden="true" />
                  Devam Et
                </button>
                <button
                  type="button"
                  onClick={() => {
                    watchProgress.dismissResumePrompt();
                    setCurrentTimeSec(0);
                    setIsPlaying(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/10"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  Baştan
                </button>
              </div>
            </div>
          )}
          {showSubtitles && (
            <div aria-live="polite" className={styles.subtitleBar}>
              {frame.sentence?.text || ''}
            </div>
          )}
          {reportOpen && (
            <div
              role="dialog"
              aria-label="Video hatası bildir"
              className="border-t border-white/10 bg-slate-900/95 px-3.5 py-3 text-slate-100"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <Flag size={13} className="text-amber-400" aria-hidden="true" />
                  <span>Videoda Hata Bildir</span>
                  <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                    {formatClock(reportTimeSec)}
                  </span>
                  {reportChapterTitle && (
                    <span className="max-w-[200px] truncate text-[11px] font-medium text-slate-400">
                      {reportChapterTitle}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  aria-label="Kapat"
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>

              {reportDone ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300">
                  <span>Teşekkürler! {formatClock(reportTimeSec)} için bildirimin bize ulaştı.</span>
                  <button
                    type="button"
                    onClick={() => setReportOpen(false)}
                    className="shrink-0 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/30"
                  >
                    Tamam
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmitReport(e)} className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Hata türü">
                    {VIDEO_ISSUE_REASONS.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        role="radio"
                        aria-checked={reportReason === item.value}
                        onClick={() => setReportReason(item.value)}
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          reportReason === item.value
                            ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                            : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      maxLength={400}
                      value={reportNote}
                      onChange={(e) => setReportNote(e.target.value)}
                      placeholder="İstersen kısaca ne olduğunu yazabilirsin…"
                      className="min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-950/70 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={reportBusy}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-60"
                    >
                      {reportBusy ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                      Gönder
                    </button>
                  </div>
                  {reportError && (
                    <p role="alert" className="text-[11px] font-semibold text-rose-400">
                      {reportError}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </>
      }
      viewportOverlaySlot={
        !previewMode && watchProgress.completed ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-none absolute left-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-950/80 px-2.5 py-1 text-[11px] font-bold text-emerald-300 shadow-sm backdrop-blur-sm"
          >
            <CheckCircle2 size={12} aria-hidden="true" />
            <span>İzledin</span>
          </div>
        ) : null
      }
      extraActionsSlot={
        <button
          type="button"
          className={`${styles.iconBtn} ${reportOpen ? styles.iconBtnActive : ''}`}
          onClick={handleOpenReport}
          title="Bu dakikada hata bildir"
          aria-label="Videoda hata bildir"
        >
          <Flag size={15} />
        </button>
      }
      adminSlot={
        effectiveIsAdmin ? (
          <div className={`${styles.adminStrip} ${previewMode ? styles.adminStripBetween : ''}`}>
            {previewMode ? (
              <div className={styles.adminGroup}>
                <span
                  className={`${styles.statusBadge} ${
                    status === 'published' ? styles.statusPublished : styles.statusDraft
                  }`}
                >
                  <CheckCircle2 size={13} aria-hidden="true" />
                  {status === 'published' ? 'Yayınlandı' : 'Taslak'}
                </span>
                <select
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  disabled={ttsRunning}
                  aria-label="Azure ses seçimi"
                  className={styles.adminSelect}
                >
                  {AZURE_VIDEO_VOICES.map((v) => (
                    <option key={v.id} value={v.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleGenerateAllAudio}
                  disabled={ttsRunning}
                  className={`${styles.adminBtn} ${
                    cachedCount === definition.sentences.length ? styles.adminBtnReady : ''
                  }`}
                >
                  {ttsRunning ? (
                    <Loader2 size={13} className={styles.spin} aria-hidden="true" />
                  ) : (
                    <AudioLines size={13} aria-hidden="true" />
                  )}
                  {ttsRunning
                    ? `R2 ${ttsProgress.done}/${ttsProgress.total}`
                    : cachedCount === definition.sentences.length
                      ? 'Tümü R2’de'
                      : cachedCount > 0
                        ? `R2 ${cachedCount}/${definition.sentences.length} · Eksikleri Seslendir`
                        : 'Tümünü Seslendir (R2)'}
                </button>
              </div>
            ) : (
              <>
                <select
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  disabled={ttsRunning}
                  aria-label="Azure ses seçimi"
                  className={styles.adminSelect}
                >
                  {AZURE_VIDEO_VOICES.map((v) => (
                    <option key={v.id} value={v.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleGenerateAllAudio}
                  disabled={ttsRunning}
                  className={`${styles.adminBtn} ${
                    cachedCount === definition.sentences.length ? styles.adminBtnReady : ''
                  }`}
                >
                  {ttsRunning ? (
                    <Loader2 size={13} className={styles.spin} aria-hidden="true" />
                  ) : (
                    <AudioLines size={13} aria-hidden="true" />
                  )}
                  {ttsRunning
                    ? `R2 ${ttsProgress.done}/${ttsProgress.total}`
                    : cachedCount === definition.sentences.length
                      ? 'Tümü R2’de'
                      : cachedCount > 0
                        ? `R2 ${cachedCount}/${definition.sentences.length} · Eksikleri Seslendir`
                        : 'Tümünü Seslendir (R2)'}
                </button>
              </>
            )}

            <div className={styles.adminGroup}>
              {status === 'published' ? (
                <button
                  type="button"
                  onClick={() => handleSavePublishState('draft')}
                  disabled={savingStatus}
                  className={styles.adminBtn}
                >
                  {savingStatus ? 'Kaydediliyor...' : 'Taslağa Al'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSavePublishState('published')}
                  disabled={savingStatus}
                  className={styles.publishBtn}
                >
                  {savingStatus ? 'Kaydediliyor...' : 'Yayınla'}
                </button>
              )}
            </div>
          </div>
        ) : null
      }
      errorSlot={
        effectiveIsAdmin ? (
          <>
            {ttsError && <div className={styles.errorBox}>{ttsError}</div>}
            {statusMessage && <div className={styles.statusMsg}>{statusMessage}</div>}
          </>
        ) : null
      }
      playing={isPlaying}
      buffering={isPlaying && isBuffering}
      currentTimeSec={currentTimeSec}
      totalDurationSec={timeline.totalDurationSec}
      segments={segments}
      seekStepSec={10}
      volume={volume}
      muted={muted}
      speed={speed}
      speeds={SPEEDS}
      showSubtitles={showSubtitles}
      isFullscreen={isFullscreen}
      onTogglePlay={handleTogglePlay}
      onSeekToSec={(sec) => setCurrentTimeSec(Math.max(0, Math.min(timeline.totalDurationSec, sec)))}
      onStepChapter={handleStepChapter}
      onToggleMute={() => setMuted((m) => !m)}
      onVolumeChange={(val) => {
        setVolume(val);
        if (val > 0 && muted) setMuted(false);
      }}
      onSpeedChange={setSpeed}
      onCycleSpeed={handleCycleSpeed}
      onToggleSubtitles={() => setShowSubtitles((v) => !v)}
      onToggleFullscreen={handleToggleFullscreen}
      formatClock={formatClock}
    />
  );
}
