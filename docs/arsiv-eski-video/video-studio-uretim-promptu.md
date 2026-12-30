# Ders Takip Video Studio — URL'den Sahne Tabanlı Video Ders Üretim Akışı

Bu dosya, kullanıcı bir ders/konu URL'si verip **"video oluştur"** / **"video hazırla"** dediğinde izlenecek kalıcı üretim prosedürüdür.

## 0.1 Anti-repeat production guard
- `scripts/create-turkistan-series.ts` is a fixed-content historical pilot with hard-coded episode text and animation types. It is not a URL generator. Never use it, its generated JSON files, or its old audio outputs for a new user request.
- Every new request must load the exact supplied URL through `/api/studio/curriculum`, then generate the scene plan from those fetched sections and outcomes. For a series, partition the fetched sections into non-overlapping episode source text; do not reuse fixed episode narration, titles, IDs, or animation assignments.
- A schema pass alone is not a SceneRegistry pass. Before saving, verify each requested `componentId` resolves to a `ready` registry implementation, and report any intentional general-scene fallback from the selector diagnostics.
- `visualDirection` is descriptive metadata; Remotion does not execute free text as choreography. Main content scenes need a real `componentConfig` or structured `visualPayload` that the renderer consumes. Reject or revise plans that only repeat generic motion wording.
- Before publishing a preview link, compare the generated scene titles, narration, animation/component IDs, and payloads with prior drafts for the same topic. If the content or visual signature is copied, stop and regenerate from the fetched source.
## 1. Girdiyi Çözümle ve Kaynak İçeriği Çek
- Kullanıcıdan gelen URL `https://www.derstakip.net/{gradeSlug}/{lessonSlug}/{unitSlug}/{topicSlug}` biçimindedir (isteğe bağlı olarak `| alt konu: <Alt Konu Adı>` ile tek alt konuya odaklanılabilir).
- Slug'ları kullanarak Supabase veritabanından (`grades`, `lessons`, `units`, `topics`, `topic_content_sections`, `outcomes` / `topic_outcomes`) şu bilgileri doğrudan çek:
  - Sınıf (`grade`), Ders (`subject`), Ünite (`unit`), Konu başlığı (`topic`) ve `topic_id`.
  - Konunun MEB kazanımları (`outcomes`).
  - Konuya ait tüm alt başlıkların (`topic_content_sections`) başlık, metin içeriği (HTML etiketlerinden arındırılmış) **ve varsa onaylı görselleri (`image_url`)**.
- Konunun sadece kısa özetini kullanıp üretime geçme. Yayımlanmış `topic_contents` kaydındaki bütün dolu `topic_content_sections.heading` + `body_markdown` içeriklerini `order_no` sırasıyla birleştir. Kaynak metin yoksa içerik uydurup video üretme; eksik kaynağı bildir.
- Kullanıcının verdiği URL'yi proje `sourceUrl` alanına kaydet. URL; sınıf, ders, ünite veya konu ile eşleşmiyorsa benzer slug'a göre sessizce başka konu seçme.
- **Alt Konu Sayısından Bölüm Sayısını Türet:**
  1. URL kaynağındaki dolu `topic_content_sections` kayıtlarını `order_no` sırasıyla çıkar. Her başlık ve metin için kaynak bölüm kimliğini, ana kavramları, kazanımı, kelime sayısını ve tahmini ses süresini kaydet.
  2. Başlangıçta her anlamlı ve kendi başına öğretilebilir alt konuyu ayrı bölüm adayı say. Bölüm sayısını hiçbir zaman sabit 3 olarak başlatma; örnek seri sayısını yeni konuya kopyalama.
  3. Yalnızca art arda gelen, içerikçe doğrudan bağlı ve tek başlarına hedef süreyi doldurmayacak kısa alt konuları birleştir. Birleşik bölüm 5 dakikayı aşacaksa alt konuların doğal sınırlarından yeniden böl. Hedef her bölüm için 3–5 dakikadır; sırf az bölüm çıksın diye içeriği sıkıştırma.
  4. Son bölüm sayısı, bu birleştirme/bölme işleminden sonra oluşan grupların sayısıdır. Örneğin 5 dolu ve bağımsız alt konu varsa 5 bölüm oluştur; yalnızca kısa ve ilişkili başlıklar varsa bunları gerekçeli biçimde birleştir. 5 başlığın bulunması tek başına otomatik olarak 3 bölüm anlamına gelmez.
  5. Üretimden önce `kaynak alt konu → bölüm → sahneler` kapsama tablosu oluştur. Her dolu alt konu tam bir kez kapsanmalı; atlanan veya iki kez kullanılan kaynak bölümü varsa taslağı kaydetme.
  6. `episodeIndex`, `totalEpisodes`, bölüm başlığı ve taslak ID'lerini hesaplanan gruplardan üret. Bunları elle sabit bir sayıya veya önceki projelerin başlıklarına bağlama. Eski konuya özel betikleri ve JSON'ları yeni URL için kullanma.
  7. Kullanıcı `| alt konu: ...` ile tek bir alt konu seçtiyse seri oluşturma; yalnızca o alt konuyu üret.
## 2. Her URL İçin Konuya Özel Hikâyeli, Hareketli ve Sinematik Senaryo Planı
Video üretmeden önce aşağıdaki planı **o URL'den alınan gerçek ders metni ve kazanımlara göre yeniden kur**. Örnek konulardaki akışları başka derslere kopyalama. Aynı konuya uygun olmayan hazır sahneyi sırf kütüphanede var diye seçme.

**Hikâyeli & Keşif Odaklı Anlatım Kuralı:** Videoyu kuru bir slayt sunumu gibi değil, dersin doğasına uygun küçük bir hikâye, somut problem veya keşif süreci olarak kurgula (Matematikte günlük yaşam problemi ve keşif; Fende deney/doğa olayı; Sosyal/Tarihte tarihî canlandırma/coğrafi keşif; Türkçede hikâye/diyalog/metin keşfi; Bilişimde dijital ortam ve veri yolculuğu; İngilizcede günlük yaşam diyaloğu — zorlama karakter ekleme, hikâye kazanımın önüne geçmesin).

**5 Aşamalı Esnek Akış:** (A) İlk 10–20 sn merak uyandıran açılış (soru/olay/problem, *"Acaba bunun cevabı ne?"* hissi; uzun tanım veya *"Merhaba arkadaşlar"* yok) → (B) Problemi/konuyu görsel olarak keşfetme → (C) Bilginin durağan metin yerine hareketli nesne/süreç animasyonuyla görselleştirilmesi → (D) Açılış sorusunun cevabına adım adım ulaşma ve çözüm/keşif → (E) Kısa soru veya yeni örnekle pekiştirme.

1. `narrativeAnalyzer` ile ders türünü, konuya özgü öğretim yaklaşımını ve ana/destekleyici anlatım biçimlerini seç. Her kaynak alt başlığını bir öğrenme amacına ve sahneye bağla; hiçbir kaynak bölümünü görünmez biçimde atlama.
2. Her sahne için önce şu soruyu yanıtla: **"Bu sahneyi öğrenci sadece dinlemek yerine görerek nasıl daha iyi anlayabilir?"** Ardından şu kararları ver:
   - **Anlatı işi:** Öğrencinin bu anda neyi anlaması gerekiyor?
   - **Görsel kanıt/model:** Kavramı gerçekten görünür kılan fiziksel nesne, harita, metin, denklem, olay veya ilişki ne?
   - **Kadraj & kamera hareketi:** Geniş plan, yakın plan, kesit, karşılaştırma, harita veya süreç modeli içinden hangisi uygun; kamera nasıl hareket ediyor (`zoom-in`, `zoom-out`, `pan`, `tracking`, `parallax`, `perspective-shift`, `scene-reveal`)?
   - **Hareket koreografisi:** En az iki ardışık olay; hangi nesne nereden nereye hareket ediyor, ne dönüşüyor/çiziliyor ve sesin hangi cümlesinde oluyor?
   - **Geçiş çeşitliliği:** Her sahnede aynı geçiş (`crossfade`) kullanılmaz; sonraki sahne önceki görsel fikirden kamera hareketi (`zoom-through`, `cinema-wipe`, `iris-glow`), maskeleme veya görsel devamlılıkla (`match-cut`) nasıl doğuyor?
3. Bu kararları `NarrativePlan.sceneSequence[].visualDirection` alanına yaz. Bu alan genel sıfatlardan oluşmasın; render edilebilir, konuya özgü hareket tarifi içersin.
4. `SceneRegistry` içinden sahnenin anlatı işine uyan, `ready` durumundaki bileşeni seç. `componentConfig`'i sadece ilgili kaynak bölümündeki gerçek kavram ve değerlerle doldur. Seçimi sahne sırasına göre döngüsel/modulo biçimde dağıtma.
5. Özel bileşen yoksa `compositionArchetype` + türüne uygun `visualPayload` kullan. Her içerik sahnesinde payload, o sahnedeki kaynak kavramı canlandıracak kadar somut olmalı. Yalnız başlık, madde kartı veya rastgele ikonla yetinme.
6. Konu farklı temsil gerektiriyorsa sahnelerin görsel dilini değiştir; video boyunca tek bir kompozisyonu kopyalama. Aynı animasyon bileşeni birden fazla sahnede kullanılacaksa görsel bağlamı ve kullanım amacı değişmelidir. Örnek: fen sürecinde hareketli fiziksel model; matematikte dönüşen şekil/denklem; tarihte doğrulanmış harita ve dönem sahnesi; Türkçede cümlenin/kelimenin doğrudan çözümlemesi; bilişimde çalışan akış veya algoritma.
7. Üretim planını oluşturduktan sonra her sahnenin `visualType`, `visualDirection`, `componentId`/`componentConfig` veya `visualPayload` seçimlerini kaynak metinle karşılaştır. Görsel türü AI planında seçildiyse sonraki aşamada varsayılan türe ezme.

## 3. Sahne İçi Dinamik Animasyon ve Görsel Stratejisi (URL'den Resim Çekme Yok)
Her konuyu statik ders görselleriyle değil, **konunun türüne göre AI tarafından seçilen anlatım biçimi (`narrativeStyle` + `compositionArchetype`) ve sahne içi Remotion animasyonlarıyla** üret:
1. **URL'den / Veritabanından Statik Resim Çekme (`image_url`) YASAK:** `topic_content_sections.image_url` alanındaki ders notu görsellerini sahnelere `hero` asset olarak bağlama. Sahne yüzeyi doğrudan hareketli animasyon bileşenine ayrılır.
2. **Öncelik 1 — Konuya Uygun Anlatım Biçimi ve Yapılandırılmış `visualPayload`:**
   - Önce `narrativeAnalyzer` ile konunun ana ve destekleyici anlatım biçimini belirle (ör. *Işığın yansıması* → `scientific-animation` / `science-simulation`; *Lisans türleri* → `storytelling` + `comparative-explanation`; *İlk Türk devletleri* → `historical-documentary` + `map-animation`; *Kesirler* → `mathematical-animation` / `math-step-board`; *Kurtuluş Savaşı* → `historical-documentary` + `timeline-chronology`).
   - Her sahne için `compositionArchetype` ve ona uygun yapılandırılmış `visualPayload` (evreler, harita koordinatları/rotaları, kesir/denklem adımları, hikâye diyalogları, kronoloji düğümleri veya karşılaştırma satırları) üret. `DynamicLessonScene` + `NarrativeVisualWidgets` bu veriyi ses zamanlamasına (`sentenceTimings`) senkronize biçimde sahne içinde canlandırır.
3. **Öncelik 2 — İsteğe Bağlı Metinsiz AI Sahne İllüstrasyonu (`image-generator`):** Yalnızca tarihî canlandırma (`historical_scene`) veya hikâye sahnesi (`story-scenario`) arka planı gerektiren özel durumlarda metinsiz illüstrasyon üretilebilir; ancak **asla sahne içi animasyon widget'ının yerini almaz**.
   - **KESİN GÖRSEL KURALI:** AI ile üretilen olası illüstrasyonların içine **ASLA yazı, harf, etiket veya Türkçe metin koydurma** ("no text, no letters, no labels, clean educational illustration"). Tüm Türkçe başlık, kavram ve animasyonlar Remotion katmanıyla çizilir.

## 4. Görsel Tema, Sahne Yapısı ve MEB Uyumluluğu
- **Tema Standardı:** `DynamicLessonScene` varsayılan **Soft Stone & Warm Canvas (`balanced`)** temasını kullanır (göz yakmayan açık-orta taş-arduvaz zemin `#DCE4EE`–`#E5ECF3` + ferah `#F8FAFC` içerik kartları + koyu antrasit `#0F172A` tipografi — hem gece hem gündüz rahat izlenir).
- **Şema kaynakları:** `app/studio/types/scenePlan.ts`, `app/studio/schema/scenePlanSchema.ts` (`validateScenePlan`), `app/studio/engine/sceneGenerator.ts`.
- **Sahne Akışı:**
  1. Giriş Sahnesi (`visualType: 'intro_title'`)
  2. Derinlemesine Alt Konu Sahneleri (her sahnede **4–6 akıcı, somut örnekli öğretmen cümlesi**; hiçbir önemli kavram veya örnek atlanmaz)
  3. Ders Sonu Özeti (`visualType: 'summary_recap'`)
  4. Pekiştirme Sorusu (`visualType: 'quiz_check'` + `reinforcementQuestion`)
- **MEB & Türkiye Yüzyılı Maarif Modeli Sadakati:** Kaynakta olmayan tarihî veya bilimsel bilgi uydurma. Pedagojik geçiş için ek açıklama gerekiyorsa `sourceVerification` alanında (`extraExplanation`, `needsVerification: true`) açıkça işaretle.
- `onScreenTexts` (max 3 kısa madde, her biri max 65 karakter) ve `highlights` (max 3 kavram) mutlaka `narrationText` içinde geçen ifadelerle eşleşsin.
- Aynı açıklamayı başlık, alt bant ve altyazıda eş zamanlı tekrar etme. Altyazı konuşmayı izlesin; sahne üstü metin yalnız yeni bilgi veya ölçüm etiketi versin.

## 5. Pedagojik Ses ve Zaman Senkronu (Garip Fon / Rastgele SFX Yok)
- **Arka Plan Müziği & SFX Kuralı (Mayer Tutarlılık İlkesi):**
  - Sentetik drone/uğultu yapan `ambient-doc-bed.wav` ve sahne başlarındaki rastgele `whoosh`/`code-pulse`/`alert-tone` SFX'leri **KULLANMA** (`musicTrack.enabled = false`, normal sahnelerde `audioCue.sfxPreset = 'none'`).
  - Yalnızca pedagojik anlamı olan yerde — pekiştirme sorusunda (`quiz_check`) doğru cevap açıldığında (`duration * 0.62` sn) — tek bir hafif onay tınısı (`chime.wav`, `sfxVolume: 0.32`) ekle.
- **Seslendirme:** Her sahneyi **Gemini TTS** ile cümle bazlı gerçek zamanlamayla seslendir. Stüdyo ses üretimi için `app/api/studio/gemini-tts` akışını ve mevcut Gemini TTS servisindeki model/voice varsayılanlarını kullan; Azure TTS'ye geri dönme.
  - Konuşma metnini `app/src/lib/narration/speech.ts` içindeki `toSpeech()` ile doğallaştır.
  - Gemini çıktısının gerçek ses süresini ölç (`timingMode: 'measured'`); Gemini çıktısı için MP3 varsayma, gerçek formatı ve örnekleme hızını doğrula.
  - MP3 dosyalarını `public/studio/audio/projects/<project_id>/<scene_id>.mp3` altına kaydet ve `scene.sceneAudio` + `scene.syncCues` alanlarını güncelle.
  - `recalculateSceneTimeline()` ile tüm sahnelerin başlangıç zamanlarını hizala.

## 6. Varsayılan Sonuç: Canlı Önizleme ve Taslak (MP4 Render Yok)
- Oluşturulan `StudioProject` nesnesini mutlaka `validateScenePlan()` ile doğrula.
- Kullanıcı yalnızca **"video oluştur"** dediyse MP4 render başlatma; render worker'ı veya render script'lerini çağırma. Projeyi `status: 'draft'` olarak kaydet ve `rendered_video_url` boş kalsın.
- Önizleme, `StudentScenePlayer` içindeki canlı Remotion Player ile `/studio/izle/<project_id>` adresinde açılır. MP4 olmadığı durumda oynatıcı Remotion sahnelerini doğrudan tarayıcıda oynatır; bu kullanıcı incelemesi için varsayılan teslimdir.
- Kullanıcıya önizleme adresini ver ve düzeltme notlarını iste. Kullanıcı onaylayıp açıkça **"render et"** / **"MP4 oluştur"** dediğinde bir sonraki bölüme geç.
- Projeyi Supabase'deki `public.studio_video_projects` tablosuna **`status: 'draft'`** olarak kaydet (kullanıcı açıkça "yayınla" demedikçe asla otomatik `published` yapma).
- İşlem sonunda kullanıcıya şunları kısa ve net paylaş:
  - Proje ID'si, toplam sahne sayısı ve toplam süre
  - Varsa `needsVerification: true` işaretli sahneler
  - Stüdyo düzenleme adresi: `/studio`
  - Canlı taslak önizleme adresi: `/studio/izle/<project_id>`

## 7. Kullanıcı Render Onayı Verdiğinde
- Kullanıcı **"render et"** veya **"MP4 oluştur"** dediğinde render kuyruğunu başlat.
- Tamamlandıktan sonra her sahnenin başlangıç, orta ve bitiş karelerini incele: görsel anlatılan kavramı gösteriyor mu; sahneler arasında kadraj/hareket değişiyor mu; hareket yalnız yazı belirmesinden mi ibaret; yazılar tekrarlanıyor veya ana nesneyi kapatıyor mu?
- Boş, taşmış, tekrarlı veya hareketsiz sahne varsa ilgili `visualDirection`, bileşen config'i ya da payload'ı düzeltip yeniden önizleme sun; inceleme tamamlanmadan render'ı teslim edilmiş sayma.
- Onaylı MP4 bağlantısını ve indirme bilgisini kullanıcıya ver. Yayınlama ayrıca açıkça istenmedikçe taslak durumunu koru.
