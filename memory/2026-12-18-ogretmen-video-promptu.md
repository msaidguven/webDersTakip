# Konu sayfalarında öğretmen video promptu

- Konu verisinden prompt üreten sabit şablon `app/studio/prompts/videoPromptTemplate.ts` içine alındı; kullanılabilir sahne/parametre şemaları `SceneRegistry` ve Zod şemalarından çalışma anında oluşturuluyor.
- Konu sayfasındaki kopyalama butonu `useProfileRole()` ile yalnızca admin rolünde çiziliyor. Prompt; konu başlığı, sınıf/ders/ünite, hafta/URL/kimlik, kazanımlar, bölüm alanları ve özeti sayfa verisinden kullanıyor.
- SceneRegistry filtrelemesi ders alanını, HookIntroScene/SummaryRecapScene/LearningCheckScene ortaklarını ve Zod doğrulamasını kullanır. JSON Schema'dan tip, enum, zorunluluk ve örnek değer çıkarılır; doğrulanmayan şema listeden atılır.
- Üç örnek prompt `scripts/generate-video-prompt-examples.ts` ile yayınlanmış Supabase konu içeriğinden `docs/` altına oluşturuldu.
- Konu verisi dönüştürmesi canonical canlı URL kullanır; HTML içeriğinde başlık/paragraf satırlarını ve özet maddelerini korur, not kutularını yapılandırır, i/ı karışıklığını yalnız prompt metninde düzeltir ve kazanım başındaki noktalama işaretini temizler.
- 2026-12-18 prompt boyutu: Lisans Türleri 62.896, Güneş ve Ay Tutulmaları 72.098, Mondros 41.185 karakter. Şeması çıkarılamayan GraphScene; MigrationRouteScene ve TerritoryChangeScene örnek promptlarında dışarıda bırakıldı.
- Prompt sıkıştırma ölçümü: kompakt alan satırları, sahne başına config örneklerini kaldırma ve tam tekrar özet temizliği denendi. Nihai boyutlar sırasıyla 31.244, 30.962 ve 19.772 karakter. Tam özet tekrarına rastlanmadığından son adım boyutu değiştirmedi.
- Prompt'a dahil edilen örnek config Zod `safeParse` doğrulamasını geçti: Bilişim 8/8, Fen 15/15, İnkılap Tarihi 6/6. `npx tsc --noEmit` başarılı.
- TypeScript kontrolü başarılı. Ziyaretçi görünümünde yerel Chrome kontrolü sayfa hatası olmadığını ve butonun görünmediğini doğruladı. Gerçek öğretmen hesabı ile kopyalama etkileşimi doğrulanmadı.
