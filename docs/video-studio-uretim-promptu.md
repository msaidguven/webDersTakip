# Ders Takip Video Studio — URL'den Sahne Tabanlı Video Ders Üretim Akışı

Bu dosya, kullanıcı bir ders/konu URL'si verip **"video oluştur"** / **"video hazırla"** dediğinde izlenecek kalıcı üretim prosedürüdür.

## 1. Girdiyi Çözümle ve Kaynak İçeriği Çek
- Kullanıcıdan gelen URL `https://www.derstakip.net/{gradeSlug}/{lessonSlug}/{unitSlug}/{topicSlug}` biçimindedir (isteğe bağlı olarak `| alt konu: <Alt Konu Adı>` ile tek alt konuya odaklanılabilir).
- Slug'ları kullanarak Supabase veritabanından (`grades`, `lessons`, `units`, `topics`, `topic_content_sections`, `outcomes` / `topic_outcomes`) şu bilgileri doğrudan çek:
  - Sınıf (`grade`), Ders (`subject`), Ünite (`unit`), Konu başlığı (`topic`) ve `topic_id`.
  - Konunun MEB kazanımları (`outcomes`).
  - Konuya ait tüm alt başlıkların (`topic_content_sections`) başlık, metin içeriği (HTML etiketlerinden arındırılmış) **ve varsa onaylı görselleri (`image_url`)**.
- **Otomatik Tek Video vs. Alt Konu Serisi Kararı (Kullanıcıya Alt Konu Sormadan):**
  - Kullanıcı yalnızca konu URL'sini verdiğinde (`video oluştur: <URL>`), veritabanındaki `topic_content_sections` alt başlıklarının sayısını ve toplam metin yoğunluğunu otomatik analiz et:
    - **Kısa/Orta Konu** (toplam içerik detay atlamadan **3.5–6 dakika** içinde, 6–12 sahnede tam anlatılabiliyorsa): Tek bütün video oluştur.
    - **Yoğun/Uzun Konu** (5+ alt başlık veya 6 dakikayı aşacak kadar zengin içerik varsa): Detayları atlayıp 2 dakikaya sıkıştırmak veya kullanıcıdan tek tek alt konu adı istemek yerine, **AI konuyu kendi başına mantıklı alt konu bölümlerine ayırsın** (ör. *Bölüm 1: Suffe, Küttâb ve Medine Vesikası*, *Bölüm 2: Kur'an-ı Kerim, Hicri Takvim ve İlk İslam Parası*, *Bölüm 3: Beytülhikme, İbn-i Sina ve Kültür-Sanat* gibi). Her bölümü kendi görselleri, kendi sahne bazlı Azure TTS seslendirmesi, özeti ve pekiştirme sorusuyla **3–5 dakikalık ayrı bir `studio_video_projects` taslağı** (`<slug>-bolum-1`, `<slug>-bolum-2`...) olarak sırayla üretip kaydet.
  - Kullanıcı isterse yine de `| alt konu: <Alt Konu Adı>` yazarak tek bir alt konuyu da doğrudan hedefleyebilir.

## 2. 3 Katmanlı Otomatik Görsel Stratejisi (Zorunlu)
Her konuyu yalnızca düz metin slaytlarıyla değil, konuya özel zengin görsellerle anlat:
1. **Öncelik 1 — Sitedeki Onaylı Görseller (`topic_content_sections.image_url`):** İlgili alt başlığın veritabanında onaylı görseli varsa doğrudan ilgili sahnenin `assets` (`role: 'hero'`) alanına bağla.
2. **Öncelik 2 — Konuya Özel AI Görsel Üretimi (`image-generator`):** Görseli olmayan ana anlatım sahneleri için (tarihî sahne, fen düzeneği/modeli, bilişim kavramı, coğrafi olay vb.) `image-generator` aracıyla konuya özel **3–5 adet yüksek kaliteli, pedagojik illüstrasyon** üret ve `public/studio/assets/<project_id>/` klasörüne kaydedip ilgili sahnelere (`assets: [{ id, role: 'hero', src: '/studio/assets/<project_id>/...', alt }]`) ekle.
   - **KESİN GÖRSEL KURALI:** AI ile üretilen görsellerin içine **ASLA yazı, harf, etiket veya Türkçe metin koydurma** ("no text, no letters, no labels, clean educational illustration"). Tüm Türkçe başlık, madde ve kavram vurguları Remotion'ın HTML/SVG katmanıyla tertemiz gösterilir.
3. **Öncelik 3 — Veri/Harita/Matematik İçin Keskin SVG:** Haritalar (`historical_map`, `geography_map`), kronoloji (`timeline`) ve matematik adım adım çözümler (`math_step`) için AI resmi yerine `DynamicLessonScene` içindeki gerçek koordinatlı/yapılandırılmış SVG ve kart katmanlarını kullan.

## 3. Görsel Tema, Sahne Yapısı ve MEB Uyumluluğu
- **Tema Standardı:** `DynamicLessonScene` varsayılan **Soft Stone & Warm Canvas (`balanced`)** temasını kullanır (göz yakmayan açık-orta taş-arduvaz zemin `#DCE4EE`–`#E5ECF3` + ferah `#F8FAFC` içerik kartları + koyu antrasit `#0F172A` tipografi — hem gece hem gündüz rahat izlenir).
- **Şema kaynakları:** `app/studio/types/scenePlan.ts`, `app/studio/schema/scenePlanSchema.ts` (`validateScenePlan`), `app/studio/engine/sceneGenerator.ts`.
- **Sahne Akışı:**
  1. Giriş Sahnesi (`visualType: 'intro_title'`)
  2. Derinlemesine Alt Konu Sahneleri (her sahnede **4–6 akıcı, somut örnekli öğretmen cümlesi**; hiçbir önemli kavram veya örnek atlanmaz)
  3. Ders Sonu Özeti (`visualType: 'summary_recap'`)
  4. Pekiştirme Sorusu (`visualType: 'quiz_check'` + `reinforcementQuestion`)
- **MEB & Türkiye Yüzyılı Maarif Modeli Sadakati:** Kaynakta olmayan tarihî veya bilimsel bilgi uydurma. Pedagojik geçiş için ek açıklama gerekiyorsa `sourceVerification` alanında (`extraExplanation`, `needsVerification: true`) açıkça işaretle.
- `onScreenTexts` (max 3 kısa madde, her biri max 65 karakter) ve `highlights` (max 3 kavram) mutlaka `narrationText` içinde geçen ifadelerle eşleşsin.

## 4. Pedagojik Ses ve Zaman Senkronu (Garip Fon / Rastgele SFX Yok)
- **Arka Plan Müziği & SFX Kuralı (Mayer Tutarlılık İlkesi):**
  - Sentetik drone/uğultu yapan `ambient-doc-bed.wav` ve sahne başlarındaki rastgele `whoosh`/`code-pulse`/`alert-tone` SFX'leri **KULLANMA** (`musicTrack.enabled = false`, normal sahnelerde `audioCue.sfxPreset = 'none'`).
  - Yalnızca pedagojik anlamı olan yerde — pekiştirme sorusunda (`quiz_check`) doğru cevap açıldığında (`duration * 0.62` sn) — tek bir hafif onay tınısı (`chime.wav`, `sfxVolume: 0.32`) ekle.
- **Seslendirme:** Her sahneyi **Azure Neural TTS (`tr-TR-AhmetNeural`)** ile cümle bazlı gerçek zamanlamayla seslendir:
  - Konuşma metnini `app/src/lib/narration/speech.ts` içindeki `toSpeech()` ile doğallaştır.
  - Her cümlenin gerçek MP3 süresini `mp3DurationSeconds` ile ölç (`timingMode: 'measured'`).
  - MP3 dosyalarını `public/studio/audio/projects/<project_id>/<scene_id>.mp3` altına kaydet ve `scene.sceneAudio` + `scene.syncCues` alanlarını güncelle.
  - `recalculateSceneTimeline()` ile tüm sahnelerin başlangıç zamanlarını hizala.

## 5. Doğrulama ve Taslak Olarak Kaydetme (Otomatik Yayınlama Yok)
- Oluşturulan `StudioProject` nesnesini mutlaka `validateScenePlan()` ile doğrula.
- Projeyi Supabase'deki `public.studio_video_projects` tablosuna **`status: 'draft'`** olarak kaydet (kullanıcı açıkça "yayınla" demedikçe asla otomatik `published` yapma).
- İşlem sonunda kullanıcıya şunları kısa ve net paylaş:
  - Proje ID'si, toplam sahne sayısı, toplam süre ve üretilen/kullanılan görsel sayısı
  - Varsa `needsVerification: true` işaretli sahneler
  - Stüdyo düzenleme adresi: `/studio`
  - Öğrenci önizleme adresi: `/studio/izle/<project_id>`
