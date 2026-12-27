'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type { TopicYaziliQuestion } from '@/app/api/topic-yazili/route';
import MathText from '@/app/src/components/MathText';
import { YaziliSvg } from '@/app/src/components/yazili/YaziliSvg';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import {
  findTopicVideoPreview,
  type LoadedTopicVideoPreview,
} from '@/app/src/video-preview/topicVideoRegistry';
import { buildPreviewTtsHashPayload } from '@/app/src/video-preview/ttsHashPayload';
import type { VideoInteractiveStep } from './basitOlaylarV2Data';

type ExtendedStep =
  | VideoInteractiveStep
  | {
      kind: 'open_ended';
      id: string;
      badge: string;
      title: string;
      question: TopicYaziliQuestion;
    };

interface VideoInteractiveLessonPlayerProps {
  topicId?: number;
  topicTitle: string;
  topicPath: string;
  eyebrowText?: string;
  introSummary?: string;
  introOutcomes?: string[];
  steps: VideoInteractiveStep[];
  onClose: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const INTRO_VOICE = 'tr-TR-Grant:MAI-Voice-2.1';
const INTRO_RATE = '-10%';
const R2_TTS_PREFIX = 'video-preview-tts';
const R2_PUBLIC_BASE_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

const DEFAULT_OUTCOMES = [
  'Deney, olay, çıktı ve olası durum kavramlarını ayırt etmeyi',
  'Eşit şanslı durumlarda birim olasılık (1/n) hesabını',
  'İmkânsız olay (0), kesin olay (1) ve olmama olasılığını',
  'Basit olayların olma olasılığını günlük hayat problemlerinde kullanmayı',
];

async function computeIntroTtsHash(text: string): Promise<string> {
  const payload = buildPreviewTtsHashPayload({
    voice: INTRO_VOICE,
    rate: INTRO_RATE,
    text,
  });
  const encoded = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 24);
}

/**
 * Akıllı tahta ve geniş ekranlarda kart içeriğini kapsayıcı yüksekliğine sığacak
 * en büyük punto ölçeğine (`--v2-fs-scale`) otomatik ayarlar.
 */
function useAutoFitLessonCard(
  cardRef: React.RefObject<HTMLDivElement | null>,
  stageRef: React.RefObject<HTMLDivElement | null>,
  fitKey: string
) {
  const fit = useCallback(() => {
    const el = cardRef.current;
    const stage = stageRef.current;
    if (!el || !stage || stage.clientHeight <= 0) return;

    const available = stage.clientHeight - 12;
    if (available <= 0) return;

    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
    const minScale = 0.72;
    const maxScale = isDesktop ? 1.45 : 1.1;

    el.style.setProperty('--v2-fs-scale', String(maxScale));
    if (el.scrollHeight <= available) return;

    let low = minScale;
    let high = maxScale;
    for (let i = 0; i < 7; i++) {
      const mid = (low + high) / 2;
      el.style.setProperty('--v2-fs-scale', mid.toFixed(3));
      if (el.scrollHeight <= available) {
        low = mid;
      } else {
        high = mid;
      }
    }
    el.style.setProperty('--v2-fs-scale', low.toFixed(3));
  }, [cardRef, stageRef]);

  useLayoutEffect(() => {
    fit();
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => fit());
    ro.observe(stage);
    return () => ro.disconnect();
  }, [fit, fitKey, stageRef]);
}

export default function VideoInteractiveLessonPlayer({
  topicId,
  topicTitle,
  topicPath,
  eyebrowText,
  introSummary,
  introOutcomes,
  steps,
  onClose,
}: VideoInteractiveLessonPlayerProps) {
  useDismissOnBack(true, onClose);

  // Arka plan sayfasının kaydırılmasını kilitle
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  const [started, setStarted] = useState(false);
  const [loadedVideo, setLoadedVideo] = useState<LoadedTopicVideoPreview | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [openEndedQuestions, setOpenEndedQuestions] = useState<TopicYaziliQuestion[]>([]);

  const [stepIdx, setStepIdx] = useState(0);
  const [completedVideos, setCompletedVideos] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedOpenEnded, setRevealedOpenEnded] = useState<Record<string, boolean>>({});
  const [openEndedEval, setOpenEndedEval] = useState<Record<string, 'ok' | 'review'>>({});
  const [hintOpen, setHintOpen] = useState<Record<string, boolean>>({});
  const [isDone, setIsDone] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  // Giriş Azure TTS durumu
  const [introAudioUrl, setIntroAudioUrl] = useState<string | null>(null);
  const [introAudioLoading, setIntroAudioLoading] = useState(false);
  const [introAudioPlaying, setIntroAudioPlaying] = useState(false);
  const introAudioRef = useRef<HTMLAudioElement | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const fitCardRef = useRef<HTMLDivElement | null>(null);

  const videoMeta = useMemo(() => findTopicVideoPreview(topicPath), [topicPath]);
  const effectiveError = !videoMeta
    ? 'Bu konu için video sahne paketi bulunamadı.'
    : loadError;

  const introSpeechText = useMemo(
    () =>
      `Merhaba! ${topicTitle} etkileşimli dersine hoş geldin. Bu derste kısa görsel sahneleri izleyip hemen ardından örnek sorularla konuyu pekiştireceksin. Hazırsan Derse Başla butonuna dokun.`,
    [topicTitle]
  );

  // Giriş ekranı için Azure TTS sesini R2 önbelleğinden veya /api/video-preview/tts'den yükle
  useEffect(() => {
    if (started) return;
    let cancelled = false;

    const loadIntroVoice = async () => {
      setIntroAudioLoading(true);
      try {
        if (R2_PUBLIC_BASE_URL && typeof crypto !== 'undefined' && crypto.subtle) {
          const hash = await computeIntroTtsHash(introSpeechText);
          const metaRes = await fetch(`${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.json`, {
            cache: 'force-cache',
          });
          if (metaRes.ok) {
            const meta = (await metaRes.json()) as { audioUrl?: string };
            if (!cancelled && meta.audioUrl) {
              setIntroAudioUrl(meta.audioUrl);
              setIntroAudioLoading(false);
              return;
            }
          }
        }

        const resp = await fetch('/api/video-preview/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sceneId: `intro-${videoMeta?.slug ?? 'lesson'}`,
            voice: INTRO_VOICE,
            rate: INTRO_RATE,
            text: introSpeechText,
          }),
        });
        if (!resp.ok) return;
        const data = (await resp.json()) as {
          ok?: boolean;
          audioUrl?: string;
          audioBase64?: string;
          mimeType?: string;
        };
        if (cancelled || !data.ok) return;
        if (data.audioUrl) {
          setIntroAudioUrl(data.audioUrl);
        } else if (data.audioBase64) {
          setIntroAudioUrl(`data:${data.mimeType || 'audio/mpeg'};base64,${data.audioBase64}`);
        }
      } catch {
        // Giriş sesi isteğe bağlıdır
      } finally {
        if (!cancelled) setIntroAudioLoading(false);
      }
    };

    void loadIntroVoice();
    return () => {
      cancelled = true;
    };
  }, [started, introSpeechText, videoMeta?.slug]);

  // Giriş sesi URL hazır olduğunda çalmayı dene (tarayıcı izin verirse otomatik başlar)
  useEffect(() => {
    if (started || !introAudioUrl) return;
    const audio = new Audio(introAudioUrl);
    introAudioRef.current = audio;
    const onEnded = () => setIntroAudioPlaying(false);
    const onPause = () => setIntroAudioPlaying(false);
    const onPlay = () => setIntroAudioPlaying(true);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('play', onPlay);

    audio.play().catch(() => {
      // Autoplay tarayıcı tarafından engellenirse buton ile çalınabilir
      setIntroAudioPlaying(false);
    });

    return () => {
      audio.pause();
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('play', onPlay);
      if (introAudioRef.current === audio) {
        introAudioRef.current = null;
      }
    };
  }, [started, introAudioUrl]);

  const toggleIntroAudio = useCallback(() => {
    const audio = introAudioRef.current;
    if (!audio) return;
    if (introAudioPlaying) {
      audio.pause();
    } else {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, [introAudioPlaying]);

  useEffect(() => {
    if (!videoMeta) return;
    let cancelled = false;
    videoMeta
      .load()
      .then((res) => {
        if (!cancelled) {
          setLoadedVideo(res);
          setLoadError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Video sahneleri yüklenemedi.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [videoMeta]);

  useEffect(() => {
    if (!topicId) return;
    let cancelled = false;
    fetch(`/api/topic-yazili?topicId=${topicId}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ questions?: TopicYaziliQuestion[] }>) : null))
      .then((data) => {
        if (cancelled || !data?.questions?.length) return;
        setOpenEndedQuestions(data.questions.slice(0, 3));
      })
      .catch(() => {
        // Açık uçlu sorular isteğe bağlıdır
      });
    return () => {
      cancelled = true;
    };
  }, [topicId]);

  const allSteps: ExtendedStep[] = useMemo(() => {
    if (openEndedQuestions.length === 0) return steps;
    const openSteps: ExtendedStep[] = openEndedQuestions.map((q, idx) => ({
      kind: 'open_ended',
      id: `step-open-${q.id}`,
      badge: `Açık Uçlu Pekiştirme · ${idx + 1} / ${openEndedQuestions.length}`,
      title: 'Çözümünü Kur ve Kontrol Et',
      question: q,
    }));
    return [...steps, ...openSteps];
  }, [steps, openEndedQuestions]);

  const currentStep = allSteps[stepIdx];
  const totalSteps = allSteps.length;
  const progressPct = !started
    ? 0
    : isDone
      ? 100
      : Math.round(((stepIdx + 1) / Math.max(1, totalSteps)) * 100);

  const fitKey = `${started}-${isDone}-${currentStep?.id ?? ''}-${Boolean(
    currentStep && answers[currentStep.id] !== undefined
  )}-${Boolean(currentStep && hintOpen[currentStep.id])}-${Boolean(
    currentStep && revealedOpenEnded[currentStep.id]
  )}`;
  useAutoFitLessonCard(fitCardRef, stageRef, fitKey);

  const questionSteps = useMemo(
    () =>
      allSteps.filter(
        (st): st is Extract<ExtendedStep, { kind: 'question' }> => st.kind === 'question'
      ),
    [allSteps]
  );

  const correctCount = useMemo(
    () =>
      questionSteps.reduce((acc, st) => {
        const picked = answers[st.id];
        return picked === st.question.correctIndex ? acc + 1 : acc;
      }, 0),
    [questionSteps, answers]
  );

  const handleSelectOption = useCallback(
    (stepId: string, optionIdx: number, correctIdx: number) => {
      if (answers[stepId] !== undefined) return;
      setAnswers((prev) => ({ ...prev, [stepId]: optionIdx }));
      try {
        if (optionIdx === correctIdx) {
          lessonSound().sfx('ok');
        } else {
          lessonSound().sfx('retry');
        }
      } catch {
        // ignore
      }
    },
    [answers]
  );

  const handleStart = useCallback(() => {
    if (introAudioRef.current) {
      introAudioRef.current.pause();
    }
    try {
      lessonSound().unlock();
    } catch {
      // ignore
    }
    setStarted(true);
  }, []);

  const handleNext = useCallback(() => {
    if (isDone) {
      onClose();
      return;
    }
    if (stepIdx < totalSteps - 1) {
      setStepIdx((i) => i + 1);
    } else {
      setIsDone(true);
      try {
        lessonSound().sfx('win');
      } catch {
        // ignore
      }
    }
  }, [isDone, onClose, stepIdx, totalSteps]);

  const handlePrev = useCallback(() => {
    if (isDone) {
      setIsDone(false);
      return;
    }
    if (stepIdx > 0) {
      setStepIdx((i) => i - 1);
    }
  }, [isDone, stepIdx]);

  const handleRestart = useCallback(() => {
    setStepIdx(0);
    setAnswers({});
    setRevealedOpenEnded({});
    setOpenEndedEval({});
    setHintOpen({});
    setCompletedVideos({});
    setIsDone(false);
  }, []);

  const currentVideoDone = currentStep?.kind === 'video' && Boolean(completedVideos[currentStep.id]);
  const currentQuestionAnswered =
    currentStep?.kind === 'question' && answers[currentStep.id] !== undefined;
  const currentOpenEndedDone =
    currentStep?.kind === 'open_ended' && Boolean(openEndedEval[currentStep.id]);

  const outcomes = introOutcomes && introOutcomes.length > 0 ? introOutcomes : DEFAULT_OUTCOMES;
  const videoCount = steps.filter((s) => s.kind === 'video').length;
  const totalQuestionCount = questionSteps.length + openEndedQuestions.length;

  return (
    <div
      className="fixed inset-0 z-[120] flex h-dvh flex-col overflow-hidden bg-[#E9EEF5] text-slate-900"
      role="dialog"
      aria-modal="true"
      aria-label={`${topicTitle} — Etkileşimli Ders v2`}
      style={
        {
          '--v2-title-fs': 'calc(clamp(22px, 2.4vw + 10px, 52px) * var(--v2-fs-scale, 1))',
          '--v2-body-fs': 'calc(clamp(17px, 1.7vw + 9px, 40px) * var(--v2-fs-scale, 1))',
          '--v2-choice-fs': 'calc(clamp(15px, 1.45vw + 8px, 34px) * var(--v2-fs-scale, 1))',
          '--v2-sm-fs': 'calc(clamp(13.5px, 1.05vw + 7px, 26px) * var(--v2-fs-scale, 1))',
        } as React.CSSProperties
      }
    >
      {/* Top Bar */}
      <header className="shrink-0 border-b border-slate-300/70 bg-[#F4F7FB]">
        <div className="flex w-full items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-300 bg-blue-100/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-800">
              <Sparkles className="h-3 w-3" />
              Etkileşimli Ders
            </span>
            <h2 className="truncate text-sm font-extrabold text-slate-900 sm:text-base lg:text-lg">
              {topicTitle}
            </h2>
            {eyebrowText && (
              <span className="hidden truncate text-xs font-medium text-slate-600 md:inline">
                · {eyebrowText}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {started && (
              <span className="rounded-full border border-slate-300 bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-bold tabular-nums text-slate-700">
                {isDone ? 'Tamamlandı' : `${stepIdx + 1} / ${totalSteps}`}
              </span>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-300 bg-[#F8FAFC] text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
              title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
              aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-300 bg-[#F8FAFC] text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
              aria-label="Etkileşimli dersi kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar — tam genişlik */}
        {started && (
          <div className="h-1 w-full overflow-hidden bg-slate-300/70">
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content — Tam ekran kesintisiz alan */}
      <main
        ref={stageRef}
        className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #F5F7FB 0%, #EEF2F9 60%, #E6ECF7 100%)' }}
      >
        <div className="flex h-full w-full items-center justify-center">
          {effectiveError ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-rose-300 bg-rose-50 p-6 text-center">
              <p className="text-sm font-semibold text-rose-800">{effectiveError}</p>
            </div>
          ) : !started ? (
            /* Intro Screen — Auto-scaled for smart boards */
            <div
              ref={fitCardRef}
              className="w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] rounded-2xl border border-slate-300/80 bg-[#F8FAFC] p-5 shadow-md sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-700 sm:text-sm">
                  <BookOpen className="h-4 w-4" />
                  <span>{eyebrowText ?? 'Etkileşimli Öğrenme Yolculuğu'}</span>
                </div>

                {introAudioUrl && (
                  <button
                    type="button"
                    onClick={toggleIntroAudio}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-300 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 transition hover:bg-blue-100"
                  >
                    {introAudioPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Sesi Durdur</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Karşılamayı Dinle</span>
                      </>
                    )}
                  </button>
                )}
                {!introAudioUrl && introAudioLoading && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Ses hazırlanıyor…
                  </span>
                )}
              </div>

              <h3
                className="mt-2 font-black leading-tight text-slate-900"
                style={{ fontSize: 'var(--v2-title-fs)' }}
              >
                {topicTitle}
              </h3>
              <p
                className="mt-1.5 leading-relaxed text-slate-700"
                style={{ fontSize: 'var(--v2-sm-fs)' }}
              >
                {introSummary ??
                  'Bu etkileşimli derste kısa görsel sahneleri izleyip hemen ardından örnek sorular çözerek konuyu adım adım pekiştireceksin.'}
              </p>

              {/* What you will learn */}
              <div className="mt-4 rounded-2xl border border-slate-200 bg-[#EEF3F9] p-4">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 sm:text-sm">
                  <Target className="h-4 w-4" />
                  <span>Neler Öğreneceksin?</span>
                </div>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {outcomes.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 leading-snug text-slate-800"
                      style={{ fontSize: 'var(--v2-sm-fs)' }}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How it works */}
              <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-200 bg-[#EEF3F9] p-2.5">
                  <div className="text-xs font-extrabold text-blue-800 sm:text-sm">1. İzle</div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-600 sm:text-xs">
                    {videoCount} kısa sahne
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#EEF3F9] p-2.5">
                  <div className="text-xs font-extrabold text-amber-800 sm:text-sm">2. Çöz</div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-600 sm:text-xs">
                    {totalQuestionCount} örnek soru
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#EEF3F9] p-2.5">
                  <div className="text-xs font-extrabold text-emerald-800 sm:text-sm">3. Pekiştir</div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-600 sm:text-xs">
                    Anında çözüm
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleStart}
                  disabled={!loadedVideo}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60 sm:w-auto sm:text-base"
                >
                  {!loadedVideo ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Hazırlanıyor…</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Derse Başla</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : !loadedVideo ? (
            <div className="flex flex-col items-center justify-center gap-3">
              <Loader2 className="h-9 w-9 animate-spin text-blue-600" />
              <p className="text-sm font-semibold text-slate-700">Sahneler yükleniyor…</p>
            </div>
          ) : isDone ? (
            <div
              ref={fitCardRef}
              className="w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] rounded-2xl border border-emerald-300 bg-[#F8FAFC] p-6 text-center shadow-md sm:p-8"
            >
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Trophy className="h-8 w-8" />
              </div>
              <h3
                className="font-extrabold text-slate-900"
                style={{ fontSize: 'var(--v2-title-fs)' }}
              >
                Harika! Dersi Tamamladın
              </h3>
              <p
                className="mt-1.5 text-slate-600"
                style={{ fontSize: 'var(--v2-sm-fs)' }}
              >
                Tüm görsel sahneleri ve pekiştirme sorularını bitirdin.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-[#EEF3F9] p-4">
                <div>
                  <div className="text-xs font-semibold text-slate-600">Çoktan Seçmeli</div>
                  <div className="mt-0.5 text-2xl font-black text-emerald-700 sm:text-3xl">
                    {correctCount} / {questionSteps.length}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-600">Başarı Oranı</div>
                  <div className="mt-0.5 text-2xl font-black text-blue-700 sm:text-3xl">
                    %{questionSteps.length > 0 ? Math.round((correctCount / questionSteps.length) * 100) : 100}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-[#EEF3F9] px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-200"
                >
                  <RotateCcw className="h-4 w-4" />
                  Baştan Tekrarla
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Dersi Bitir
                </button>
              </div>
            </div>
          ) : currentStep?.kind === 'video' ? (
            <div className="flex h-full w-full flex-col justify-end">
              <div className="w-full">
                <VideoPreviewPlayer
                  key={currentStep.id}
                  project={loadedVideo.project}
                  sceneComponents={loadedVideo.sceneComponents}
                  sceneIds={currentStep.sceneIds}
                  inlineMode
                  lessonMode
                  lessonNav={{
                    canPrev: stepIdx > 0,
                    onPrev: handlePrev,
                    onNext: handleNext,
                    nextLabel: stepIdx === totalSteps - 1 ? 'Dersi Bitir' : 'İleri',
                    completed: currentVideoDone,
                  }}
                  studentMode
                  autoPlay
                  hideStageCounter
                  hideSyncBadge
                  defaultShowSubtitles={false}
                  enableTransitionSfx={loadedVideo.enableTransitionSfx ?? true}
                  defaultVoice={loadedVideo.defaultVoice}
                  onComplete={() =>
                    setCompletedVideos((prev) => ({ ...prev, [currentStep.id]: true }))
                  }
                />
              </div>
            </div>
          ) : currentStep?.kind === 'question' ? (
            <div
              ref={fitCardRef}
              className="max-h-full w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] overflow-hidden rounded-2xl border border-slate-300/80 bg-[#F8FAFC] p-5 shadow-md sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 sm:text-sm">
                  <HelpCircle className="h-4 w-4" />
                  {currentStep.badge} · {currentStep.title}
                </span>

                {currentStep.question.hint && !currentQuestionAnswered && (
                  <button
                    type="button"
                    onClick={() =>
                      setHintOpen((prev) => ({
                        ...prev,
                        [currentStep.id]: !prev[currentStep.id],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900 transition hover:bg-amber-100 sm:text-sm"
                  >
                    <Lightbulb className="h-4 w-4" />
                    {hintOpen[currentStep.id] ? 'İpucunu Gizle' : 'İpucu Al'}
                  </button>
                )}
              </div>

              <p
                className="mt-3.5 font-extrabold leading-snug text-slate-900"
                style={{ fontSize: 'var(--v2-body-fs)' }}
              >
                {currentStep.question.prompt}
              </p>

              {currentStep.question.hint && hintOpen[currentStep.id] && !currentQuestionAnswered && (
                <div
                  className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 font-medium text-amber-950"
                  style={{ fontSize: 'var(--v2-sm-fs)' }}
                >
                  💡 <strong>İpucu:</strong> {currentStep.question.hint}
                </div>
              )}

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentStep.question.options.map((opt, idx) => {
                  const picked = answers[currentStep.id];
                  const answered = picked !== undefined;
                  const isSelected = picked === idx;
                  const isCorrect = idx === currentStep.question.correctIndex;

                  let btnClass =
                    'border-slate-300 bg-[#EEF3F9] text-slate-900 hover:border-blue-500 hover:bg-blue-50/70';
                  if (answered) {
                    if (isCorrect) {
                      btnClass = 'border-emerald-500 bg-emerald-100/90 text-emerald-950';
                    } else if (isSelected) {
                      btnClass = 'border-rose-400 bg-rose-100/90 text-rose-950';
                    } else {
                      btnClass = 'border-slate-200 bg-slate-100/70 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() =>
                        handleSelectOption(
                          currentStep.id,
                          idx,
                          currentStep.question.correctIndex
                        )
                      }
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left font-bold transition ${btnClass}`}
                      style={{ fontSize: 'var(--v2-choice-fs)' }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/80 text-xs font-black text-slate-800 shadow-sm">
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                      )}
                      {answered && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-700" />
                      )}
                    </button>
                  );
                })}
              </div>

              {currentQuestionAnswered && (
                <div
                  className={`mt-3.5 rounded-2xl border px-4 py-3 ${
                    answers[currentStep.id] === currentStep.question.correctIndex
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                  style={{ fontSize: 'var(--v2-sm-fs)' }}
                >
                  <p className="font-extrabold">
                    {answers[currentStep.id] === currentStep.question.correctIndex
                      ? 'Doğru cevap! 🎉'
                      : 'Doğru yanıtı inceleyelim:'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {currentStep.question.explanation}
                  </p>
                </div>
              )}
            </div>
          ) : currentStep?.kind === 'open_ended' ? (
            <div
              ref={fitCardRef}
              className="max-h-full w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] overflow-hidden rounded-2xl border border-slate-300/80 bg-[#F8FAFC] p-5 shadow-md sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-900 sm:text-sm">
                  <PenTool className="h-4 w-4" />
                  {currentStep.badge}
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  Önce kendin çöz, sonra kontrol et
                </span>
              </div>

              {currentStep.question.svgContent && currentStep.question.svgPosition === 'above' && (
                <div className="mt-3 flex justify-center rounded-xl border border-slate-200 bg-[#F4F7FB] p-2">
                  <YaziliSvg svgContent={currentStep.question.svgContent} />
                </div>
              )}

              <div
                className="mt-3.5 font-extrabold leading-relaxed text-slate-900"
                style={{ fontSize: 'var(--v2-body-fs)' }}
              >
                <MathText text={currentStep.question.text} />
              </div>

              {currentStep.question.svgContent && currentStep.question.svgPosition === 'below' && (
                <div className="mt-3 flex justify-center rounded-xl border border-slate-200 bg-[#F4F7FB] p-2">
                  <YaziliSvg svgContent={currentStep.question.svgContent} />
                </div>
              )}

              {!revealedOpenEnded[currentStep.id] ? (
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedOpenEnded((prev) => ({ ...prev, [currentStep.id]: true }))
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-indigo-700 sm:text-base"
                  >
                    <Eye className="h-4 w-4" />
                    Çözümü Gör ve Kontrol Et
                  </button>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <div
                    className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 leading-relaxed text-emerald-950"
                    style={{ fontSize: 'var(--v2-sm-fs)' }}
                  >
                    <div className="font-extrabold text-emerald-800">Örnek Çözüm</div>
                    <div className="mt-1">
                      <MathText text={currentStep.question.modelAnswer} />
                    </div>
                    {currentStep.question.keyTerms.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {currentStep.question.keyTerms.map((term, i) => (
                          <span
                            key={i}
                            className="rounded-md border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-900"
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenEndedEval((prev) => ({ ...prev, [currentStep.id]: 'review' }));
                        try {
                          lessonSound().sfx('tap');
                        } catch {
                          // ignore
                        }
                      }}
                      className={`rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                        openEndedEval[currentStep.id] === 'review'
                          ? 'border-amber-500 bg-amber-100 text-amber-950'
                          : 'border-slate-300 bg-[#EEF3F9] text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      Tekrar Bakacağım
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenEndedEval((prev) => ({ ...prev, [currentStep.id]: 'ok' }));
                        try {
                          lessonSound().sfx('ok');
                        } catch {
                          // ignore
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                        openEndedEval[currentStep.id] === 'ok'
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                          : 'border-slate-300 bg-[#EEF3F9] text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Doğru Çözdüm
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </main>

      {/* Bottom Navigation Bar — yalnızca soru/açık uçlu adımlarda (video adımında tek çubuk Player içindedir) */}
      {started && !isDone && loadedVideo && !effectiveError && currentStep?.kind !== 'video' && (
        <footer className="shrink-0 border-t border-slate-300/80 bg-[#F4F7FB] py-2">
          <div className="mx-auto flex w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={stepIdx === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-200 disabled:opacity-40 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Geri
            </button>

            <div className="hidden items-center justify-center sm:flex">
              {(currentVideoDone || currentQuestionAnswered || currentOpenEndedDone) && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Adım tamamlandı · İleri geçebilirsin
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-extrabold text-white transition sm:text-sm ${
                currentVideoDone || currentQuestionAnswered || currentOpenEndedDone
                  ? 'bg-emerald-600 shadow-lg shadow-emerald-600/20 hover:bg-emerald-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              <span>{stepIdx === totalSteps - 1 ? 'Dersi Bitir' : 'İleri'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
