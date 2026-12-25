# 2026-12-25 — Video Sistemi Kuralları v2.0 (Modern Motion Graphics)

- `docs/VIDEO_SYSTEM_RULES.md` v2.0'a yükseltildi: karakter/maskot yasağı, PowerPoint/kutu yasağı, sahte hareket yasağı, 8 sahne arketipi (en az 6 farklı, ardışık tekrar yok), her sahnede zorunlu `visualTransformation` + `cueBeats`, `SceneVisualPlan` şeması.
- Tema: modern açık tema `#F4F6FA → #EDF1F7`, beyaz yüzey + `#E2E8F0` kenarlık, `#0F172A` metin, konuya özel tek vurgu rengi; optik/uzay/devre için açık zemin üzerinde koyu deney penceresi istisnası. (Eski Soft Steel Slate `#E4ECF7` artık yeni videolarda kullanılmıyor.)
- Açılış: hibrit — 0–5 sn merak kancası + 1,5–2 sn başlık bandı. `LessonIntroScene` (`scene-00`) yalnızca eski videolarda ve thumbnail modunda korunuyor.
- Korunan teknik kurallar: güvenli bölgeler (`y >= 635` altyazı), `THINK_TIMER_OVERLAP`, `EARLY_ANSWER_FALLBACK`, `DEAD_CUE`, boş `wordTimings` fallback'i, `verify:video` tek komut kuralı.
- `app/studio/prompts/videoSessionPrompt.ts` (konu sayfası "video promptu kopyala" butonu) v2.0'a göre güncellendi.
- **Bekleyen:** `shortVideoSessionPrompt.ts` (9:16) hâlâ anime/chibi karakter tarzında; kullanıcı "şimdilik karışma" dedi. Pilot önerisi: 6. sınıf Fen – Işığın Yansıması.
