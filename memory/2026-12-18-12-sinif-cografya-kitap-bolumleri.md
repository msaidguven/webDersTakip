# 2026-12-18 — 12. Sınıf Coğrafya Kitap Bölümleri

- `unit_sections` tablosu ve `topics.unit_section_id` ile ünite altında opsiyonel bölüm hiyerarşisi eklendi. Bölümsüz üniteler aynı düz konu listesini kullanmaya devam eder.
- Supabase migration `20261218_unit_sections.sql` Management API ile uygulandı.
- 12. sınıf Coğrafya / Beşerî Sistemler ünitesindeki 17 mevcut konu beş kitap bölümüne bağlandı; dağılım `3, 2, 4, 4, 4`. Konu, kazanım ve hafta kayıtları değiştirilmedi.
- Müfredat genel bakış ekranı bölüm alanları varsa konu listesini bölüm başlıkları altında gösteriyor. Değişiklik ayrıntıları: `docs/rapor-12-sinif-cografya-bolum-hiyerarsisi.md`.
- Görsel iyileştirme: bölüm başlıkları küçük sıra rozeti ve yumuşak vurgu zeminine alındı; “Yakında” konularında tüm satırın soluklaştırılması kaldırıldı.
- Doğrulama: canlı DB’de bölüm sayıları ve anon SELECT geçti; `npx tsc --noEmit` ve hedef TSX lint geçti. Repo geneli lint değişiklik dışı çok sayıda hata (`.cache/` dâhil) nedeniyle başarısız.
