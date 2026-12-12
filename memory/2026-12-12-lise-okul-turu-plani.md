# 2026-12-12 — Lise Okul Türü Çoklu Müfredat Planı

## DB Analiz Bulguları (9–12. Sınıf `yearly_plan_rows`)
- **9, 10, 11. sınıflar (Tarih, Coğrafya, Fizik, Kimya, Biyoloji):** Okul türleri arasında kazanım farkı **0** (yalnızca ders saatine bağlı hafta kayması var).
- **12. sınıf farkları:**
  - Tarih & Coğrafya: Ortak (kazanım farkı yok).
  - Biyoloji: Fen Lisesi'nde **+2 ek kazanım** (`12.1.2.4` Sentetik biyoloji, `12.3.2.5` Bitkilerin günlük hayatımızdaki yeri).
  - Kimya: Fen Lisesi'nde **+1 ek kazanım** (`12.2.1.2` Anorganik ve organik bileşikleri ayırt eder).
  - Fizik: Kazanım kodu aynı, Fen'de matematiksel hesaplama derinliği var.
- **İmam Hatip / Sosyal Bilimler farkı:** Kendilerine özgü ayrı derslerden (*Arapça, Fıkıh, Osmanlı Türkçesi* vb.) geliyor.

## Alınan Nihai Mimari Karar (Sadeleştirilmiş Overlay)
- **`rag_documents` bölünmeyecek:** 9–11'de zaten tek müfredat var; 12 Biyoloji ve Kimya'da Fen Lisesi kitabı üst küme olduğu için tek kitap yeterli (12 Biyoloji için `/home/msg/İndirilenler/FEN LİSESİ 12 BİYOLOJİ 2025.pdf`); özel dersler zaten ayrı `lesson_id`.
- Sadece `lessons.school_types`, `outcomes.school_types`, `profiles.high_school_type` ve UI/SEO/test/yazılı filtresi uygulanacak.
- **Sıralama:** Önce Faz 1–4 altyapısı kurulacak; RAG kitapları **en son** eklenecek.
- Detaylı plan: `docs/lise-okul-turu-coklu-mufredat-ve-rag-plani.md`
