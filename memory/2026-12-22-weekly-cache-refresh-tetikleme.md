# Push Sonrası Hatırlatma: `weekly-cache-refresh` Tetikleme (2026-12-22)

> [!IMPORTANT]
> **GEÇİCİ HATIRLATMA:** Kullanıcı `"push yap"` dediğinde ve deploy tamamlandıktan sonra `POST /api/cron/weekly-cache-refresh` endpoint'ini tetiklemeyi **mutlaka hatırlat**. Tetiklenip doğrulandıktan sonra **bu dosyayı ve `AGENTS.md` 8. maddedeki kısa notu sil**.

## Neden?
- `2026-12-21 00:01 TR` (`2026-12-20 21:01 UTC`) zamanında `pg_cron` (`weekly-cache-refresh`) tetiklendi ancak canlıdaki `APP_SECRETS_JSON` v1 UTF-8 BOM hatası nedeniyle `RAG_QUEUE_WORKER_SECRET` yüklenemedi ve istek `401 Yetkisiz` döndü.
- `public.weekly_cache_refresh_runs` tablosunda son kayıt `2026-12-13 21:01:03 UTC` (14 Aralık 00:01 TR).
- `public.weekly_podium_snapshots` tablosunda **`2026-12-14` haftası eksik** (son kayıt `2026-12-07`).

## Yapılacak İş (Deploy Sonrası)
1. `APP_SECRETS_JSON` v2 (BOM'suz) canlıya çıktıktan sonra `POST https://www.derstakip.net/api/cron/weekly-cache-refresh` isteğini `Authorization: Bearer $RAG_QUEUE_WORKER_SECRET` ile bir kez tetikle.
2. `public.weekly_cache_refresh_runs` ve `public.weekly_podium_snapshots` (`week_start = '2026-12-14'`) tablolarında yeni kayıtları doğrula.
3. Doğrulandıktan sonra bu dosyayı ve `AGENTS.md` 8. maddedeki ilgili hatırlatmayı sil.
