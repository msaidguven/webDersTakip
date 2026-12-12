# SVG Soruları Çizim Promptu (Antigravity)

Kullanım: Sohbette şunlardan birini yazmak yeterlidir:
- `SVG çiz: sıradaki 5 soru` (varsayılan limit 5)
- `SVG çiz: Fizik dersinden 5 soru`
- `SVG çiz: klasik yazılı sorularından 5 tane`
- `SVG çiz: cevap görsellerinden 5 tane`
- `SVG çiz: 1042, 1045, 1051`

---

## Çalışma Akışı (çalışma dizini: `webDersTakip`)

1. **Bekleyen soruları çek:**
   ```bash
   npx tsx scripts/svg-questions.ts list --limit=5 --out=/tmp/svg/pending.json
   ```
   Opsiyonel bayraklar: `--tur=soru|klasik|cevap`, `--ders="Fizik"`, `--ids=1042,1045`.

2. **Her soru için SVG çiz:**
   `app/src/lib/svgPromptRules.ts` ve `app/src/lib/sanitizeSvg.ts` kurallarına birebir uy:
   - **Teknik kurallar:**
     - `viewBox` niteliği olan temiz `<svg>` kökü kullan (ör. `viewBox="0 0 400 260"` veya içeriğe uygun oran; sabit piksel `width`/`height` yerine `viewBox` odaklı, responsive).
     - **Yasaklı öğeler:** `script`, `style`, `foreignObject`, `image`, `a`, `use`, `animate*`, `set`, `filter`, `linearGradient`, `radialGradient`, `on*` event handler, `href`/`xlink:href` kesinlikle kullanma.
     - İzin verilen etiketler: `svg`, `g`, `path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `defs`, `marker`, `title`.
     - Renk kodlarını `#` ile başlat; sade 3–4 renk kullan; açık ve koyu temada okunabilir kontrastlı zemin/çizgi/yazı renkleri seç (şeffaf zemin üzerinde koyu temada da okunması için açık renkli etiketlere dikkat et veya beyaz/açık kart zeminine uygun net kontur ver — soru kartı arka planı tema duyarlıdır, en güvenlisi nötr orta-koyu tonlar yerine açık kart/açık zemin kutucuğu `#ffffff` / `#f8fafc` ya da her iki temada okunan `#3b82f6`, `#ef4444`, `#10b981`, `#f59e0b`, `#64748b` ve koyu yazı için `#0f172a` üzerinde açık zemin `rect` kullanmaktır).
     - Metinleri `<text>` içinde ve Türkçe yaz; etiketler çizgilerle/oklarla çakışmasın, `viewBox` kenarlarından taşmasın.
     - Toplam uzunluk 20.000 karakteri geçmesin.
   - **Pedagojik kurallar (Soru görseli):**
     - Şekil **yalnızca soru kökünde verilen bilgileri** göstermeli; sayılar, etiketler, işaretli noktalar soru köküyle birebir tutarlı olmalı.
     - **Cevap/çözüm yasağı:** Sonuç, hesaplama, formül, kural/açıklama cümlesi, doğru cevap ya da sorulan büyüklüğün değeri kesinlikle yazılmasın; sorulan büyüklük gerekiyorsa `?` ile gösterilsin.
   - **Cevap görseli (`--tur=cevap`):**
     - Sorunun `question_svg_content` kodu varsa aynı `viewBox`, ölçek, renk ve etiketler korunur; sadece yazılı cevapla birebir tutarlı doğru çizim belirgin vurgu rengiyle (`#dc2626`) eklenir. Açıklama paragrafı veya formül yazılmaz.

3. **Onay kuyruğuna kaydet:**
   Çizilen SVG'leri `/tmp/svg/batch.json` (`[{"id": 123, "svg": "<svg ...>...</svg>"}, ...]`) olarak yaz ve kaydet:
   ```bash
   NODE_OPTIONS=--conditions=react-server npx tsx scripts/svg-questions.ts save-batch /tmp/svg/batch.json
   ```
   - Varsayılan olarak `is_active = false` kaydedilir; böylece admin `/admin/svg-sorulari/onay` ekranında canlı `QuestionCard` önizlemesiyle kontrol edip onaylar.
   - Kullanıcı açıkça "doğrudan yayınla" derse `--publish` eklenir.
   - Cevap görselleri için `--tur=cevap` eklenir.

4. **Raporla:** Her soru için ID, konu, kısa ne çizildiği ve `/admin/svg-sorulari/onay` bağlantısını özetle.
