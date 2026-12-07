# 2026-12-07 - Haftalık Sıralama & Kalıcı Podyum Notu

## Tamamlananlar (Faz 1)
- `/ilerlemem/siralama` sayfasında:
  1. **Geçen Haftanın Enleri** kompakt onur şeridi (ilk 3 + öğrencinin kendi geçen haftaki derecesi) eklendi.
  2. **Bu hafta / Geçen hafta** sekme geçişi eklendi (`get_weekly_leaderboard` mevcut `p_week_start` parametresi üzerinden).
  3. Geçen haftayı ilk 3'te bitirenlere bu haftaki listede ve kürsüde **"Geçen hafta 1./2./3."** unvan rozeti eklendi.

## Tamamlananlar (Faz 2 — 2026-12-07)
- **Karar:** Kapanmış haftaların kalıcı sıralamasında öğrencinin ekranda gördüğü `leaderboardSeed.ts` dahil seed'li sıralama baz alındı; kapsam olarak **İlk 3 (Podyum) + İlk 10 sayacı** uygulandı.
- **Veritabanı (`supabase/migrations/weekly_podium_snapshots.sql`):**
  - `weekly_podium_snapshots` tablosu (RLS kapalı/yalnız `SECURITY DEFINER` RPC ve `service_role` erişimli), `get_weekly_real_counts`, `get_my_podium_stats` ve güncellenmiş `get_public_profile` RPC'leri oluşturuldu ve canlı veritabanına uygulandı.
  - Geçmiş 13 kapanmış hafta için ilk backfill çalıştırıldı (220 satır: 11 podyum, 12 ilk 10 kaydı).
- **Otomatik Haftalık Kapanış:** `app/src/lib/weeklyPodiumSnapshot.ts` eklendi ve `app/api/cron/weekly-cache-refresh/route.ts` (Pazartesi 03:00 TR `pg_cron`) içine bağlandı (eksik son 4 kapanmış haftayı kendi kendine tamamlar).
- **Rozetler & Profil Kartı:** `app/src/lib/badges.ts` ve ortak `BadgesList` (`app/src/components/progress/Badges.tsx`) içine **İlk 10** (`weekly-top10`) ve **Haftalık Podyum** (`weekly-podium`) rozetleri ile Podyum/İlk 10 sayaç rozetleri eklendi; `/ilerlemem` ve `/uye/<slug>` (`app/uye/[slug]/UyeClient.tsx`) üzerinde aynı ortak bileşenle gösteriliyor.
