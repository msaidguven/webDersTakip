# Video Preview TTS — Misafir Otomatik R2 Yükleme & Güvenlik Sertleştirmesi

**Tarih:** 2026-12-26  
**İlgili Dosyalar:**
- `app/api/video-preview/tts/route.ts`
- `app/src/video-preview/components/VideoPreviewPlayer.tsx`
- `app/src/video-preview/components/TopicVideoInlinePlayer.tsx`
- `AGENTS.md` (Bölüm 2, Madde 10)

## Özet

1. **Misafir Kullanıcı Otomatik R2 Cache Akışı:**
   - `TopicVideoInlinePlayer` → `VideoPreviewPlayer` (`studentMode={true}`) açıldığında önce `NEXT_PUBLIC_R2_PUBLIC_BASE_URL/video-preview-tts/<hash>.json` üzerinden R2'yi kontrol eder.
   - R2'de eksik sahne varsa oturumsuz (misafir) kullanıcılar da `/api/video-preview/tts` (`POST`) çağırabilir; sunucu R2'de bulamazsa Azure/Gemini TTS ile üretip **1 defaya mahsus** R2'ye (`mp3` + `json`) yükler. Sonraki tüm ziyaretçiler doğrudan R2'den okur.
2. **Eklenen Güvenlik & Kota Korumaları (`app/api/video-preview/tts/route.ts`):**
   - **Eşzamanlılık Kilidi (`inFlightSynthesis`):** Aynı `r2Hash` için paralel gelen istekler tek Azure/Gemini sentezini bekler; çift API maliyeti oluşmaz.
   - **Girdi Sınırları:** `MAX_TTS_TEXT_CHARS = 2500`, `MAX_TTS_SEGMENTS = 12`, `MAX_SEGMENT_PAUSE_SEC = 15`, `batch` modunda en fazla `25` sahne.
   - **Cache-Miss IP Rate Limit (`consumeUncachedQuota`):** Yalnızca R2'de bulunamayıp gerçek TTS maliyeti doğuran isteklerde IP başına dakikada en fazla `45` yeni sentez (`429`); R2 cache hit'leri rate limit'e takılmaz.
3. **Kalıcı Kural:**
   - `AGENTS.md` Bölüm 2 Madde 10'a bundan sonraki tüm API geliştirmelerinde güvenlik, girdi sınırı, `inFlight` kilidi ve cache-miss rate limit kontrolü zorunluluğu eklendi.
