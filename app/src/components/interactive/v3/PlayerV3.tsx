'use client';

// Etkileşimli Ders Oynatıcısı v3 — "Atom Keşif Dünyası".
// Supabase'teki 52 dersin ses kaydı (v3BeatSpeech) "1) Başlık → 2) Görsel Şema → 3) Atom Özeti (fact)"
// sırasıyla tek MP3 olarak üretildiği için anlatım ekranındaki görsel sıra sesle %100 birebir aynıdır:
//   1. Üstte: Konu etiketi + Başlık
//   2. Ortada: Görsel Şema / Canlı Sahne
//   3. Altta: Tam genişlik Atom özet balonu (içinde ses butonu yok, metin sıkışmaz)
// Ses kontrolleri (Durdur / Başlat / Dinle / Tekrar) alt lacivert oyun çubuğunun ortasında sabit durur.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Home,
  Lightbulb,
  Maximize2,
  Minimize2,
  MonitorPlay,
  Music,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import MathText from '@/app/src/components/MathText';
import { trackContentEvent } from '@/app/src/lib/contentUsage';
import {
  GUIDE,
  ttsText,
  v3BeatNarrationSteps,
  v3BeatVoiceCandidates,
  voiceAudioPath,
  voiceKey,
  voiceManifestPath,
  VOICE_BUCKET,
} from '@/app/src/lib/interactiveLesson/guide';
import {
  fetchRemoteProgressV3,
  hasAnyActiveProgressV3,
  loadLocalProgressV3,
  mergeProgressV3,
  resetRunProgressV3,
  saveLocalProgressV3,
  saveRemoteProgressV3,
  type SavedV3Progress,
} from '@/app/src/lib/interactiveLesson/progressV3';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import {
  isInteractiveBeatVisual,
  type HydratedLessonV3,
  type HydratedV3Question,
  type HydratedV3Section,
  type V3FilterSandboxActivityResults,
  type V3MiniGameConfig,
  type V3TeachBeat,
} from '@/app/src/lib/interactiveLesson/typesV3';
import RobotGuide, { type RobotMood } from '../RobotGuide';
import { MiniGameHost, type MiniGameFeedback, type MiniGameResult } from './games/MiniGameRegistry';
import { AutoFitQuestionWrap, useAutoFitStageScale } from './AutoFitQuestionWrap';
import { PoolCheckStage } from './PoolCheckStage';
import { DigestiveScene } from './scenes/DigestiveScene';
import { GenericVisualScene } from './scenes/GenericVisualScene';
import { StepFocusStage } from './scenes/StepFocusStage';
import { VoiceControls, type VoiceStatus } from './VoiceControls';
import { WorldMapView } from './WorldMapView';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import s from './v3.module.css';

type ScreenMode = 'map' | 'play';

type ZoomedModalKind = null | 'visual' | 'section-image';

type TeachPlayScreen =
  | { kind: 'teach-scene'; key: string; beat: V3TeachBeat; beatIndex: number; introText?: string }
  | { kind: 'teach-intro'; key: string; beat: V3TeachBeat; beatIndex: number; text: string }
  | {
      kind: 'teach-step';
      key: string;
      beat: V3TeachBeat;
      beatIndex: number;
      stepIdx: number;
      stepTotal: number;
      text: string;
    }
  | { kind: 'teach-legacy'; key: string; beat: V3TeachBeat; beatIndex: number; text: string; introText?: string }
  | { kind: 'teach-summary'; key: string; beat: V3TeachBeat; beatIndex: number; introText?: string }
  | { kind: 'teach-lab-rule'; key: string; beat: V3TeachBeat; beatIndex: number; introText: string; directRule?: boolean }
  | { kind: 'teach-lab-play'; key: string; beat: V3TeachBeat; beatIndex: number; directLab?: boolean; introText?: string };

type PlayScreen =
  | TeachPlayScreen
  | { kind: 'quick'; key: string; beat: V3TeachBeat }
  | { kind: 'game'; key: string; game: V3MiniGameConfig }
  | { kind: 'check'; key: string; question: HydratedV3Question; checkIndex: number; checkTotal: number }
  | { kind: 'done'; key: string };

function isTeachScreen(scr: PlayScreen | undefined): scr is TeachPlayScreen {
  if (!scr) return false;
  return (
    scr.kind === 'teach-scene' ||
    scr.kind === 'teach-intro' ||
    scr.kind === 'teach-step' ||
    scr.kind === 'teach-legacy' ||
    scr.kind === 'teach-summary' ||
    scr.kind === 'teach-lab-rule' ||
    scr.kind === 'teach-lab-play'
  );
}

function buildSectionScreens(
  sec: HydratedV3Section,
  sectionIdx: number,
  topicTitle: string,
  directFlow = false,
): PlayScreen[] {
  const list: PlayScreen[] = [];
  const useDirect = directFlow || sec.beats.some((b) => Boolean(b.imageUrl));

  sec.beats.forEach((beat, beatIndex) => {
    if (useDirect) {
      const directIntro =
        beatIndex === 0
          ? sectionIdx === 0
            ? GUIDE.v3FirstSectionIntro(topicTitle, beat.title)
            : GUIDE.v3DirectSectionIntro(sec.title, beat.title)
          : GUIDE.v3BeatIntro(beat.title);

      if (isInteractiveBeatVisual(beat.visual)) {
        list.push({
          kind: 'teach-lab-rule',
          key: `teach-lab-rule-${beat.id}`,
          beat,
          beatIndex,
          introText: directIntro,
          directRule: true,
        });
        list.push({
          kind: 'teach-lab-play',
          key: `teach-lab-play-${beat.id}`,
          beat,
          beatIndex,
        });
      } else {
        const normLine = (t: string) => t.trim().toLocaleLowerCase('tr-TR').replace(/[.!?:…]+$/, '');
        const hasOwnVisualScene = Boolean(beat.visual) && !beat.imageUrl?.trim();
        const hasMainVoice = Boolean(beat.narration?.trim() || beat.fact?.trim());
        const hasDistinctIntro = Boolean(directIntro.trim()) && normLine(directIntro) !== normLine(beat.title);
        if (hasOwnVisualScene && hasMainVoice && hasDistinctIntro) {
          list.push({
            kind: 'teach-intro',
            key: `teach-intro-${beat.id}`,
            beat,
            beatIndex,
            text: directIntro,
          });
          list.push({
            kind: 'teach-scene',
            key: `teach-scene-${beat.id}`,
            beat,
            beatIndex,
          });
        } else {
          list.push({
            kind: 'teach-scene',
            key: `teach-scene-${beat.id}`,
            beat,
            beatIndex,
            introText: directIntro,
          });
        }
      }
      if (beat.quickCheck) {
        list.push({ kind: 'quick', key: `quick-${beat.id}`, beat });
      }
      return;
    }

    const introText =
      beatIndex === 0
        ? sectionIdx === 0
          ? GUIDE.v3FirstSectionIntro(topicTitle, beat.title)
          : GUIDE.v3SectionIntro(beat.title)
        : GUIDE.v3BeatIntro(beat.title);

    const steps = v3BeatNarrationSteps(beat);
    const trimmedFact = (beat.fact ?? '').trim();
    const trimmedNarration = beat.narration?.trim() ?? '';

    if (steps.length >= 2) {
      list.push({
        kind: 'teach-intro',
        key: `teach-intro-${beat.id}`,
        beat,
        beatIndex,
        text: introText,
      });
      steps.forEach((stepText, stepIdx) => {
        list.push({
          kind: 'teach-step',
          key: `teach-step-${beat.id}-${stepIdx}`,
          beat,
          beatIndex,
          stepIdx,
          stepTotal: steps.length,
          text: stepText,
        });
      });
      if (trimmedFact) {
        list.push({
          kind: 'teach-summary',
          key: `teach-summary-${beat.id}`,
          beat,
          beatIndex,
        });
      }
    } else if (isInteractiveBeatVisual(beat.visual)) {
      list.push({
        kind: 'teach-lab-rule',
        key: `teach-lab-rule-${beat.id}`,
        beat,
        beatIndex,
        introText,
      });
      list.push({
        kind: 'teach-lab-play',
        key: `teach-lab-play-${beat.id}`,
        beat,
        beatIndex,
      });
    } else if (trimmedNarration && trimmedNarration !== trimmedFact) {
      list.push({
        kind: 'teach-legacy',
        key: `teach-legacy-${beat.id}`,
        beat,
        beatIndex,
        introText,
        text: trimmedNarration,
      });
      if (trimmedFact) {
        list.push({
          kind: 'teach-summary',
          key: `teach-summary-${beat.id}`,
          beat,
          beatIndex,
        });
      }
    } else {
      list.push({
        kind: 'teach-summary',
        key: `teach-summary-${beat.id}`,
        beat,
        beatIndex,
        introText,
      });
    }

    if (beat.quickCheck) {
      list.push({ kind: 'quick', key: `quick-${beat.id}`, beat });
    }
  });
  list.push({ kind: 'game', key: `game-${sec.sectionId}`, game: sec.game });
  sec.checkQuestions.forEach((question, checkIndex) => {
    list.push({
      kind: 'check',
      key: `check-${question.id}`,
      question,
      checkIndex,
      checkTotal: sec.checkQuestions.length,
    });
  });
  list.push({ kind: 'done', key: `done-${sec.sectionId}` });
  return list;
}

function pickInitialSectionIdx(lesson: HydratedLessonV3, prog: SavedV3Progress): number {
  const maxIdx = Math.max(0, lesson.sections.length - 1);
  const doneSet = new Set(prog.completedSections);
  const lastSec = lesson.sections[prog.lastSectionIdx];
  if (lastSec && !doneSet.has(lastSec.sectionId)) {
    return Math.min(prog.lastSectionIdx, maxIdx);
  }
  const firstPending = lesson.sections.findIndex((sec) => !doneSet.has(sec.sectionId));
  if (firstPending >= 0) return firstPending;
  return Math.min(prog.lastSectionIdx, maxIdx);
}

// Tek sabit sahne (sol adım çizelgesi + sağ tek odak paneli) için kısa adım başlıkları.
// Yalnızca görsel maddeleri ile sesli anlatım parçaları birebir eşleşiyorsa döner; aksi hâlde null.
function getPairedStageLabels(beat: V3TeachBeat): string[] | null {
  const visual = beat.visual;
  if (!visual || isInteractiveBeatVisual(visual)) return null;
  let labels: string[] = [];
  if (visual.kind === 'steps' && Array.isArray(visual.items)) labels = visual.items;
  else if (visual.kind === 'highlight' && Array.isArray(visual.bullets)) labels = visual.bullets;
  else if (visual.kind === 'cards' && Array.isArray(visual.items)) labels = visual.items.map((c) => c?.title ?? '');
  else return null;
  const cleaned = labels.map((l) => (typeof l === 'string' ? l.trim() : ''));
  const steps = v3BeatNarrationSteps(beat);
  if (steps.length < 2 || cleaned.length !== steps.length || cleaned.some((l) => !l)) return null;
  return cleaned;
}

function getVisualStepLabel(visual: V3TeachBeat['visual'] | undefined, stepIdx: number): string | null {
  if (!visual) return null;
  if (visual.kind === 'compare' || visual.kind === 'contrast_panels') {
    if (stepIdx === 0 && visual.left?.title) return `A • ${visual.left.title}`;
    if (stepIdx === 1 && visual.right?.title) return `B • ${visual.right.title}`;
  }
  if (visual.kind === 'annotated_focus' && Array.isArray(visual.callouts)) {
    const item = visual.callouts[stepIdx];
    if (item?.title) return `${item.number}. ${item.title}`;
  }
  if (visual.kind === 'cards' && Array.isArray(visual.items)) {
    const item = visual.items[stepIdx];
    if (item?.title) return item.title;
  }
  if (visual.kind === 'equation') {
    if (stepIdx === 0) return 'Bileşenler';
    if (stepIdx === 1) return visual.result || 'Sonuç';
  }
  if (visual.kind === 'highlight' && visual.badge) {
    return visual.badge;
  }
  return null;
}

function voiceUrl(text: string, profile?: string | null): string {
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${VOICE_BUCKET}/${voiceAudioPath(voiceKey(text))}`;
  return profile ? `${base}?p=${encodeURIComponent(profile)}` : base;
}

// Ders sesleri doğal hızda çalınır. Önceki tercihlerde kaydedilmiş hızlı değerleri de
// yok sayarak ince ve aceleci duyulan oynatımı engelle.
const VOICE_RATES = [1] as const;
const VOICE_RATE_STORAGE_KEY = 'v3_voice_rate';

function getScreenPhaseLabel(scr: PlayScreen | undefined): string {
  if (!scr) return 'Anlatım';
  if (scr.kind === 'teach-lab-play') return 'Etkinlik';
  if (scr.kind === 'quick') return 'Hızlı Kontrol';
  if (scr.kind === 'game') return 'Oyun';
  if (scr.kind === 'check') return 'Test';
  if (scr.kind === 'done') return 'Tamamlandı';
  return 'Anlatım';
}

function renderFactText(text: string) {
  if (!text.includes('**')) return <MathText text={text} />;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <mark key={i} className={s.teachFactMark}>
        <MathText text={part.slice(2, -2)} />
      </mark>
    ) : (
      <MathText key={i} text={part} />
    ),
  );
}

export default function PlayerV3({
  lesson,
  onClose,
  simulationTitle,
  onOpenSimulation,
}: {
  lesson: HydratedLessonV3;
  onClose: () => void;
  simulationTitle?: string;
  onOpenSimulation?: () => void;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState<SavedV3Progress>(() => loadLocalProgressV3(lesson.topicId));
  const [mode, setMode] = useState<ScreenMode>('map');
  const [sectionIdx, setSectionIdx] = useState(() =>
    pickInitialSectionIdx(lesson, loadLocalProgressV3(lesson.topicId)),
  );
  const [screenIdx, setScreenIdx] = useState(0);

  const [quickWrongIdx, setQuickWrongIdx] = useState<number | null>(null);
  const [solvedCheckIds, setSolvedCheckIds] = useState<Set<number>>(() => new Set());
  const [completedLabKeys, setCompletedLabKeys] = useState<Set<string>>(() => new Set());
  const [lastGameResult, setLastGameResult] = useState<MiniGameResult | null>(null);

  const [soundOn, setSoundOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [voiced, setVoiced] = useState<Set<string>>(() => new Set());
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>('idle');
  const [lastVoicedText, setLastVoicedText] = useState<string | null>(null);
  const [activeSpokenText, setActiveSpokenText] = useState<string | null>(null);
  const [gamePromptText, setGamePromptText] = useState<string | null>(null);
  const [atomMood, setAtomMood] = useState<RobotMood>('normal');
  const [zoomedModal, setZoomedModal] = useState<ZoomedModalKind>(null);
  const [nextReady, setNextReady] = useState(false);
  const [navDir, setNavDir] = useState<'forward' | 'backward'>('forward');
  const [showLabHint, setShowLabHint] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const [summaryActiveStage, setSummaryActiveStage] = useState<number | null>(null);
  const [voiceRate, setVoiceRate] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    try {
      const saved = Number(window.localStorage.getItem(VOICE_RATE_STORAGE_KEY));
      return VOICE_RATES.includes(saved as (typeof VOICE_RATES)[number]) ? saved : 1;
    } catch {
      return 1;
    }
  });
  const talking = voiceStatus === 'playing';

  const soundOnRef = useRef(soundOn);
  const voicedRef = useRef(voiced);
  const voiceProfileRef = useRef<string | null>(null);
  const voiceStatusRef = useRef(voiceStatus);
  const screenIdxRef = useRef(screenIdx);
  // Bölüm açıldığında (dokunuşla ses bağlamı açıldığı için) ses açık ise oturum sesli başlar.
  const autoVoiceRef = useRef(false);
  const latestAudioTargetRef = useRef<{
    mode: 'map' | 'play';
    activeScreen: PlayScreen | undefined;
    sectionIdx: number;
    screenIdx: number;
    lastVoicedText: string | null;
    handleGameSpeak?: (text: string, force?: boolean) => void;
    triggerScreenAudio?: (scr: PlayScreen | undefined, targetSectionIdx: number, targetScreenIdx: number, force?: boolean) => void;
  }>({ mode: 'map', activeScreen: undefined, sectionIdx: 0, screenIdx: 0, lastVoicedText: null });

  const isDirectFlow = lesson.schemaVersion === '3.3' || lesson.schemaVersion === '3.4' || lesson.schemaVersion === '4.0';
  const activeSection = lesson.sections[sectionIdx];
  const screens = useMemo(
    () => (activeSection ? buildSectionScreens(activeSection, sectionIdx, lesson.topicTitle, isDirectFlow) : []),
    [activeSection, isDirectFlow, lesson.topicTitle, sectionIdx],
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    soundOnRef.current = soundOn;
    voicedRef.current = voiced;
    voiceStatusRef.current = voiceStatus;
    screenIdxRef.current = screenIdx;
  });

  useEffect(() => {
    lessonSound().setVoiceRate(voiceRate);
  }, [voiceRate]);

  const sectionTotals = useMemo(() => {
    const map: Record<string, number> = {};
    lesson.sections.forEach((sec, idx) => {
      map[String(sec.sectionId)] = Math.max(
        1,
        buildSectionScreens(sec, idx, lesson.topicTitle, isDirectFlow).length - 1,
      );
    });
    return map;
  }, [isDirectFlow, lesson.sections, lesson.topicTitle]);
  const activeScreen = screens[screenIdx];
  const playableCount = Math.max(1, screens.length - 1); // done hariç
  const solvedGateSet = useMemo(() => new Set(progress.solvedGates), [progress.solvedGates]);

  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  });

  const commitProgress = useCallback(
    (
      updater: (old: SavedV3Progress) => SavedV3Progress,
      opts?: { markTopicCompleted?: boolean },
    ) => {
      setProgress((old) => {
        const next = updater(old);
        saveLocalProgressV3(lesson.topicId, next);
        void saveRemoteProgressV3(lesson.topicId, next, opts);
        return next;
      });
    },
    [lesson.topicId],
  );

  // Giriş yapmış öğrencinin Supabase ilerlemesini çek ve yerel veriyle birleştir
  useEffect(() => {
    let alive = true;
    void fetchRemoteProgressV3(lesson.topicId).then((remote) => {
      if (!alive || !remote) return;
      const local = progressRef.current;
      const merged = mergeProgressV3(local, remote);
      saveLocalProgressV3(lesson.topicId, merged);
      setProgress(merged);
      setSectionIdx((cur) => (mode === 'map' ? pickInitialSectionIdx(lesson, merged) : cur));
      const localTs = local.updatedAt ? Date.parse(local.updatedAt) : 0;
      const remoteTs = remote.updatedAt ? Date.parse(remote.updatedAt) : 0;
      if (localTs > remoteTs) {
        void saveRemoteProgressV3(lesson.topicId, merged);
      }
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.topicId]);

  // Yaşam döngüsü, istatistik takibi, Azure ses listesi ve tam ekran
  useEffect(() => {
    trackContentEvent('interactive_open', lesson.topicId);
    const controller = new AbortController();
    fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${VOICE_BUCKET}/${voiceManifestPath(lesson.topicId)}`,
      { signal: controller.signal, cache: 'no-store' },
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((m: { keys?: string[]; profile?: string } | null) => {
        if (m?.profile) voiceProfileRef.current = m.profile;
        if (m?.keys?.length) {
          const nextVoiced = new Set(m.keys);
          voicedRef.current = nextVoiced;
          setVoiced(nextVoiced);
          const snap = latestAudioTargetRef.current;
          if (
            snap.mode === 'play' &&
            voiceStatusRef.current === 'idle' &&
            !snap.lastVoicedText &&
            soundOnRef.current &&
            autoVoiceRef.current
          ) {
            if (
              snap.activeScreen?.kind === 'game' &&
              snap.activeScreen.game.kind === 'kavram_avi' &&
              snap.activeScreen.game.rounds[0]?.definition
            ) {
              snap.handleGameSpeak?.(snap.activeScreen.game.rounds[0].definition);
            } else {
              snap.triggerScreenAudio?.(snap.activeScreen, snap.sectionIdx, snap.screenIdx);
            }
          }
        }
      })
      .catch(() => {});

    const sound = lessonSound();
    const onVis = () => {
      if (document.hidden) {
        if (voiceStatusRef.current === 'playing' && sound.pauseVoice()) {
          autoVoiceRef.current = false;
          setVoiceStatus('paused');
        }
        sound.suspend();
      } else {
        sound.resume();
      }
    };
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('visibilitychange', onVis);
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      controller.abort();
      document.removeEventListener('visibilitychange', onVis);
      document.removeEventListener('fullscreenchange', onFs);
      sound.close();
    };
  }, [lesson.topicId]);

  const cycleVoiceRate = useCallback(() => {
    setVoiceRate((prev) => {
      const idx = VOICE_RATES.indexOf(prev as (typeof VOICE_RATES)[number]);
      const next = VOICE_RATES[(idx + 1) % VOICE_RATES.length];
      try {
        window.localStorage.setItem(VOICE_RATE_STORAGE_KEY, String(next));
      } catch {}
      return next;
    });
  }, []);

  const stopSpeech = useCallback(() => {
    lessonSound().hush();
    setVoiceStatus('idle');
    setActiveSpokenText(null);
    setNextReady(false);
    setSummaryActiveStage(null);
  }, []);

  const pauseSpeech = useCallback(() => {
    autoVoiceRef.current = false;
    if (lessonSound().pauseVoice()) {
      setVoiceStatus('paused');
    }
  }, []);

  const resumeSpeech = useCallback(() => {
    autoVoiceRef.current = true;
    if (lessonSound().resumeVoice()) {
      setVoiceStatus('playing');
    }
  }, []);

  const returnToMap = useCallback(() => {
    stopSpeech();
    setZoomedModal(null);
    setMode('map');
  }, [stopSpeech]);

  useEffect(() => {
    if (mode === 'map') {
      lessonSound().hush();
    }
  }, [mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedModal) {
          setZoomedModal(null);
          return;
        }
        if (!document.fullscreenElement) {
          if (mode === 'play') returnToMap();
          else {
            stopSpeech();
            onClose();
          }
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mode, onClose, returnToMap, stopSpeech, zoomedModal]);

  const speakLine = useCallback(
    (text: string, force = false, onDone?: () => void) => {
      const key = voiceKey(text);
      if (!voicedRef.current.has(key)) return;
      setLastVoicedText(text);
      if (!force && (!soundOnRef.current || !autoVoiceRef.current)) return;
      if (force) {
        autoVoiceRef.current = true;
        if (!soundOnRef.current) {
          setSoundOn(true);
          soundOnRef.current = true;
        }
      }
      setNextReady(false);
      lessonSound().unlock();
      setVoiceStatus('playing');
      setActiveSpokenText(text);
      void lessonSound().speak([{ url: voiceUrl(text, voiceProfileRef.current), text: ttsText(text) }], () => {
        setVoiceStatus('idle');
        setActiveSpokenText(null);
        onDone?.();
      });
    },
    [],
  );

  const handleGameSpeak = useCallback(
    (text: string, force = false) => {
      setGamePromptText(text);
      speakLine(text, force);
    },
    [speakLine],
  );

  // Anlatım ekranı ses metni: Önce doğal öğretmen anlatımı (`beat.narration`), yoksa yeni doğal yedek,
  // o da yoksa yayındaki mevcut eski MP3 anahtarları (sıfır kırılım) sırayla aranır.
  const resolveBeatVoice = useCallback((beat: V3TeachBeat, set: Set<string>): string | null => {
    for (const candidate of v3BeatVoiceCandidates(beat)) {
      if (set.has(voiceKey(candidate))) return candidate;
    }
    return null;
  }, []);

  const resolveLabRuleLine = useCallback(
    (beat: V3TeachBeat, set: Set<string>): string | null => {
      const factLine = beat.fact.trim();
      if (factLine && set.has(voiceKey(factLine))) return factLine;
      return resolveBeatVoice(beat, set);
    },
    [resolveBeatVoice],
  );

  const resolveScreenVoiceLines = useCallback(
    (scr: PlayScreen | undefined, targetSectionIdx: number, set: Set<string>): string[] => {
      if (!scr) return [];
      const pick = (lines: (string | null | undefined)[]) =>
        lines.filter((line): line is string => Boolean(line && set.has(voiceKey(line))));

      if (scr.kind === 'teach-scene') {
        const chosen = resolveBeatVoice(scr.beat, set);
        return pick([scr.introText, chosen]);
      }
      if (scr.kind === 'teach-intro') {
        return pick([scr.text]);
      }
      if (scr.kind === 'teach-step') {
        return pick([scr.text]);
      }
      if (scr.kind === 'teach-legacy') {
        const chosen = resolveBeatVoice(scr.beat, set);
        return pick([scr.introText, chosen]);
      }
      if (scr.kind === 'teach-summary') {
        const factLine = scr.beat.fact.trim();
        const mainLine = factLine && set.has(voiceKey(factLine)) ? factLine : resolveBeatVoice(scr.beat, set);
        return pick([scr.introText, mainLine]);
      }
      if (scr.kind === 'teach-lab-rule') {
        if (scr.directRule) {
          const chosen = resolveBeatVoice(scr.beat, set);
          return pick([scr.introText, chosen]);
        }
        const ruleLine = resolveLabRuleLine(scr.beat, set);
        return pick([scr.introText, ruleLine, GUIDE.v3LabExamplesCta]);
      }
      if (scr.kind === 'teach-lab-play') {
        if (scr.directLab) {
          const chosen = resolveBeatVoice(scr.beat, set);
          return pick([scr.introText, chosen ?? GUIDE.v3LabTryNow]);
        }
        return pick([GUIDE.v3LabTryNow]);
      }
      if (scr.kind === 'quick' && scr.beat.quickCheck) {
        return pick([scr.beat.quickCheck.prompt]);
      }
      if (scr.kind === 'game') {
        const candidate = gamePromptText ?? scr.game.rounds[0]?.definition ?? scr.game.intro;
        return pick([candidate]);
      }
      if (scr.kind === 'check') {
        return pick([scr.question.question_text]);
      }
      if (scr.kind === 'done') {
        const doneLine =
          targetSectionIdx === lesson.sections.length - 1
            ? (lesson.guide?.finish ?? GUIDE.finish)
            : GUIDE.v3SectionDone;
        return pick([doneLine]);
      }
      return [];
    },
    [gamePromptText, lesson.guide?.finish, lesson.sections.length, resolveBeatVoice, resolveLabRuleLine],
  );

  const speakQueue = useCallback(
    (lines: string[], force = false, onDone?: () => void) => {
      const ready = lines.filter((line) => voicedRef.current.has(voiceKey(line)));
      if (!ready.length) return;
      setLastVoicedText(ready[ready.length - 1]);
      if (!force && (!soundOnRef.current || !autoVoiceRef.current)) return;
      if (force) {
        autoVoiceRef.current = true;
        if (!soundOnRef.current) {
          setSoundOn(true);
          soundOnRef.current = true;
        }
      }
      setNextReady(false);
      lessonSound().unlock();
      setVoiceStatus('playing');
      setActiveSpokenText(ready[0] ?? null);
      void lessonSound().speak(
        ready.map((line) => ({ url: voiceUrl(line, voiceProfileRef.current), text: ttsText(line) })),
        () => {
          setVoiceStatus('idle');
          setActiveSpokenText(null);
          onDone?.();
        },
        {
          gapMs: 360,
          onItemStart: (idx) => {
            setActiveSpokenText(ready[idx] ?? null);
          },
        },
      );
    },
    [],
  );

  const triggerScreenAudio = useCallback(
    (scr: PlayScreen | undefined, targetSectionIdx: number, _targetScreenIdx: number, force = false) => {
      if (!scr) return;
      setLastVoicedText(null);
      setNextReady(false);
      if (scr.kind !== 'game') setGamePromptText(null);

      if (isTeachScreen(scr)) {
        setAtomMood('normal');
        if (scr.kind === 'teach-lab-play') {
          // Laboratuvar ekranına yeniden girildiğinde bileşen 1. örnekten başladığı için
          // eski "Keşfedildi" durumunu sıfırla.
          setCompletedLabKeys((prev) => {
            if (!prev.has(scr.key)) return prev;
            const next = new Set(prev);
            next.delete(scr.key);
            return next;
          });
        }
        const lines = resolveScreenVoiceLines(scr, targetSectionIdx, voicedRef.current);
        if (lines.length) {
          speakQueue(lines, force, () => {
            if (scr.kind !== 'teach-lab-play') setNextReady(true);
          });
        }
      } else if (scr.kind === 'quick') {
        setAtomMood('think');
        if (scr.beat.quickCheck) speakLine(scr.beat.quickCheck.prompt, force);
      } else if (scr.kind === 'game') {
        setAtomMood('wow');
        if (scr.game.kind === 'kavram_avi' && !scr.game.rounds[0]?.definition) {
          setGamePromptText(scr.game.intro);
          speakLine(scr.game.intro, force);
        }
      } else if (scr.kind === 'check') {
        setAtomMood('think');
        speakLine(scr.question.question_text, force);
      } else if (scr.kind === 'done') {
        setAtomMood('celebrate');
        if (!force && soundOnRef.current) lessonSound().sfx('win');
        speakLine(
          targetSectionIdx === lesson.sections.length - 1
            ? (lesson.guide?.finish ?? GUIDE.finish)
            : GUIDE.v3SectionDone,
          force,
        );
      }
    },
    [
      lesson.guide?.finish,
      lesson.sections.length,
      resolveScreenVoiceLines,
      speakLine,
      speakQueue,
    ],
  );

  const handleFeedback = useCallback(
    (fb: MiniGameFeedback) => {
      setAtomMood(fb.mood);
      if (soundOnRef.current && fb.sfx) {
        lessonSound().sfx(fb.sfx, fb.linkStep ?? 0);
      }
      const voiceLine = fb.speechText !== undefined ? fb.speechText : fb.text;
      if (voiceLine) speakLine(voiceLine);
    },
    [speakLine],
  );

  const handleLabComplete = useCallback(
    (screenKey: string) => {
      setCompletedLabKeys((prev) => {
        if (prev.has(screenKey)) return prev;
        const next = new Set(prev);
        next.add(screenKey);
        return next;
      });
      setAtomMood('celebrate');
      if (soundOnRef.current) {
        lessonSound().sfx('ok');
      }
      speakLine(GUIDE.v3LabDone);
    },
    [speakLine],
  );

  const isActiveLabPlay = activeScreen?.kind === 'teach-lab-play';
  const isActiveLabDone =
    isActiveLabPlay && activeScreen ? completedLabKeys.has(activeScreen.key) : false;

  const handleActiveLabComplete = useCallback(
    (results?: V3FilterSandboxActivityResults) => {
      if (activeScreen?.kind === 'teach-lab-play') {
        if (results) {
          // İlerleme/analitik entegrasyon noktası:
          // Görev bazlı yıldız, deneme sayısı, ipucu ve süre metriklerini kalıcı saklamak için
          // `app/src/lib/interactiveLesson/progressV3.ts` içindeki `saveRemoteProgressV3` fonksiyonuna
          // (`user_interactive_lesson_progress` tablosuna JSONB alan olarak) buradan iletilebilir.
          console.log('[InteractiveLessonV3] Operatör etkinliği sonuçları:', {
            topicId: lesson.topicId,
            beatId: activeScreen.beat.id,
            results,
          });
        }
        handleLabComplete(activeScreen.key);
      }
    },
    [activeScreen, handleLabComplete, lesson.topicId],
  );

  const markSectionCompleted = useCallback(
    (idx: number) => {
      const sec = lesson.sections[idx];
      if (!sec) return;
      const now = new Date().toISOString();
      let shouldMarkTopicCompleted = false;

      setProgress((old) => {
        const completed = old.completedSections.includes(sec.sectionId)
          ? old.completedSections
          : [...old.completedSections, sec.sectionId];
        const nextSectionProgress = { ...old.sectionProgress };
        delete nextSectionProgress[String(sec.sectionId)];

        const allDone = completed.length === lesson.sections.length;
        const newlyFinishedRun = allDone && !old.currentRunCounted;
        if (newlyFinishedRun) {
          shouldMarkTopicCompleted = true;
          trackContentEvent('interactive_finish', lesson.topicId);
        }

        const next: SavedV3Progress = {
          ...old,
          completedSections: completed,
          sectionProgress: nextSectionProgress,
          lastSectionIdx: idx,
          completionCount: newlyFinishedRun ? old.completionCount + 1 : old.completionCount,
          currentRunCounted: newlyFinishedRun ? true : old.currentRunCounted,
          firstCompletedAt: newlyFinishedRun ? (old.firstCompletedAt ?? now) : old.firstCompletedAt,
          lastCompletedAt: newlyFinishedRun ? now : old.lastCompletedAt,
          updatedAt: now,
        };
        saveLocalProgressV3(lesson.topicId, next);
        void saveRemoteProgressV3(lesson.topicId, next, {
          markTopicCompleted: shouldMarkTopicCompleted,
        });
        return next;
      });
    },
    [lesson.sections, lesson.topicId],
  );

  const handleResetProgress = useCallback(() => {
    stopSpeech();
    autoVoiceRef.current = false;
    if (soundOnRef.current) lessonSound().sfx('tap');
    commitProgress((old) => resetRunProgressV3(old));
    setSectionIdx(0);
    setScreenIdx(0);
    setQuickWrongIdx(null);
    setSolvedCheckIds(new Set());
    setCompletedLabKeys(new Set());
    setLastGameResult(null);
    setZoomedModal(null);
    setAtomMood('normal');
    setMode('map');
  }, [commitProgress, stopSpeech]);

  const openSection = useCallback(
    (idx: number) => {
      const target = lesson.sections[idx];
      if (!target) return;
      stopSpeech();
      lessonSound().unlock();
      if (soundOnRef.current) {
        autoVoiceRef.current = true;
        lessonSound().sfx('unlock');
      }

      const targetScreens = buildSectionScreens(target, idx, lesson.topicTitle, isDirectFlow);
      const targetPlayable = Math.max(1, targetScreens.length - 1);
      const curProg = progressRef.current;
      const isAlreadyDone = curProg.completedSections.includes(target.sectionId);
      const savedStep = curProg.sectionProgress[String(target.sectionId)] ?? 0;
      const startIdx = !isAlreadyDone && savedStep > 0 ? Math.min(savedStep, targetPlayable - 1) : 0;

      setSectionIdx(idx);
      setNavDir('forward');
      setMode('play');
      setScreenIdx(startIdx);
      screenIdxRef.current = startIdx;
      setQuickWrongIdx(null);
      setLastGameResult(null);
      setZoomedModal(null);
      setShowLabHint(false);

      commitProgress((old) => ({
        ...old,
        lastSectionIdx: idx,
        updatedAt: new Date().toISOString(),
      }));

      triggerScreenAudio(targetScreens[startIdx], idx, startIdx);
    },
    [commitProgress, isDirectFlow, lesson.sections, lesson.topicTitle, stopSpeech, triggerScreenAudio],
  );

  const goToScreen = useCallback(
    (targetIdx: number, forceVoice = false) => {
      const clamped = Math.max(0, Math.min(targetIdx, screens.length - 1));
      const scr = screens[clamped];
      if (!scr) return;
      stopSpeech();
      lessonSound().unlock();
      setNavDir(clamped < screenIdxRef.current ? 'backward' : 'forward');
      setScreenIdx(clamped);
      screenIdxRef.current = clamped;
      setQuickWrongIdx(null);
      setZoomedModal(null);
      setShowLabHint(false);

      if (activeSection && scr.kind !== 'done') {
        const secKey = String(activeSection.sectionId);
        commitProgress((old) => ({
          ...old,
          lastSectionIdx: sectionIdx,
          sectionProgress: {
            ...old.sectionProgress,
            [secKey]: Math.max(clamped, old.sectionProgress[secKey] ?? 0),
          },
          updatedAt: new Date().toISOString(),
        }));
      }

      if (scr.kind === 'done') {
        markSectionCompleted(sectionIdx);
      } else if (soundOnRef.current) {
        lessonSound().sfx(scr.kind === 'game' ? 'unlock' : 'tap');
      }

      triggerScreenAudio(scr, sectionIdx, clamped, forceVoice);
    },
    [activeSection, commitProgress, markSectionCompleted, screens, sectionIdx, stopSpeech, triggerScreenAudio],
  );

  const handleQuickOption = (beat: V3TeachBeat, optIdx: number) => {
    if (!beat.quickCheck || solvedGateSet.has(beat.id)) return;
    lessonSound().unlock();
    if (optIdx === beat.quickCheck.answer) {
      setQuickWrongIdx(null);
      commitProgress((old) => {
        const gates = old.solvedGates.includes(beat.id) ? old.solvedGates : [...old.solvedGates, beat.id];
        return {
          ...old,
          solvedGates: gates,
          updatedAt: new Date().toISOString(),
        };
      });
      handleFeedback({
        mood: 'happy',
        text: beat.quickCheck.okFeedback,
        tone: 'ok',
        sfx: 'ok',
      });
    } else {
      setQuickWrongIdx(optIdx);
      handleFeedback({
        mood: 'oops',
        text: beat.quickCheck.retryFeedback,
        tone: 'oops',
        sfx: 'retry',
      });
    }
  };

  const handleGameComplete = useCallback(
    (result: MiniGameResult) => {
      setLastGameResult(result);
      goToScreen(screenIdx + 1);
    },
    [goToScreen, screenIdx],
  );

  const handleNext = () => {
    if (!activeScreen) return;
    if (activeScreen.kind === 'done') {
      if (sectionIdx + 1 < lesson.sections.length) openSection(sectionIdx + 1);
      else returnToMap();
      return;
    }
    goToScreen(screenIdx + 1);
  };

  const handleBack = () => {
    if (screenIdx > 0) goToScreen(screenIdx - 1);
    else returnToMap();
  };

  // Mobilde sistem Geri tuşu: önce açık bölüm içindeyse haritaya döner, büyütülmüş görsel varsa önce onu kapatır.
  useDismissOnBack(mode === 'play', returnToMap);
  useDismissOnBack(Boolean(zoomedModal) && mode === 'play', () => setZoomedModal(null));

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    const sound = lessonSound();
    sound.unlock();
    if (next) sound.startMusic();
    else sound.stopMusic();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void rootRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  };

  const activeScreenVoiceLines = useMemo(
    () => resolveScreenVoiceLines(activeScreen, sectionIdx, voiced),
    [activeScreen, resolveScreenVoiceLines, sectionIdx, voiced],
  );

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundOnRef.current = next;
    if (!next) {
      autoVoiceRef.current = false;
      stopSpeech();
    } else {
      lessonSound().unlock();
      autoVoiceRef.current = true;
      if (mode === 'play' && activeScreenVoiceLines.length > 0) {
        speakQueue(activeScreenVoiceLines, true);
      } else {
        lessonSound().sfx('tap');
      }
    }
  };

  const showBottomVoiceDock =
    activeScreenVoiceLines.length > 0 || Boolean(lastVoicedText) || voiceStatus !== 'idle';

  useEffect(() => {
    latestAudioTargetRef.current = {
      mode,
      activeScreen,
      sectionIdx,
      screenIdx,
      lastVoicedText,
      handleGameSpeak,
      triggerScreenAudio,
    };
  });

  const isNextDisabled =
    (activeScreen?.kind === 'quick' && !solvedGateSet.has(activeScreen.beat.id)) ||
    (activeScreen?.kind === 'check' && !solvedCheckIds.has(activeScreen.question.id));

  // Sıradaki ekranın ses dosyasını arka planda önceden indir: geçişte sıfır gecikme.
  useEffect(() => {
    if (mode !== 'play') return;
    const nextScr = screens[screenIdx + 1];
    if (!nextScr) return;
    const nextLines = resolveScreenVoiceLines(nextScr, sectionIdx, voiced);
    if (nextLines.length) {
      lessonSound().preload(nextLines.map((line) => voiceUrl(line, voiceProfileRef.current)));
    }
  }, [mode, resolveScreenVoiceLines, screenIdx, screens, sectionIdx, voiced]);

  // Masaüstü klavye kısayolları: ← Geri, → İleri, Boşluk Durdur/Başlat.
  useEffect(() => {
    if (mode !== 'play' || zoomedModal) return;
    const onPlayKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        if (activeScreen?.kind === 'game' || isNextDisabled) return;
        e.preventDefault();
        if (activeScreen?.kind === 'done') {
          if (sectionIdx + 1 < lesson.sections.length) openSection(sectionIdx + 1);
          else returnToMap();
        } else {
          goToScreen(screenIdx + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (screenIdx > 0) goToScreen(screenIdx - 1);
        else returnToMap();
      } else if (e.code === 'Space' && tag !== 'BUTTON') {
        if (!showBottomVoiceDock) return;
        e.preventDefault();
        if (voiceStatus === 'playing') {
          pauseSpeech();
        } else if (voiceStatus === 'paused') {
          resumeSpeech();
        } else if (activeScreen) {
          triggerScreenAudio(activeScreen, sectionIdx, screenIdx, true);
        } else if (lastVoicedText) {
          speakLine(lastVoicedText, true);
        }
      }
    };
    document.addEventListener('keydown', onPlayKey);
    return () => document.removeEventListener('keydown', onPlayKey);
  }, [
    activeScreen,
    goToScreen,
    isNextDisabled,
    lastVoicedText,
    lesson.sections.length,
    mode,
    openSection,
    pauseSpeech,
    resumeSpeech,
    returnToMap,
    screenIdx,
    sectionIdx,
    showBottomVoiceDock,
    speakLine,
    triggerScreenAudio,
    voiceStatus,
    zoomedModal,
  ]);

  const doneCount = progress.completedSections.length;
  const activePhaseLabel = getScreenPhaseLabel(activeScreen);
  const stepProgressPct =
    activeScreen?.kind === 'done'
      ? 100
      : Math.min(100, Math.max(10, Math.round(((screenIdx + 1) / playableCount) * 100)));

  const sectionImageUrl = activeSection?.imageUrl ?? null;
  const activeTeachScreen = isTeachScreen(activeScreen) ? activeScreen : null;
  const beatImageUrl = activeTeachScreen?.beat.imageUrl?.trim() || null;
  const heroStageImageUrl =
    activeTeachScreen?.kind === 'teach-scene' ||
    (activeTeachScreen?.kind === 'teach-lab-rule' && Boolean(activeTeachScreen.directRule))
      ? beatImageUrl || (!activeTeachScreen.beat.visual ? sectionImageUrl : null)
      : sectionImageUrl;
  const sectionImageAlt =
    activeTeachScreen?.beat.imageAlt ||
    activeSection?.imageAlt ||
    activeTeachScreen?.beat.title ||
    activeSection?.title ||
    '';
  const isSingleFocusSpeechScreen =
    activeTeachScreen?.kind === 'teach-intro' ||
    activeTeachScreen?.kind === 'teach-step' ||
    activeTeachScreen?.kind === 'teach-lab-rule';
  const isDirectTeachScreen =
    activeTeachScreen?.kind === 'teach-scene' ||
    (activeTeachScreen?.kind === 'teach-lab-play' && Boolean(activeTeachScreen.directLab));
  // Resimli v3.3 anlatım adımlarında (teach-scene) doğrudan 2 sütunlu bütünleşik resimli sahne açılır;
  // eski derslerde ise yalnızca bölüm açılışında ve 2 aşamalı laboratuvar kuralında görünür.
  const showSectionHeroImage =
    activeTeachScreen?.kind === 'teach-scene'
      ? Boolean(heroStageImageUrl)
      : !isDirectTeachScreen &&
        Boolean(sectionImageUrl) &&
        lesson.sceneId !== 'digestive-system' &&
        ((activeTeachScreen?.kind === 'teach-intro' && activeTeachScreen.beatIndex === 0) ||
          activeTeachScreen?.kind === 'teach-lab-rule');
  const showSectionImageChip =
    !isDirectTeachScreen &&
    Boolean(sectionImageUrl) &&
    lesson.sceneId !== 'digestive-system' &&
    !showSectionHeroImage;
  const activeStepConceptLabel =
    activeTeachScreen?.kind === 'teach-step'
      ? getVisualStepLabel(activeTeachScreen.beat.visual, activeTeachScreen.stepIdx)
      : null;

  // Görsel + metin kartında cümle geçişi sırasında zıplama olmaması için yoğunluk
  // aktif ses satırından değil, adımın sabit ana metninden hesaplanır.
  const heroPrimaryText = activeTeachScreen
    ? activeTeachScreen.kind === 'teach-intro'
      ? activeTeachScreen.text
      : activeTeachScreen.kind === 'teach-lab-rule' && activeTeachScreen.directRule
        ? activeTeachScreen.beat.narration?.trim() || activeTeachScreen.beat.fact
        : activeTeachScreen.beat.fact
    : '';
  const heroEffectiveLen =
    heroPrimaryText.trim().length + (activeTeachScreen?.kind === 'teach-lab-rule' ? 65 : 0);
  const heroTextDensity: 'short' | 'medium' | 'compact' | 'long' =
    heroEffectiveLen <= 140
      ? 'short'
      : heroEffectiveLen <= 255
        ? 'medium'
        : heroEffectiveLen <= 340
          ? 'compact'
          : 'long';

  // Tek sabit sahne: görsel maddeleri ile anlatım parçaları eşleşen konularda giriş → adımlar → özet
  // aynı sahnede akar (React key sabit → sayfa kayması yok). Bölüm açılış görseli olan giriş ayrı fazdır.
  const pairedLabels = activeTeachScreen && lesson.sceneId !== 'digestive-system'
    ? getPairedStageLabels(activeTeachScreen.beat)
    : null;
  const pairedMode: 'intro' | 'step' | 'summary' | null =
    pairedLabels && activeTeachScreen
      ? activeTeachScreen.kind === 'teach-intro' && !showSectionHeroImage
        ? 'intro'
        : activeTeachScreen.kind === 'teach-step'
          ? 'step'
          : activeTeachScreen.kind === 'teach-summary'
            ? 'summary'
            : null
      : null;
  const pairedSteps = pairedMode && activeTeachScreen ? v3BeatNarrationSteps(activeTeachScreen.beat) : [];
  const pairedIntroText = (() => {
    if (pairedMode !== 'intro' || activeTeachScreen?.kind !== 'teach-intro') return '';
    const norm = (t: string) => t.trim().toLocaleLowerCase('tr-TR').replace(/[.!?:…]+$/, '');
    return norm(activeTeachScreen.text) === norm(activeTeachScreen.beat.title) ? '' : activeTeachScreen.text;
  })();
  const stageKey =
    pairedMode && activeTeachScreen ? `paired-${activeTeachScreen.beat.id}` : (activeScreen?.key ?? 'empty');

  const beatStackRef = useRef<HTMLDivElement | null>(null);
  useAutoFitStageScale(
    beatStackRef,
    activeTeachScreen ? `${stageKey}-${activeScreen?.key ?? ''}` : 'idle',
    { minScale: 1.0, maxScaleDesktop: 1.65, maxScaleMobile: 1.2 },
  );

  const handleSelectPairedStage = useCallback(
    (idx: number) => {
      if (!activeTeachScreen) return;
      if (activeTeachScreen.kind === 'teach-intro') {
        const stepTotal = v3BeatNarrationSteps(activeTeachScreen.beat).length;
        if (idx >= 0 && idx < stepTotal) {
          goToScreen(screenIdx + 1 + idx, true);
        }
        return;
      }
      if (activeTeachScreen.kind === 'teach-step') {
        if (idx === activeTeachScreen.stepIdx) {
          triggerScreenAudio(activeTeachScreen, sectionIdx, screenIdx, true);
        } else if (idx >= 0 && idx < activeTeachScreen.stepTotal) {
          goToScreen(screenIdx - activeTeachScreen.stepIdx + idx, true);
        }
        return;
      }
      if (activeTeachScreen.kind === 'teach-summary') {
        const targetLine = v3BeatNarrationSteps(activeTeachScreen.beat)[idx];
        if (!targetLine) return;
        lessonSound().hush();
        setVoiceStatus('idle');
        setNextReady(false);
        setSummaryActiveStage(idx);
        if (voicedRef.current.has(voiceKey(targetLine))) speakLine(targetLine, true);
      }
    },
    [activeTeachScreen, goToScreen, screenIdx, sectionIdx, speakLine, triggerScreenAudio],
  );

  const handleBackToPairedSummary = useCallback(() => {
    lessonSound().hush();
    setVoiceStatus('idle');
    setSummaryActiveStage(null);
  }, []);

  return (
    <div
      ref={rootRef}
      className={s.gameShell}
      data-fullscreen={isFullscreen ? 'true' : 'false'}
      role="dialog"
      aria-modal="true"
      aria-label={`${lesson.topicTitle} — Etkileşimli Ders`}
    >
      {/* ==================== ÜST OYUN HUD ÇUBUĞU ==================== */}
      <header className={s.gameTopBar}>
        {mode === 'play' ? (
          <button
            type="button"
            onClick={() => {
              if (soundOnRef.current) lessonSound().sfx('tap');
              returnToMap();
            }}
            className={s.gameBrandBtn}
            title="Keşif Haritasına Dön"
          >
            <span className="w-8 shrink-0">
              <RobotGuide mood={atomMood} talking={talking} />
            </span>
            <span className={s.gameBrandTitle}>{lesson.topicTitle}</span>
          </button>
        ) : (
          <div className={s.gameBrandStatic}>
            <span className="w-8 shrink-0">
              <RobotGuide mood="happy" talking={talking} />
            </span>
            <span className={s.gameBrandTitle}>{lesson.topicTitle}</span>
          </div>
        )}

        <div className={s.gameTopRight}>
          {onOpenSimulation && (
            <button
              type="button"
              onClick={() => {
                if (soundOnRef.current) lessonSound().sfx('tap');
                onOpenSimulation();
              }}
              className={s.gameSimBtn}
              aria-label={simulationTitle ?? 'Simülasyon'}
              title={simulationTitle ?? 'Simülasyon'}
            >
              <MonitorPlay className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className={s.gameSimLabel}>{simulationTitle ?? 'Simülasyon'}</span>
            </button>
          )}

          {mode === 'play' && (
            <span
              className={s.gameProgressPill}
              title={`Bölüm ${sectionIdx + 1}/${lesson.sections.length} • ${activePhaseLabel}`}
            >
              <span className={s.gameProgressPart}>
                <span className={s.gameProgressLabel}>Bölüm</span>{' '}
                <strong>
                  {sectionIdx + 1}/{lesson.sections.length}
                </strong>
              </span>
              <span className={s.gameProgressSep} aria-hidden="true" />
              <span className={s.gameProgressStep}>
                <strong>{activePhaseLabel}</strong>
              </span>
            </span>
          )}

          <button
            type="button"
            onClick={toggleSound}
            className={`${s.gameIconBtn} ${s.gameIconAmber} ${s.hideOnMobile} ${!soundOn ? 'opacity-50' : ''}`}
            aria-label="Ses aç/kapat"
            title="Ses aç/kapat"
          >
            {soundOn ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={toggleMusic}
            className={`${s.gameIconBtn} ${s.gameIconSky} ${s.hideOnMobile} ${!musicOn ? 'opacity-55' : ''}`}
            aria-label="Müzik aç/kapat"
            title="Müzik aç/kapat"
          >
            <Music className="h-4 w-4" aria-hidden="true" />
          </button>

          {mode === 'play' && (
            <button
              type="button"
              onClick={() => {
                if (soundOnRef.current) lessonSound().sfx('tap');
                returnToMap();
              }}
              className={`${s.gameIconBtn} ${s.gameIconBlue} ${s.hideOnMobile}`}
              aria-label="Keşif Haritasına dön"
              title="Keşif Haritasına dön"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className={`${s.gameIconBtn} ${s.gameIconGreen} ${s.hideOnMobile}`}
            aria-label="Tam ekran"
            title="Tam ekran"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
          </button>

          <div ref={mobileMenuRef} className={s.mobileMenuWrap}>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`${s.gameIconBtn} ${mobileMenuOpen ? s.gameIconBlue : ''}`}
              aria-label="Ses ve diğer seçenekler"
              aria-expanded={mobileMenuOpen}
              title="Seçenekler"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
            {mobileMenuOpen && (
              <div className={s.mobileMenuPopover} role="menu" aria-label="Ders seçenekleri">
                <button
                  type="button"
                  role="menuitem"
                  onClick={toggleSound}
                  className={s.mobileMenuItem}
                >
                  {soundOn ? <Volume2 className="h-4 w-4 text-amber-300" aria-hidden="true" /> : <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />}
                  <span>Ses Anlatımı</span>
                  <span className={s.mobileMenuState} data-on={soundOn ? 'true' : 'false'}>
                    {soundOn ? 'Açık' : 'Kapalı'}
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={toggleMusic}
                  className={s.mobileMenuItem}
                >
                  <Music className={`h-4 w-4 ${musicOn ? 'text-sky-300' : 'text-slate-400'}`} aria-hidden="true" />
                  <span>Arka Plan Müziği</span>
                  <span className={s.mobileMenuState} data-on={musicOn ? 'true' : 'false'}>
                    {musicOn ? 'Açık' : 'Kapalı'}
                  </span>
                </button>
                {mode === 'play' && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (soundOnRef.current) lessonSound().sfx('tap');
                      returnToMap();
                    }}
                    className={s.mobileMenuItem}
                  >
                    <Home className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    <span>Keşif Haritası</span>
                  </button>
                )}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    toggleFullscreen();
                  }}
                  className={s.mobileMenuItem}
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4 text-emerald-300" aria-hidden="true" /> : <Maximize2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />}
                  <span>{isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran'}</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`${s.gameIconBtn} ${s.gameIconRose}`}
            aria-label="Kapat"
            title="Kapat"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ==================== ANA KEŞİF HARİTASI veya SENKRON OYUN SAHNESİ ==================== */}
      {mode === 'map' ? (
        <WorldMapView
          lesson={lesson}
          currentSectionIdx={sectionIdx}
          completedSections={progress.completedSections}
          sectionProgress={progress.sectionProgress}
          sectionTotals={sectionTotals}
          completionCount={progress.completionCount}
          hasActiveProgress={hasAnyActiveProgressV3(progress)}
          onSelectSection={openSection}
          onResetProgress={handleResetProgress}
        />
      ) : (
        <div className={s.gamePlayRoot}>
          <div className={s.playProgressRail} aria-hidden="true">
            <div className={s.playProgressFill} style={{ width: `${stepProgressPct}%` }} />
          </div>

          <div className={s.gamePlayStage}>
            <div className={s.worldClouds} aria-hidden="true">
              <div className={s.worldCloud} style={{ left: '8%', top: 36 }} />
              <div className={s.worldCloud} style={{ left: '34%', top: 20 }} />
              <div className={s.worldCloud} style={{ left: '72%', top: 54 }} />
            </div>

            {/* Masaüstü Sol Üst: Sabit Atom Rehberi */}
            {activeTeachScreen && (
              <div className={s.stageAtomAnchor} data-talking={talking ? 'true' : 'false'} aria-hidden="true">
                <RobotGuide
                  mood={activeTeachScreen.kind === 'teach-lab-play' && isActiveLabDone ? 'celebrate' : atomMood}
                  talking={talking}
                />
              </div>
            )}

            {/* Masaüstü Sağ Üst: Sabit Bölüm Görseli Önizleme Kartı */}
            {activeTeachScreen && showSectionImageChip && sectionImageUrl && (
              <button
                type="button"
                onClick={() => setZoomedModal('section-image')}
                className={s.stageImagePreviewBtn}
                title="Bölüm görselini büyüt"
                aria-label={`${activeSection.title} bölüm görselini büyüt`}
              >
                <span className={s.stageImagePreviewThumbWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sectionImageUrl} alt="" className={s.stageImagePreviewImg} />
                  <span className={s.stageImagePreviewLens} aria-hidden="true">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </span>
                <span className={s.stageImagePreviewLabel}>Bölüm Görseli</span>
              </button>
            )}

            <div
              key={stageKey}
              className={`${s.gamePlayInner} ${navDir === 'backward' ? s.slideEnterBack : s.slideEnterForward}`}
            >
              {/* 1) ANLATIM EKRANI (Sesli ve sessiz herkes için birebir aynı deterministik adımlar) */}
              {activeTeachScreen && (
                <div
                  ref={beatStackRef}
                  className={s.gameBeatStack}
                  data-accent={activeSection.accent}
                >
                  <div className={s.gameBeatHeader}>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <span className={s.gameKickerPill}>
                        <span className={s.gameKickerDot} aria-hidden="true" />
                        <span>
                          {activeSection.tabLabel} • {activeTeachScreen.beat.kicker}
                        </span>
                      </span>
                      {showSectionImageChip && sectionImageUrl && (
                        <button
                          type="button"
                          onClick={() => setZoomedModal('section-image')}
                          className={`${s.sectionImageChip} lg:hidden`}
                          title="Bölüm görselini büyüt"
                          aria-label={`${activeSection.title} bölüm görselini büyüt`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={sectionImageUrl}
                            alt=""
                            className={s.sectionImageChipThumb}
                          />
                          <span>Bölüm Görseli</span>
                          <ZoomIn className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <h2 className={s.gameBeatHeading}>{activeTeachScreen.beat.title}</h2>
                  </div>

                  {showSectionHeroImage && heroStageImageUrl ? (
                    <div
                      className={s.sectionHeroStageCard}
                      data-talking={talking ? 'true' : 'false'}
                      data-text-density={heroTextDensity}
                      data-mode={
                        activeTeachScreen.kind === 'teach-intro' || activeTeachScreen.kind === 'teach-scene'
                          ? 'caption'
                          : 'summary'
                      }
                    >
                      <div
                        className={s.sectionHeroMedia}
                        role="button"
                        tabIndex={0}
                        onClick={() => setZoomedModal('section-image')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setZoomedModal('section-image');
                          }
                        }}
                        title="Görseli büyütmek için tıkla"
                        aria-label={`${activeTeachScreen.beat.title} görselini büyüt`}
                      >
                        <span className={s.heroZoomPill} aria-hidden="true">
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>Büyüt</span>
                        </span>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={heroStageImageUrl}
                          alt={sectionImageAlt}
                          className={s.sectionHeroImg}
                        />
                      </div>

                      <div className={s.sectionHeroContent}>
                        {activeTeachScreen.kind === 'teach-lab-rule' && (
                          <div className={s.sectionHeroMetaRow}>
                            <span className={s.teachSummaryBadge}>
                              <Lightbulb className="h-3 w-3 shrink-0 text-amber-600" aria-hidden="true" />
                              <span>Aklında Kalsın</span>
                            </span>
                          </div>
                        )}

                        {activeTeachScreen.kind === 'teach-intro' ? (
                          <p className={`${s.sectionHeroText} ${s.teachCaptionText}`}>
                            <MathText text={activeTeachScreen.text} />
                          </p>
                        ) : activeTeachScreen.kind === 'teach-scene' ||
                          (activeTeachScreen.kind === 'teach-lab-rule' && activeTeachScreen.directRule) ? (
                          (() => {
                            const spoken = activeSpokenText?.trim() || '';
                            const shownText =
                              spoken || activeTeachScreen.beat.narration?.trim() || activeTeachScreen.beat.fact;
                            return (
                              <p className={`${s.sectionHeroText} flex items-start gap-2.5`}>
                                {talking && (
                                  <span
                                    className={`${s.teachCaptionDot} mt-2.5 shrink-0`}
                                    data-talking="true"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{renderFactText(shownText)}</span>
                              </p>
                            );
                          })()
                        ) : (
                          <p className={s.sectionHeroText}>{renderFactText(activeTeachScreen.beat.fact)}</p>
                        )}

                        {activeTeachScreen.kind === 'teach-lab-rule' && (
                          <div className={s.sectionHeroActions}>
                            <button
                              type="button"
                              onClick={() => goToScreen(screenIdx + 1)}
                              className={`${s.arcadeBtnGreen} ${s.stageRevealItem}`}
                            >
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                              <span>{activeTeachScreen.directRule ? 'Şimdi Deneyelim' : 'Şimdi Örneklere Bakalım'}</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : pairedMode && pairedLabels ? (
                    <>
                      <StepFocusStage
                        labels={pairedLabels}
                        stepTexts={pairedSteps}
                        mode={pairedMode}
                        activeIdx={activeTeachScreen.kind === 'teach-step' ? activeTeachScreen.stepIdx : -1}
                        summaryFocusIdx={pairedMode === 'summary' ? summaryActiveStage : null}
                        introText={pairedIntroText}
                        summaryNode={renderFactText(activeTeachScreen.beat.fact)}
                        talking={talking}
                        onSelect={handleSelectPairedStage}
                        onBackToSummary={handleBackToPairedSummary}
                      />
                    </>
                  ) : (
                    <>
                      {/* Okunan metin HER ZAMAN üstte, görsel sahne altında.
                          Uygulama (teach-lab-play) ekranlarında görev zaten lab'ın içinde tek odakta yazıldığı için
                          üstte ikinci bir kutuyla aynı görevi tekrarlamıyoruz (Mayer Tekrar İlkesi). */}
                      {activeTeachScreen.kind !== 'teach-lab-play' && (
                        <div
                          className={`${s.teachBottomSummary} ${isSingleFocusSpeechScreen ? s.teachSpeechSpotlight : ''}`}
                          data-talking={talking ? 'true' : 'false'}
                          data-mode={
                            activeTeachScreen.kind === 'teach-intro' ||
                            activeTeachScreen.kind === 'teach-step' ||
                            activeTeachScreen.kind === 'teach-legacy' ||
                            activeTeachScreen.kind === 'teach-scene'
                              ? 'caption'
                              : 'summary'
                          }
                          data-discovered="false"
                        >
                          {!isSingleFocusSpeechScreen && (
                            <div className={`${s.teachBottomAvatar} lg:hidden`}>
                              <RobotGuide mood={atomMood} talking={talking} />
                            </div>
                          )}
                          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                            {activeTeachScreen.kind === 'teach-intro' ||
                            activeTeachScreen.kind === 'teach-step' ||
                            activeTeachScreen.kind === 'teach-legacy' ? (
                              <>
                                {(activeStepConceptLabel || activeTeachScreen.kind === 'teach-step') && (
                                  <div className="flex flex-wrap items-center gap-2">
                                    {activeStepConceptLabel && (
                                      <span className={s.teachConceptPill}>
                                        {talking && (
                                          <span
                                            className={s.teachCaptionDot}
                                            data-talking="true"
                                            aria-hidden="true"
                                          />
                                        )}
                                        <span>{activeStepConceptLabel}</span>
                                      </span>
                                    )}
                                    {activeTeachScreen.kind === 'teach-step' && (
                                      <span className={s.teachStepCount}>
                                        {activeTeachScreen.stepIdx + 1} / {activeTeachScreen.stepTotal}
                                      </span>
                                    )}
                                  </div>
                                )}
                                <p className={`${s.teachBottomText} ${s.teachCaptionText}`}>
                                  <MathText text={activeTeachScreen.text} />
                                </p>
                              </>
                            ) : activeTeachScreen.kind === 'teach-scene' ||
                              (activeTeachScreen.kind === 'teach-lab-rule' && activeTeachScreen.directRule) ? (
                              (() => {
                                const norm = (t: string) =>
                                  t.trim().toLocaleLowerCase('tr-TR').replace(/[.!?:…]+$/, '');
                                const spoken = activeSpokenText?.trim() || '';
                                const isJustTitle =
                                  Boolean(spoken) && norm(spoken) === norm(activeTeachScreen.beat.title);
                                const shownText =
                                  spoken && !isJustTitle
                                    ? spoken
                                    : activeTeachScreen.beat.narration?.trim() ||
                                      activeTeachScreen.beat.fact;
                                return (
                                  <p className={`${s.teachBottomText} ${s.teachCaptionText} flex items-start gap-2`}>
                                    {talking && (
                                      <span
                                        className={`${s.teachCaptionDot} mt-2 shrink-0`}
                                        data-talking="true"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>
                                      <MathText text={shownText} />
                                    </span>
                                  </p>
                                );
                              })()
                            ) : (
                              <>
                                <span className={`${s.teachSummaryBadge} self-start`}>
                                  <Lightbulb className="h-3 w-3 shrink-0 text-amber-600" aria-hidden="true" />
                                  <span>Aklında Kalsın</span>
                                </span>
                                <p className={s.teachBottomText}>{renderFactText(activeTeachScreen.beat.fact)}</p>
                              </>
                            )}
                          </div>
                        </div>
                      )}

                      {!isSingleFocusSpeechScreen &&
                        (lesson.sceneId === 'digestive-system' && activeTeachScreen.beat.focus ? (
                          <div
                            className={`${s.gameVisualFrame} ${s.gameVisualClickable}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => setZoomedModal('visual')}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setZoomedModal('visual');
                              }
                            }}
                            title="Görseli büyütmek için tıkla"
                            aria-label={`${activeTeachScreen.beat.title} görselini büyüt`}
                          >
                            <span className={s.visualZoomHint} aria-hidden="true">
                              <ZoomIn className="h-4 w-4" />
                              <span>Büyüt</span>
                            </span>
                            <DigestiveScene focus={activeTeachScreen.beat.focus} />
                          </div>
                        ) : (
                          <div
                            className={s.gameVisualFrame}
                            data-discovered={isActiveLabDone ? 'true' : 'false'}
                            data-lab={activeTeachScreen.kind === 'teach-lab-play' ? 'true' : 'false'}
                          >
                            <GenericVisualScene
                              visual={activeTeachScreen.beat.visual}
                              title={activeTeachScreen.beat.title}
                              accent={activeSection.accent}
                              soundOn={soundOn}
                              onLabComplete={
                                activeTeachScreen.kind === 'teach-lab-play' ? handleActiveLabComplete : undefined
                              }
                              activeStage={null}
                              revealedCount={undefined}
                            />
                          </div>
                        ))}

                      {activeTeachScreen.kind === 'teach-lab-play' && !isActiveLabDone && activeTeachScreen.beat.fact.trim() && (
                        <div className="flex w-full max-w-[var(--stage-max)] flex-col items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const next = !showLabHint;
                              setShowLabHint(next);
                              if (next) {
                                lessonSound().unlock();
                                speakLine(activeTeachScreen.beat.fact, true);
                              }
                            }}
                            className={s.labHintToggleBtn}
                            aria-expanded={showLabHint}
                          >
                            <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                            <span>{showLabHint ? 'Kuralı Gizle' : 'Kuralı Hatırla'}</span>
                          </button>
                          {showLabHint && (
                            <div className={s.labHintBanner}>
                              {renderFactText(activeTeachScreen.beat.fact)}
                            </div>
                          )}
                        </div>
                      )}

                      {activeTeachScreen.kind === 'teach-lab-rule' && (
                        <div className="flex justify-center pt-1">
                          <button
                            type="button"
                            onClick={() => goToScreen(screenIdx + 1)}
                            className={s.arcadeBtnGreen}
                          >
                            <Sparkles className="h-4 w-4" aria-hidden="true" />
                            <span>{activeTeachScreen.directRule ? 'Şimdi Deneyelim' : 'Şimdi Örneklere Bakalım'}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* 2) AYRI HIZLI SORU EKRANI */}
              {activeScreen?.kind === 'quick' && activeScreen.beat.quickCheck && (
                <AutoFitQuestionWrap
                  fitKey={`${activeScreen.beat.id}-${solvedGateSet.has(activeScreen.beat.id) ? 1 : 0}-${quickWrongIdx ?? 'none'}`}
                >
                  <div className={s.mentorCard}>
                    <div className={s.mentorAvatarDock}>
                      <RobotGuide
                        mood={
                          solvedGateSet.has(activeScreen.beat.id)
                            ? 'celebrate'
                            : quickWrongIdx !== null
                              ? 'oops'
                              : 'think'
                        }
                      />
                    </div>
                    <div className={s.mentorBody}>
                      <div className={s.mentorTopRow}>
                        <span className={s.mentorKickerBadge}>
                          Hızlı Kontrol • {activeScreen.beat.title}
                        </span>
                      </div>
                      <div className={s.gameQuestionText}>
                        <MathText text={activeScreen.beat.quickCheck.prompt} />
                      </div>
                    </div>
                  </div>

                  <div className={s.gameChoiceGrid}>
                    {activeScreen.beat.quickCheck.options.map((opt, idx) => {
                      const isOpen = solvedGateSet.has(activeScreen.beat.id);
                      const isOk = isOpen && idx === activeScreen.beat.quickCheck!.answer;
                      const isBad = !isOpen && quickWrongIdx === idx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isOpen}
                          onClick={() => handleQuickOption(activeScreen.beat, idx)}
                          className={`${s.gameChoiceCard} ${
                            isOk ? s.gameChoiceOk : isBad ? s.gameChoiceBad : ''
                          }`}
                        >
                          <span className={s.gameChoiceBadge}>{idx === 0 ? 'A' : 'B'}</span>
                          <span className={s.gameChoiceText}>
                            <MathText text={opt} />
                          </span>
                          {isOk && (
                            <span
                              className="ml-auto inline-flex shrink-0 items-center gap-1 font-extrabold text-emerald-700"
                              style={{ fontSize: 'var(--fs-sm)' }}
                            >
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Harika!
                            </span>
                          )}
                          {isBad && (
                            <span
                              className="ml-auto inline-flex shrink-0 items-center gap-1 font-extrabold text-rose-700"
                              style={{ fontSize: 'var(--fs-sm)' }}
                            >
                              <XCircle className="h-4 w-4" aria-hidden="true" /> Tekrar dene
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {!solvedGateSet.has(activeScreen.beat.id) && quickWrongIdx !== null && (
                    <div className={s.gameRetryPanel}>
                      <Lightbulb className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                      <span>
                        <MathText text={activeScreen.beat.quickCheck.retryFeedback} />
                      </span>
                    </div>
                  )}

                  {solvedGateSet.has(activeScreen.beat.id) && (
                    <div className={s.gameSuccessPanel}>
                      <div className="flex items-center justify-center gap-1.5 font-black text-emerald-900">
                        <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                        Doğru bildin!
                        <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                      </div>
                      <p className="m-0 font-semibold text-emerald-950">
                        <MathText text={activeScreen.beat.quickCheck.okFeedback} />
                      </p>
                    </div>
                  )}
                </AutoFitQuestionWrap>
              )}

              {/* 3) YALNIZCA KAVRAM AVI OYUN EKRANI */}
              {activeScreen?.kind === 'game' && (
                <div className={s.gameCardCenter}>
                  <MiniGameHost
                    key={activeScreen.key}
                    config={activeScreen.game}
                    onProgress={() => {}}
                    onFeedback={handleFeedback}
                    onComplete={handleGameComplete}
                    onSpeak={handleGameSpeak}
                  />
                </div>
              )}

              {/* 4) YALNIZCA 1 HAVUZ SORUSU EKRANI */}
              {activeScreen?.kind === 'check' && (
                <PoolCheckStage
                  key={activeScreen.key}
                  question={activeScreen.question}
                  index={activeScreen.checkIndex}
                  total={activeScreen.checkTotal}
                  onFeedback={handleFeedback}
                  onSolved={() =>
                    setSolvedCheckIds((prev) => new Set(prev).add(activeScreen.question.id))
                  }
                />
              )}

              {/* 5) BÖLÜM TAMAMLANDI EKRANI */}
              {activeScreen?.kind === 'done' && (
                <div className={s.gameCompleteBox}>
                  <div className="w-20">
                    <RobotGuide mood="celebrate" upgraded={sectionIdx === lesson.sections.length - 1} />
                  </div>
                  <div className="flex items-center gap-2 text-emerald-700">
                    <Award className="h-6 w-6" aria-hidden="true" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      Bölüm {sectionIdx + 1} Tamamlandı
                    </span>
                  </div>
                  <h2 className="m-0 text-2xl font-black text-slate-900">{activeSection.title}</h2>
                  <p className="m-0 max-w-md text-sm font-semibold leading-relaxed text-slate-600">
                    {sectionIdx === lesson.sections.length - 1
                      ? lesson.guide?.finish ?? GUIDE.finish
                      : 'Harika iş çıkardın! Sıradaki bölüme geçebilir veya Keşif Haritasına dönebilirsin.'}
                  </p>
                  {activeSection.beats.length > 0 && (
                    <div className={s.doneRecapBox}>
                      <span className={s.doneRecapTitle}>Bu Bölümde Öğrendiklerin</span>
                      <ul className={s.doneRecapList}>
                        {activeSection.beats.map((b) => (
                          <li key={b.id} className={s.doneRecapItem}>
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                            <span>{b.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {lastGameResult && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-900">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Kavram Avı: {lastGameResult.score}/{lastGameResult.total} kavram bulundu
                    </span>
                  )}
                  {progress.completionCount > 0 && doneCount === lesson.sections.length && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
                      <Trophy className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                      {progress.completionCount === 1
                        ? 'Tebrikler! Bu dersi ilk kez tamamladın.'
                        : `Harika! Bu dersi ${progress.completionCount} kez tamamladın.`}
                    </span>
                  )}
                  <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={returnToMap}
                      className={s.arcadeBtnLight}
                    >
                      <Home className="h-4 w-4" aria-hidden="true" />
                      Keşif Haritası
                    </button>
                    {sectionIdx + 1 < lesson.sections.length && (
                      <button
                        type="button"
                        onClick={() => openSection(sectionIdx + 1)}
                        className={s.arcadeBtnGreen}
                      >
                        Sıradaki Bölüm: {lesson.sections[sectionIdx + 1].tabLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ALT OYUN NAVİGASYON & SABİT SES KONTROL ÇUBUĞU */}
          <footer className={s.gameBottomBar}>
            <button type="button" onClick={handleBack} className={s.arcadeBtnBlue}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{screenIdx === 0 ? 'Harita' : 'Geri'}</span>
            </button>

            <div className={s.bottomCenterGroup}>
              {showBottomVoiceDock ? (
                <VoiceControls
                  status={voiceStatus}
                  onPause={pauseSpeech}
                  onResume={resumeSpeech}
                  rate={voiceRate}
                  onCycleRate={cycleVoiceRate}
                  onReplay={() => {
                    if (activeScreen) {
                      triggerScreenAudio(activeScreen, sectionIdx, screenIdx, true);
                    } else if (lastVoicedText) {
                      speakLine(lastVoicedText, true);
                    }
                  }}
                  replayLabel="Başla"
                />
              ) : (
                <span className={s.bottomStepIndicator}>{activePhaseLabel}</span>
              )}
            </div>

            {activeScreen?.kind === 'game' ? (
              <span aria-hidden="true" className="w-[84px] shrink-0 sm:w-[104px]" />
            ) : (
              <button
                type="button"
                disabled={isNextDisabled}
                onClick={handleNext}
                className={s.arcadeBtnGreen}
                data-ready={nextReady && !isNextDisabled ? 'true' : 'false'}
              >
                <span>
                  {activeScreen?.kind === 'done'
                    ? sectionIdx + 1 < lesson.sections.length
                      ? 'Sonraki'
                      : 'Harita'
                    : 'İleri'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </footer>
        </div>
      )}

      {/* ==================== GÖRSEL BÜYÜTME (LIGHTBOX) MODALI ==================== */}
      {zoomedModal && mode === 'play' && activeTeachScreen && (
        <div
          className={s.visualLightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomedModal === 'section-image' && !beatImageUrl ? activeSection.title : activeTeachScreen.beat.title} — Büyütülmüş Görsel`}
          onClick={() => setZoomedModal(null)}
        >
          <div className={s.visualLightboxCard} onClick={(e) => e.stopPropagation()}>
            <div className={s.visualLightboxHeader}>
              <h3 className={s.visualLightboxTitle}>
                {zoomedModal === 'section-image' && !beatImageUrl ? activeSection.title : activeTeachScreen.beat.title}
              </h3>
              <button
                type="button"
                onClick={() => setZoomedModal(null)}
                className={s.visualLightboxClose}
                aria-label="Büyütülmüş görseli kapat"
                title="Kapat (Esc)"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div
              className={s.visualLightboxBody}
              onClick={() => setZoomedModal(null)}
              title="Kapatmak için tıkla"
            >
              {zoomedModal === 'section-image' && (beatImageUrl || activeSection?.imageUrl) ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={(beatImageUrl || activeSection?.imageUrl)!}
                  alt={sectionImageAlt}
                  className={s.lightboxSectionImg}
                />
              ) : lesson.sceneId === 'digestive-system' && activeTeachScreen.beat.focus ? (
                <DigestiveScene focus={activeTeachScreen.beat.focus} />
              ) : (
                <GenericVisualScene
                  visual={activeTeachScreen.beat.visual}
                  title={activeTeachScreen.beat.title}
                  accent={activeSection.accent}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
