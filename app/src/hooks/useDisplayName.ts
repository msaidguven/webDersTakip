'use client';

import { useMyProfileBasics } from './useMyGradeSlug';

// Header'daki profil menüsü "👋 {mailin ilk kısmı}" yerine gerçek ismi (full_name) veya
// username'i gösterir. Ayrı bir profiles isteği atmak yerine useMyProfileBasics() SWR
// önbelleğini paylaşır.
export function useDisplayName(): string | null {
  const basics = useMyProfileBasics();
  return basics?.fullName || basics?.username || null;
}
