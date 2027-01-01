'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from "@/app/src/components/AppLink";
import { useRouter, useSearchParams } from 'next/navigation';
import { useSWRConfig } from 'swr';
import { createClient, createStorageClient } from '@/utils/supabase/client';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { getProfileStats } from '@/app/src/lib/profileStats';
import { getMyComments, type MyComment } from '@/app/src/lib/myComments';
import {
  deleteStudyItem,
  fetchMySavedItems,
  setStudyItemVisibility,
  type SavedStudyItem,
} from '@/app/src/lib/savedStudyItems';
import { StudyNotesCard } from '@/app/src/components/StudyNotesCard';
import { AuthPrompt } from '@/app/src/components/AuthPrompt';
import { safeRedirectPath } from '@/app/src/lib/safeRedirect';
import { LogOut, Camera, Flag, BarChart3, Bookmark, MessageSquare, BookMarked, AlertTriangle, UserRound, School, Bell, Shield, ChevronRight, Flame, Award, ClipboardCheck, CheckCircle2, XCircle, Layers, type LucideIcon } from 'lucide-react';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';
import { clearMyProfileCache } from '@/app/src/lib/myProfileClient';
import { PublicProfileToggle } from './PublicProfileToggle';
import { TeacherProfile } from './TeacherProfile';
import { StudentJoinClassCard } from '@/app/src/components/StudentJoinClassCard';
import { PersonalInfoCard, SchoolInfoCard } from './AccountCards';
import { AvatarPickerModal } from './AvatarPickerModal';
import { SettingsCard } from './SettingsCard';
import { SecurityCard } from './SecurityCard';
import { SchoolPicker, type SchoolValue } from '@/app/src/components/SchoolPicker';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import type { HighSchoolType } from '@/app/src/lib/highSchoolType';
import { PresetAvatarGrid } from '@/app/src/components/PresetAvatarGrid';
import { DEFAULT_STUDENT_AVATAR_URL, DEFAULT_TEACHER_AVATAR_URL, isPresetAvatarUrl } from '@/app/src/lib/presetAvatars';

export interface ProfileRow {
  full_name: string | null;
  username: string | null;
  nickname: string | null;
  use_nickname: boolean;
  avatar_url: string | null;
  grade_id: number | null;
  city_id: number | null;
  district_id: number | null;
  school_id: number | null;
  school_name: string | null;
  high_school_type?: HighSchoolType | null;
  role: 'student' | 'teacher' | 'admin' | null;
  is_verified: boolean | null;
  email_verified_at?: string | null;
  onboarding_completed: boolean;
  /** Üye profil kartı diğer üyelere açık mı (varsayılan kapalı; public_profile_card.sql). */
  public_profile?: boolean;
  /** Kartın genel kimliği (/uye/<slug>); asıl hesap kimliği URL'de kullanılmaz. */
  public_slug?: string | null;
  /** Hesap silme isteği varsa tarih (30 gün bekleme süresi). */
  deletion_requested_at?: string | null;
}

interface UserStats {
  totalTests: number;
  totalQuestions: number;
  correctAnswers: number;
  averageScore: number;
  accuracy: number;
  mastery: number;
  streakDays: number;
}

// Profil (2026-10-20): sade robotik tema — üç oran halkası tek neon vurguyla, sayaçlar gösterge kutusu.
const STAT_RINGS = [
  { key: 'accuracy', title: 'Doğruluk', description: 'Çözdüğün soruların doğru cevap oranı' },
  { key: 'coverage', title: 'Kapsam', description: 'Soru çözdüğün konuların tüm konulara oranı' },
  { key: 'mastery', title: 'Ustalık', description: 'Tam öğrendiğin soruların oranı' },
] as const;

function StatRing({
  value,
  title,
  description,
  sublabel,
  note,
}: {
  value: number;
  title: string;
  description: string;
  sublabel?: string;
  note?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`flex flex-col items-center gap-2 p-3 text-center sm:gap-3 sm:p-5 ${r.panel}`}>
      <div
        className="relative grid h-16 w-16 place-items-center rounded-full sm:h-24 sm:w-24"
        style={{ background: `conic-gradient(var(--neon) 0 ${pct}%, var(--track) 0 100%)` }}
        role="img"
        aria-label={`${title}: %${pct}${sublabel ? ` ${sublabel}` : ''}`}
      >
        <span className="absolute inset-[5px] rounded-full sm:inset-[7px]" style={{ background: 'var(--panel-solid)' }} />
        <span className={`relative text-base sm:text-xl ${r.statValue}`}>%{pct}</span>
      </div>
      <div className="min-w-0">
        <p className={`text-xs font-bold uppercase text-default sm:text-sm ${r.display}`}>
          {title}
          {sublabel && <span className="ml-1 hidden font-sans text-xs font-medium normal-case text-muted-foreground sm:inline">{sublabel}</span>}
        </p>
        <p className="mt-1 hidden text-[11px] leading-snug text-muted-foreground sm:block">{description}</p>
        {note && <p className="mt-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400 sm:mt-1 sm:text-[11px]">{note}</p>}
      </div>
    </div>
  );
}

type StatTone = 'fire' | 'neon' | 'indigo' | 'emerald' | 'rose' | 'slate';

const STAT_TONE_STYLES: Record<StatTone, { card: string; chip: string; value: string }> = {
  fire: {
    card: 'border-amber-500/35 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent',
    chip: 'border-amber-500/30 bg-amber-500/15 text-amber-500',
    value: 'text-amber-600 dark:text-amber-400',
  },
  neon: {
    card: 'border-cyan-500/35 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent',
    chip: 'border-cyan-500/30 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    value: 'text-cyan-600 dark:text-cyan-400',
  },
  indigo: {
    card: '',
    chip: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-500 dark:text-indigo-400',
    value: '',
  },
  emerald: {
    card: '',
    chip: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    value: 'text-emerald-600 dark:text-emerald-400',
  },
  rose: {
    card: '',
    chip: 'border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-400',
    value: 'text-rose-600 dark:text-rose-400',
  },
  slate: {
    card: '',
    chip: 'border-[var(--edge)] bg-[var(--track)]/60 text-muted-foreground',
    value: '',
  },
};

function MiniStat({
  value,
  label,
  Icon,
  tone = 'slate',
  hint,
  className = '',
}: {
  value: string | number;
  label: string;
  Icon: LucideIcon;
  tone?: StatTone;
  hint?: string;
  className?: string;
}) {
  const s = STAT_TONE_STYLES[tone];
  return (
    <div className={`flex items-center gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-3.5 sm:py-3 ${r.stat} ${s.card} ${className}`}>
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border sm:h-9 sm:w-9 ${s.chip}`} aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <span className={`block truncate !tracking-[0.07em] sm:!tracking-[0.18em] ${r.label}`}>{label}</span>
        <div className="mt-0.5 flex items-baseline gap-1.5">
          <span className={`text-lg sm:text-xl ${r.statValue} ${s.value}`}>{value}</span>
          {hint && <span className="truncate text-[11px] font-medium text-muted-foreground">{hint}</span>}
        </div>
      </div>
    </div>
  );
}

// Avatar'ı sunucuya göndermeden ÖNCE tarayıcıda WebP'ye çevirip 512px'e küçültüyoruz
// (kullanıcı isteği, 2026-09-12) — hem yükleme boyutu ciddi düşüyor (telefon kamerası
// fotoğrafı birkaç MB'tan genelde birkaç yüz KB'a iniyor) hem de storage'daki dosya adı
// artık HER ZAMAN tek bir sabit uzantı (.webp) kullanıyor, "hangi uzantıyla yüklenmiş"
// belirsizliği ortadan kalkıyor.
async function fileToWebp(file: File, maxSize = 512, quality = 0.85): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Tarayıcın görsel dönüştürmeyi desteklemiyor');
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Görsel dönüştürülemedi'))), 'image/webp', quality);
  });
}

export default function ProfilClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { mutate: swrMutate } = useSWRConfig();
  const { user: authUser, loading: authLoading, supabase } = useAuth();

  // Google/OAuth ile İLK giriş yapan kullanıcı buraya, asıl gideceği yere gitmeden ÖNCE
  // yönlendirilir (bkz. app/auth/callback/route.ts) — öğrenci/öğretmen + sınıf/branş
  // seçimini tamamladıktan sonra bu adrese devam eder (yoksa anasayfaya — "Bugünkü görevin" orada).
  // Açık yönlendirme önlemi (bkz. safeRedirect.ts) — ?next= dışarıdan gelebiliyor.
  const nextAfterOnboarding = safeRedirectPath(searchParams?.get('next'), '/');

  const email = authUser?.email;
  const effectiveRole = useProfileRole();

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);
  const [avatarNotice, setAvatarNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  type ProfileTab = 'genel' | 'bilgiler' | 'okul' | 'notlar' | 'yorumlar' | 'tercihler' | 'guvenlik';
  const VALID_TABS: readonly ProfileTab[] = ['genel', 'bilgiler', 'okul', 'notlar', 'yorumlar', 'tercihler', 'guvenlik'];
  const rawTab = searchParams?.get('sekme');
  const activeTab: ProfileTab = VALID_TABS.includes(rawTab as ProfileTab) ? (rawTab as ProfileTab) : 'genel';

  const selectTab = (tab: ProfileTab) => {
    const url = tab === 'genel' ? '/profil' : `/profil?sekme=${tab}`;
    router.replace(url, { scroll: false });
  };

  const [stats, setStats] = useState<UserStats | null>(null);
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [gradeName, setGradeName] = useState<string | null>(null);
  const [comments, setComments] = useState<MyComment[] | null>(null);
  const [savedItems, setSavedItems] = useState<SavedStudyItem[] | null>(null);
  // Kapsam konu bazlı (2026-10-20, kullanıcı isteği: ünite bazlı oran çok yavaş artıyordu): en az bir
  // sorusunu çözdüğün konular ÷ sınıfındaki tüm konular (sorusu henüz olmayanlar dahil). Veri İlerlemem'le
  // aynı önbellekten — ek istek yok. Sınıf seçilmemişse (mastery === null) 0.
  const { data: mastery } = useTopicMastery();
  const coverage = (() => {
    if (!mastery) return 0;
    let touched = 0;
    let total = 0;
    for (const l of mastery.lessons) {
      touched += l.topics.filter((t) => t.solved > 0).length;
      total += l.topics.length + l.upcoming;
    }
    return total > 0 ? Math.round((touched / total) * 100) : 0;
  })();

  const displayFullName = fullName || (authUser?.user_metadata?.full_name as string | undefined) || authUser?.email?.split('@')[0] || '';
  const displayAvatarUrl = avatarUrl ?? ((authUser?.user_metadata?.avatar_url as string | undefined) || null);

  // Kabuk (Sidebar/TopBar) auth çözülür çözülmez hemen çizilsin diye stats ve
  // profil bilgisi ayrı ayrı, arka planda dolduruluyor — sayfanın tamamını bloklayan
  // tek bir server-side fetch YOK artık (bkz. /api/profile/update GET'i).
  useEffect(() => {
    if (!authUser) return;
    let cancelled = false;
    getProfileStats(supabase, authUser.id).then((result) => {
      if (!cancelled) setStats(result);
    });
    return () => {
      cancelled = true;
    };
  }, [supabase, authUser]);

  useEffect(() => {
    if (!authUser) return;
    let cancelled = false;
    fetch('/api/profile/update')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { profile: ProfileRow | null; gradeName: string | null } | null) => {
        if (cancelled || !data) return;
        setProfile(data.profile);
        setGradeName(data.gradeName);
        // profiles tablosu ad/avatar için gerçek kaynak (bkz. auth/callback ve
        // panel/aktiviteler, panel/siralama, UnitDiscussion — hepsi buradan okur);
        // auth.user_metadata sadece kayıt anındaki ilk değerin bir kopyası, güncel
        // olmayabilir. Yüklenince gerçek değer varsa onunla üzerine yazıyoruz.
        if (data.profile?.full_name) setFullName(data.profile.full_name);
        if (data.profile?.avatar_url) setAvatarUrl(data.profile.avatar_url);
        setUsername(data.profile?.username ?? null);
      });
    return () => {
      cancelled = true;
    };
  }, [authUser]);

  useEffect(() => {
    if (!authUser) return;
    let cancelled = false;
    getMyComments(supabase, authUser.id).then((result) => {
      if (!cancelled) setComments(result);
    });
    fetchMySavedItems(supabase).then((result) => {
      if (!cancelled) setSavedItems(result);
    });
    return () => {
      cancelled = true;
    };
  }, [supabase, authUser]);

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

  // Eski /profil#ayarlar bağlantıları doğrudan Tercihler sekmesine.
  useEffect(() => {
    if (window.location.hash === '#ayarlar') router.replace('/profil?sekme=tercihler', { scroll: false });
  }, [router]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !authUser) return;

    setAvatarNotice(null);
    // WebP dönüşümü öncesi kaba bir üst sınır — asıl 2MB kontrolü artık dönüştürülmüş
    // (küçültülmüş) dosya üzerinde yapılıyor, ama tarayıcının dev bir orijinali (ör.
    // 50MB'lık bir RAW/HEIC) belleğe almaya çalışmasını burada engelliyoruz.
    if (file.size > 20 * 1024 * 1024) {
      setAvatarNotice({ kind: 'error', text: 'Dosya boyutu 20 MB’dan küçük olmalıdır.' });
      return;
    }

    setUploading(true);

    try {
      const webpBlob = await fileToWebp(file);
      if (webpBlob.size > 2 * 1024 * 1024) {
        setAvatarNotice({ kind: 'error', text: 'Dönüştürülmüş görsel 2 MB’dan büyük, başka bir fotoğraf dene.' });
        return;
      }

      // Dosya adı kullanıcının id'sine (nickname'e değil — boş olabilir, değişebilir,
      // dosya adı için ekstra temizleme ister) SABİT olarak bağlı: "avatars/{id}.webp".
      // auth.uid() zaten benzersiz ve hiç değişmiyor, üstelik re-upload'ta upsert ile
      // AYNI yolun üzerine yazıldığı için storage'da eski dosya birikmiyor. Uzantı de
      // her zaman .webp olduğu için (fileToWebp) farklı uzantılı eski dosya kalma
      // ihtimali sadece BU değişiklikten ÖNCE yüklenmiş hesaplar için geçerli — onlar
      // için de olası eski uzantıları burada bir kereliğine temizliyoruz.
      const filePath = `avatars/${authUser.id}.webp`;
      const legacyExts = ['jpg', 'jpeg', 'png', 'gif'];
      // createClient() değil createStorageClient() kullanılıyor çünkü createClient()'ın
      // zorladığı global "Content-Type: application/json" header'ı, storage.upload()'ın
      // ürettiği multipart/form-data boundary header'ının üzerine yazıp yüklenen dosyanın
      // sunucuda "application/json" olarak algılanıp reddedilmesine yol açıyordu (bkz.
      // utils/supabase/client.ts'teki NOT, kullanıcının 2026-09-12 ekran görüntüsüyle
      // bildirdiği "mime type application/json is not supported" hatası).
      const storageClient = createStorageClient();
      await storageClient.storage.from('profiles').remove(legacyExts.map((ext) => `avatars/${authUser.id}.${ext}`));

      const { error: uploadError } = await storageClient.storage
        .from('profiles')
        .upload(filePath, webpBlob, { upsert: true, contentType: 'image/webp' });

      if (uploadError) throw uploadError;

      // Dosya yolu sabit kaldığı için tarayıcı/CDN eski görseli cache'leyebilir —
      // her yüklemede farklı bir "?v=" ekleyerek public URL'i tazeliyoruz, gerçek
      // dosya yolu değişmiyor.
      const { data: { publicUrl: baseUrl } } = storageClient.storage
        .from('profiles')
        .getPublicUrl(filePath);
      const publicUrl = `${baseUrl}?v=${Date.now()}`;

      clearMyProfileCache(); // profil değişiyor — 30 dk'lık istemci kopyası bayatlamasın (myProfileClient.ts)
      const [, patchRes] = await Promise.all([
        supabase.auth.updateUser({ data: { avatar_url: publicUrl } }),
        fetch('/api/profile/update', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ patch: { avatar_url: publicUrl } }),
        }),
      ]);
      if (!patchRes.ok) throw new Error('Profil fotoğrafı kaydedilemedi.');

      setAvatarUrl(publicUrl);
      void swrMutate(['my-profile-basics', authUser.id]);
      setAvatarNotice({ kind: 'success', text: 'Profil fotoğrafı güncellendi.' });
    } catch (err) {
      setAvatarNotice({ kind: 'error', text: 'Fotoğraf yüklenemedi: ' + (err instanceof Error ? err.message : String(err)) });
    } finally {
      setUploading(false);
    }
  };

  const handleSelectPresetAvatar = async (presetUrl: string) => {
    if (!authUser || uploading) return;
    setAvatarNotice(null);
    setUploading(true);
    try {
      clearMyProfileCache();
      const [, patchRes] = await Promise.all([
        supabase.auth.updateUser({ data: { avatar_url: presetUrl } }),
        fetch('/api/profile/update', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ patch: { avatar_url: presetUrl } }),
        }),
      ]);
      if (!patchRes.ok) {
        const errData = (await patchRes.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errData?.error || 'Profil resmi kaydedilemedi.');
      }
      setAvatarUrl(presetUrl);
      setProfile((p) => (p ? { ...p, avatar_url: presetUrl } : p));
      void swrMutate(['my-profile-basics', authUser.id]);
      setAvatarPickerOpen(false);
      setAvatarNotice({ kind: 'success', text: 'Profil resmi güncellendi.' });
    } catch (err) {
      setAvatarNotice({ kind: 'error', text: 'Profil resmi seçilemedi: ' + (err instanceof Error ? err.message : String(err)) });
    } finally {
      setUploading(false);
    }
  };

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      router.push('/');
    } finally {
      setSigningOut(false);
    }
  };

  const shell = (body: React.ReactNode) => (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-6 pt-8 sm:px-6 sm:pb-12 sm:pt-10">{body}</main>
    </div>
  );

  if (authLoading) {
    return shell(<div aria-busy="true" aria-label="Profil yükleniyor" className={`h-48 animate-pulse rounded-[18px] ${r.panel}`} />);
  }
  if (!authUser) return shell(<AuthPrompt message="Profilini görmek için giriş yap." />);

  const initial = (displayFullName?.trim()?.[0] || email?.[0] || 'U').toLocaleUpperCase('tr-TR');
  // Öğretmen aynı /profil adresinde kendi ekranını görür (TeacherProfile.tsx).
  // Rol yüklenmeden (profile === null && effectiveRole === null) öğrenci arayüzü flash edilmez.
  const isAdmin = profile?.role === 'admin';
  const roleResolved = profile !== null || effectiveRole !== null;
  const isTeacher =
    effectiveRole === 'teacher' ||
    (effectiveRole === null && profile?.role === 'teacher');
  const teacherVerified = isAdmin || profile?.is_verified === true;
  const displayTitle = displayFullName || (isTeacher ? 'Öğretmen' : 'Öğrenci');

  const wrongAnswers = stats ? Math.max(0, stats.totalQuestions - stats.correctAnswers) : 0;

  const effectiveTab: ProfileTab = isTeacher && activeTab === 'notlar' ? 'genel' : activeTab;

  const sidebarItems: {
    id: ProfileTab;
    label: string;
    hint: string;
    Icon: LucideIcon;
    count?: number | null;
  }[] = [
    {
      id: 'genel',
      label: 'Genel Bakış',
      hint: isTeacher ? 'Branşlar, hesap ve araçlar' : 'Performans ve defterim',
      Icon: BarChart3,
    },
    {
      id: 'bilgiler',
      label: 'Bilgilerim',
      hint: isTeacher ? 'Ad, soyad ve kullanıcı adı' : 'Ad, kullanıcı adı, kart',
      Icon: UserRound,
    },
    {
      id: 'okul',
      label: isTeacher ? 'Okulum' : 'Okul ve Sınıf',
      hint: isTeacher ? 'Görev yapılan okul' : 'Sınıf, il, ilçe, okul',
      Icon: School,
    },
    ...(!isTeacher
      ? [
          {
            id: 'notlar' as const,
            label: 'Notlarım',
            hint: 'Kaydedilen ders notları',
            Icon: Bookmark,
            count: savedItems?.length ?? null,
          },
        ]
      : []),
    {
      id: 'yorumlar',
      label: 'Yorumlarım',
      hint: 'Yorumlar ve AI soruları',
      Icon: MessageSquare,
      count: comments?.length ?? null,
    },
    {
      id: 'tercihler',
      label: 'Tercihler',
      hint: isTeacher ? 'Tema ve bildirim' : 'Tema, hedef, bildirim',
      Icon: Bell,
    },
    {
      id: 'guvenlik',
      label: 'Güvenlik',
      hint: 'Şifre ve hesap silme',
      Icon: Shield,
    },
  ];

  return shell(
    <>
      {/* SADE KİMLİK BAŞLIĞI */}
      <section aria-labelledby="profil-ad" className={`flex flex-col gap-4 p-4 sm:p-6 ${r.panel}`}>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            <div className={`grid h-16 w-16 place-items-center overflow-hidden rounded-full p-[3px] sm:h-20 sm:w-20 ${r.brandChip} !rounded-full`}>
              {displayAvatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={displayAvatarUrl} alt="Profil fotoğrafı" className="h-full w-full rounded-full object-cover" />
              ) : (
                <span className={`text-xl sm:text-2xl ${r.statValue} ${r.accent}`}>{initial}</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setAvatarPickerOpen(true)}
              disabled={uploading}
              aria-label="Fotoğraf değiştir"
              className={`absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full disabled:opacity-50 ${r.iconBtn} !rounded-full`}
            >
              {uploading ? (
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
              ) : (
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 sm:justify-start">
              <h1 id="profil-ad" className={`truncate text-xl font-bold text-default sm:text-2xl ${r.display}`}>{displayTitle}</h1>
              {username && <span className={`truncate text-sm font-semibold ${r.accent}`}>@{username}</span>}
            </div>
            <p className="truncate text-xs text-muted-foreground sm:text-sm">{email}</p>
            {profile && (
              <ul className="mt-2.5 flex flex-wrap justify-center gap-2 sm:justify-start" aria-label="Özet">
                {isTeacher ? (
                  <>
                    <li className={r.badge}>{teacherVerified ? 'Öğretmen · Onaylı' : 'Öğretmen'}</li>
                    <li>
                      <button type="button" onClick={() => selectTab('okul')} className={`${r.badge} hover:border-[var(--neon)]`}>
                        🏫 {profile.school_name || 'Okul ekle'}
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <button type="button" onClick={() => selectTab('okul')} className={`${r.badge} hover:border-[var(--neon)]`}>
                        🎓 {gradeName ?? 'Sınıf seçilmedi'}
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => selectTab('okul')} className={`${r.badge} hover:border-[var(--neon)]`}>
                        🏫 {profile.school_name || 'Okul ekle'}
                      </button>
                    </li>
                    {stats && <li className={r.badge}>🔥 {stats.streakDays} gün seri</li>}
                  </>
                )}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-red-500 disabled:opacity-50 ${r.item}`}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" /> {signingOut ? 'Çıkılıyor…' : 'Çıkış'}
          </button>
        </div>

        {avatarNotice && (
          <p
            role={avatarNotice.kind === 'error' ? 'alert' : 'status'}
            className={`rounded-xl border px-3.5 py-2 text-xs font-medium ${
              avatarNotice.kind === 'error'
                ? 'border-red-500/25 bg-red-500/10 text-red-500'
                : 'border-emerald-500/25 bg-emerald-500/10 text-emerald-500'
            }`}
          >
            {avatarNotice.text}
          </p>
        )}

        {profile?.deletion_requested_at && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-amber-600 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Hesabın için silme talebi bulunuyor.
            </span>
            <Link href="/hesap-silme" className="font-bold text-amber-700 underline dark:text-amber-200">
              İncele / Geri al →
            </Link>
          </div>
        )}
      </section>

      {profile && profile.onboarding_completed === false && (
        <OnboardingCard
          initialAvatarUrl={displayAvatarUrl}
          onCompleted={(chosenAvatarUrl) => {
            if (chosenAvatarUrl) {
              setAvatarUrl(chosenAvatarUrl);
              setProfile((p) => (p ? { ...p, avatar_url: chosenAvatarUrl, onboarding_completed: true } : p));
              void supabase.auth.updateUser({ data: { avatar_url: chosenAvatarUrl } });
              void swrMutate(['my-profile-basics', authUser.id]);
            }
            router.push(nextAfterOnboarding);
          }}
        />
      )}

      {profile && profile.onboarding_completed !== false && !isTeacher && !profile.grade_id && (
        <QuickGradePickerCard
          onPicked={(pickedId, pickedName) => {
            setProfile((p) => (p ? { ...p, grade_id: pickedId } : p));
            setGradeName(pickedName);
            if (authUser) void swrMutate(['my-profile-basics', authUser.id]);
          }}
        />
      )}

      {!roleResolved ? (
        <div aria-busy="true" aria-label="Profil içeriği yükleniyor" className={`h-56 animate-pulse rounded-[18px] ${r.panel}`} />
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)]">
          {/* SOL SIDEBAR (mobilde yatay kaydırılabilir hap şeridi) */}
          <nav aria-label="Profil bölümleri" className={`p-1.5 lg:!sticky lg:top-24 lg:p-2 ${r.panel}`}>
            <ul className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:items-stretch lg:gap-1 lg:overflow-visible">
              {sidebarItems.map(({ id, label, hint, Icon, count }) => {
                const on = id === effectiveTab;
                return (
                  <li key={id} className="shrink-0 lg:min-w-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => selectTab(id)}
                      aria-current={on ? 'page' : undefined}
                      className={`flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-left transition-colors lg:min-h-11 lg:w-full lg:gap-2.5 lg:whitespace-normal lg:rounded-xl lg:px-3 lg:py-2 ${
                        on
                          ? `${r.neonBorder} ${r.tint}`
                          : 'border-transparent hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)]'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 lg:h-[18px] lg:w-[18px] ${on ? r.accent : 'text-muted-foreground'}`} aria-hidden="true" />
                      <span className="min-w-0 lg:flex-1">
                        <span className={`block truncate text-xs font-semibold sm:text-sm ${on ? r.accent : 'text-default'}`}>{label}</span>
                        <span className="hidden truncate text-xs text-muted-foreground lg:block">{hint}</span>
                      </span>
                      {count !== undefined && count !== null && (
                        <span className="shrink-0 rounded-full bg-[var(--track)] px-1.5 py-0.5 text-[10px] font-bold text-default lg:px-2 lg:text-[11px]">
                          {count}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
              <li className="shrink-0 lg:hidden">
                <Link
                  href="/profil/bildirdigim-sorular"
                  className="flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] hover:text-default sm:text-sm"
                >
                  <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bildirdiklerim</span>
                </Link>
              </li>
            </ul>

            <div className="mt-1.5 hidden border-t border-[var(--edge)] pt-1.5 lg:block">
              <Link
                href="/profil/bildirdigim-sorular"
                className="flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-muted-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] hover:text-default"
              >
                <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">Bildirdiğim Sorular</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </nav>

          {/* SAĞ İÇERİK ALANI */}
          <section aria-label={sidebarItems.find((x) => x.id === effectiveTab)?.label} className="min-w-0">
            {effectiveTab === 'bilgiler' ? (
              <div className="flex flex-col gap-5">
                {profile && !isTeacher && (
                  <PublicProfileToggle
                    slug={profile.public_slug ?? null}
                    initialOn={profile.public_profile === true}
                    onChange={(on) => setProfile((p) => (p ? { ...p, public_profile: on } : p))}
                  />
                )}
                <PersonalInfoCard
                  isTeacher={isTeacher}
                  email={email}
                  avatarUrl={displayAvatarUrl}
                  avatarBusy={uploading}
                  onChangeAvatar={() => setAvatarPickerOpen(true)}
                  initialFullName={displayFullName}
                  initialUsername={username}
                  initialNickname={profile?.nickname ?? null}
                  initialUseNickname={profile?.use_nickname ?? false}
                  onSaved={(name, uname, nickname, useNickname) => {
                    setFullName(name);
                    setUsername(uname);
                    setProfile((p) => (p ? { ...p, full_name: name, username: uname, nickname, use_nickname: useNickname } : p));
                    void swrMutate(['my-profile-basics', authUser.id]);
                  }}
                />
              </div>
            ) : effectiveTab === 'okul' ? (
              <SchoolInfoCard
                initialProfile={profile}
                isTeacher={isTeacher}
                onSaved={(patch, nextGradeName) => {
                  setProfile((p) => (p ? { ...p, ...patch } : p));
                  if (nextGradeName !== undefined) setGradeName(nextGradeName);
                  void swrMutate(['my-profile-basics', authUser.id]);
                }}
              />
            ) : effectiveTab === 'tercihler' ? (
              <SettingsCard isStudent={!isTeacher} />
            ) : effectiveTab === 'guvenlik' ? (
              <SecurityCard email={email} deletionRequestedAt={profile?.deletion_requested_at} />
            ) : effectiveTab === 'yorumlar' ? (
              <MyCommentsCard comments={comments} />
            ) : effectiveTab === 'notlar' && !isTeacher ? (
              <StudyNotesCard
                items={savedItems}
                isOwner
                author={{
                  displayName: displayTitle,
                  avatarUrl: displayAvatarUrl,
                  initials: initial,
                }}
                title="Ders Notlarım ve Kaydettiklerim"
                headingId="profil-ders-notlari"
                onDelete={handleDeleteSavedItem}
                onTogglePublic={handleToggleSavedPublic}
              />
            ) : isTeacher ? (
              <div className="flex flex-col gap-5">
                <TeacherProfile
                  isVerified={teacherVerified}
                  emailVerified={isAdmin || !!profile?.email_verified_at}
                  emailResult={searchParams?.get('eposta') ?? null}
                />
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {/* PERFORMANS */}
                <section aria-labelledby="performans" className="flex flex-col gap-3">
                  <h2 id="performans" className={r.label}>Genel performans</h2>
                  {stats ? (
                    <>
                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {STAT_RINGS.map((ring) => (
                          <StatRing
                            key={ring.key}
                            value={ring.key === 'coverage' ? coverage : stats[ring.key]}
                            title={ring.title}
                            description={ring.description}
                            sublabel={ring.key === 'accuracy' && stats.totalQuestions > 0 ? `(${stats.totalQuestions} soruda)` : undefined}
                            note={
                              ring.key === 'accuracy'
                                ? stats.totalQuestions === 0
                                  ? 'Henüz soru çözülmedi'
                                  : stats.totalQuestions < 10
                                    ? 'Henüz az soru çözüldü'
                                    : undefined
                                : undefined
                            }
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                        <MiniStat
                          value={stats.streakDays}
                          hint="gün"
                          label="Günlük seri"
                          Icon={Flame}
                          tone={stats.streakDays > 0 ? 'fire' : 'slate'}
                        />
                        <MiniStat
                          value={`%${stats.averageScore}`}
                          label="Ortalama puan"
                          Icon={Award}
                          tone="neon"
                        />
                        <MiniStat
                          value={stats.totalQuestions}
                          label="Çözülen soru"
                          Icon={Layers}
                          tone="indigo"
                        />
                        <MiniStat
                          value={stats.totalTests}
                          label="Toplam test"
                          Icon={ClipboardCheck}
                          tone="slate"
                        />
                        <MiniStat
                          value={stats.correctAnswers}
                          label="Doğru cevap"
                          Icon={CheckCircle2}
                          tone="emerald"
                        />
                        <MiniStat
                          value={wrongAnswers}
                          label="Yanlış cevap"
                          Icon={XCircle}
                          tone="rose"
                        />
                      </div>
                    </>
                  ) : (
                    <div aria-busy="true" aria-label="Performans yükleniyor" className={`h-56 animate-pulse rounded-[18px] ${r.panel}`} />
                  )}
                </section>

                {/* SORU DEFTERİM KISAYOLU */}
                <section className={`flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 ${r.panel}`}>
                  <div className="flex items-center gap-3.5">
                    <span className={`h-11 w-11 shrink-0 ${r.chipBox}`} aria-hidden="true">
                      <BookMarked className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-default">Sınav Öncesi Soru Defterim</p>
                      <p className="text-xs text-muted-foreground">Yanlış yaptığın ve yıldızladığın sorulardan tek tıkla tekrar testi başlat.</p>
                    </div>
                  </div>
                  <Link
                    href="/ilerlemem/defterim"
                    className={`inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold text-white sm:w-auto ${r.btnNeon} ${r.btnText}`}
                  >
                    Defterime git →
                  </Link>
                </section>

                {/* ŞİMDİLİK YALNIZ ADMİN ÖNİZLEME: Öğrenci katılım kodu testi */}
                {isAdmin && <StudentJoinClassCard />}
              </div>
            )}
          </section>
        </div>
      )}

      <AvatarPickerModal
        open={avatarPickerOpen}
        currentUrl={displayAvatarUrl}
        variant={isTeacher ? 'teacher' : 'student'}
        busy={uploading}
        onSelectPreset={handleSelectPresetAvatar}
        onUploadClick={() => fileInputRef.current?.click()}
        onClose={() => setAvatarPickerOpen(false)}
      />
    </>
  );
}

// ==================== HIZLI SINIF SEÇİMİ (sınıfı olmayan öğrenci için tek dokunuş) ====================

function QuickGradePickerCard({ onPicked }: { onPicked: (gradeId: number, gradeName: string) => void }) {
  const [grades, setGrades] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();
    supabase
      .from('grades')
      .select('id, name')
      .eq('is_active', true)
      .order('order_no')
      .then(({ data }) => {
        if (!cancelled) {
          setGrades((data as { id: number; name: string }[] | null) ?? []);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function pick(g: { id: number; name: string }) {
    if (savingId !== null) return;
    setError(null);
    setSavingId(g.id);
    try {
      clearMyProfileCache();
      const res = await fetch('/api/profile/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patch: { grade_id: g.id } }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(data?.error || 'Sınıf kaydedilemedi.');
      onPicked(g.id, g.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sınıf kaydedilemedi.');
      setSavingId(null);
    }
  }

  return (
    <section aria-labelledby="hizli-sinif-sec" className={`flex flex-col gap-3 p-5 ${r.panel} ${r.hero}`}>
      <div>
        <h2 id="hizli-sinif-sec" className="text-base font-extrabold text-default">
          Kaçıncı sınıfa gidiyorsun?
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
          Sınıfını seçtiğinde derslerin, soruların ve yazılıların doğrudan karşına gelir.
        </p>
      </div>

      {loading ? (
        <div className="h-10 animate-pulse rounded-xl bg-[var(--track)]" />
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {grades.map((g) => (
            <button
              key={g.id}
              type="button"
              disabled={savingId !== null}
              onClick={() => void pick(g)}
              className={`min-h-11 rounded-xl px-3 py-2 text-sm font-bold transition-all active:scale-[0.98] disabled:opacity-50 ${r.item} ${r.itemHover}`}
            >
              {savingId === g.id ? 'Kaydediliyor…' : g.name}
            </button>
          ))}
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-semibold text-rose-500">
          {error}
        </p>
      )}
    </section>
  );
}

// ==================== HESABI TAMAMLA (OAuth ile ilk giriş) ====================

type OnboardingLesson = { id: number; name: string };

// Google/OAuth ile ilk kez giriş yapan kullanıcı profili role/sınıf/branş bilinmeden
// oluşturulur (bkz. app/auth/callback/route.ts) — kullanıcı buraya yönlendirilip normal
// kayıt formundaki (/register) AYNI öğrenci/öğretmen seçimini burada tamamlar. Tamamlanana
// kadar bu kart en üstte, kaçırılamayacak şekilde duruyor.
function OnboardingCard({
  initialAvatarUrl,
  onCompleted,
}: {
  initialAvatarUrl: string | null;
  onCompleted: (chosenAvatarUrl?: string) => void;
}) {
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [grades, setGrades] = useState<{ id: number; name: string }[]>([]);
  const [gradeId, setGradeId] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string>(
    initialAvatarUrl && isPresetAvatarUrl(initialAvatarUrl) ? initialAvatarUrl : DEFAULT_STUDENT_AVATAR_URL
  );
  const [avatarTouched, setAvatarTouched] = useState(false);
  const [lessons, setLessons] = useState<OnboardingLesson[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [selectedLessonIds, setSelectedLessonIds] = useState<Set<number>>(new Set());
  const [school, setSchool] = useState<SchoolValue>({ cityId: null, districtId: null, schoolId: null, schoolName: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    (async () => {
      const [{ data: gradesData }, { data: lessonsData }] = await Promise.all([
        supabase.from('grades').select('id, name').eq('is_active', true).order('order_no'),
        supabase.from('lessons').select('id, name').eq('is_active', true).order('name', { ascending: true }),
      ]);
      setGrades((gradesData as { id: number; name: string }[] | null) || []);
      setLessons((lessonsData as OnboardingLesson[] | null) || []);
      setLoadingOptions(false);
    })();
  }, []);

  function toggleLesson(id: number) {
    setSelectedLessonIds((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  async function handleSave() {
    setError(null);
    if (role === 'student' && !gradeId) {
      setError('Sınıfını seçmelisin');
      return;
    }
    if (role === 'teacher' && selectedLessonIds.size === 0) {
      setError('En az bir branş (ders) seçmelisin');
      return;
    }
    setSaving(true);
    try {
      clearMyProfileCache(); // profil değişiyor — 30 dk'lık istemci kopyası bayatlamasın (myProfileClient.ts)
      const shouldSendPresetAvatar = avatarTouched || !initialAvatarUrl;
      const res = await fetch('/api/profile/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          gradeId: role === 'student' ? Number(gradeId) : undefined,
          avatarUrl: shouldSendPresetAvatar ? avatarUrl : undefined,
          lessonIds: role === 'teacher' ? Array.from(selectedLessonIds) : undefined,
          school: role === 'teacher' && (school.cityId || school.schoolName.trim()) ? school : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Kaydedilemedi');
      onCompleted(shouldSendPresetAvatar ? avatarUrl : undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kaydedilemedi');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border-2 border-indigo-500/40 bg-indigo-500/5 p-6 animate-fade-in-up">
      <h3 className="text-lg font-bold text-default flex items-center gap-2 mb-1">
        <span className="text-xl">👋</span> Hesabını tamamla
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        Google ile giriş yaptın — devam etmeden önce öğrenci mi öğretmen misin seç, sonra sınıfını ya da branşını belirt.
      </p>

      {error && (
        <div className="mb-4 px-4 py-2.5 rounded-xl text-sm bg-red-500/10 text-red-400 border border-red-500/20">{error}</div>
      )}

      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <button
          type="button"
          onClick={() => {
            setRole('student');
            if (!avatarTouched) setAvatarUrl(DEFAULT_STUDENT_AVATAR_URL);
          }}
          className={`rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${role === 'student' ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'border-default text-muted-foreground hover:border-indigo-500/40'}`}
        >
          🎒 Öğrenciyim
        </button>
        <button
          type="button"
          onClick={() => {
            setRole('teacher');
            if (!avatarTouched) setAvatarUrl(DEFAULT_TEACHER_AVATAR_URL);
          }}
          className={`rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${role === 'teacher' ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'border-default text-muted-foreground hover:border-indigo-500/40'}`}
        >
          🎓 Öğretmenim
        </button>
      </div>

      {role === 'student' ? (
        <div className="mb-4">
          <label className="block text-muted-foreground text-xs font-medium mb-1.5">Kaçıncı sınıftasın?</label>
          <select
            value={gradeId}
            onChange={(e) => setGradeId(e.target.value)}
            disabled={loadingOptions}
            className="w-full px-3 py-2 rounded-xl bg-surface border border-default text-default text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-shadow"
          >
            <option value="" disabled>{loadingOptions ? 'Sınıflar yükleniyor...' : 'Sınıfını seç'}</option>
            {grades.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
      ) : (
        <div className="mb-4">
          <label className="block text-muted-foreground text-xs font-medium mb-1.5">Hangi branş(lar)da ders veriyorsun?</label>
          <div className="max-h-48 overflow-y-auto rounded-xl border border-default divide-y divide-default bg-surface">
            {loadingOptions ? (
              <p className="p-3 text-sm text-muted-foreground">Dersler yükleniyor...</p>
            ) : (
              lessons.map((l) => (
                <label key={l.id} className="flex items-center gap-2 p-3 text-sm text-default cursor-pointer">
                  <input type="checkbox" checked={selectedLessonIds.has(l.id)} onChange={() => toggleLesson(l.id)} />
                  {l.name}
                </label>
              ))
            )}
          </div>
          <p className="mt-4 mb-1.5 text-xs font-medium text-muted-foreground">Görev yaptığın okul (isteğe bağlı)</p>
          <SchoolPicker value={school} onChange={setSchool} />
        </div>
      )}

      <div className="mb-4">
        <span className="block text-muted-foreground text-xs font-medium mb-1.5">Profil resmini seç</span>
        <PresetAvatarGrid
          selectedUrl={avatarUrl}
          variant={role === 'teacher' ? 'teacher' : 'student'}
          onSelect={(url) => {
            setAvatarUrl(url);
            setAvatarTouched(true);
          }}
          compact
        />
        <p className="mt-1.5 text-[11px] text-muted-foreground">
          {initialAvatarUrl && !avatarTouched
            ? 'İstersen hazır bir karakter seçebilir ya da mevcut fotoğrafınla devam edebilirsin.'
            : 'Varsayılan bir karakter seçili; istersen sonra profilinden değiştirebilirsin.'}
        </p>
      </div>

      <button
        onClick={handleSave}
        disabled={saving || loadingOptions}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-50"
      >
        {saving ? 'Kaydediliyor...' : 'Kaydet ve Devam Et'}
      </button>
    </div>
  );
}

// ==================== YORUMLARIM ====================

const COMMENT_STATUS_LABELS: Record<string, { text: string; className: string }> = {
  published: { text: 'Yayında', className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  pending: { text: 'İncelemede', className: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  rejected: { text: 'Reddedildi', className: 'bg-red-500/10 text-red-400 border-red-500/20' },
};

function formatCommentDate(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

const AI_MODE_LABELS: Record<string, { text: string; className: string }> = {
  hocam: { text: '🎓 Hocam', className: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
  kanka: { text: '😄 Kanka', className: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
};

function MyCommentsCard({ comments }: { comments: MyComment[] | null }) {
  return (
    <section aria-labelledby="yorumlarim" className={`p-6 ${r.panel}`}>
      <h2 id="yorumlarim" className={`mb-4 ${r.label}`}>Yorumlarım ve sorularım</h2>

      {comments === null ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-surface border border-default animate-pulse" />
          ))}
        </div>
      ) : comments.length === 0 ? (
        <p className="text-sm text-muted-foreground">Henüz bir soru veya üniteye yorum ya da AI&apos;ye soru yazmadın.</p>
      ) : (
        <div className="space-y-2.5">
          {comments.map((c) => {
            const badge =
              c.kind === 'comment'
                ? COMMENT_STATUS_LABELS[c.status] || COMMENT_STATUS_LABELS.pending
                : AI_MODE_LABELS[c.mode];
            const body = (
              <div className="rounded-xl bg-surface border border-default p-3.5 hover:border-indigo-500/30 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  {c.contextLabel && (
                    <span className="text-xs text-indigo-400 font-medium truncate">{c.contextLabel}</span>
                  )}
                  <span className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-medium border ${badge.className}`}>
                    {badge.text}
                  </span>
                </div>
                {c.kind === 'comment' ? (
                  <p className="text-sm text-default break-words">{c.body}</p>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-sm text-default break-words font-medium">{c.question}</p>
                    <p className="text-sm text-muted-foreground break-words">{c.answer}</p>
                  </div>
                )}
                <p className="text-[11px] text-muted-foreground mt-1.5">{formatCommentDate(c.createdAt)}</p>
              </div>
            );
            return c.href ? (
              <Link key={c.id} href={c.href} className="block">
                {body}
              </Link>
            ) : (
              <div key={c.id}>{body}</div>
            );
          })}
        </div>
      )}
    </section>
  );
}
