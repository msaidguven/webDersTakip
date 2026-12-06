# 2026-12-07 - Haftalık Sıralama & Kalıcı Podyum Notu

## Tamamlananlar (Faz 1)
- `/ilerlemem/siralama` sayfasında:
  1. **Geçen Haftanın Enleri** kompakt onur şeridi (ilk 3 + öğrencinin kendi geçen haftaki derecesi) eklendi.
  2. **Bu hafta / Geçen hafta** sekme geçişi eklendi (`get_weekly_leaderboard` mevcut `p_week_start` parametresi üzerinden).
  3. Geçen haftayı ilk 3'te bitirenlere bu haftaki listede ve kürsüde **"Geçen hafta 1./2./3."** unvan rozeti eklendi.

## Sonraki Aşama (Faz 2 — Kullanıcı isteği)
- **Kalıcı "Haftalık Podyum" Rozeti / Profil Sayacı:**
  - Öğrencilerin haftayı ilk 3'te (veya ilk 10'da) bitirme sayıları kalıcı olarak saklanacak.
  - `/ilerlemem` rozetlerine ve `/uye/<slug>` profil kartına eklenecek.
  - **Önemli karar noktası:** `leaderboardSeed.ts` geçici sahte kayıtlar içerdiği için, haftalık kapanış anlık görüntüsünde yalnız gerçek öğrencilerin sırası mı yoksa seed'li sıranın mı baz alınacağı netleştirilmeli.
