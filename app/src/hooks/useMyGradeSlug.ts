'use client';

// Girişli kullanıcının temel profil bilgisi: rol, ad, kullanıcı adı, sınıf adı/slug'ı ve günlük hedefi.
// Header (useDisplayName, useRealProfileRole), site menüsü (useMyGradeSlug), İlerlemem başlığı ve
// modal/bannerlar (MemberPromptModal, ProfilePromptBanner) aynı 3 saatlik sessionStorage önbelleğini
// (fetchMyProfile) paylaşır — ekstra Supabase profiles/grades sorgusu atılmaz.
import useSWR from 'swr';
import { useAuth } from '@/app/src/context/AuthContext';
import { parseDailyGoal, type DailyGoal } from '@/app/src/lib/dashboardStreak';
import { fetchMyProfile } from '@/app/src/lib/myProfileClient';

export interface MyProfileBasics {
  role: string | null;
  fullName: string | null;
  username: string | null;
  avatarUrl: string | null;
  gradeId: number | null;
  gradeName: string | null;
  gradeSlug: string | null;
  dailyGoal: DailyGoal;
}

const ROLE_STORAGE_PREFIX = 'dt-role-cache:';

function writeRoleCache(userId: string, role: string | null) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(`${ROLE_STORAGE_PREFIX}${userId}`, role ?? '');
  } catch {
    // gizli pencere / depolama kapalı
  }
}

// Gerçek oturuma (realUser) bağlı paylaşımlı profil sorgusu — admin "misafir olarak gör"
// modundayken bile rol menüsünün çalışması için realUser kullanır.
export function useRealProfileBasics(): MyProfileBasics | null {
  const { realUser } = useAuth();
  const { data } = useSWR(
    realUser ? ['my-profile-basics', realUser.id] : null,
    async (): Promise<MyProfileBasics> => {
      const userId = realUser!.id;
      const res = await fetchMyProfile(userId);
      const row = res?.profile as {
        role?: string | null;
        full_name?: string | null;
        username?: string | null;
        avatar_url?: string | null;
        grade_id?: number | null;
        daily_goal?: number;
      } | null | undefined;
      const role = row?.role ?? null;
      writeRoleCache(userId, role);
      const dailyGoal = parseDailyGoal(row?.daily_goal);
      return {
        role,
        fullName: row?.full_name ?? null,
        username: row?.username ?? null,
        avatarUrl: row?.avatar_url ?? null,
        gradeId: row?.grade_id ?? null,
        gradeName: (res?.gradeName as string | null | undefined) ?? null,
        gradeSlug: (res?.gradeSlug as string | null | undefined) ?? null,
        dailyGoal,
      };
    },
    { revalidateOnFocus: false, revalidateIfStale: false, dedupingInterval: 60_000 }
  );
  return data ?? null;
}

export function useMyProfileBasics(): MyProfileBasics | null {
  const { user } = useAuth();
  const basics = useRealProfileBasics();
  return user ? basics : null;
}

export function useMyGradeSlug(): string | null {
  return useMyProfileBasics()?.gradeSlug ?? null;
}
