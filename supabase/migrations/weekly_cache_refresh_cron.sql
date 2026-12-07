-- Haftalık tüm sayfa yenilemesi: pazartesi 00:01 TR (pazar 21:01 UTC).
-- (Önceden pazartesi 03:00 TR / 00:00 UTC idi; hafta başı gecikmesi olmaması için 00:01 TR'ye alındı.)
-- ÖNCE /api/cron/weekly-cache-refresh'i içeren kodu deploy edin, SONRA bu dosyayı çalıştırın.
-- Yetki: diğer worker'larla aynı vault sırrı (RAG_QUEUE_WORKER_SECRET).

select cron.unschedule('weekly-cache-refresh')
where exists (select 1 from cron.job where jobname = 'weekly-cache-refresh');

select cron.schedule(
  'weekly-cache-refresh',
  '1 21 * * 0',
  $$
  select net.http_post(
    url := 'https://www.derstakip.net/api/cron/weekly-cache-refresh',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'rag_queue_worker_secret')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
  $$
);
