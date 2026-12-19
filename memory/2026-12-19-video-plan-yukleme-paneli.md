# 2026-12-19 — Konu sayfasından Studio video planı yükleme

- Konu sayfasındaki video planı paneli `admin` rolüne bağlı; doğrulama/kayıt ve audio persistence endpoint'leri `requireStudioAdmin()` ile sunucu tarafında korunuyor.
- Plan, SceneRegistry'deki component Zod şemalarından ve StudioProject şemasından geçmeden kaydedilmiyor. Konu projesi değiştirilecekse eski `project_json` ayrı taslak yedek olarak korunuyor.
- Ses üretimi her sahne için ayrı Gemini TTS isteği ve ffprobe ölçümüyle yürütülüyor; ölçülen sahne dosyaları R2'ye ve hash ile Studio projesine kaydediliyor. İstemci hash kontrolü aynı anlatımın yeniden üretilmesini önlüyor.
- Cloud Run varsayılan zaman aşımı 300 sn olsa da hosting/proxy zincirinde daha kısa süre olabileceğinden iş tek bir çok sahneli request'e bağlanmadı; her sahne ayrı istek. Uzun süreli iş, panel açık kaldığı sürece istemcide sırayla sürüyor; her tamamlanan sahne kalıcı kayda yazılıyor.
- Tarayıcı/Next dev-server doğrulaması bu ortamda `spawn EPERM` ile başlatılamadı. `npx tsc --noEmit` geçti. Mondros için toplu Gemini çağrıları §0.1 gereği açık onay bekliyor; MP4 başlatılmadı.
