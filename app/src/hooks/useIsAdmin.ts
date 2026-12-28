'use client';

import { useAuth } from '../context/AuthContext';
import { useRealProfileBasics } from './useMyGradeSlug';

// Soru sayfasındaki admin-only "Düzenle"/"Sil" butonları için — asıl yetki kontrolü
// zaten sunucu tarafında requireAdmin() ile yapılıyor (bkz. /api/admin/manage/questions),
// bu hook sadece butonları göster/gizle amaçlı, DersClient.tsx'teki aynı deseni tekrarlar.
export function useIsAdmin(): boolean {
  return useProfileRole() === 'admin';
}

// Görünen rol: profiles.role ('admin' | 'teacher' | 'student' …), admin "şu rolde gör" seçtiyse o rol
// (misafirde null; bkz. lib/viewAs.ts) — yalnız göster/gizle için (header'daki "Öğretmen Paneli" gibi).
// Oturum yoksa null.
export function useProfileRole(): string | null {
  const real = useRealProfileRole();
  const { viewAs } = useAuth();
  if (real === 'admin' && viewAs) return viewAs === 'guest' ? null : viewAs;
  return real;
}

const ROLE_STORAGE_PREFIX = 'dt-role-cache:';

function readCachedRole(userId: string): string | null | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = sessionStorage.getItem(`${ROLE_STORAGE_PREFIX}${userId}`);
    if (raw === null) return undefined;
    return raw === '' ? null : raw;
  } catch {
    return undefined;
  }
}

// Hesabın gerçek rolü (görünüm seçiminden bağımsız) — rol menüsünü kimin göreceği gibi kararlar için.
// Ayrı bir profiles isteği atmak yerine useRealProfileBasics() SWR önbelleğini paylaşır; ilk yüklemede
// yanıp sönmeyi önlemek için sessionStorage önbelleğini anlık fallback olarak kullanır.
export function useRealProfileRole(): string | null {
  const { realUser } = useAuth();
  const basics = useRealProfileBasics();
  if (!realUser) return null;
  if (basics !== null) return basics.role;
  const cached = readCachedRole(realUser.id);
  return cached !== undefined ? cached : null;
}
