# 12. Sınıf Coğrafya: Kitap Bölümlerini Site ve DB Hiyerarşisine Ekleme Raporu

**Tarih:** 2026-12-18  
**Kapsam:** 12. sınıf Coğrafya, “Beşerî Sistemler” ünitesi  
**Durum:** Uygulandı ve DB’de doğrulandı (2026-12-18).

## Özet karar

Sitedeki resmî müfredat yapısı korunmalı: **Ünite → Konu → Kazanım**. Kitaptaki bölüm katmanı bu yapının arasına eklenmeli: **Ünite → Bölüm → Konu → Kazanım**.

Böylece “2. Ünite: Beşerî Sistemler” tek ünite olarak kalır; kitaptaki beş bölüm başlığı 17 konuyu gruplar. Konu ID’leri, konu URL’leri, kazanım bağlantıları ve haftalar değişmez.

## Mevcut durum

- Canlı DB’de 12. sınıf Coğrafya için `units` satırı **BEŞERÎ SİSTEMLER**; altındaki 17 konu `topics` tablosunda ayrı kayıtlar.
- Konu haftaları `outcome_weeks` kayıtlarından türetiliyor. Örneğin ilk konular 4, 5 ve 6. haftalarda; 2.4 konusu 7–8. haftalarda.
- Müfredat genel bakış sayfası `app/[gradeSlug]/[lessonSlug]/page.tsx` içinde ünite ve konuları yüklüyor; satırları `app/ders/Mufredatoverviewclient.tsx` doğrudan ünite başlığı altında listeliyor. Görseldeki hiyerarşi farkının kaynağı bu düz listeleme.
- `topics` şemasında bölüm/grup ilişkisi bulunmuyor. `topic_content_sections` ise **bir konu anlatımının içindeki** başlıklar içindir; kitap bölümünü temsil etmek için kullanılmamalı.

## Önerilen gösterim ve DB eşlemesi

| Bölüm sırası | Bölüm başlığı | Konu sırası |
|---:|---|---|
| 1 | Ekonomi, Şehirleşme ve Göç | 2.1–2.3 |
| 2 | Türkiye’nin İşlevsel Bölgeleri ve Kalkınma Projeleri | 2.4–2.5 |
| 3 | Hizmet Sektörünün Ekonomideki Yeri | 2.6–2.9 |
| 4 | Küresel Ticaret | 2.10–2.13 |
| 5 | Türkiye’de Turizm | 2.14–2.17 |

Örnek ağaç:

```text
2. Ünite · Beşerî Sistemler · Hafta 4–23 · 17 konu
  1. Bölüm · Ekonomi, Şehirleşme ve Göç
    2.1 Ekonomik Faaliyetlerin Sosyal ve Kültürel Etkileri · 4. hafta
    2.2 Şehirleşme, Sanayi ve Göç İlişkisinin Toplumsal Etkileri · 5. hafta
    2.3 Gelecekte Şehir ve Ekonomi · 6. hafta
  2. Bölüm · Türkiye’nin İşlevsel Bölgeleri ve Kalkınma Projeleri
    2.4 Türkiye’nin İşlevsel Bölgeleri · 7–8. hafta
    2.5 Türkiye’nin Bölgesel Kalkınma Projeleri · 9. hafta
  ...
```

## DB tasarımı

Tekrar eden bölüm başlığını 17 konu satırına yazmak yerine ayrı bir `unit_sections` tablosu kullanılması önerilir:

```sql
create table public.unit_sections (
  id bigint generated always as identity primary key,
  unit_id bigint not null references public.units(id) on delete cascade,
  title text not null,
  order_no integer not null check (order_no >= 1),
  unique (unit_id, order_no),
  unique (id, unit_id)
);

alter table public.topics
  add column unit_section_id bigint null;

alter table public.topics
  add constraint topics_unit_section_same_unit_fkey
  foreign key (unit_section_id, unit_id)
  references public.unit_sections (id, unit_id);

create index topics_unit_section_order_idx
  on public.topics (unit_section_id, order_no);
```

`unit_section_id` nullable tutulur. Böylece diğer ders ve sınıflardaki mevcut konular değişmeden kalır; henüz kitap bölümü tanımlanmamış üniteler bugünkü gibi görüntülenebilir. Bileşik foreign key, bir konunun yanlışlıkla başka üniteye ait bölüme bağlanmasını engeller. Bölüm silme, bağlı konular yeniden atanana kadar DB tarafından engellenir.

Migration ayrıca `unit_sections` için mevcut ünite/konu tablolarındakiyle uyumlu RLS ve erişim kurallarını tanımlamalı: herkese okuma, yetkili yöneticilere yazma. Migration SQL Editor’e bırakılmamalı; proje talimatındaki Supabase Management API akışıyla çalıştırılıp doğrulanmalı.

## Veri aktarımı

Migration sonrasında, sadece 12. sınıf Coğrafya’daki Beşerî Sistemler ünitesi için beş `unit_sections` kaydı eklenir. Ardından mevcut konu kayıtları, başlığa göre eşleştirilip `unit_section_id` ile güncellenir. Başlık veya sıra eşleşmesi beklenen sayıda değilse veri güncellemesi durmalı; konu kayıtları yeniden yaratılmamalıdır.

Ön kontrol ve son kontrol sorguları şu koşulları doğrulamalı:

1. Hedef ünitede beş bölüm mevcut.
2. 17 konunun her biri tam olarak bir bölüme atanmış.
3. Bölüm başına konu sayıları sırasıyla 3, 2, 4, 4, 4.
4. Konu ID’leri, slug’ları, sıraları, kazanım bağlantıları ve hafta aralıkları önceki değerleriyle aynı.

## Arayüz değişikliği

1. `app/[gradeSlug]/[lessonSlug]/page.tsx` bölüm kayıtlarını toplu şekilde yükleyip konu verisine bağlar.
2. `MufredatOverviewClient` konuları `unit_section_id` üzerinden gruplar ve bölüm başlıklarını konu satırlarının üstünde gösterir.
3. Her bölüm içinde mevcut konu numarası, hafta rozeti, içerik/soru durumu ve konu bağlantısı aynı kalır.
4. Bölümsüz konular varsa “Bölümlendirilmemiş konular” altında gösterilir; eski içerik kaybolmaz.
5. Ünite rozetindeki toplam konu sayısı yine 17 olur. “Yakında” durumu içerik/yayın durumunu ifade etmeye devam eder; bölüm eşlemesi bu durumu değiştirmez.

## Neden ayrı bölüm tablosu?

- `topics` üzerine `section_title` ve `section_order` eklemek daha az sorgu gerektirir; ancak başlık her konuya tekrar yazılır, yazım farkları ve sıralama tutarsızlıkları oluşabilir.
- Uygulamada grupları sabit kodlamak DB ile arayüzü iki ayrı gerçek kaynağa böler ve yeni bölüm eklemek için kod yayını gerektirir.
- `topic_content_sections` içerik üretimi, kazanım bağlama ve soru akışlarında kullanılır; onu müfredat hiyerarşisi için yeniden kullanmak bu bağımlılıkları karıştırır.
- `unit_sections` başlık ve sıralamayı tek kayıtta tutar, konu ilişkisini DB’de denetler ve ileride başka ders kitaplarının bölüm yapılarında da kullanılabilir.

## Uygulama sırası ve doğrulama

1. Migration oluştur; Supabase Management API ile uygula ve tablo/constraint/RLS durumunu doğrula.
2. Beş bölümü ekleyip 17 mevcut konuyu eşleştir; eşleşme sayıları doğrulanmadan devam etme.
3. Müfredat genel bakış sayfasının veri tipini ve sorgusunu genişlet.
4. Arayüzde sabit ünite çerçevesi içinde bölüm başlıkları ve alt konu satırlarını göster; masaüstü 1280×720 ile mobilde taşma ve gereksiz dikey uzamayı gözden geçir.
5. Tip kontrolü ve lint çalıştır; ayrıca konu bağlantıları, hafta etiketleri, toplam konu sayısı ve bölüm sırası için veri doğrulaması yap.

## Uygulama sonucu

- `supabase/migrations/20261218_unit_sections.sql` oluşturuldu ve Supabase Management API ile uygulandı.
- Canlı DB’de 12. sınıf Coğrafya / Beşerî Sistemler ünitesine beş bölüm eklendi; mevcut 17 konu 3/2/4/4/4 şeklinde gruplandı. Konu ve kazanım kayıtları korunuyor.
- `MufredatOverviewClient` artık bölüm bilgisi varsa konu satırlarını bölüm başlıkları altında gösteriyor. Bölüm bilgisi olmayan ünitelerde mevcut düz liste aynen devam ediyor.
- `supabase/db_schemas.sql` ve bu rapor güncellendi.
- Doğrulama: DB bölüm/konu sayıları ve anonim SELECT kontrolü geçti; `npx tsc --noEmit` ve değişen iki TSX dosyasına `npx eslint` geçti. Repo geneli `npm run lint` ise değişiklik dışındaki dosyalardaki hatalarla başarısız oldu (156 error; lint ayrıca `.cache/` dosyalarını da taradı).
