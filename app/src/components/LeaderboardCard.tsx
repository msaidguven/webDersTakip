'use client';

import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import Link from "@/app/src/components/AppLink";
import { useAuth } from '../context/AuthContext';
import {
  annotatePreviousWinners,
  getMonthlyLeaderboard,
  getWeeklyLeaderboard,
  LeaderboardEntry,
} from '../lib/leaderboard';
import {
  currentWeekStartDateString,
  formatMonthLabel,
  formatWeekRangeLabel,
  previousMonthStartDateString,
  previousWeekStartDateString,
} from '../lib/dashboardDate';
import { onQuizModalClosed } from '../lib/panelRefreshBridge';
import { useIsAdmin } from '../hooks/useIsAdmin';
import r from './robotic/robotic.module.css';
import s from './Leaderboard.module.css';

// Görünüm (2026-10-19): robotik tema + yarışma öğeleri — ilk 3 için metalik kürsü, "senin konumun"
// modülü (üst sıraya yaklaşma çubuğu), lidere göre dolan enerji çubuklu liste. Kök tema sınıfı sayfada.

function cx(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(' ');
}

// showRealMark: sadece admin için gerçek öğrencinin yanında "(G)" (sahte kayıtlardan ayırmak için).
// Profilini açmış üyenin adı kartına (/uye/<slug>) gider; kapalı profil ve sahte kayıtlar düz metin.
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

const AVATAR_TONES = [s.tone0, s.tone1, s.tone2, s.tone3, s.tone4, s.tone5] as const;

function pickAvatarTone(displayName: string): string {
  let hash = 0;
  for (let i = 0; i < displayName.length; i++) {
    hash = (Math.imul(31, hash) + displayName.charCodeAt(i)) | 0;
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}

function StudentAvatar({ entry, variant }: { entry: LeaderboardEntry; variant: 'podium' | 'row' | 'me' }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const url = entry.avatarUrl?.trim() || null;
  const showImg = !!url && failedUrl !== url;
  const initials = getInitials(entry.displayName);

  const badge = (
    <span
      className={cx(
        s.avatar,
        variant === 'podium' ? s.avatarPodium : variant === 'me' ? s.meAvatar : s.avatarRow,
        !showImg && pickAvatarTone(entry.displayName)
      )}
      aria-hidden="true"
    >
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(url)}
          className={s.avatarImg}
        />
      ) : (
        initials
      )}
    </span>
  );

  if (!entry.publicSlug) return badge;
  return (
    <Link
      href={`/uye/${entry.publicSlug}`}
      tabIndex={-1}
      aria-hidden="true"
      className={s.avatarLink}
    >
      {badge}
    </Link>
  );
}

function Name({
  entry,
  showRealMark,
  showPrivateHint = false,
  onPrivateToggle,
}: {
  entry: LeaderboardEntry;
  showRealMark: boolean;
  showPrivateHint?: boolean;
  onPrivateToggle?: () => void;
}) {
  const label = entry.isMe ? 'Sen' : entry.displayName;
  return (
    <>
      {entry.publicSlug ? (
        <Link
          href={`/uye/${entry.publicSlug}`}
          className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
          title={entry.isMe ? 'Kartını gör' : `${entry.displayName} profilini gör`}
        >
          {label}
        </Link>
      ) : showPrivateHint && !entry.isMe && onPrivateToggle ? (
        <button
          type="button"
          onClick={onPrivateToggle}
          className={s.privateNameBtn}
          title="Bu profil gizli"
          aria-label={`${entry.displayName} — bu profil gizli`}
        >
          <span className={s.privateNameText}>{label}</span>
          <Lock className={s.privateLock} aria-hidden="true" />
        </button>
      ) : (
        label
      )}
      {showRealMark && entry.isReal && <span className="ml-1.5 text-xs font-black text-emerald-600 dark:text-emerald-400">(G)</span>}
    </>
  );
}

function usePrivateHint() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 2400);
    return () => window.clearTimeout(timer);
  }, [open]);

  const toggle = () => setOpen((prev) => !prev);
  return { open, toggle };
}

function PrivateHintBadge({ onPodium = false }: { onPodium?: boolean }) {
  return (
    <span role="status" className={cx(s.privateHint, onPodium && s.privateHintPodium)}>
      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
      Bu profil gizli
    </span>
  );
}

const PREV_MEDAL = { 1: '👑', 2: '🥈', 3: '🥉' } as const;
const PREV_STYLE = { 1: s.prev1, 2: s.prev2, 3: s.prev3 } as const;

function PrevWeekBadge({ rank, onPodium = false }: { rank: 1 | 2 | 3; onPodium?: boolean }) {
  return (
    <span
      className={cx(s.prevBadge, onPodium ? s.prevBadgePodium : PREV_STYLE[rank])}
      title={`Geçen haftayı ${rank}. sırada tamamladı`}
    >
      <span aria-hidden="true">{PREV_MEDAL[rank]}</span>
      Geçen hafta {rank}.
    </span>
  );
}

const PODIUM_STYLE = { 1: s.gold, 2: s.silver, 3: s.bronze } as const;

function PodiumStep({
  entry,
  showRealMark,
  showPrivateHint,
}: {
  entry: LeaderboardEntry;
  showRealMark: boolean;
  showPrivateHint: boolean;
}) {
  const hint = usePrivateHint();
  return (
    <li className={cx(s.step, PODIUM_STYLE[entry.rank as 1 | 2 | 3], entry.isMe && s.stepMe)}>
      {entry.rank === 1 && <span className={s.crown} aria-hidden="true">👑</span>}
      <div className={s.podiumAvatarWrap}>
        <StudentAvatar entry={entry} variant="podium" />
        <span className={s.medalBadge} aria-label={`${entry.rank}. sıra`}>{entry.rank}</span>
      </div>
      <span className={s.stepName}>
        <Name
          entry={entry}
          showRealMark={showRealMark}
          showPrivateHint={showPrivateHint}
          onPrivateToggle={hint.toggle}
        />
      </span>
      <span className={s.stepScore}>{entry.totalQuestions} soru</span>
      {entry.prevRank && <PrevWeekBadge rank={entry.prevRank} onPodium />}
      {hint.open && <PrivateHintBadge onPodium />}
    </li>
  );
}

export function Podium({
  entries,
  showRealMark,
  showPrivateHint = false,
}: {
  entries: LeaderboardEntry[];
  showRealMark: boolean;
  showPrivateHint?: boolean;
}) {
  // Görsel sıra: 2 · 1 · 3 (birinci ortada, en yüksek basamak).
  const byRank = (n: number) => entries.find((e) => e.rank === n);
  const slots = [byRank(2), byRank(1), byRank(3)];
  return (
    <ol className={s.podium} aria-label="İlk üç">
      {slots.map((e, i) =>
        e ? (
          <PodiumStep key={e.rank} entry={e} showRealMark={showRealMark} showPrivateHint={showPrivateHint} />
        ) : (
          <li key={`bos-${i}`} aria-hidden="true" />
        )
      )}
    </ol>
  );
}

export function Row({
  entry,
  max,
  showRealMark,
  showPrivateHint = false,
}: {
  entry: LeaderboardEntry;
  max: number;
  showRealMark: boolean;
  showPrivateHint?: boolean;
}) {
  const hint = usePrivateHint();
  return (
    <li className={cx(s.row, r.item, entry.isMe && s.rowMe)}>
      <span className={cx(s.rank, r.chipBox)}>{entry.rank}</span>
      <StudentAvatar entry={entry} variant="row" />
      <span className={s.rowMain}>
        <span className={s.rowNameLine}>
          <span className={s.rowName}>
            <Name
              entry={entry}
              showRealMark={showRealMark}
              showPrivateHint={showPrivateHint}
              onPrivateToggle={hint.toggle}
            />
          </span>
          {entry.prevRank && <PrevWeekBadge rank={entry.prevRank} />}
          {hint.open && <PrivateHintBadge />}
        </span>
        <span className={s.energy} aria-hidden="true">
          <span className={s.energyFill} style={{ width: `${max ? Math.max(4, (entry.totalQuestions / max) * 100) : 0}%` }} />
        </span>
      </span>
      <span className={s.rowScore}>{entry.totalQuestions} soru</span>
    </li>
  );
}

function enrichMeAvatar(entries: LeaderboardEntry[], metaAvatar: string | null): LeaderboardEntry[] {
  if (!metaAvatar) return entries;
  return entries.map((e) => (e.isMe && !e.avatarUrl ? { ...e, avatarUrl: metaAvatar } : e));
}

interface LeaderboardCardProps {
  limit?: number;
  showSeeAll?: boolean;
  showPreviousWeek?: boolean;
}

// Haftalık sıralama — 2026-09-29'dan beri TÜM SINIFLAR tek liste (öğrenci sayısı az; bkz.
// weekly_leaderboard_all_grades.sql), geçici sahte kayıtlarla karışık (leaderboardSeed.ts).
// 2026-10-02'den beri tam ad (kullanıcı kararı) ya da öğrencinin seçtiği takma ad; isim sunucuda
// belirlenir (leaderboard_display_name, bkz. leaderboard_full_names_and_nickname.sql).
export function LeaderboardCard({ limit = 5, showSeeAll = true, showPreviousWeek = false }: LeaderboardCardProps) {
  const { user, supabase } = useAuth();
  const isAdmin = useIsAdmin();
  const [entries, setEntries] = useState<LeaderboardEntry[] | null>(null);
  const [prevEntries, setPrevEntries] = useState<LeaderboardEntry[] | null>(null);
  const [prevMonthEntries, setPrevMonthEntries] = useState<LeaderboardEntry[] | null>(null);
  const [weekTab, setWeekTab] = useState<'current' | 'previous' | 'prevMonth'>('current');

  useEffect(() => {
    // user.id'ye bakıyor, ham user nesnesine değil — AuthContext sekme odağa her geldiğinde
    // aynı kullanıcı için bile yeni bir user nesnesi üretiyor; burada tutulsaydı sekme
    // değiştirip dönüşte sıralama gereksiz yere yeniden çekilirdi.
    if (!user) return;
    let cancelled = false;
    const currentWeek = currentWeekStartDateString();
    const prevWeek = previousWeekStartDateString();
    const prevMonth = previousMonthStartDateString();
    Promise.all([
      getWeeklyLeaderboard(supabase, currentWeek),
      showPreviousWeek ? getWeeklyLeaderboard(supabase, prevWeek) : Promise.resolve(null),
      showPreviousWeek ? getMonthlyLeaderboard(supabase, prevMonth) : Promise.resolve(null),
    ]).then(([cur, prev, prevMonthRes]) => {
      if (cancelled) return;
      setEntries(cur);
      if (prev !== null) setPrevEntries(prev);
      if (prevMonthRes !== null) setPrevMonthEntries(prevMonthRes);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, supabase, showPreviousWeek]);

  // Quiz modalı kapanınca sıralamayı sessizce tazele (eski veri ekranda kalır, yenisi gelince değişir).
  useEffect(() => {
    if (!user) return;
    return onQuizModalClosed(() => {
      getWeeklyLeaderboard(supabase).then((result) => setEntries(result));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, supabase]);

  if (!user) return null;

  if (entries === null) {
    return <div aria-busy="true" aria-label="Sıralama yükleniyor" className={cx('h-80 animate-pulse rounded-[18px]', r.panel)} />;
  }

  const metaAvatar = (user.user_metadata?.avatar_url as string | undefined) || null;
  const enrichedCurrent = enrichMeAvatar(entries, metaAvatar);
  const enrichedPrev = prevEntries ? enrichMeAvatar(prevEntries, metaAvatar) : [];
  const enrichedPrevMonth = prevMonthEntries ? enrichMeAvatar(prevMonthEntries, metaAvatar) : [];
  const hasPrevious = showPreviousWeek && enrichedPrev.length > 0;
  const hasPrevMonth = showPreviousWeek && enrichedPrevMonth.length > 0;
  const hasAnyArchive = hasPrevious || hasPrevMonth;
  const currentWeekLabel = formatWeekRangeLabel(currentWeekStartDateString());
  const prevWeekLabel = formatWeekRangeLabel(previousWeekStartDateString());
  const prevMonthLabel = formatMonthLabel(previousMonthStartDateString());

  const isViewingPrevious = weekTab === 'previous' && hasPrevious;
  const isViewingPrevMonth = weekTab === 'prevMonth' && hasPrevMonth;
  const isViewingPast = isViewingPrevious || isViewingPrevMonth;

  const activePeriodLabel = isViewingPrevMonth
    ? `${prevMonthLabel} ayı`
    : isViewingPrevious
      ? prevWeekLabel
      : currentWeekLabel;

  const activeEntries = isViewingPrevMonth
    ? enrichedPrevMonth
    : isViewingPrevious
      ? enrichedPrev
      : hasPrevious
        ? annotatePreviousWinners(enrichedCurrent, enrichedPrev)
        : enrichedCurrent;

  const me = activeEntries.find((e) => e.isMe);
  const topEntries = activeEntries.slice(0, limit);
  // Bir üst sıradakini geçmek için gereken soru — eşitlikte user_id'ye göre sıralandığı için
  // (bkz. get_weekly_leaderboard) geçmek kesin olarak +1 ister.
  const above = !isViewingPast && me && me.rank > 1 ? activeEntries[me.rank - 2] : null;
  const questionsToPass = above && me ? above.totalQuestions - me.totalQuestions + 1 : null;
  const showMeSeparately = !!me && !topEntries.some((e) => e.isMe);
  const max = activeEntries[0]?.totalQuestions ?? 0;
  const podium = topEntries.filter((e) => e.rank <= 3);
  const rest = topEntries.filter((e) => e.rank > 3);

  const meSectionLabel = isViewingPrevMonth
    ? `${prevMonthLabel} ayındaki konumun`
    : isViewingPrevious
      ? 'Geçen haftaki konumun'
      : 'Senin konumun';

  return (
    <div className="flex flex-col gap-5">
      {hasAnyArchive && (
        <div className={s.periodBar}>
          <div className={s.periodTabs} role="tablist" aria-label="Dönem seçimi">
            <button
              type="button"
              role="tab"
              aria-selected={weekTab === 'current'}
              onClick={() => setWeekTab('current')}
              className={cx(s.periodTab, weekTab === 'current' && s.periodTabActive)}
            >
              Bu hafta
            </button>
            {hasPrevious && (
              <button
                type="button"
                role="tab"
                aria-selected={weekTab === 'previous'}
                onClick={() => setWeekTab('previous')}
                className={cx(s.periodTab, weekTab === 'previous' && s.periodTabActive)}
              >
                Geçen hafta
              </button>
            )}
            {hasPrevMonth && (
              <button
                type="button"
                role="tab"
                aria-selected={weekTab === 'prevMonth'}
                onClick={() => setWeekTab('prevMonth')}
                className={cx(s.periodTab, weekTab === 'prevMonth' && s.periodTabActive)}
              >
                {prevMonthLabel}
              </button>
            )}
          </div>
          <span className={s.periodDate}>{activePeriodLabel}</span>
        </div>
      )}

      {me && (
        <section aria-label={meSectionLabel} className={cx(r.panel, s.me)}>
          <div className={s.meSide}>
            <StudentAvatar entry={me} variant="me" />
            <div className={s.meRank}>
              <div className="text-center">
                <div className={s.meRankNo}>{me.rank}</div>
                <div className={s.meRankLbl}>SIRA</div>
              </div>
            </div>
          </div>
          <div className={s.meText}>
            <span className={r.label}>
              {meSectionLabel} · {me.totalQuestions} soru
            </span>
            <p className={s.meLine}>
              {isViewingPrevMonth ? (
                me.rank <= 3 ? (
                  <>🏆 {prevMonthLabel} ayını <b>{me.rank}. sırada</b> tamamladın!</>
                ) : (
                  <>{prevMonthLabel} ayını <b>{me.rank}. sırada</b> tamamladın.</>
                )
              ) : isViewingPrevious ? (
                me.rank <= 3 ? (
                  <>🏆 Geçen haftayı <b>{me.rank}. sırada</b> tamamladın!</>
                ) : (
                  <>Geçen haftayı <b>{me.rank}. sırada</b> tamamladın.</>
                )
              ) : me.rank === 1 ? (
                <>🥇 Bu hafta <b>1. sıradasın</b>, yerini koru!</>
              ) : (
                <>
                  <b>{me.rank - 1}. sıraya</b> çıkmak için <b>{questionsToPass} soru</b> daha çöz.
                </>
              )}
            </p>
            {above && (
              <span className={r.track} role="img" aria-label={`Bir üst sıraya yaklaşma: ${me.totalQuestions}/${above.totalQuestions + 1}`}>
                <span className={cx('block', r.fill)} style={{ width: `${Math.min(100, (me.totalQuestions / (above.totalQuestions + 1)) * 100)}%` }} />
              </span>
            )}
          </div>
        </section>
      )}

      {activeEntries.length === 0 ? (
        <p className={cx('p-6 text-center text-sm text-muted-foreground', r.panel)}>
          Bu hafta henüz sıralama yok — soru çözmeye başla, ilk sen gir.
        </p>
      ) : (
        <>
          {podium.length > 0 && <Podium entries={podium} showRealMark={isAdmin} showPrivateHint />}
          {(rest.length > 0 || showMeSeparately) && (
            <ol className={s.rows} aria-label="Sıralama">
              {rest.map((entry) => (
                <Row key={entry.rank} entry={entry} max={max} showRealMark={isAdmin} showPrivateHint />
              ))}
              {showMeSeparately && me && (
                <>
                  <li className={s.gap} aria-hidden="true">•••</li>
                  <Row entry={me} max={max} showRealMark={isAdmin} showPrivateHint />
                </>
              )}
            </ol>
          )}
        </>
      )}

      {showSeeAll && activeEntries.length > 0 && (
        <Link href="/ilerlemem/siralama" className={cx('w-fit text-sm font-semibold hover:underline', r.accent)}>
          Tümünü gör →
        </Link>
      )}
    </div>
  );
}
