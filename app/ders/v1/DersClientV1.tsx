'use client';

// Konu okuma sayfası v1 (2026-10-19 — tek konu sayfası tasarımı; eski v1/v2/v6 kodları silindi,
// gerekirse git geçmişinde). Dijital tasarım: hero (açık temada açık, koyu temada koyu), solda sabit
// Çalışma Paneli (okuma ilerlemesi + öğrenme yolu + bölümler), sağda sabit "Konu araçları" kartı
// (geniş ekran; dar ekranda hero altındaki araç çubuğu). Konu değişimi gerçek sayfa geçişiyle (her
// konu ISR ile önbellekli ayrı bir sayfa).

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import { createPortal } from 'react-dom';
import Link from "@/app/src/components/AppLink";
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  v1DisplayFont as displayFont,
  v1BodyFont as bodyFont,
  v1MonoFont as monoFont,
} from '@/app/src/lib/appFonts';
import { usesNewCurriculum } from '@/app/src/lib/curriculumModel';
import { formatSchoolTypesBadge } from '@/app/src/lib/highSchoolType';
import {
  ArrowUp,
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Gamepad2,
  Headphones,
  Library,
  ListChecks,
  ListTree,
  MessageCircle,
  MonitorPlay,
  Play,
  Presentation,
  Share2,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import SectionContent from '../SectionContent';
import RecapCardView from './RecapCardView';
import { LessonSelectionSaver } from './LessonSelectionSaver';
import { ContentFeedbackBar } from '@/app/src/components/ContentFeedbackBar';
import { fetchMySavedRefs, saveStudyItem } from '@/app/src/lib/savedStudyItems';
import { useTopicTest, TopicTestConflictModal, TopicTestErrorModal } from '../DersClientCards';
import { buildSectionSlugs, buildSectionImageAlt, buildTopicHref, buildTopicImageAlt, type Content, type GradeLesson, type GradeOption, type Outcome, type TopicSection, type Unit } from '../dersHelpers';
import { formatWeekDateRangeLabel, getActiveCurriculumWeek, type CurriculumBreak } from '@/app/src/lib/routeParsing';
import AdminTopicToolsHost, { preloadAdminTopicTools, ADMIN_TOOLS_MENU, SECTION_ADMIN_TOOLS_MENU, type AdminToolRequest } from '../AdminTopicToolsHost';
const SlidePlayer = dynamic(() => import('@/app/src/components/SlidePlayer'));
import type { SlideDeck } from '@/app/src/lib/topicSlideDeck';
import { resolveTopicSimulation } from '@/app/src/lib/topicSimulations';
import { findTopicSectionShortVideo, findTopicVideoPreview, type TopicVideoPreviewMeta } from '@/app/src/video-preview/topicVideoRegistry';
const TopicVideoInlinePlayer = dynamic(
  () => import('@/app/src/video-preview/components/TopicVideoInlinePlayer')
);
const TopicVideoPreviewModal = dynamic(() => import('@/app/src/video-preview/components/TopicVideoPreviewModal'), { ssr: false });
import { findTopicSlidePreview } from '@/app/src/slide-preview/topicSlideRegistry';
const CustomSlideDeckPlayer = dynamic(() => import('@/app/src/slide-preview/components/CustomSlideDeckPlayer'), { ssr: false });
const UnitDiscussion = dynamic(() => import('@/app/src/components/UnitDiscussion'));
const QuizWithAsk = dynamic(() => import('@/app/src/components/QuizWithAsk'), { ssr: false });
import { useAuth } from '@/app/src/context/AuthContext';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import { useIsAdmin, useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { outcomeLetterAt } from '@/app/src/lib/outcomeCodes';
import { buildSoruBankasiTopicPath, buildSoruBankasiUnitPath } from '@/app/src/lib/soruBankasiPaths';
const TopicSwitcher = dynamic(() => import('./TopicSwitcher'), { ssr: false });
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import type { TopicYaziliMeta } from '@/app/src/lib/yazili/publicData';
import s from './DersClientV1.module.css';
import VideoPromptCopyButton from './NewVideoPromptButton';
import { findNewVideoEntryByTopicRoute } from '@/app/src/videos/registry';
const PublishedNewVideoInline = dynamic(
  () => import('@/app/src/video-core/PublishedNewVideoInline'),
  { ssr: false },
);

// Konu sayfasının sunucudan aldığı veri (bkz. app/[gradeSlug]/[lessonSlug]/[unitSlug]/[topicSlug]/page.tsx).
export interface StudioVideoSummary {
  id: string;
  title: string;
  durationSec?: number;
}

export interface DersClientProps {
  initialData: {
    gradeName: string;
    lessonName: string;
    unitName: string;
    outcomes: Outcome[];
    contents: Content[];
    units?: Unit[];
    // Konu değiştir penceresi için: o sınıftaki tüm aktif dersler ve yayındaki tüm sınıflar.
    gradeLessons?: GradeLesson[];
    allGrades?: GradeOption[];
    totalWeeks: number;
    termStartDate?: string | null;
    termEndDate?: string | null;
    breaks?: CurriculumBreak[];
    gradeSlug: string | null;
    lessonSlug: string | null;
    unitSlug: string | null;
    topicTitle: string | null;
    topicSlug: string | null;
  };
  gradeId: string;
  lessonId: string;
  week: number;
  currentWeek?: number | null;
  topicYaziliMeta?: TopicYaziliMeta;
  studioVideos?: StudioVideoSummary[];
}

const NarrationPlayer = dynamic(() => import('@/app/src/components/narration/NarrationPlayer'), { ssr: false });
const InteractiveLessonPlayer = dynamic(() => import('@/app/src/components/interactive/InteractiveLessonPlayer'), { ssr: false });
const VideoInteractiveLessonPlayer = dynamic(
  async () => {
    const [{ default: Player }, { BASIT_OLAYLAR_V2_STEPS }] = await Promise.all([
      import('@/app/src/components/interactive/v2-video/VideoInteractiveLessonPlayer'),
      import('@/app/src/components/interactive/v2-video/basitOlaylarV2Data'),
    ]);
    return function VideoInteractiveLessonPlayerWithSteps(
      props: Omit<ComponentProps<typeof Player>, 'steps'>,
    ) {
      return <Player {...props} steps={BASIT_OLAYLAR_V2_STEPS} />;
    };
  },
  { ssr: false },
);
const GuestTopicTest = dynamic(() => import('@/app/src/components/questionPlayer/GuestTopicTest'), { ssr: false });
const SimulationModal = dynamic(() => import('@/app/src/components/SimulationModal'), { ssr: false });
const TopicYaziliModal = dynamic(() => import('./TopicYaziliModal'), { ssr: false });


const NO_SECTIONS: NonNullable<Content['sections']> = [];

// Sayfanın okuma blokları — içindekilerde hangisinde olunduğunu vurgulamak için.
type StepId = 'video' | 'kavramlar' | 'bolumler' | 'ozet';

type OutcomeGroup = {
  key: string;
  learningOutcome: NonNullable<Outcome['learningOutcome']> | null;
  items: { key: string; letter: string; description: string; schoolBadge: string | null; weekRanges: NonNullable<Outcome['weekRanges']> }[];
};

// Kazanımlar öğrenme çıktısına göre gruplanır, MEB'in kendi harfiyle gösterilir.
function groupOutcomes(outcomes: Outcome[]): OutcomeGroup[] {
  const groups: OutcomeGroup[] = [];
  for (const o of outcomes) {
    const lo = o.learningOutcome ?? null;
    const loId = o.learningOutcomeId ?? lo?.id ?? null;
    const key = loId != null ? `lo-${loId}` : 'none';
    let group = groups.find((g) => g.key === key);
    if (!group) {
      group = { key, learningOutcome: lo, items: [] };
      groups.push(group);
    }
    const code = o.code?.trim();
    const letter = code && code.length <= 3 ? code : outcomeLetterAt(group.items.length);
    group.items.push({
      key: String(o.id ?? `${key}-${group.items.length}`),
      letter,
      description: o.description,
      schoolBadge: formatSchoolTypesBadge(o.schoolTypes),
      weekRanges: o.weekRanges ?? [],
    });
  }
  return groups;
}

function nearestWeekIndex(weeks: number[], target: number): number {
  let best = 0;
  for (let i = 1; i < weeks.length; i++) {
    if (Math.abs(weeks[i] - target) < Math.abs(weeks[best] - target)) best = i;
  }
  return best;
}

function formatContentDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Hero'daki kazanımlar (2026-10-23, ayrı karttan taşındı): her kazanım yalnızca işleneceği hafta(lar)da
// görünür; ilk HERO_OUTCOME_LIMIT tanesi açık, gerisi "+N kazanım daha" ile — hero uzayıp "Konuya başla"yı itmesin.
// Tek kazanım için kısaltma yapılmaz ("+1 kazanım daha" tıklatmaya değmez).
// Telefonda (≤640px) ilk HERO_OUTCOME_LIMIT_MOBILE tanesi, "+1" de olur (2026-10-25: bir kazanım ~90px, düğme ~30px).
// Kısaltma CSS ile (data-hide-d / data-hide-m): sunucu HTML'i ekran genişliğinden bağımsız, hydration uyuşmazlığı yok.
// TÜM haftaların kazanımları HTML'de, görünmeyenler `hidden` (2026-10-24): kazanım metinleri arama trafiği
// getiriyor (ör. "…gerçek yaşam problemlerini çözebilme" aramasında MAT.7.1.4), sayfadan düşmesinler.
const HERO_OUTCOME_LIMIT = 3;
const HERO_OUTCOME_LIMIT_MOBILE = 2;

const subscribeNoop = () => () => {};

function HeroOutcomes({ outcomes, initialWeek, currentWeek, totalWeeks, termStartDate, termEndDate, breaks, isTeacher, onMobileOpenChange }: {
  outcomes: Outcome[];
  initialWeek: number;
  currentWeek: number | null;
  totalWeeks: number;
  termStartDate: string | null;
  termEndDate: string | null;
  breaks: CurriculumBreak[];
  isTeacher: boolean;
  onMobileOpenChange?: (open: boolean) => void;
}) {
  const weeks = useMemo(() => {
    if (outcomes.some((o) => !o.weekRanges?.length)) return [];
    const set = new Set<number>();
    for (const o of outcomes) {
      for (const r of o.weekRanges ?? []) {
        for (let w = r.start; w <= r.end; w++) set.add(w);
      }
    }
    return [...set].sort((a, b) => a - b);
  }, [outcomes]);
  const liveCurrentWeek = useSyncExternalStore(
    subscribeNoop,
    () => getActiveCurriculumWeek(termStartDate, termEndDate, breaks),
    () => currentWeek,
  );

  const userSelectedRef = useRef(false);
  const [index, setIndex] = useState(() => nearestWeekIndex(weeks, currentWeek ?? initialWeek));
  useEffect(() => {
    if (userSelectedRef.current || !weeks.length) return;
    const nextIdx = nearestWeekIndex(weeks, liveCurrentWeek ?? initialWeek);
    setIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  }, [weeks, liveCurrentWeek, initialWeek]);
  const week = weeks.length ? weeks[index] : null;
  const dateLabel = week != null && termStartDate ? formatWeekDateRangeLabel(week, week, totalWeeks, termStartDate, breaks) : null;

  const groups = useMemo(() => groupOutcomes(outcomes), [outcomes]);
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const updateMobileOpen = (open: boolean) => {
    setMobileOpen(open);
    onMobileOpenChange?.(open && !isTeacher);
  };
  useEffect(() => () => onMobileOpenChange?.(false), [onMobileOpenChange]);
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        onMobileOpenChange?.(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen, onMobileOpenChange]);
  const inWeek = groups.flatMap((g) => g.items).filter((o) => week == null || o.weekRanges.some((r) => week >= r.start && week <= r.end));
  const total = inWeek.length;
  const collapsible = total > HERO_OUTCOME_LIMIT + 1;
  const collapsibleMobile = total > HERO_OUTCOME_LIMIT_MOBILE;
  const keysOf = (list: typeof inWeek) => new Set(list.map((o) => o.key));
  const inWeekKeys = keysOf(inWeek);
  const shownD = keysOf(expanded || !collapsible ? inWeek : inWeek.slice(0, HERO_OUTCOME_LIMIT));
  const shownM = keysOf(expanded || !collapsibleMobile ? inWeek : inWeek.slice(0, HERO_OUTCOME_LIMIT_MOBILE));
  // Haftada olmayan: hidden. Haftada olup kısaltılan: yalnız o ekran boyunda CSS ile gizli.
  const hideProps = (keys: string[]) => ({
    hidden: !keys.some((k) => inWeekKeys.has(k)),
    'data-hide-d': keys.some((k) => shownD.has(k)) ? undefined : '',
    'data-hide-m': keys.some((k) => shownM.has(k)) ? undefined : '',
  });

  return (
    <section
      className={cx(
        s.heroOutcomes,
        isTeacher && s.heroOutcomesTeacher,
        mobileOpen && !isTeacher && s.heroOutcomesOpen,
      )}
      aria-labelledby="kazanimlar-baslik"
    >
      {/* Mobilde belirgin kazanım butonu (öğretmenlerde doğrudan açık; DOM'da tüm metin kalır, SEO etkilenmez) */}
      <button
        type="button"
        className={s.hoMobileToggle}
        onClick={() => updateMobileOpen(true)}
        aria-expanded={mobileOpen}
        aria-haspopup="dialog"
      >
        <span className={s.hoToggleLeft}>
          <span className={s.hoToggleIcon} aria-hidden="true">
            <ListChecks size={15} />
          </span>
          <span className={s.hoToggleLabel}>
            Kazanımlar{total > 0 ? ` (${total})` : ''}
          </span>
          {week != null && <span className={s.hoWeekPill}>{week}. Hafta</span>}
        </span>
        <span className={s.hoToggleRight}>
          <span className={s.hoViewLabel}>Gör</span>
          <ChevronRight size={15} aria-hidden="true" />
        </span>
      </button>

      {mobileOpen && !isTeacher && (
        <button
          type="button"
          className={s.hoSheetBackdrop}
          onClick={() => updateMobileOpen(false)}
          aria-label="Kazanımlar penceresini kapat"
        />
      )}

      <div className={s.hoBody} role={mobileOpen && !isTeacher ? 'dialog' : undefined} aria-modal={mobileOpen && !isTeacher ? true : undefined} aria-labelledby="kazanimlar-baslik">
        <div className={s.hoSheetGrab} aria-hidden="true" />
        <div className={s.hoHead}>
          <h2 id="kazanimlar-baslik" className={s.hoTitle}>Kazanımlar</h2>
          <div className={s.hoHeadRight}>
            {week != null && (
              <div className={s.weekNav}>
                <button type="button" className={s.roundBtn} onClick={() => { userSelectedRef.current = true; setIndex((i) => i - 1); }} disabled={index === 0} aria-label="Önceki hafta">
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className={s.weekLabel} aria-live="polite">
                  <span className={s.weekTitle}>
                    {week}. Hafta
                    {week === liveCurrentWeek && <span className={s.badge}>Bu hafta</span>}
                  </span>
                  {dateLabel && <span className={s.weekDate}>{dateLabel}</span>}
                </span>
                <button type="button" className={s.roundBtn} onClick={() => { userSelectedRef.current = true; setIndex((i) => i + 1); }} disabled={index === weeks.length - 1} aria-label="Sonraki hafta">
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
            <button
              type="button"
              className={s.hoSheetClose}
              onClick={() => updateMobileOpen(false)}
              aria-label="Kapat"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className={s.outcomeGroups}>
          {groups.map((g) => (
            <div key={g.key} className={s.outcomeGroup} {...hideProps(g.items.map((o) => o.key))}>
              {g.learningOutcome && (
                <p className={s.learningOutcome}>
                  {g.learningOutcome.code && <><span className={s.code}>{g.learningOutcome.code}</span>{' '}</>}
                  {g.learningOutcome.title}
                </p>
              )}
              <ol className={s.outcomeList}>
                {g.items.map((o) => (
                  <li key={o.key} className={s.outcome} {...hideProps([o.key])}>
                    <span className={s.outcomeTag}>{o.letter}</span>{' '}
                    <span>{o.description}</span>
                    {o.schoolBadge && <> <span className={s.badge}>{o.schoolBadge}</span></>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        {collapsibleMobile && (
          <button type="button" className={cx(s.hoMore, collapsible ? undefined : s.hoMoreMobileOnly)} onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? (
              'Daha az göster'
            ) : (
              <>
                <span className={s.hoMoreD}>+{total - HERO_OUTCOME_LIMIT} kazanım daha</span>
                <span className={s.hoMoreM}>+{total - HERO_OUTCOME_LIMIT_MOBILE} kazanım daha</span>
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
}

// Süs numaraları (01, 02…) metinde değil, CSS'te (.num::before → data-no): arama motoru başlığı "01Millî Kültür" diye
// yapışık okumasın, içindekiler bağlantı metni temiz kalsın (2026-10-25).
function pad2(i: number) {
  return String(i + 1).padStart(2, '0');
}

function cx(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(' ');
}

type Tool = {
  key: string;
  group: 'learn' | 'practice' | 'utility';
  featured?: boolean;
  label: string;
  hint: string;
  icon: React.ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  disabled?: boolean;
};

export default function DersClientV1({ initialData, gradeId, lessonId, week, currentWeek, topicYaziliMeta, studioVideos = [] }: DersClientProps) {
  const router = useRouter();
  const isAdmin = useIsAdmin();
  const role = useProfileRole();
  const { user, supabase } = useAuth();
  const isStudent = Boolean(user && role !== null && role !== 'teacher');
  const isTeacher = Boolean(user && role === 'teacher');
  const [pdfGateOpen, setPdfGateOpen] = useState(false);
  const [saveGateOpen, setSaveGateOpen] = useState(false);
  const [topicSaved, setTopicSaved] = useState(false);
  const [savingTopic, setSavingTopic] = useState(false);
  const mainContentRef = useRef<HTMLElement>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [unitTopicsOpen, setUnitTopicsOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [adminDraftInteractiveTopicId, setAdminDraftInteractiveTopicId] = useState<number | null>(null);
  const { gradeName, lessonName, unitName, gradeSlug, lessonSlug, unitSlug, contents, gradeLessons = [], allGrades = [] } = initialData;

  const topicIndex = Math.max(0, contents.findIndex((c) => c.slug === initialData.topicSlug));
  const topic: Content | undefined = contents[topicIndex];
  const units = useMemo(() => [...(initialData.units || [])].sort((a, b) => a.order_no - b.order_no), [initialData.units]);
  const unitIndex = units.findIndex((u) => u.slug === unitSlug);
  const unit: Unit | undefined = units[unitIndex];

  const sections = topic?.sections ?? NO_SECTIONS;
  const sectionSlugs = useMemo(() => buildSectionSlugs(sections), [sections]);
  // Hap bilgi düzeni yalnız anlatımı olan her bölümün kartı varken (kart üretimi konu bazında hep-ya-da-hiç).
  const recapMode = sections.some((sec) => sec.recapCard) && sections.every((sec) => sec.recapCard || !sec.html);
  // Kartlı konuda "Anahtar kavramlar" yok (2026-10-24, kullanıcı): aynı kavramlar kartlarda kalın ve Özet'te tanımlı —
  // tekrar sayfayı uzatıyor, telefonda hap bilgileri aşağı itiyordu.
  const highlights = recapMode ? [] : topic?.highlights ?? [];
  const topicOutcomes = initialData.outcomes.filter((o) => topic && String(o.topicId) === String(topic.id));

  // Konu sınırında bir önceki/sonraki üniteye geçilir.
  const unitHref = (u: Unit | undefined) => (u?.slug && gradeSlug && lessonSlug ? `/${gradeSlug}/${lessonSlug}/${u.slug}` : null);
  const topicHref = (c: Content | undefined) => (c?.slug ? buildTopicHref(gradeSlug, lessonSlug, unitSlug, c.slug) : null);
  const pagerLink = (c: Content | undefined, u: Unit | undefined, dir: 'prev' | 'next') => {
    const cHref = topicHref(c);
    if (c && cHref) return { label: dir === 'prev' ? 'Önceki konu' : 'Sıradaki konu', title: c.title, href: cHref };
    const uHref = unitHref(u);
    if (u && uHref) return { label: dir === 'prev' ? 'Önceki ünite' : 'Sıradaki ünite', title: u.title, href: uHref };
    return null;
  };
  const prevUnitTopic = contents[topicIndex - 1];
  const nextUnitTopic = contents[topicIndex + 1];
  const prevUnitTopicHref = topicHref(prevUnitTopic);
  const nextUnitTopicHref = topicHref(nextUnitTopic);
  const prev = pagerLink(prevUnitTopic, unitIndex > 0 ? units[unitIndex - 1] : undefined, 'prev');
  const next = pagerLink(nextUnitTopic, unitIndex >= 0 ? units[unitIndex + 1] : undefined, 'next');
  const unitQuestionsHref = unit?.test_question_count && gradeSlug && lessonSlug && unitSlug ? buildSoruBankasiUnitPath(gradeSlug, lessonSlug, unitSlug) : null;

  // ---- Kavrama testi ----
  const topicTest = useTopicTest({
    gradeSlug,
    lessonSlug,
    unitSlug,
    topicSlug: topic?.slug,
    topicId: topic ? Number(topic.id) : null,
    unitId: unit ? Number(unit.id) : null,
  });
  const hasTest = !!topic?.slug && topicTest.status?.poolSize !== 0;
  const topicQuestionsHref =
    hasTest && gradeSlug && lessonSlug && unitSlug && topic?.slug
      ? buildSoruBankasiTopicPath(gradeSlug, lessonSlug, unitSlug, topic.slug)
      : null;
  const testSize = topicTest.status?.testSize ?? null;
  // Misafir testi soru bankasındakiyle aynı (sıradaki 10 soru, bkz. GuestTopicTest).
  const [guestTestOpen, setGuestTestOpen] = useState(false);

  // ---- Slaytlar ---- (sayfada gömülü değil; yalnız araçlardaki "Slaytlar" ile tam ekran açılır)
  // Deste düğmeye basılınca indirilir (2026-10-31, Vercel CPU): önceden HER sayfa açılışında indiriliyordu —
  // yalnız menüde slayt sayısını yazmak için; her CDN ıskalamasında 8 sorguyla yeniden üretiliyordu. Düğme
  // içerik bölümü olan konuda görünür (deste bölümlerden türetiliyor, bkz. topicSlideDeck.ts).
  const [slideDeck, setSlideDeck] = useState<SlideDeck | null>(null);
  const [slidesExpanded, setSlidesExpanded] = useState(false);
  const [customSlidesOpen, setCustomSlidesOpen] = useState(false);
  const [slidesState, setSlidesState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [narrationOpen, setNarrationOpen] = useState(false);
  const [videoPlaySignal, setVideoPlaySignal] = useState(0);
  const [activeShortVideo, setActiveShortVideo] = useState<TopicVideoPreviewMeta | null>(null);
  const [interactiveOpen, setInteractiveOpen] = useState(false);
  const [interactiveV2Open, setInteractiveV2Open] = useState(false);
  const [simOpen, setSimOpen] = useState(false);
  const [yaziliOpen, setYaziliOpen] = useState(false);
  const hasNarration = !!topic?.hasNarration;
  const topicId = topic?.id;
  const currentTopicPath = topic?.slug ? buildTopicHref(gradeSlug, lessonSlug, unitSlug, topic.slug) : null;
  const topicVideoPreview = useMemo(() => findTopicVideoPreview(currentTopicPath), [currentTopicPath]);
  const newVideoCandidate = useMemo(
    () => (currentTopicPath ? findNewVideoEntryByTopicRoute(currentTopicPath) : null),
    [currentTopicPath],
  );
  const [publishedNewVideo, setPublishedNewVideo] = useState<{ slug: string; title: string; voice?: string } | null>(null);
  const activePublishedNewVideo =
    newVideoCandidate && publishedNewVideo?.slug === newVideoCandidate.slug
      ? publishedNewVideo
      : null;

  useEffect(() => {
    if (!newVideoCandidate || !currentTopicPath) return;
    let cancelled = false;
    fetch(`/api/video-lessons/by-topic?route=${encodeURIComponent(currentTopicPath)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((body: { video?: { slug: string; title: string; voice?: string } | null } | null) => {
        if (cancelled) return;
        setPublishedNewVideo(body?.video?.slug ? body.video : null);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [currentTopicPath, newVideoCandidate]);
  const topicSlidePreview = useMemo(() => findTopicSlidePreview(currentTopicPath), [currentTopicPath]);
  const topicSimulation = useMemo(
    () => (topic ? resolveTopicSimulation({ topicId: Number(topic.id), topicTitle: topic.title, eyebrowText: `${gradeName} · ${lessonName}` }) : null),
    [topic, gradeName, lessonName],
  );

  useEffect(() => {
    if (!user || topicId == null) return;
    let cancelled = false;
    fetchMySavedRefs(supabase, { topicId: Number(topicId) }).then(({ topicSaved: saved }) => {
      if (!cancelled) setTopicSaved(saved);
    });
    return () => {
      cancelled = true;
    };
  }, [user, supabase, topicId]);

  const isTopicSaved = !!user && topicSaved;

  const toggleSaveTopic = async () => {
    if (!user) {
      setSaveGateOpen(true);
      return;
    }
    if (topicId == null || savingTopic) return;
    const prev = topicSaved;
    setTopicSaved(!prev);
    setSavingTopic(true);
    try {
      const res = await saveStudyItem(supabase, {
        kind: 'topic',
        topicId: Number(topicId),
        sectionHeading: topic?.title ?? null,
        excerpt: topic?.subtitle ?? null,
        toggle: true,
      });
      setTopicSaved(res.isSaved);
    } catch {
      setTopicSaved(prev);
    } finally {
      setSavingTopic(false);
    }
  };
  const openStandardSlides = async () => {
    if (slideDeck) return setSlidesExpanded(true);
    if (topicId == null || slidesState === 'loading') return;
    setSlidesState('loading');
    try {
      const res = await fetch(`/api/topics/${topicId}/slides`);
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.deck) throw new Error('slides');
      setSlideDeck(data.deck as SlideDeck);
      setSlidesState('idle');
      setSlidesExpanded(true);
    } catch {
      setSlidesState('error');
    }
  };
  const openSlides = async () => {
    if (topicSlidePreview) {
      setCustomSlidesOpen(true);
      return;
    }
    await openStandardSlides();
  };

  // ---- Admin araçları ----
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [sectionMenuId, setSectionMenuId] = useState<string | number | null>(null);
  const [adminTool, setAdminTool] = useState<AdminToolRequest | null>(null);
  useEffect(() => { if (isAdmin) preloadAdminTopicTools(); }, [isAdmin]);
  useEffect(() => {
    const tid = Number(topic?.id);
    if (!isAdmin || !tid || topic?.hasInteractiveLesson) return;
    const controller = new AbortController();
    fetch(`/api/interactive-lesson?topicId=${tid}&check=1`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { available?: boolean } | null) => {
        if (d?.available) setAdminDraftInteractiveTopicId(tid);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [isAdmin, topic?.hasInteractiveLesson, topic?.id]);
  const closeAdminTool = () => {
    setAdminTool(null);
    router.refresh();
    setSlideDeck(null); // admin içeriği değiştirmiş olabilir: sonraki açılışta yeniden indir
  };

  // ---- Yorum deep-link vurgusu (DersHighlight.tsx ile aynı olay) ----
  const [discussionTarget, setDiscussionTarget] = useState<string | null>(null);
  useEffect(() => {
    const handler = (e: Event) => {
      const target = (e as CustomEvent<{ target?: string }>).detail?.target;
      if (target) setDiscussionTarget(target);
    };
    window.addEventListener('ders:highlight-comment', handler);
    return () => window.removeEventListener('ders:highlight-comment', handler);
  }, []);

  // ---- Okuma takibi ----
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<StepId>('kavramlar');
  const [showAllMobileTools, setShowAllMobileTools] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const partObserver = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const slug = (e.target as HTMLElement).id;
        setActiveSlug(slug);
      }
    }, { rootMargin: '-30% 0px -60% 0px' });
    const stepObserver = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActiveStep((e.target as HTMLElement).dataset.step as StepId);
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll<HTMLElement>('[data-part]').forEach((el) => partObserver.observe(el));
    document.querySelectorAll<HTMLElement>('[data-step]').forEach((el) => stepObserver.observe(el));
    return () => { partObserver.disconnect(); stepObserver.disconnect(); };
  }, [sections]);
  const chipsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!activeSlug || !chipsRef.current) return;
    const chip = chipsRef.current.querySelector<HTMLElement>(`[data-chip="${CSS.escape(activeSlug)}"]`);
    if (chip) chipsRef.current.scrollTo({ left: chip.offsetLeft - 8, behavior: 'smooth' });
  }, [activeSlug]);


  // ---- Diğer UI durumları ----
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [heroSheetOpen, setHeroSheetOpen] = useState(false);
  const [heroZoomed, setHeroZoomed] = useState(false);
  useDismissOnBack(slidesExpanded && Boolean(slideDeck), () => setSlidesExpanded(false));
  useDismissOnBack(customSlidesOpen, () => setCustomSlidesOpen(false));
  useDismissOnBack(Boolean(topicTest.testData), topicTest.closeTest);
  useDismissOnBack(Boolean(topicTest.error), topicTest.closeTest);
  useDismissOnBack(switcherOpen, () => setSwitcherOpen(false));
  useDismissOnBack(unitTopicsOpen, () => setUnitTopicsOpen(false));
  useDismissOnBack(tocOpen, () => setTocOpen(false));
  useDismissOnBack(toolsOpen, () => setToolsOpen(false));
  useDismissOnBack(heroZoomed, () => setHeroZoomed(false));
  useDismissOnBack(pdfGateOpen, () => setPdfGateOpen(false));
  useDismissOnBack(saveGateOpen, () => setSaveGateOpen(false));
  useDismissOnBack(Boolean(isAdmin && adminTool), closeAdminTool);
  useEffect(() => {
    if (!switcherOpen && !heroZoomed && !unitTopicsOpen && !tocOpen && !toolsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSwitcherOpen(false);
        setHeroZoomed(false);
        setUnitTopicsOpen(false);
        setTocOpen(false);
        setToolsOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [switcherOpen, heroZoomed, unitTopicsOpen, tocOpen, toolsOpen]);

  const [showToTop, setShowToTop] = useState(false);
  const readProgressRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowToTop(window.scrollY > 360);
      const bar = readProgressRef.current;
      if (!bar) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  // ---- Paylaş: sistem paylaşımı varsa o, yoksa bağlantıyı kopyalar ----
  const [shareCopied, setShareCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: topic?.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // Kullanıcı paylaşımı iptal etti ya da pano izni yok — sessizce geç.
    }
  };

  const startTest = () => {
    if (topicTest.status && !topicTest.status.loggedIn) setGuestTestOpen(true);
    else void topicTest.startTest(false);
  };
  // Slayttan teste geçince slaytlar kapanır: iki tam ekran oynatıcının klavye kısayolları (Escape, oklar) çakışmasın.
  const startTestFromSlides = () => {
    setSlidesExpanded(false);
    startTest();
  };
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const showShortVideos = isAdmin; // Herkese açmak için true yapın veya bu satırı kaldırın.
  const renderSectionShortChip = (slug: string, heading: string) => {
    if (!showShortVideos) return null;
    const shortMeta = findTopicSectionShortVideo(currentTopicPath, slug);
    if (!shortMeta) return null;
    return (
      <button
        type="button"
        className={s.shortChip}
        onClick={() => setActiveShortVideo(shortMeta)}
        aria-label={`${heading} için ${shortMeta.durationSec} saniyelik kısa anlatım videosunu izle`}
        title={`${shortMeta.durationSec} sn kısa anlatım`}
      >
        <Play size={12} fill="currentColor" aria-hidden="true" />
        <span>{shortMeta.durationSec} sn</span>
      </button>
    );
  };
  const renderSectionAdmin = (sec: TopicSection, index: number) =>
    isAdmin && topic && (
      <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'flex-end', alignItems: 'center', gap: 6, flexShrink: 0, maxWidth: '100%' }}>
        <div className={s.menuWrap}>
          <button
            type="button"
            className={s.adminBtn}
            aria-label={`${sec.heading} için içerik araçları`}
            onClick={() => setSectionMenuId((id) => (id === sec.id ? null : sec.id))}
          >
            <Sparkles size={14} aria-hidden="true" /><ChevronDown size={14} aria-hidden="true" />
          </button>
          {sectionMenuId === sec.id && (
            <>
              <div className={s.backdrop} onClick={() => setSectionMenuId(null)} />
              <div className={s.menu} role="menu">
                {SECTION_ADMIN_TOOLS_MENU.map((item) => (
                  <button
                    key={item.panel}
                    type="button"
                    className={s.menuItem}
                    onClick={() => { setSectionMenuId(null); setAdminTool({ panel: item.panel, sectionId: Number(sec.id) }); }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );

  if (!topic) return null;

  const hasSummary = !!(topic.summaryHtml || topic.discussionPromptHtml);
  const isAdminInteractivePreview =
    isAdmin && !topic.hasInteractiveLesson && adminDraftInteractiveTopicId === Number(topic.id);
  // Yayına alınmış ve sesi tamamlanmış etkileşimli dersler herkese açık; yalnızca
  // henüz yayına alınmamış admin önizlemeleri admin görür.
  const canOpenInteractive = Boolean(topic.hasInteractiveLesson || isAdminInteractivePreview);
  const canOpenInteractiveV2 = Boolean(
    isAdmin && topicVideoPreview?.slug === 'basit-olaylarin-olma-olasiligi' && currentTopicPath,
  );

  // Tüm araçlar tek listede: masaüstünde Çalışma Paneli'nde, mobilde Araçlar çekmecesinde pedagojik 2 grupta.
  const tools: Tool[] = [
    ...(studioVideos.map((v, idx) => ({
      key: `video-${v.id}`,
      group: 'learn' as const,
      featured: true,
      label: studioVideos.length > 1 ? `Video ders · Bölüm ${idx + 1}` : 'Video ders',
      hint: v.durationSec ? `${Math.max(1, Math.round(v.durationSec / 60))} dk video` : 'Video ders',
      icon: <Video size={18} aria-hidden="true" />,
      href: `/studio/izle/${v.id}`,
    }))),
    (activePublishedNewVideo || topicVideoPreview) && {
      key: 'video-preview',
      group: 'learn' as const,
      featured: true,
      label: 'Video ders',
      hint: activePublishedNewVideo
        ? 'Etkileşimli video'
        : `${Math.max(1, Math.round((topicVideoPreview?.durationSec ?? 0) / 60))} dk · Etkileşimli`,
      icon: <Video size={18} aria-hidden="true" />,
      onClick: () => {
        scrollTo('video-ders');
        setVideoPlaySignal((n) => n + 1);
      },
    },
    studioVideos.length === 0 && !activePublishedNewVideo && !topicVideoPreview && hasNarration && { key: 'listen', group: 'learn', label: 'Sesli anlatım', hint: 'Video / ses', icon: <Headphones size={18} aria-hidden="true" />, onClick: () => setNarrationOpen(true) },
    sections.length > 0 && { key: 'slides', group: 'learn', label: topicSlidePreview ? 'Etkileşimli slaytlar' : 'Slaytlar', hint: topicSlidePreview ? `${topicSlidePreview.slideCount} görsel slayt` : slidesState === 'loading' ? 'Yükleniyor…' : slidesState === 'error' ? 'Açılamadı, tekrar dene' : slideDeck ? `${slideDeck.slides.length} slayt` : 'Tam ekran sunum', icon: <Presentation size={18} aria-hidden="true" />, onClick: () => void openSlides(), disabled: slidesState === 'loading' },
    canOpenInteractive && {
      key: 'interactive',
      group: 'practice',
      featured: true,
      label: 'Etkileşimli ders',
      hint: isAdminInteractivePreview ? 'Admin önizleme (sessiz)' : 'Oyunla öğren',
      icon: <Gamepad2 size={18} aria-hidden="true" />,
      onClick: () => {
        // Tarayıcı sesi yalnız bir tıklamanın içinde açar: Bit karşılama cümlesini de okuyabilsin.
        lessonSound().unlock();
        setInteractiveOpen(true);
      },
    },
    canOpenInteractiveV2 && {
      key: 'interactive-v2',
      group: 'practice',
      label: 'Etkileşimli ders v2',
      hint: 'Video sahneli · Admin',
      icon: <Sparkles size={18} aria-hidden="true" />,
      onClick: () => {
        lessonSound().unlock();
        setInteractiveV2Open(true);
      },
    },
    topicSimulation && {
      key: 'simulation',
      group: 'practice',
      label: topicSimulation.title,
      hint: topicSimulation.subtitle,
      icon: <MonitorPlay size={18} aria-hidden="true" />,
      onClick: () => setSimOpen(true),
    },
    hasTest && { key: 'test', group: 'practice', label: 'Kavrama testi', hint: testSize ? `${testSize} soru` : 'Test', icon: <ListChecks size={18} aria-hidden="true" />, onClick: startTest, disabled: topicTest.loading },
    topicYaziliMeta && topicYaziliMeta.classicalCount > 0 && { key: 'yazili', group: 'practice', label: 'Örnek yazılı soruları', hint: `${topicYaziliMeta.classicalCount} soru`, icon: <FileText size={18} aria-hidden="true" />, onClick: () => setYaziliOpen(true) },
    unitQuestionsHref && { key: 'bank', group: 'practice', label: 'Ünite soruları', hint: `${unit?.test_question_count ?? 0} soru`, icon: <Library size={18} aria-hidden="true" />, href: unitQuestionsHref },
    { key: 'save-topic', group: 'utility', label: isTopicSaved ? 'Kayıtlı' : 'Kaydet', hint: isTopicSaved ? 'Kaldırmak için tıkla' : 'Ders notlarıma ekle', icon: <Bookmark size={16} className={isTopicSaved ? 'fill-current' : undefined} aria-hidden="true" />, onClick: () => void toggleSaveTopic(), disabled: savingTopic },
    unit && { key: 'discuss', group: 'utility', label: 'Yorumlar', hint: 'Sor, tartış', icon: <MessageCircle size={16} aria-hidden="true" />, onClick: () => scrollTo('konu-tartisma') },
    { key: 'pdf', group: 'utility', label: 'PDF indir', hint: 'Çevrimdışı sakla', icon: <Download size={16} aria-hidden="true" />, href: user ? `/api/topic-pdf/${topic.id}` : undefined, external: true, onClick: user ? undefined : () => setPdfGateOpen(true) },
    { key: 'share', group: 'utility', label: shareCopied ? 'Kopyalandı' : 'Paylaş', hint: 'Bağlantı', icon: <Share2 size={16} aria-hidden="true" />, onClick: () => void share() },
  ].filter(Boolean) as Tool[];
  const learnTools = tools.filter((t) => t.group === 'learn');
  const practiceTools = tools.filter((t) => t.group === 'practice');
  const learnAndPracticeTools = [...learnTools, ...practiceTools];
  const utilityTools = tools.filter((t) => t.group === 'utility');
  const primaryMobileTools = tools.filter((t) => t.featured || t.key === 'test' || t.key === 'listen').slice(0, 4);
  const primaryKeys = new Set(primaryMobileTools.map((t) => t.key));
  const secondaryMobileTools = tools.filter((t) => !primaryKeys.has(t.key));

  const renderTool = (t: Tool) => {
    const cls = cx(s.tool, t.featured && s.toolFeatured);
    const body = (
      <>
        <span className={s.toolIcon}>{t.icon}</span>
        <span className={s.toolText}><b>{t.label}</b><small>{t.hint}</small></span>
      </>
    );
    if (t.href && t.external) return <a key={t.key} href={t.href} rel="nofollow" className={cls}>{body}</a>;
    if (t.href) return <Link key={t.key} href={t.href} className={cls}>{body}</Link>;
    return <button key={t.key} type="button" className={cls} onClick={t.onClick} disabled={t.disabled}>{body}</button>;
  };

  return (
    <div className={cx(s.root, displayFont.variable, bodyFont.variable, monoFont.variable)}>
      <div className={s.wrap}>
        {/* Üst çubuk: konum + konu değiştir + admin */}
        <div className={s.topbar}>
          <nav className={s.crumbs} aria-label="Konum">
            {!isStudent && (
              <>
                {gradeSlug ? (
                  <Link href={`/${gradeSlug}`} className={s.crumbGrade}>{gradeName}</Link>
                ) : (
                  <span className={s.crumbGrade}>{gradeName}</span>
                )}
                <ChevronRight size={14} className={s.crumbSep} aria-hidden="true" />
              </>
            )}
            {gradeSlug && lessonSlug ? (
              <Link href={`/${gradeSlug}/${lessonSlug}`} className={s.crumbLesson}>{lessonName}</Link>
            ) : (
              <span className={s.crumbLesson}>{lessonName}</span>
            )}
            <ChevronRight size={14} className={cx(s.crumbSep, s.crumbUnitSep)} aria-hidden="true" />
            {gradeSlug && lessonSlug && unitSlug ? (
              <Link href={`/${gradeSlug}/${lessonSlug}/${unitSlug}`} className={s.crumbUnit}>{unitName}</Link>
            ) : (
              <span className={s.crumbUnit}>{unitName}</span>
            )}
          </nav>
          <div className={s.topbarActions}>
            {contents.length > 0 && (
              <div className={s.menuWrap}>
                <nav className={s.topicStepper} aria-label="Ünite içi konu geçişi">
                  {prevUnitTopic && prevUnitTopicHref ? (
                    <Link
                      href={prevUnitTopicHref}
                      className={s.stepperBtn}
                      aria-label={`Önceki konu: ${prevUnitTopic.title}`}
                      title={`Önceki konu: ${prevUnitTopic.title}`}
                    >
                      <ChevronLeft size={15} aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className={cx(s.stepperBtn, s.stepperBtnDisabled)} aria-disabled="true">
                      <ChevronLeft size={15} aria-hidden="true" />
                    </span>
                  )}
                  <button
                    type="button"
                    className={s.stepperLabel}
                    onClick={() => setUnitTopicsOpen((v) => !v)}
                    aria-expanded={unitTopicsOpen}
                    aria-haspopup="menu"
                    title="Bu ünitenin konularını gör"
                  >
                    <span>
                      <span className={s.stepperWord}>Konu </span>
                      {topicIndex + 1}/{contents.length}
                    </span>
                    <ChevronDown size={13} className={cx(unitTopicsOpen && s.stepperChevronOpen)} aria-hidden="true" />
                  </button>
                  {nextUnitTopic && nextUnitTopicHref ? (
                    <Link
                      href={nextUnitTopicHref}
                      className={s.stepperBtn}
                      aria-label={`Sonraki konu: ${nextUnitTopic.title}`}
                      title={`Sonraki konu: ${nextUnitTopic.title}`}
                    >
                      <ChevronRight size={15} aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className={cx(s.stepperBtn, s.stepperBtnDisabled)} aria-disabled="true">
                      <ChevronRight size={15} aria-hidden="true" />
                    </span>
                  )}
                </nav>
                {unitTopicsOpen && (
                  <>
                    <div className={s.backdrop} onClick={() => setUnitTopicsOpen(false)} />
                    <div className={s.topicPopover} role="menu" aria-label={`${unitName} konuları`}>
                      <div className={s.topicPopoverHead}>
                        <div className={s.topicPopoverMeta}>
                          <span className={s.topicPopoverSub}>
                            {gradeName} · {lessonName}
                          </span>
                          <div className={s.topicPopoverTitleRow}>
                            {unitIndex >= 0 && (
                              <span className={s.topicPopoverUnitBadge}>Ünite {unitIndex + 1}</span>
                            )}
                            <span className={s.topicPopoverTitle}>{unitName}</span>
                          </div>
                        </div>
                        <div className={s.topicPopoverHeadRight}>
                          <span className={s.topicPopoverCount}>{contents.length} konu</span>
                          <button type="button" className={s.topicPopoverClose} onClick={() => setUnitTopicsOpen(false)} aria-label="Kapat">
                            <X size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <ol className={s.topicPopoverList}>
                        {contents.map((c, i) => {
                          const active = c.slug === topic.slug;
                          const href = topicHref(c);
                          const row = (
                            <>
                              <span className={s.topicPopoverNo}>{pad2(i)}</span>
                              <span className={s.topicPopoverName}>{c.title}</span>
                              {active && <span className={s.topicPopoverDot} aria-hidden="true" />}
                            </>
                          );
                          return (
                            <li key={c.id}>
                              {active || !href ? (
                                <div className={cx(s.topicPopoverItem, s.topicPopoverItemActive)} aria-current="page">
                                  {row}
                                </div>
                              ) : (
                                <Link
                                  href={href}
                                  className={s.topicPopoverItem}
                                  role="menuitem"
                                  onClick={() => setUnitTopicsOpen(false)}
                                >
                                  {row}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                      <div className={s.topicPopoverFoot}>
                        <button
                          type="button"
                          className={s.topicPopoverAllBtn}
                          onClick={() => {
                            setUnitTopicsOpen(false);
                            setSwitcherOpen(true);
                          }}
                        >
                          <ListTree size={14} aria-hidden="true" />
                          <span>Başka ünite veya ders seç</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
            {isAdmin && (
              <VideoPromptCopyButton
                gradeName={gradeName}
                lessonName={lessonName}
                topicTitle={topic.title}
                topicSlug={topic.slug}
                outcomes={initialData.outcomes.map((o) => `${o.code ? `${o.code} - ` : ''}${o.description || ''}`.trim()).filter(Boolean)}
                contentHtmlOrMarkdown={sections.map((sec) => `## ${sec.heading}\n${sec.html || sec.notebookHtml || ''}`).join('\n\n')}
                topicRoute={currentTopicPath || undefined}
                className={s.adminBtn}
                label="Video Promptu"
              />
            )}
            {isAdmin && (
              <div className={s.menuWrap}>
                <button type="button" className={s.adminBtn} onClick={() => setAdminMenuOpen((v) => !v)} aria-expanded={adminMenuOpen}>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>İçerik</span>
                </button>
                {adminMenuOpen && (
                  <>
                    <div className={s.backdrop} onClick={() => setAdminMenuOpen(false)} />
                    <div className={s.menu} role="menu">
                      <button type="button" className={s.menuItemStrong} onClick={() => { setAdminMenuOpen(false); setAdminTool({ panel: 'all' }); }}>Tüm Araçlar →</button>
                      <div className={s.menuSep} />
                      {ADMIN_TOOLS_MENU.map((item) => (
                        <button key={item.panel} type="button" className={s.menuItem} onClick={() => { setAdminMenuOpen(false); setAdminTool({ panel: item.panel }); }}>
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* HERO */}
        <header className={cx(s.hero, heroSheetOpen && s.heroSheetOpen)}>
          <div className={s.heroInner}>
            {/* Başlık tam genişlikte (2026-10-23): yarım sütunda 4 satıra bölünüyordu. */}
            <div className={s.heroTags}>
              <span className={s.pulseTag}><i className={s.pulse} aria-hidden="true" />{lessonName}</span>{' '}
              <span className={s.heroTag}>{gradeName}</span>{' '}
              <span className={s.heroTag}>Konu anlatımı</span>
            </div>
            <div className={s.kickerBar}>
              <div className={s.kickerUnit}>
                {unitIndex >= 0 && <span className={s.kickerBadge}>Ünite {pad2(unitIndex)}</span>}
                {gradeSlug && lessonSlug && unitSlug ? (
                  <Link href={`/${gradeSlug}/${lessonSlug}/${unitSlug}`} className={s.kickerUnitName}>
                    {unitName}
                  </Link>
                ) : (
                  <span className={s.kickerUnitName}>{unitName}</span>
                )}
              </div>
            </div>
            <h1 className={s.h1}>{topic.title}</h1>
            <div className={topic.heroImageUrl ? s.heroGrid : s.heroGridSolo}>
              <div className={s.heroMain}>
                {topic.subtitle && <p className={s.lead}>{topic.subtitle}</p>}
                {topic.isArchived && <p className={s.archived}>Bu konu güncel müfredatta yer almıyor; içerik arşiv olarak duruyor.</p>}
                {topicOutcomes.length > 0 && (
                  <HeroOutcomes
                    key={topic.id}
                    outcomes={topicOutcomes}
                    initialWeek={week}
                    currentWeek={currentWeek === undefined ? null : currentWeek}
                    totalWeeks={initialData.totalWeeks}
                    termStartDate={initialData.termStartDate ?? null}
                    termEndDate={initialData.termEndDate ?? null}
                    breaks={initialData.breaks ?? []}
                    isTeacher={isTeacher}
                    onMobileOpenChange={setHeroSheetOpen}
                  />
                )}
              </div>

              {topic.heroImageUrl && (
                <div className={s.heroSide}>
                  <figure className={s.art}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={topic.heroImageUrl}
                      alt={buildTopicImageAlt(topic.title, lessonName, gradeName, topic.heroImageAlt)}
                      className={s.artImg}
                      onClick={() => setHeroZoomed(true)}
                    />
                  </figure>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Araç çubuğu: tüm araçlar hero'nun hemen altında, her ekranda ilk bakışta görünür. */}
        {/* Mobil/tablet araç paneli — sitenin robotik kontrol paneli dili (2026-10-25). Geniş ekranda sağdaki kart. */}
        <div className={s.toolDock}>
          <p className={s.toolDockHead}>
            <i className={s.dockLed} aria-hidden="true" />
            Konu araçları
            <span>{primaryMobileTools.length + (showAllMobileTools ? secondaryMobileTools.length : 0)} araç</span>
          </p>
          <div className={s.toolbar} role="toolbar" aria-label="Konu araçları">
            {(showAllMobileTools ? tools : primaryMobileTools).map(renderTool)}
          </div>
          {secondaryMobileTools.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAllMobileTools((v) => !v)}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--edge)] py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-default"
            >
              <span>{showAllMobileTools ? 'Daha az araç göster' : `Diğer araçlar (${secondaryMobileTools.length})`}</span>
              <ChevronDown size={14} className={showAllMobileTools ? 'rotate-180 transition-transform' : 'transition-transform'} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className={s.layout}>
          {/* ÇALIŞMA PANELİ (masaüstü, sabit) — içerik/başlık yoksa boş İçindekiler kutusu çizilmez. */}
          <aside className={s.panel} aria-label="Çalışma paneli">
            {(activePublishedNewVideo || topicVideoPreview || highlights.length > 0 || sections.length > 0 || hasSummary) && (
              <div className={s.panelCard}>
                {/* Mini içindekiler (2026-10-23): öğrenme yolu, okundu halkası ve ✓ işaretleri kaldırıldı. */}
                <p className={s.panelLabel}>İçindekiler</p>
                <ol className={s.toc}>
                  {(activePublishedNewVideo || topicVideoPreview) && (
                    <li>
                      <a href="#video-ders" className={cx(s.tocLink, activeStep === 'video' && s.tocActive)} aria-current={activeStep === 'video' ? 'location' : undefined}>
                        <span className={s.tocNo} aria-hidden="true" />
                        <span>Video ders</span>
                      </a>
                    </li>
                  )}
                  {highlights.length > 0 && (
                    <li>
                      <a href="#kavramlar" className={cx(s.tocLink, activeStep === 'kavramlar' && s.tocActive)} aria-current={activeStep === 'kavramlar' ? 'location' : undefined}>
                        <span className={s.tocNo} aria-hidden="true" />
                        <span>Anahtar kavramlar</span>
                      </a>
                    </li>
                  )}
                  {sections.map((sec, i) => {
                    const slug = sectionSlugs.get(sec.id) || String(sec.id);
                    const active = activeStep === 'bolumler' && slug === activeSlug;
                    return (
                      <li key={sec.id}>
                        <a href={`#${slug}`} className={cx(s.tocLink, active && s.tocActive)} aria-current={active ? 'location' : undefined}>
                          <span className={cx(s.tocNo, s.num)} data-no={pad2(i)} aria-hidden="true" />
                          <span>{sec.heading}</span>
                        </a>
                      </li>
                    );
                  })}
                  {hasSummary && (
                    <li>
                      <a href="#ozet" className={cx(s.tocLink, activeStep === 'ozet' && s.tocActive)} aria-current={activeStep === 'ozet' ? 'location' : undefined}>
                        <span className={s.tocNo} aria-hidden="true" />
                        <span>Özet</span>
                      </a>
                    </li>
                  )}
                </ol>
              </div>
            )}
          </aside>

          <main className={s.main} ref={mainContentRef}>
            {/* Konunun yayınlanmış yeni videosu varsa o, yoksa eski video gösterilir (taslak eski videoyu değiştirmez) */}
            {activePublishedNewVideo ? (
              <section className={s.block} id="video-ders" data-step="video">
                <PublishedNewVideoInline
                  slug={activePublishedNewVideo.slug}
                  voice={activePublishedNewVideo.voice}
                  playSignal={videoPlaySignal}
                  isAdmin={isAdmin}
                />
              </section>
            ) : (
              topicVideoPreview && (
                <section className={s.block} id="video-ders" data-step="video">
                  <TopicVideoInlinePlayer
                    meta={topicVideoPreview}
                    gradeName={gradeName}
                    lessonName={lessonName}
                    playSignal={videoPlaySignal}
                    isAdmin={isAdmin}
                  />
                </section>
              )
            )}

            {/* Kavramlar */}
            {highlights.length > 0 && (
              <section className={s.block} id="kavramlar" data-step="kavramlar">
                <div className={s.blockHead}>
                  <h2 className={s.h2}>Anahtar kavramlar</h2>
                </div>
                <dl className={s.glossary}>
                  {highlights.map((h, i) => (
                    <div key={`${h.title}-${i}`} className={s.term}>
                      <span className={cx(s.termNo, s.num)} data-no={pad2(i)} aria-hidden="true" />
                      <dt>{h.icon && <span aria-hidden="true">{h.icon} </span>}{h.title}</dt>
                      <dd>{h.description}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Konu anlatımı */}
            <section className={s.block} id="bolumler" data-step="bolumler">
              {/* Görünür etiket yok (2026-10-24, sade sayfa); başlık sırası h2 → bölüm h3 bozulmasın diye ekran okuyucuya açık. */}
              <h2 className={s.srOnly}>Konu bölümleri</h2>

              {sections.length > 0 && (
                <nav className={s.chips} aria-label="Bölümler" ref={chipsRef}>
                  {sections.map((sec) => {
                    const slug = sectionSlugs.get(sec.id) || String(sec.id);
                    return (
                      <a key={sec.id} href={`#${slug}`} data-chip={slug} title={sec.heading} className={slug === activeSlug ? s.chipActive : s.chip}>
                        {sec.heading}
                      </a>
                    );
                  })}
                </nav>
              )}

              {recapMode ? (
                <>
                  {/* Kartlı konu (2026-10-24): bölümler ayrı kartlar değil, tek sayfada birbirinin devamı (PDF gibi).
                      Görsel geniş ekranda kartın yanında; uzun anlatım aşağıdaki kapalı "Detaylı konu anlatımı"nda. */}
                  <div className={s.sheet}>
                    {sections.map((sec, i) => {
                      const slug = sectionSlugs.get(sec.id) || String(sec.id);
                      const hasMedia = !!(sec.imageUrl || sec.diagramSvg || sec.videoUrl);
                      const media = (
                        <SectionContent
                          only="media"
                          html=""
                          sectionId={sec.id}
                          heading={sec.heading}
                          imageUrl={sec.imageUrl}
                          caption={sec.heading}
                          imageAlt={buildSectionImageAlt(sec.heading, topic.title, lessonName, gradeName, sec.imageAlt)}
                          diagramSvg={sec.diagramSvg}
                          videoUrl={sec.videoUrl}
                          videoType={sec.videoType}
                        />
                      );
                      return (
                        <article key={sec.id} id={slug} data-part data-section-anchor={slug} className={s.sheetPart}>
                          <div className={s.sheetHead}>
                            <span className={cx(s.sheetNo, s.num)} data-no={pad2(i)} aria-hidden="true" />
                            <h3 className={s.sheetTitle}>{sec.heading}</h3>
                            <div className={s.sectionActions}>
                              {renderSectionShortChip(slug, sec.heading)}
                              {renderSectionAdmin(sec, i)}
                            </div>
                          </div>
                          {sec.recapCard ? (
                            <RecapCardView card={sec.recapCard} media={hasMedia ? media : undefined} />
                          ) : (
                            <div className={hasMedia ? s.sheetGrid : undefined}>
                              <p className={s.pending}>İçerik hazırlanıyor.</p>
                              {hasMedia && <div>{media}</div>}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                  <details id="detayli-anlatim" className={s.detail}>
                    <summary>
                      Detaylı konu anlatımı <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    <div className={s.detailBody}>
                      {sections.map((sec, i) => {
                        if (!sec.html) return null;
                        const slug = sectionSlugs.get(sec.id) || String(sec.id);
                        return (
                          <section key={sec.id} id={`${slug}-detay`} className={s.detailPart}>
                            <h3 className={s.detailTitle}><span className={s.num} data-no={pad2(i)} aria-hidden="true" />{sec.heading}</h3>
                            <div className={s.prose}>
                              <SectionContent only="prose" html={sec.html} sectionId={sec.id} heading={sec.heading} />
                            </div>
                          </section>
                        );
                      })}
                    </div>
                  </details>
                  {/* Etkinlikler ayrı blokta (kapalı details — sayfa sade kalsın, metin HTML'de/SEO'da kalsın). */}
                  {sections.some((sec) => sec.activityPromptHtml) && (
                    <details id="alistirmalar" className={s.detail}>
                      <summary>
                        Konuyu anlama alıştırmaları <ChevronDown size={18} aria-hidden="true" />
                      </summary>
                      <div className={s.detailBody}>
                        <div className="py-4">
                          {sections.map((sec, i) =>
                            sec.activityPromptHtml ? (
                              <div key={sec.id} className={s.practiceItem}>
                                <p className={s.practiceHead}><span className={s.num} data-no={pad2(i)} aria-hidden="true" />{sec.heading}</p>
                                <SectionContent
                                  only="activity"
                                  html=""
                                  activityPromptHtml={sec.activityPromptHtml}
                                  activityExampleHtml={sec.activityExampleHtml}
                                  sectionId={sec.id}
                                  heading={sec.heading}
                                />
                              </div>
                            ) : null
                          )}
                        </div>
                      </div>
                    </details>
                  )}
                </>
              ) : sections.length > 0 ? (
                sections.map((sec, i) => {
                  const slug = sectionSlugs.get(sec.id) || String(sec.id);
                  const hasBody = !!(sec.html || sec.imageUrl || sec.diagramSvg || sec.videoUrl);
                  const body = hasBody ? (
                    <div className={s.prose}>
                      <SectionContent
                        html={sec.html || ''}
                        notebookHtml={sec.notebookHtml}
                        activityPromptHtml={sec.activityPromptHtml}
                        activityExampleHtml={sec.activityExampleHtml}
                        sectionId={sec.id}
                        heading={sec.heading}
                        imageUrl={sec.imageUrl}
                        caption={sec.heading}
                        imageAlt={buildSectionImageAlt(sec.heading, topic.title, lessonName, gradeName, sec.imageAlt)}
                        diagramSvg={sec.diagramSvg}
                        videoUrl={sec.videoUrl}
                        videoType={sec.videoType}
                      />
                    </div>
                  ) : null;
                  return (
                    <article key={sec.id} id={slug} data-part data-section-anchor={slug} className={cx(s.part, slug === activeSlug && s.partActive)}>
                      <div className={s.partHead}>
                        <span className={cx(s.partNo, s.num)} data-no={pad2(i)} aria-hidden="true" />
                        <div className={s.partTitleWrap}>
                          <h3 className={s.partTitle}>{sec.heading}</h3>
                        </div>
                        <div className={s.sectionActions}>
                          {renderSectionShortChip(slug, sec.heading)}
                          {renderSectionAdmin(sec, i)}
                        </div>
                      </div>
                      {body ?? <p className={s.pending}>İçerik hazırlanıyor.</p>}
                    </article>
                  );
                })
              ) : topic.content ? (
                <article className={s.part}><div className={s.prose}><SectionContent html={topic.content} /></div></article>
              ) : (
                <p className={s.pending}>Bu konunun anlatımı hazırlanıyor.</p>
              )}
            </section>

            {/* Özet (kapalı details) + düşün ve yorumla */}
            {(topic.summaryHtml || topic.discussionPromptHtml) && (
              <section className={s.block} id="ozet" data-step="ozet">
                <div className={s.wrapup}>
                  {topic.summaryHtml && (
                    <details
                      className={s.detail}
                      style={{ marginTop: 0 }}
                      open={summaryOpen}
                      onToggle={(e) => setSummaryOpen((e.currentTarget as HTMLDetailsElement).open)}
                    >
                      <summary>
                        Konu özeti <ChevronDown size={18} aria-hidden="true" />
                      </summary>
                      <div className={s.detailBody}>
                        <div className={cx(s.summary, s.summaryEmbedded)}>
                          <div className={s.prose} dangerouslySetInnerHTML={{ __html: topic.summaryHtml }} />
                        </div>
                      </div>
                    </details>
                  )}
                  {topic.discussionPromptHtml && (
                    <div className={s.think}>
                      <p className={s.labelLight}>Düşün ve yorumla</p>
                      <div className={s.thinkPrompt} dangerouslySetInnerHTML={{ __html: topic.discussionPromptHtml }} />
                      <button type="button" className={s.btnLight} onClick={() => scrollTo('konu-tartisma')}>
                        Cevabını yaz <span className={s.arr} aria-hidden="true">→</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Test */}
            {hasTest && (
              <section className={s.cta} id="test">
                <div className={s.bigNum}>{testSize ?? '…'}<small>soru</small></div>
                <div>
                  <p className={s.labelLight}>Kavrama testi</p>
                  <h2 className={s.ctaTitle}>Ne kadar anladın?</h2>
                  <p className={s.ctaText}>Kavrama testiyle kendini dene. Yarım bıraktığın test kaldığın yerden devam eder.</p>
                </div>
                <button type="button" className={s.btnLight} onClick={startTest} disabled={topicTest.loading}>
                  {topicTest.loading ? 'Açılıyor…' : topicTest.status?.resumable ? 'Teste devam et' : 'Testi başlat'} <span className={s.arr} aria-hidden="true">→</span>
                </button>
              </section>
            )}

            {/* Örnek Yazılı Soruları — girişli öğrencide alttaki tekrar kartı gizli (Konu Araçları'nda zaten var) */}
            {!isStudent && topicYaziliMeta && topicYaziliMeta.classicalCount > 0 && (
              <section
                aria-label="Örnek yazılı soruları"
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3.5 sm:px-5"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <FileText size={15} aria-hidden="true" />
                    </span>
                    <h2 className="text-sm font-extrabold text-foreground">
                      Bu konudan {topicYaziliMeta.classicalCount} örnek yazılı sorusu var
                    </h2>
                  </div>
                  {topicYaziliMeta.exams.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-9 text-xs text-muted-foreground">
                      <span>İlgili yazılılar:</span>
                      {topicYaziliMeta.exams.map((ex) => (
                        <Link key={ex.id} href={ex.path} className="font-semibold text-primary hover:underline">
                          {ex.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setYaziliOpen(true)}
                  className="shrink-0 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground transition hover:border-primary hover:text-primary"
                >
                  Soruları aç →
                </button>
              </section>
            )}

            {/* İçerik değerlendirmesi: 5 yıldız yerine 2'li sade tepki */}
            {topic?.id && (
              <ContentFeedbackBar
                targetType="topic"
                targetId={topic.id}
                prompt="Bu konu anlatımı sana yardımcı oldu mu?"
              />
            )}

            {/* Önceki · sonraki konu (ünite soruları araçlarda). */}
            {(prev || next) && (
              <nav className={s.pager} aria-label="Konular arası geçiş">
                {prev ? (
                  <Link href={prev.href} className={cx(s.pageLink, s.pagePrev)} rel="prev">
                    <span className={s.go} aria-hidden="true">←</span>
                    <span className={s.pageText}><small>{prev.label}</small><strong>{prev.title}</strong></span>
                  </Link>
                ) : <span aria-hidden="true" />}
                {next ? (
                  <Link href={next.href} className={cx(s.pageLink, s.pageNext)} rel="next">
                    <span className={s.pageText}><small>{next.label}</small><strong>{next.title}</strong></span>
                    <span className={s.go} aria-hidden="true">→</span>
                  </Link>
                ) : <span aria-hidden="true" />}
              </nav>
            )}

            {/* Yorumlar + AI'ya soru */}
            {unit && (
              <div id="konu-tartisma" className={s.discussion}>
                <UnitDiscussion
                  gradeId={Number(gradeId)}
                  lessonId={Number(lessonId)}
                  unitId={Number(unit.id)}
                  unitName={unitName}
                  topicId={Number(topic.id)}
                  topicName={topic.title}
                  defaultExpanded
                  isAdmin={isAdmin}
                  highlightTarget={discussionTarget}
                />
              </div>
            )}

            {(sections.length > 0 || Boolean(topic.content)) && !user && (
              <aside className={s.editorialBox} aria-label="İçerik künyesi ve müfredat kaynağı">
                <div className={s.editorialRow}>
                  <span>
                    <strong>Kaynak ve Doğrulama:</strong>{' '}
                    {usesNewCurriculum(gradeName) ? 'MEB / TYMM' : 'MEB'} {gradeName} {lessonName} öğretim programı referans
                    alınarak{' '}
                    <Link href="/hakkimizda" className={s.editorialLink}>
                      Ders Takip içerik ekibi
                    </Link>{' '}
                    tarafından hazırlanmıştır.
                  </span>
                </div>
                <div className={s.editorialMeta}>
                  {formatContentDate(topic.createdAt) && (
                    <span>
                      Yayın tarihi:{' '}
                      <time dateTime={topic.createdAt!}>{formatContentDate(topic.createdAt)}</time>
                    </span>
                  )}
                  {topicQuestionsHref && (
                    <Link href={topicQuestionsHref} className={s.editorialLink}>
                      {topic.title} soru bankası →
                    </Link>
                  )}
                  <Link href="/iletisim" className={s.editorialLink}>
                    Yazım veya bilgi hatası bildir →
                  </Link>
                </div>
              </aside>
            )}
          </main>

          {/* SAĞ: Konu araçları kartı (geniş ekran, sabit). Dar ekranda aynı araçlar hero altındaki çubukta. */}
          <aside className={s.rail} aria-label="Konu araçları">
            <div className={s.railCard}>
              <div className={s.railHead}>
                <h2 className={s.railTitle}>Konu Araçları</h2>
                <p className={s.railSub}>Öğren, pekiştir, kaydet</p>
              </div>
              <div className={s.railGroups}>
                {learnTools.length > 0 && (
                  <div className={s.railGroup}>
                    <p className={s.railGroupLabel}>ÖĞREN</p>
                    <div className={s.railTools}>{learnTools.map(renderTool)}</div>
                  </div>
                )}
                {practiceTools.length > 0 && (
                  <div className={s.railGroup}>
                    <p className={s.railGroupLabel}>PEKİŞTİR</p>
                    <div className={s.railTools}>{practiceTools.map(renderTool)}</div>
                  </div>
                )}
                {utilityTools.length > 0 && (
                  <div className={s.railGroup}>
                    <p className={s.railGroupLabel}>KAYDET VE PAYLAŞ</p>
                    <div className={s.railUtilityGrid}>
                      {utilityTools.map((t) => {
                        const inner = (
                          <>
                            {t.icon}
                            <span>{t.label}</span>
                          </>
                        );
                        if (t.href && t.external) {
                          return <a key={t.key} href={t.href} rel="nofollow" className={s.railUtilBtn} title={t.hint}>{inner}</a>;
                        }
                        if (t.href) {
                          return <Link key={t.key} href={t.href} className={s.railUtilBtn} title={t.hint}>{inner}</Link>;
                        }
                        return (
                          <button key={t.key} type="button" className={s.railUtilBtn} onClick={t.onClick} disabled={t.disabled} title={t.hint}>
                            {inner}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <button
        type="button"
        className={cx(s.toTop, showToTop && s.toTopVisible)}
        onClick={scrollToTop}
        aria-label="Sayfanın başına dön"
        title="Başa dön"
        aria-hidden={!showToTop}
        tabIndex={showToTop ? 0 : -1}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      {/* Alt popover dış tıklama katmanı — readerBar'ın backdrop-filter'ından etkilenmemesi için dışında */}
      {(tocOpen || toolsOpen) && (
        <div
          className={s.tocBackdrop}
          onClick={() => {
            setTocOpen(false);
            setToolsOpen(false);
          }}
        />
      )}

      {/* Mobil sabit okuma çubuğu (< 1024px): üstte ince okuma ilerlemesi, altta tek satır dengeli erişim */}
      <nav aria-label="Konu hızlı erişim" className={s.readerBar}>
        <span className={s.readerProgress} aria-hidden="true">
          <span ref={readProgressRef} className={s.readerProgressFill} style={{ transform: 'scaleX(0)' }} />
        </span>
        {(highlights.length > 0 || sections.length > 0 || hasSummary) && (
          <>
            <button
              type="button"
              className={cx(s.readerBtn, tocOpen && s.readerBtnOpen)}
              aria-expanded={tocOpen}
              aria-haspopup="menu"
              onClick={() => {
                setToolsOpen(false);
                setTocOpen((v) => !v);
              }}
            >
              <ListTree size={16} aria-hidden="true" />
              <span>İçindekiler</span>
            </button>
            {tocOpen && (
              <div className={cx(s.topicPopover, s.tocPopover)} role="menu" aria-label="İçindekiler">
                  <div className={s.topicPopoverHead}>
                    <span className={s.topicPopoverTitle}>İçindekiler</span>
                    <div className={s.topicPopoverHeadRight}>
                      {sections.length > 0 && <span className={s.topicPopoverCount}>{sections.length} bölüm</span>}
                      <button type="button" className={s.topicPopoverClose} onClick={() => setTocOpen(false)} aria-label="Kapat">
                        <X size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <ol className={s.topicPopoverList}>
                    {highlights.length > 0 && (() => {
                      const active = activeStep === 'kavramlar';
                      return (
                        <li>
                          <a
                            href="#kavramlar"
                            role="menuitem"
                            className={cx(s.topicPopoverItem, active && s.topicPopoverItemActive)}
                            aria-current={active ? 'location' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              setTocOpen(false);
                              requestAnimationFrame(() => scrollTo('kavramlar'));
                            }}
                          >
                            <span className={s.topicPopoverNo} aria-hidden="true"><Sparkles size={12} /></span>
                            <span className={s.topicPopoverName}>Anahtar kavramlar</span>
                            {active && <span className={s.topicPopoverDot} aria-hidden="true" />}
                          </a>
                        </li>
                      );
                    })()}
                    {sections.map((sec, i) => {
                      const slug = sectionSlugs.get(sec.id) || String(sec.id);
                      const active = activeStep === 'bolumler' && slug === activeSlug;
                      return (
                        <li key={sec.id}>
                          <a
                            href={`#${slug}`}
                            role="menuitem"
                            className={cx(s.topicPopoverItem, active && s.topicPopoverItemActive)}
                            aria-current={active ? 'location' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              setTocOpen(false);
                              requestAnimationFrame(() => scrollTo(slug));
                            }}
                          >
                            <span className={s.topicPopoverNo}>{pad2(i)}</span>
                            <span className={s.topicPopoverName}>{sec.heading}</span>
                            {active && <span className={s.topicPopoverDot} aria-hidden="true" />}
                          </a>
                        </li>
                      );
                    })}
                    {hasSummary && (() => {
                      const active = activeStep === 'ozet';
                      return (
                        <li>
                          <a
                            href="#ozet"
                            role="menuitem"
                            className={cx(s.topicPopoverItem, active && s.topicPopoverItemActive)}
                            aria-current={active ? 'location' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              setSummaryOpen(true);
                              setTocOpen(false);
                              requestAnimationFrame(() => scrollTo('ozet'));
                            }}
                          >
                            <span className={s.topicPopoverNo} aria-hidden="true"><ListChecks size={12} /></span>
                            <span className={s.topicPopoverName}>Özet</span>
                            {active && <span className={s.topicPopoverDot} aria-hidden="true" />}
                          </a>
                        </li>
                      );
                    })()}
                  </ol>
                  {hasTest && (
                    <div className={s.topicPopoverFoot}>
                      <button
                        type="button"
                        className={s.tocTestBtn}
                        disabled={topicTest.loading}
                        onClick={() => {
                          setTocOpen(false);
                          startTest();
                        }}
                      >
                        <ListChecks size={15} aria-hidden="true" />
                        <span>Kavrama testi</span>
                        {testSize ? <span className={s.tocTestCount}>{testSize} soru</span> : null}
                      </button>
                    </div>
                  )}
                </div>
            )}
          </>
        )}
        {tools.length > 0 && (
          <>
            <button
              type="button"
              className={cx(s.readerBtn, s.readerBtnAccent, toolsOpen && s.readerBtnOpen)}
              aria-expanded={toolsOpen}
              aria-haspopup="menu"
              onClick={() => {
                setTocOpen(false);
                setToolsOpen((v) => !v);
              }}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>Araçlar</span>
              <span className={s.readerBadge}>{tools.length}</span>
            </button>
            {toolsOpen && (
              <div className={cx(s.topicPopover, s.toolsPopover)} role="menu" aria-label="Konu araçları">
                <div className={s.topicPopoverHead}>
                  <div className={s.topicPopoverMeta}>
                    <span className={s.topicPopoverSub}>{gradeName} · {lessonName}</span>
                    <span className={s.topicPopoverTitle}>Konu Araçları</span>
                  </div>
                  <div className={s.topicPopoverHeadRight}>
                    <span className={s.topicPopoverCount}>{tools.length} araç</span>
                    <button type="button" className={s.topicPopoverClose} onClick={() => setToolsOpen(false)} aria-label="Kapat">
                      <X size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className={s.toolsPopoverBody}>
                  {learnAndPracticeTools.length > 0 && (
                    <div className={s.toolsGroup}>
                      <p className={s.toolsGroupLabel}>Öğren ve pekiştir</p>
                      <div className={s.toolsLearnList}>
                        {learnAndPracticeTools.map((tool) => {
                          const row = (
                            <>
                              <span className={cx(s.toolsPopIcon, tool.featured && s.toolsPopIconFeatured)}>{tool.icon}</span>
                              <span className={s.toolsPopText}>
                                <b>{tool.label}</b>
                                <small>{tool.hint}</small>
                              </span>
                              <ChevronRight size={14} className={s.toolsPopChevron} aria-hidden="true" />
                            </>
                          );
                          const cls = cx(s.toolsPopItem, tool.featured && s.toolsPopItemFeatured);
                          if (tool.href) {
                            return tool.external ? (
                              <a key={tool.key} href={tool.href} target="_blank" rel="noopener noreferrer nofollow" role="menuitem" onClick={() => setToolsOpen(false)} className={cls}>{row}</a>
                            ) : (
                              <Link key={tool.key} href={tool.href} role="menuitem" onClick={() => setToolsOpen(false)} className={cls}>{row}</Link>
                            );
                          }
                          return (
                            <button
                              key={tool.key}
                              type="button"
                              role="menuitem"
                              disabled={tool.disabled}
                              onClick={() => {
                                setToolsOpen(false);
                                tool.onClick?.();
                              }}
                              className={cls}
                            >
                              {row}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {utilityTools.length > 0 && (
                    <div className={s.toolsGroup}>
                      <p className={s.toolsGroupLabel}>Kaydet ve paylaş</p>
                      <div className={s.toolsUtilityGrid}>
                        {utilityTools.map((tool) => {
                          const inner = (
                            <>
                              <span className={s.toolsUtilIcon}>{tool.icon}</span>
                              <span className={s.toolsUtilLabel}>{tool.label}</span>
                            </>
                          );
                          if (tool.href) {
                            return tool.external ? (
                              <a key={tool.key} href={tool.href} target="_blank" rel="noopener noreferrer nofollow" role="menuitem" onClick={() => setToolsOpen(false)} className={s.toolsUtilBtn}>{inner}</a>
                            ) : (
                              <Link key={tool.key} href={tool.href} role="menuitem" onClick={() => setToolsOpen(false)} className={s.toolsUtilBtn}>{inner}</Link>
                            );
                          }
                          return (
                            <button
                              key={tool.key}
                              type="button"
                              role="menuitem"
                              disabled={tool.disabled}
                              onClick={() => {
                                setToolsOpen(false);
                                tool.onClick?.();
                              }}
                              className={s.toolsUtilBtn}
                            >
                              {inner}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
        {(prev || next) && (
          <div className={s.readerNavGroup}>
            {prev && (
              <Link href={prev.href} className={s.readerNavBtn} aria-label={`${prev.label}: ${prev.title}`} rel="prev">
                <ChevronLeft size={18} aria-hidden="true" />
                <span className={s.readerNavLabel}>Önceki</span>
              </Link>
            )}
            {next && (
              <Link href={next.href} className={cx(s.readerNavBtn, s.readerNavNext)} aria-label={`${next.label}: ${next.title}`} rel="next">
                <span className={s.readerNavLabel}>Sonraki</span>
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </nav>

      {switcherOpen && (
        <TopicSwitcher
          className={cx(displayFont.variable, bodyFont.variable)}
          grades={allGrades.filter((g) => g.slug)}
          gradeLessons={gradeLessons}
          hideGrades={isStudent}
          units={units}
          contents={contents}
          current={{ gradeId: Number(gradeId), lessonId: Number(lessonId), unitId: unit?.id ?? null, topicId: topic ? Number(topic.id) : null }}
          onClose={() => setSwitcherOpen(false)}
        />
      )}

      {heroZoomed && topic.heroImageUrl && createPortal(
        <div className={s.zoom} onClick={() => setHeroZoomed(false)} role="dialog" aria-modal="true" aria-label="Kapak görseli">
          <div className={s.zoomFrame} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={s.zoomClose} onClick={() => setHeroZoomed(false)} aria-label="Kapat">
              <X size={16} aria-hidden="true" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={topic.heroImageUrl} alt={buildTopicImageAlt(topic.title, lessonName, gradeName, topic.heroImageAlt)} className={s.zoomImg} />
          </div>
        </div>,
        document.body
      )}
      {customSlidesOpen && topicSlidePreview && createPortal(
        <CustomSlideDeckPlayer
          meta={topicSlidePreview}
          onClose={() => setCustomSlidesOpen(false)}
          onSwitchToStandard={() => {
            setCustomSlidesOpen(false);
            void openStandardSlides();
          }}
          onStartTest={hasTest ? () => {
            setCustomSlidesOpen(false);
            startTest();
          } : undefined}
        />,
        document.body
      )}
      {slidesExpanded && slideDeck && createPortal(
        <SlidePlayer
          deck={slideDeck}
          topicId={Number(topic.id)}
          onStartTest={hasTest ? startTestFromSlides : undefined}
          onClose={() => setSlidesExpanded(false)}
        />,
        document.body
      )}
      {interactiveOpen && canOpenInteractive && createPortal(
        <InteractiveLessonPlayer
          topicId={Number(topic.id)}
          topicTitle={topic.title}
          eyebrowText={`${gradeName} · ${lessonName}`}
          adminPreview={isAdminInteractivePreview}
          onClose={() => setInteractiveOpen(false)}
        />,
        document.body
      )}
      {interactiveV2Open && canOpenInteractiveV2 && currentTopicPath && createPortal(
        <VideoInteractiveLessonPlayer
          topicId={Number(topic.id)}
          topicTitle={topic.title}
          topicPath={currentTopicPath}
          eyebrowText={`${gradeName} · ${lessonName}`}
          onClose={() => setInteractiveV2Open(false)}
        />,
        document.body
      )}
      {simOpen && topicSimulation && createPortal(
        <SimulationModal
          title={topicSimulation.title}
          subtitle={topicSimulation.subtitle}
          src={topicSimulation.src}
          onClose={() => setSimOpen(false)}
        />,
        document.body
      )}
      {yaziliOpen && topicYaziliMeta && topicYaziliMeta.classicalCount > 0 && createPortal(
        <TopicYaziliModal
          open={yaziliOpen}
          onClose={() => setYaziliOpen(false)}
          topicId={Number(topic.id)}
          topicTitle={topic.title}
          gradeName={gradeName}
          lessonName={lessonName}
          exams={topicYaziliMeta.exams}
        />,
        document.body
      )}
      {narrationOpen && hasNarration && createPortal(
        <NarrationPlayer topicId={Number(topic.id)} onClose={() => setNarrationOpen(false)} />,
        document.body
      )}
      {guestTestOpen && unit && createPortal(
        <GuestTopicTest
          gradeId={Number(gradeId)}
          lessonId={Number(lessonId)}
          unitId={Number(unit.id)}
          topicId={Number(topic.id)}
          scopeLabel={`${gradeName} · ${lessonName} · ${topic.title}`}
          onClose={() => setGuestTestOpen(false)}
        />,
        document.body
      )}
      {topicTest.testData && !topicTest.testData.conflict && createPortal(
        <QuizWithAsk
          presentation="player"
          key={topicTest.testData.resume?.sessionId ?? 'new'}
          gradeId={topicTest.testData.gradeId}
          lessonId={topicTest.testData.lessonId}
          unitId={topicTest.testData.unitId}
          topicId={topicTest.testData.topicId}
          scopeLabel={topicTest.testData.scopeLabel}
          exitHref={topicTest.testHref}
          exitLabel="Kapat"
          onExit={topicTest.closeTest}
          initialQuestions={topicTest.testData.initialQuestions}
          remainingQuestionIds={topicTest.testData.remainingQuestionIds}
          allCaughtUp={topicTest.testData.allCaughtUp}
          reloadEndpoint={topicTest.testData.reloadEndpoint}
          resume={topicTest.testData.resume}
          questionBankPathBase={topicTest.testData.questionBankPathBase}
        />,
        document.body
      )}
      {topicTest.testData?.conflict && createPortal(
        <TopicTestConflictModal
          conflict={topicTest.testData.conflict}
          loading={topicTest.loading}
          onStartNew={() => topicTest.startTest(true)}
          onClose={topicTest.closeTest}
        />,
        document.body
      )}
      {pdfGateOpen && createPortal(
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4" onClick={() => setPdfGateOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="pdf-gate-title" className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-700"><Download size={22} aria-hidden="true" /></div>
            <h2 id="pdf-gate-title" className="text-base font-extrabold text-slate-900">PDF indirmek için üye olun</h2>
            <p className="mt-2 text-sm text-slate-600">Konu PDF&apos;leri yalnızca üyelerimize özel. Ücretsiz üye olup hemen indirebilir, ilerlemenizi de kaydedebilirsiniz.</p>
            <div className="mt-5 flex flex-col gap-2">
              <Link href={`/register?redirectTo=${encodeURIComponent(typeof window !== 'undefined' ? window.location.pathname : '/')}`} className="rounded-lg bg-sky-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-sky-700">Ücretsiz üye ol</Link>
              <Link href={`/login?redirectTo=${encodeURIComponent(typeof window !== 'undefined' ? window.location.pathname : '/')}`} className="rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">Zaten üyeyim, giriş yap</Link>
              <button type="button" onClick={() => setPdfGateOpen(false)} className="rounded-lg bg-slate-100 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200">Vazgeç</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
      <LessonSelectionSaver
        topicId={Number(topic.id)}
        containerRef={mainContentRef}
        onRequireAuth={() => setSaveGateOpen(true)}
      />
      {saveGateOpen && createPortal(
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4" onClick={() => setSaveGateOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="save-gate-title" className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-700"><Bookmark size={22} aria-hidden="true" /></div>
            <h2 id="save-gate-title" className="text-base font-extrabold text-slate-900">Notlarına kaydetmek için giriş yap</h2>
            <p className="mt-2 text-sm text-slate-600">Seçtiğin ders notlarını, konuları ve soruları kendi çalışma defterine kaydedip başarı kartında paylaşabilirsin.</p>
            <div className="mt-5 flex flex-col gap-2">
              <Link href={`/register?redirectTo=${encodeURIComponent(typeof window !== 'undefined' ? window.location.pathname : '/')}`} className="rounded-lg bg-indigo-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700">Ücretsiz üye ol</Link>
              <Link href={`/login?redirectTo=${encodeURIComponent(typeof window !== 'undefined' ? window.location.pathname : '/')}`} className="rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">Zaten üyeyim, giriş yap</Link>
              <button type="button" onClick={() => setSaveGateOpen(false)} className="rounded-lg bg-slate-100 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200">Vazgeç</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
      {topicTest.error && createPortal(<TopicTestErrorModal message={topicTest.error} onClose={topicTest.closeTest} />, document.body)}
      {activeShortVideo && createPortal(
        <TopicVideoPreviewModal meta={activeShortVideo} onClose={() => setActiveShortVideo(null)} />,
        document.body,
      )}
      {isAdmin && adminTool && <AdminTopicToolsHost topicId={Number(topic.id)} request={adminTool} onClose={closeAdminTool} />}
    </div>
  );
}
