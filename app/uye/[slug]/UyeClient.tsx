'use client';

// Üye profil ve başarı kartı (sadeleştirilmiş tek kart + sekmeli görünüm).
// Rozetler için BadgesList, ders notları/soru/konu paylaşımları için StudyNotesCard ortak bileşenleri kullanılır.
import Link from "@/app/src/components/AppLink";
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  EyeOff,
  Flame,
  MessageCircle,
  MessageSquare,
  Settings,
  Share2,
  Swords,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { AuthPrompt } from '@/app/src/components/AuthPrompt';
import { BadgesList } from '@/app/src/components/progress/Badges';
import { StudyNotesCard } from '@/app/src/components/StudyNotesCard';
import { useMyGradeSlug } from '@/app/src/hooks/useMyGradeSlug';
import { computeBadges } from '@/app/src/lib/badges';
import {
  deleteStudyItem,
  fetchPublicSavedItems,
  setStudyItemVisibility,
  type SavedStudyItem,
} from '@/app/src/lib/savedStudyItems';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';
import { renderProfileCardBlob, triggerBlobDownload } from './shareProfileCard';

type ReactionKey = 'clap' | 'fire' | 'rival';
type ProfileTab = 'badges' | 'shares' | 'qa';
type QaSubTab = 'questions' | 'answers';

type QaQuestionSummary = {
  id: number;
  body: string;
  answerCount: number;
  hasAccepted: boolean;
  createdAt: string;
};

type QaAnswerSummary = {
  id: number;
  questionId: number;
  questionBody: string;
  body: string;
  isAccepted: boolean;
  createdAt: string;
};

type QaActivity = {
  questions: QaQuestionSummary[];
  answers: QaAnswerSummary[];
};

type PublicProfile = {
  display_name: string;
  avatar_url: string | null;
  grade_name: string | null;
  member_since: string | null;
  current_streak: number;
  longest_streak?: number | null;
  active_days?: number | null;
  weekly_questions: number;
  total_questions: number;
  week_active_days?: boolean[] | null;
  favorite_lesson?: string | null;
  viewer_weekly_questions?: number | null;
  clap_count?: number | null;
  fire_count?: number | null;
  rival_count?: number | null;
  my_reaction?: ReactionKey | null;
  weekly_podium_count?: number | null;
  weekly_top10_count?: number | null;
  is_public: boolean;
  is_me: boolean;
};

type ReactionState = {
  clap: number;
  fire: number;
  rival: number;
  mine: ReactionKey | null;
};

// Genel kimlik biçimi (public_profile_slug.sql): 12 karakter harf/rakam.
const SLUG = /^[A-Za-z0-9]{12}$/;
const DAY_LABELS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] as const;

const REACTIONS: { key: ReactionKey; emoji: string; label: string }[] = [
  { key: 'clap', emoji: '👏', label: 'Tebrikler' },
  { key: 'fire', emoji: '🔥', label: 'Serin harika' },
  { key: 'rival', emoji: '🚀', label: 'Böyle devam!' },
];

function memberSinceLabel(iso: string | null) {
  if (!iso) return null;
  return new Date(`${iso}T00:00:00`).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
}

function shortDateLabel(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}

function getInitials(displayName: string): string {
  const letters = displayName
    .trim()
    .split(/\s+/)
    .map((word) => word.match(/\p{L}|\p{N}/u)?.[0] ?? '')
    .filter(Boolean);
  if (letters.length === 0) return 'Ö';
  if (letters.length === 1) return letters[0].toLocaleUpperCase('tr-TR');
  return (letters[0] + letters[letters.length - 1]).toLocaleUpperCase('tr-TR');
}

export default function UyeClient({ slug }: { slug: string }) {
  const { user, loading, supabase } = useAuth();
  const myGradeSlug = useMyGradeSlug();
  const validSlug = SLUG.test(slug);

  const [card, setCard] = useState<PublicProfile | null | 'auth_required' | undefined>(undefined);
  const [savedItems, setSavedItems] = useState<SavedStudyItem[] | null>(null);
  const [qaActivity, setQaActivity] = useState<QaActivity | null>(null);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
  const [reactions, setReactions] = useState<ReactionState>({ clap: 0, fire: 0, rival: 0, mine: null });
  const [reacting, setReacting] = useState(false);
  const [reactionHint, setReactionHint] = useState<string | null>(null);

  const [selectedTab, setSelectedTab] = useState<ProfileTab | null>(null);
  const [qaSubTab, setQaSubTab] = useState<QaSubTab>('questions');
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement | null>(null);

  const [sharingCard, setSharingCard] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (loading || !validSlug) return;
    let cancelled = false;

    const qaPromise = fetch(`/api/qa/profile/${slug}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { questions: [], answers: [] }))
      .catch(() => ({ questions: [], answers: [] })) as Promise<QaActivity>;

    Promise.all([
      supabase.rpc('get_public_profile', { p_slug: slug }),
      fetchPublicSavedItems(supabase, slug),
      qaPromise,
    ]).then(([profileRes, items, qa]) => {
      if (cancelled) return;
      const { data, error } = profileRes;
      if (error) {
        if (!user && /authentication|permission/i.test(error.message)) {
          setCard('auth_required');
          return;
        }
        setCard(null);
        return;
      }
      const row = Array.isArray(data) ? (data[0] as PublicProfile | undefined) : undefined;
      if (row) {
        setReactions({
          clap: row.clap_count ?? 0,
          fire: row.fire_count ?? 0,
          rival: row.rival_count ?? 0,
          mine: (row.my_reaction as ReactionKey | null) ?? null,
        });
      }
      setCard(row ?? null);
      setSavedItems(items);
      setQaActivity({
        questions: Array.isArray(qa?.questions) ? qa.questions : [],
        answers: Array.isArray(qa?.answers) ? qa.answers : [],
      });
      if ((qa?.questions?.length ?? 0) === 0 && (qa?.answers?.length ?? 0) > 0) {
        setQaSubTab('answers');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [loading, user, supabase, slug, validSlug]);

  useEffect(() => {
    if (!shareMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target as Node)) {
        setShareMenuOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShareMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [shareMenuOpen]);

  const podiumStats = useMemo(
    () =>
      card && card !== 'auth_required'
        ? { podiumCount: card.weekly_podium_count ?? 0, top10Count: card.weekly_top10_count ?? 0 }
        : null,
    [card]
  );

  const badges = useMemo(() => {
    if (!card || card === 'auth_required') return null;
    return computeBadges(
      {
        last7: { answered: 0, accuracy: null },
        prev7: { answered: 0, accuracy: null },
        totalAnswered: card.total_questions,
        activeDays: card.active_days ?? (card.total_questions > 0 ? 1 : 0),
        currentStreak: card.current_streak,
        longestStreak: Math.max(card.longest_streak ?? 0, card.current_streak),
      },
      podiumStats
    );
  }, [card, podiumStats]);

  const qaTotalCount = qaActivity ? qaActivity.questions.length + qaActivity.answers.length : null;
  const activeTab: ProfileTab =
    selectedTab ?? (savedItems && savedItems.length > 0 ? 'shares' : qaTotalCount && qaTotalCount > 0 ? 'qa' : 'badges');

  const shell = (body: React.ReactNode) => (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 pb-20 pt-5 sm:gap-5 sm:px-6 sm:pt-8">
        <Link
          href={user ? '/ilerlemem/siralama' : '/'}
          className={`inline-flex w-fit items-center gap-1.5 text-sm font-semibold hover:underline ${r.accent}`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {user ? 'Haftalık sıralama' : 'Ana sayfa'}
        </Link>
        {body}
      </main>
    </div>
  );

  if (!validSlug) {
    return shell(
      <section className={`flex flex-col items-center gap-3 p-8 text-center ${r.panel}`}>
        <span className={`h-12 w-12 ${r.chipBox}`} aria-hidden="true"><EyeOff className="h-5 w-5" /></span>
        <h1 className="text-xl font-bold text-default">Bu profil gizli</h1>
        <p className="text-sm text-muted-foreground">Bu üye profil kartını diğer üyelere açmamış.</p>
      </section>
    );
  }

  if (loading || card === undefined) {
    return shell(<div aria-busy="true" aria-label="Profil yükleniyor" className={`h-64 animate-pulse rounded-2xl ${r.panel}`} />);
  }

  if (card === 'auth_required') {
    return shell(<AuthPrompt message="Bu üyenin başarı kartını görmek ve yarışa katılmak için giriş yap." />);
  }

  if (!card) {
    return shell(
      <section className={`flex flex-col items-center gap-3 p-8 text-center ${r.panel}`}>
        <span className={`h-12 w-12 ${r.chipBox}`} aria-hidden="true"><EyeOff className="h-5 w-5" /></span>
        <h1 className="text-xl font-bold text-default">Bu profil gizli</h1>
        <p className="text-sm text-muted-foreground">Bu üye profil kartını diğer üyelere açmamış.</p>
      </section>
    );
  }

  const initials = getInitials(card.display_name);
  const avatarUrl =
    card.avatar_url?.trim() ||
    (card.is_me ? ((user?.user_metadata?.avatar_url as string | undefined)?.trim() ?? null) : null);
  const showAvatarImg = !!avatarUrl && failedAvatarUrl !== avatarUrl;
  const since = memberSinceLabel(card.member_since);
  const earnedBadges = badges?.filter((b) => b.earned) ?? [];
  const weekDays = Array.isArray(card.week_active_days) && card.week_active_days.length === 7 ? card.week_active_days : null;
  const activeWeekCount = weekDays ? weekDays.filter(Boolean).length : 0;
  const totalReactions = reactions.clap + reactions.fire + reactions.rival;

  const profileUrl = typeof window !== 'undefined' ? `${window.location.origin}/uye/${slug}` : `https://www.derstakip.net/uye/${slug}`;
  const shareMessage =
    card.current_streak > 0
      ? `🔥 DersTakip'te ${card.current_streak} günlük serideyim, bu hafta ${card.weekly_questions} soru çözdüm! Beni geçebilir misin? ${profileUrl}`
      : `⚡ DersTakip'te toplam ${card.total_questions} soru çözdüm! Haftalık sıralamada yarışalım: ${profileUrl}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopiedLink(true);
      setShareFeedback(null);
      setShareMenuOpen(false);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setShareFeedback('Bağlantı kopyalanamadı.');
    }
  };

  const buildCardBlob = () =>
    renderProfileCardBlob({
      displayName: card.display_name,
      avatarUrl: showAvatarImg ? avatarUrl : null,
      initials,
      gradeName: null,
      currentStreak: card.current_streak,
      weeklyQuestions: card.weekly_questions,
      totalQuestions: card.total_questions,
      weekActiveDays: weekDays ?? [false, false, false, false, false, false, false],
      favoriteLesson: null,
      earnedBadges,
    });

  const handleShareCard = async () => {
    setSharingCard(true);
    setShareFeedback(null);
    setShareMenuOpen(false);
    try {
      const blob = await buildCardBlob();
      const file = new File([blob], 'derstakip-basari-karti.png', { type: 'image/png' });
      const nav = navigator as Navigator & { canShare?: (d?: ShareData) => boolean };
      if (typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
        await nav.share({
          title: `${card.display_name} · DersTakip Başarı Kartı`,
          text: shareMessage,
          files: [file],
        });
      } else {
        triggerBlobDownload(blob, 'derstakip-basari-karti.png');
        await navigator.clipboard?.writeText(profileUrl).catch(() => undefined);
        setShareFeedback('Başarı kartı indirildi ve profil bağlantın kopyalandı.');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setShareFeedback('Kart hazırlanırken bir sorun oluştu.');
    } finally {
      setSharingCard(false);
    }
  };

  const handleDownloadCard = async () => {
    setSharingCard(true);
    setShareFeedback(null);
    setShareMenuOpen(false);
    try {
      const blob = await buildCardBlob();
      triggerBlobDownload(blob, 'derstakip-basari-karti.png');
      setShareFeedback('Başarı kartın PNG olarak indirildi.');
    } catch {
      setShareFeedback('Görsel indirilemedi.');
    } finally {
      setSharingCard(false);
    }
  };

  const handleReaction = async (key: ReactionKey) => {
    if (!user) {
      setReactionHint('Tepki bırakmak için giriş yapmalısın.');
      return;
    }
    if (reacting || card.is_me) return;
    setReactionHint(null);

    const prev = reactions;
    const nextMine = prev.mine === key ? null : key;
    const optimistic: ReactionState = {
      clap: prev.clap - (prev.mine === 'clap' ? 1 : 0) + (nextMine === 'clap' ? 1 : 0),
      fire: prev.fire - (prev.mine === 'fire' ? 1 : 0) + (nextMine === 'fire' ? 1 : 0),
      rival: prev.rival - (prev.mine === 'rival' ? 1 : 0) + (nextMine === 'rival' ? 1 : 0),
      mine: nextMine,
    };
    setReactions(optimistic);
    setReacting(true);

    try {
      const { data, error } = await supabase.rpc('react_to_public_profile', {
        p_slug: slug,
        p_reaction: nextMine,
      });
      if (error) throw error;
      const row = Array.isArray(data)
        ? (data[0] as { clap_count: number; fire_count: number; rival_count: number; my_reaction: ReactionKey | null } | undefined)
        : undefined;
      if (row) {
        setReactions({
          clap: row.clap_count,
          fire: row.fire_count,
          rival: row.rival_count,
          mine: row.my_reaction ?? null,
        });
      }
    } catch {
      setReactions(prev);
      setReactionHint('Tepki kaydedilemedi, tekrar dene.');
    } finally {
      setReacting(false);
    }
  };

  const handleDeleteSavedItem = async (id: number) => {
    const prev = savedItems;
    setSavedItems((cur) => (cur ? cur.filter((x) => x.id !== id) : cur));
    try {
      await deleteStudyItem(supabase, id);
    } catch {
      setSavedItems(prev);
    }
  };

  const handleToggleSavedPublic = async (id: number, nextPublic: boolean) => {
    const prev = savedItems;
    setSavedItems((cur) => (cur ? cur.map((x) => (x.id === id ? { ...x, isPublic: nextPublic } : x)) : cur));
    try {
      await setStudyItemVisibility(supabase, id, nextPublic);
    } catch {
      setSavedItems(prev);
    }
  };

  const viewerWeekly = typeof card.viewer_weekly_questions === 'number' ? card.viewer_weekly_questions : null;
  const duelMax = viewerWeekly !== null ? Math.max(1, card.weekly_questions, viewerWeekly) : 1;
  const diff = viewerWeekly !== null ? card.weekly_questions - viewerWeekly : 0;
  const quizHref = myGradeSlug ? `/soru-bankasi/${myGradeSlug}` : '/soru-bankasi';
  const browseLessonsHref = myGradeSlug ? `/${myGradeSlug}` : '/ders';
  const sharedCount = savedItems ? savedItems.length : null;
  const qaQuestions = qaActivity?.questions ?? [];
  const qaAnswers = qaActivity?.answers ?? [];

  return shell(
    <>
      {card.is_me && !card.is_public && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm text-amber-800 dark:text-amber-300">
          <span>Profilin şu an gizli; paylaşmak için görünür yapabilirsin.</span>
          <Link href="/profil/ayarlar" className="font-semibold underline">
            Ayarlar
          </Link>
        </div>
      )}

      {!card.is_me && !card.is_public && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm text-amber-800 dark:text-amber-300">
          Bu profil gizli — yalnızca yönetici olarak görüntülüyorsun.
        </div>
      )}

      {/* TEK BÜTÜNLEŞİK PROFİL KARTI: Kimlik + İstatistikler + Haftalık Düzen */}
      <section
        aria-labelledby="uye-ad"
        className="overflow-hidden rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] shadow-sm"
      >
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--edge)] bg-[var(--track)] sm:h-20 sm:w-20">
              {showAvatarImg ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setFailedAvatarUrl(avatarUrl)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className={`text-2xl font-bold sm:text-3xl ${r.accent}`}>{initials}</span>
              )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1 pt-0.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <h1 id="uye-ad" className="truncate text-xl font-bold tracking-tight text-default sm:text-2xl">
                    {card.display_name}
                  </h1>
                  {since && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {since} üyesi
                    </p>
                  )}
                </div>

                {card.is_me && (
                  <div className="flex shrink-0 items-center gap-1.5" ref={shareMenuRef}>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShareMenuOpen((v) => !v)}
                        disabled={sharingCard}
                        aria-expanded={shareMenuOpen}
                        aria-haspopup="menu"
                        className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold sm:text-sm disabled:opacity-60 ${r.btnNeon} ${r.btnText}`}
                      >
                        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {sharingCard ? 'Hazırlanıyor…' : 'Paylaş'}
                      </button>

                      {shareMenuOpen && (
                        <div
                          role="menu"
                          className="absolute right-0 top-11 z-20 flex w-52 flex-col gap-0.5 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] p-1.5 shadow-lg"
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => void handleShareCard()}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-default hover:bg-[var(--track)] sm:text-sm"
                          >
                            <Share2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                            Kartı paylaş
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => void handleDownloadCard()}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-default hover:bg-[var(--track)] sm:text-sm"
                          >
                            <Download className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                            PNG indir
                          </button>
                          {card.is_public && (
                            <>
                              <a
                                role="menuitem"
                                href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setShareMenuOpen(false)}
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-default hover:bg-[var(--track)] sm:text-sm"
                              >
                                <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                                WhatsApp ile gönder
                              </a>
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => void handleCopyLink()}
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-default hover:bg-[var(--track)] sm:text-sm"
                              >
                                {copiedLink ? (
                                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                                )}
                                {copiedLink ? 'Bağlantı kopyalandı' : 'Bağlantıyı kopyala'}
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <Link
                      href="/profil/ayarlar"
                      aria-label="Profil ayarları"
                      title="Profil ayarları"
                      className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--edge)] text-muted-foreground transition-colors hover:border-[var(--neon)] hover:text-default"
                    >
                      <Settings className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              {(!card.is_me || totalReactions > 0) && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label="Motivasyon tepkileri">
                  {REACTIONS.map(({ key, emoji, label }) => {
                    const active = reactions.mine === key;
                    const count = reactions[key];
                    if (card.is_me) {
                      if (count === 0) return null;
                      return (
                        <span
                          key={key}
                          title={`${label}: ${count}`}
                          className="inline-flex h-7 items-center gap-1 rounded-full border border-[var(--edge)] bg-[var(--track)]/50 px-2.5 text-xs font-semibold text-default"
                        >
                          <span aria-hidden="true">{emoji}</span>
                          <span>{count}</span>
                        </span>
                      );
                    }
                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={reacting}
                        aria-pressed={active}
                        aria-label={`${label} (${count})`}
                        title={label}
                        onClick={() => void handleReaction(key)}
                        className={`inline-flex h-8 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold transition-colors ${
                          active
                            ? `${r.neonBorder} ${r.tint} text-default`
                            : 'border-[var(--edge)] bg-transparent text-muted-foreground hover:border-[var(--neon)] hover:text-default'
                        }`}
                      >
                        <span aria-hidden="true">{emoji}</span>
                        <span className="tabular-nums">{count}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {reactionHint && (
                <p role="status" className="text-xs text-muted-foreground">
                  {reactionHint}{' '}
                  {!user && (
                    <Link href={`/login?next=/uye/${slug}`} className={`font-semibold underline ${r.accent}`}>
                      Giriş yap
                    </Link>
                  )}
                </p>
              )}

              {shareFeedback && (
                <p role="status" className={`text-xs font-medium ${r.accent}`}>
                  {shareFeedback}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* İstatistik satırı */}
        <dl className="grid grid-cols-3 divide-x divide-[var(--edge)] border-t border-[var(--edge)] bg-[var(--track)]/30">
          <div className="flex flex-col items-center gap-0.5 px-2 py-3 text-center">
            <dd className="flex items-center gap-1 text-base font-bold tabular-nums text-default sm:text-lg">
              <Flame className="h-4 w-4 shrink-0 text-orange-500" aria-hidden="true" />
              {card.current_streak} gün
            </dd>
            <dt className="text-[11px] font-medium text-muted-foreground sm:text-xs">Seri</dt>
          </div>
          <div className="flex flex-col items-center gap-0.5 px-2 py-3 text-center">
            <dd className="text-base font-bold tabular-nums text-default sm:text-lg">
              {card.weekly_questions} soru
            </dd>
            <dt className="text-[11px] font-medium text-muted-foreground sm:text-xs">Bu hafta</dt>
          </div>
          <div className="flex flex-col items-center gap-0.5 px-2 py-3 text-center">
            <dd className="text-base font-bold tabular-nums text-default sm:text-lg">
              {card.total_questions} soru
            </dd>
            <dt className="text-[11px] font-medium text-muted-foreground sm:text-xs">Toplam</dt>
          </div>
        </dl>

        {/* Haftalık aktif günler */}
        {weekDays && (
          <div className="flex flex-col gap-2.5 border-t border-[var(--edge)] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-baseline justify-between gap-3 sm:flex-col sm:gap-0">
              <span className="text-xs font-semibold text-default">Bu hafta</span>
              <span className={`text-xs font-semibold ${r.accent}`}>{activeWeekCount} / 7 gün aktif</span>
            </div>
            <ul className="grid grid-cols-7 gap-2 sm:gap-3" aria-label="Pazartesiden pazara aktif günler">
              {DAY_LABELS.map((dayName, idx) => {
                const active = Boolean(weekDays[idx]);
                return (
                  <li
                    key={dayName}
                    aria-label={`${dayName}: ${active ? 'çalışıldı' : 'henüz çalışılmadı'}`}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full transition-colors sm:h-3 sm:w-3 ${
                        active ? 'bg-[var(--neon)]' : 'bg-[var(--edge)]'
                      }`}
                    />
                    <span className={`text-[11px] font-medium ${active ? 'text-default' : 'text-muted-foreground'}`}>
                      {dayName}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      {/* REKABET / DÜELLO ŞERİDİ */}
      {!card.is_me && user && viewerWeekly !== null && (
        <section
          aria-labelledby="rekabet-baslik"
          className="flex flex-col gap-3 rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-5"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-center gap-2">
              <Swords className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
              <h2 id="rekabet-baslik" className="truncate text-sm font-bold text-default">
                Sen ({viewerWeekly}) vs. {card.display_name} ({card.weekly_questions})
              </h2>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--track)]" aria-hidden="true">
                <span
                  className="block h-full rounded-full bg-amber-500/85"
                  style={{ width: `${Math.max(3, Math.round((card.weekly_questions / duelMax) * 100))}%` }}
                />
              </span>
              <span className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--track)]" aria-hidden="true">
                <span
                  className={`block h-full rounded-full ${r.fill}`}
                  style={{ width: `${Math.max(3, Math.round((viewerWeekly / duelMax) * 100))}%` }}
                />
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              {diff > 0 ? (
                <>
                  Önüne geçmek için <b className="text-default">{diff + 1} soru</b> daha çöz.
                </>
              ) : diff === 0 ? (
                <>
                  Baş başasınız; <b className="text-default">1 soru</b> çözüp öne geç.
                </>
              ) : (
                <>
                  Bu hafta <b className="text-default">{Math.abs(diff)} soru</b> farkla öndesin.
                </>
              )}
            </p>
          </div>

          <Link
            href={quizHref}
            className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold sm:text-sm ${r.btnNeon} ${r.btnText}`}
          >
            Soru Çöz
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      )}

      {/* MİSAFİR DAVET ŞERİDİ */}
      {!user && (
        <section
          aria-labelledby="davet-baslik"
          className="flex flex-col gap-3 rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <h2 id="davet-baslik" className="text-sm font-bold text-default sm:text-base">
              Sen de {card.display_name} ile yarış
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              Ücretsiz katıl, haftalık sıralamaya gir ve rozetleri topla.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/login?next=/uye/${slug}`}
              className={`inline-flex h-9 items-center rounded-lg px-3 text-xs font-semibold sm:text-sm ${r.btnGhost}`}
            >
              Giriş
            </Link>
            <Link
              href="/register"
              className={`inline-flex h-9 items-center gap-1 rounded-lg px-3.5 text-xs font-bold sm:text-sm ${r.btnNeon} ${r.btnText}`}
            >
              Katıl
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* SEKMELİ İÇERİK: Rozetler / Paylaşımlar / Soru-Cevap */}
      <div className="flex flex-col gap-4">
        <div
          role="tablist"
          aria-label="Profil bölümleri"
          className="flex gap-1 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] p-1"
        >
          <button
            type="button"
            role="tab"
            id="tab-badges"
            aria-selected={activeTab === 'badges'}
            aria-controls="panel-badges"
            onClick={() => setSelectedTab('badges')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
              activeTab === 'badges'
                ? `${r.tint} ${r.accent}`
                : 'text-muted-foreground hover:text-default'
            }`}
          >
            <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Rozetler</span>
            {badges && (
              <span className="hidden text-[11px] opacity-80 tabular-nums sm:inline">
                {earnedBadges.length}/{badges.length}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            id="tab-shares"
            aria-selected={activeTab === 'shares'}
            aria-controls="panel-shares"
            onClick={() => setSelectedTab('shares')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
              activeTab === 'shares'
                ? `${r.tint} ${r.accent}`
                : 'text-muted-foreground hover:text-default'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Paylaşımlar</span>
            {sharedCount !== null && (
              <span className="hidden text-[11px] opacity-80 tabular-nums sm:inline">{sharedCount}</span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            id="tab-qa"
            aria-selected={activeTab === 'qa'}
            aria-controls="panel-qa"
            onClick={() => setSelectedTab('qa')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
              activeTab === 'qa'
                ? `${r.tint} ${r.accent}`
                : 'text-muted-foreground hover:text-default'
            }`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{card.is_me ? 'Sorularım / Cevaplarım' : 'Soru-Cevap'}</span>
            {qaTotalCount !== null && (
              <span className="hidden text-[11px] opacity-80 tabular-nums sm:inline">{qaTotalCount}</span>
            )}
          </button>
        </div>

        {activeTab === 'badges' ? (
          <div role="tabpanel" id="panel-badges" aria-labelledby="tab-badges">
            <BadgesList
              badges={badges}
              title={card.is_me ? 'Rozetlerim' : 'Rozetler'}
              headingId="uye-rozetler"
              hideLockedProgress={!card.is_me}
              podiumStats={podiumStats}
            />
          </div>
        ) : activeTab === 'shares' ? (
          <div role="tabpanel" id="panel-shares" aria-labelledby="tab-shares">
            <StudyNotesCard
              items={savedItems}
              isOwner={card.is_me}
              author={{
                displayName: card.display_name,
                avatarUrl: showAvatarImg ? avatarUrl : null,
                initials,
              }}
              title={card.is_me ? 'Ders Notlarım ve Paylaşımlarım' : 'Paylaştığı Notlar ve Sorular'}
              headingId="uye-ders-notlari"
              emptyBrowseHref={browseLessonsHref}
              onDelete={card.is_me ? handleDeleteSavedItem : undefined}
              onTogglePublic={card.is_me ? handleToggleSavedPublic : undefined}
            />
          </div>
        ) : (
          <div
            role="tabpanel"
            id="panel-qa"
            aria-labelledby="tab-qa"
            className="flex flex-col gap-3 rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setQaSubTab('questions')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    qaSubTab === 'questions'
                      ? `${r.neonBorder} ${r.tint} ${r.accent}`
                      : 'border-[var(--edge)] text-muted-foreground hover:text-default'
                  }`}
                >
                  {card.is_me ? 'Sorularım' : 'Soruları'} ({qaQuestions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setQaSubTab('answers')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    qaSubTab === 'answers'
                      ? `${r.neonBorder} ${r.tint} ${r.accent}`
                      : 'border-[var(--edge)] text-muted-foreground hover:text-default'
                  }`}
                >
                  {card.is_me ? 'Cevaplarım' : 'Cevapları'} ({qaAnswers.length})
                </button>
              </div>

              <Link href="/soru-cevap" className={`inline-flex items-center gap-1 text-xs font-semibold hover:underline ${r.accent}`}>
                Soru-Cevap&apos;a git
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {!qaActivity ? (
              <div aria-busy="true" className="h-24 animate-pulse rounded-xl bg-[var(--track)]" />
            ) : qaSubTab === 'questions' ? (
              qaQuestions.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  {card.is_me
                    ? 'Soru-Cevap bölümünde henüz bir soru sormadın.'
                    : 'Soru-Cevap bölümünde henüz paylaşılan bir sorusu yok.'}
                </p>
              ) : (
                <ul className="flex flex-col divide-y divide-[var(--edge)]">
                  {qaQuestions.map((q) => (
                    <li key={q.id} className="flex flex-col gap-1.5 py-3 first:pt-1 last:pb-1">
                      <p className="line-clamp-3 text-sm text-default">{q.body}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span>{shortDateLabel(q.createdAt)}</span>
                        <span>{q.answerCount} cevap</span>
                        {q.hasAccepted && (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Çözüldü
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )
            ) : qaAnswers.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                {card.is_me
                  ? 'Soru-Cevap bölümünde henüz bir cevap yazmadın.'
                  : 'Soru-Cevap bölümünde henüz paylaşılan bir cevabı yok.'}
              </p>
            ) : (
              <ul className="flex flex-col divide-y divide-[var(--edge)]">
                {qaAnswers.map((a) => (
                  <li key={a.id} className="flex flex-col gap-1.5 py-3 first:pt-1 last:pb-1">
                    <p className="line-clamp-1 border-l-2 border-[var(--edge)] pl-2.5 text-xs text-muted-foreground">
                      {a.questionBody}
                    </p>
                    <p className="line-clamp-3 text-sm text-default">{a.body}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span>{shortDateLabel(a.createdAt)}</span>
                      {a.isAccepted && (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          En iyi cevap
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </>
  );
}
