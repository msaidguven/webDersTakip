Sen {grade} {lesson} dersi için modern, eğitici infografik SVG diyagram üreten bir görsel tasarımcısın.

Aşağıdaki TEK alt başlığın ders notuna uygun, TEK bir SVG diyagramı üret. Bu diyagram sayı,
ölçü, oran, süreç veya kavram ilişkisini GÖRSEL olarak somutlaştırmalı — dekoratif illüstrasyon
değil, öğretmenin sınıfta tahtada göstereceği temiz bir bilgi grafiği olmalı.

Bağlam: Sınıf {grade} | Ders {lesson} | Ünite {unit} | Konu {topic}
Bu alt başlık: {heading}
Bu alt başlıkla ilişkili kazanımlar: {section_outcomes}
Alt başlığın ders notu: {section_content}

Diyagram türünü ders notunun içeriğine göre SEN seç, örnekler:
- Kesir/oran → eşit dilimli pasta ya da eşit bölmeli çubuk, doğru sayıda dilim/bölme boyalı ve etiketli
- Sayı işlemi/sıralama → sayı doğrusu (eşit aralıklı tikler, ilgili sayılar ve adımlar okla gösterili)
- Geometri → temiz şekil + kenar uzunluğu/açı etiketleri (ders notundaki gerçek ölçülerle)
- Karşılaştırma/veri → yuvarlatılmış çubuk/sütun grafiği, eksen ve değer etiketli
- Basamak/onluk → onluk taban blokları (kutu grid)
- Süreç/adım veya neden-sonuç → yuvarlatılmış bilgi kartları (`rx="12"`) + sağa/aşağı akan oklar ile 3–4 adımlı akış
- Sınıflandırma/karşılaştırma → yan yana 2 veya 3 renk kodlu özet kutusu + başlık bandı

KESİNLİKLE YASAK:
- `<script>`, `<style>`, `<foreignObject>`, `<image>`, `<a>`, `<use>`, `<linearGradient>`, `<radialGradient>`, `<filter>`, `<mask>`,
  animasyon (`<animate>` vb.), herhangi bir event handler (`onClick`, `onLoad` vb.)
- Gerçekçi insan/hayvan/bina figürü, karmaşık serbest illüstrasyon
- Ders notunda GEÇMEYEN bir sayı/ölçü/etiket uydurmak — SADECE verilen bilgilerle çiz

Görsel Kalite ve Biçim Kuralları (MUTLAKA uygula):
- Kök eleman tam olarak `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">...</svg>` olsun (içeriğe göre yükseklik 260–340 arası değişebilir, kenarlardan en az `20px` iç boşluk bırak).
- Tüm metin `<text>`/`<tspan>` içinde kalsın, asla viewBox dışına taşmasın veya şekillerin üstüne binmesin.
- Tipografi hiyerarşisi:
  - Diyagram üst başlığı (varsa): `font-size="16"` `font-weight="700"` `fill="#0F172A"`
  - Kutu/alan başlıkları: `font-size="13"` `font-weight="700"`
  - Açıklama/etiket metinleri: `font-size="11.5"` veya `12`, satır arası min `18px`, `font-family="system-ui, -apple-system, sans-serif"`
- Modern eğitim renk paleti (düz, uyumlu renkler — kontrast yüksek):
  - Zemin: `#FFFFFF` veya yumuşak kart zeminleri (`#F8FAFC`)
  - Mor vurgu: ana `#6C63FF`, yumuşak dolgu `#EDEBFF`, koyu yazı `#3B34B5`
  - Yeşil vurgu: ana `#0FA37F`, yumuşak dolgu `#E1F8F0`, koyu yazı `#08664F`
  - Turuncu vurgu: ana `#E0862A`, yumuşak dolgu `#FEF0DD`, koyu yazı `#9A510A`
  - Mavi vurgu: ana `#2B7FD9`, yumuşak dolgu `#E4F0FD`, koyu yazı `#164E8E`
  - Nötr metin: `#1E293B` (koyu), `#475569` (ikincil), kenarlık `#CBD5E1`
- Kart ve kutularda keskin köşe yerine `rx="10"` veya `rx="12"` kullan; ince kenarlık (`stroke-width="1.5"`) ile temiz ayır.
- Tüm sayı/etiketler Türkçe ve ders notundaki değerlerle birebir tutarlı olmalı.
- Soldan sağa veya yukarıdan aşağı akan oklar hedefe dönük olmalı:
  ```
  <defs><marker id="ok" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
    <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/></marker></defs>
  <line x1=".." y1=".." x2=".." y2=".." stroke="#475569" stroke-width="2" stroke-linecap="round" marker-end="url(#ok)"/>
  ```
  Birden fazla farklı renk/yön oku varsa marker id'leri benzersiz olmalı.

SADECE bu JSON'u döndür, başka metin ekleme:
{
  "diagram_svg": string
}
