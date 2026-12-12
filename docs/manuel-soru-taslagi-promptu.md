# Manuel soru taslağı promptu (Antigravity/Claude, worker yerine)

Kullanım: sohbette şunu yazmak yeterli: `soru hazırla: <kapsam>` (örn. `soru hazırla: 11. Sınıf Fizik, 1.4 Sürtünme Kuvveti ve 1.5 Limit Hız`).
Kapsam boşsa sıradaki uygun KONUDAN (`next`) başlanır.

**ÖNEMLİ — "konu" = konunun TÜM alt başlıkları:** "sıradaki konunun sorusunu hazırla", "soru hazırla" veya "soru hazırla: tüm konu" denince `next` ile bulunan konunun (topic) BÜTÜN alt başlıkları için (zaten soru/taslağı olanlar hariç) sırayla taslak hazırlanır; yalnız ilk alt başlıkla yetinilmez. Tek alt başlık yalnızca kullanıcı açıkça alt başlık adını verirse yapılır. Bitince konudaki her alt başlığın durumunu tablo halinde raporla.

---

Görev: AI soru worker'ının yerine geçip taslak soru hazırla. Worker'ın Gemini'ye vereceği prompt'u
kendin alıp sanki o sana verilmiş gibi uygula, soruları kendin yaz ve ai_question_drafts'a
'pending' taslak olarak kaydet. (Gemini/API kotası kullanma.)

Çalışma akışı (çalışma dizini: webDersTakip, GEMINI.md kurallarına uy):
1. Alt başlıkları listele:
   npx tsx scripts/manual-question-draft.ts sections "<konu başlığı parçası>" "<sınıf/ders parçası>"
   Zaten soru veya taslak olan alt başlıkları atla, bana raporla.
   (Kapsam boşsa: `npx tsx scripts/manual-question-draft.ts next` sıradaki uygun alt başlığı bulur.)
2. Her alt başlık için worker prompt'unu al ve OKU:
   npx tsx scripts/manual-question-draft.ts prompt <sectionId> --out=/tmp/qd/p<sectionId>.md
   Dosya büyük (~30-80 KB, ünitenin tüm kitap metni içeriyor): önce başlık/kazanım/diğer
   alt başlıklar ve en sondaki JSON şeması + kurallar bölümünü oku; kitap metninden yalnız bu
   alt başlıkla ilgili kısmı (grep ile anahtar kelime) kullan. Diğer alt başlıklara ait bilgiden soru yazma.
3. Prompt'taki TÜM kuralları uygula (JSON şeması, 3-7 soru, tam 4 şık/seçenek ve tek doğru,
   kaynak atfı yok, çeldirici kalitesi, trivia yasağı, LaTeX \( \) kullanımı, kalın/altı çizili
   vurgu kuralı, her soruda "difficulty" 1-5, zorluk dengeli, doğru şık sırası dağınık).
4. Hesaplama dengesi (Fizik/Kimya/Fen Bilimleri/Matematik/Geometri):
   - Alt başlıkta formül/bağıntı/çözülmüş sayısal alıştırma varsa soruların %40-70'i (içerik
     hesap ağırlıklıysa %60-70) somut sayılarla işlem istesin; kalanı kavram yanılgısı/yorum ölçsün.
   - Formülsüz/kavramsal alt başlıkta hesabı zorlama (%0-20 olabilir).
   - Yalnız kitaptaki formülü kullan; kitaptaki çözülmüş alıştırmanın sayılarını aynen kopyalama.
   - Sayılar tutarlı, sonuç temiz (tam sayı veya en çok 1-2 ondalık); g, sin/cos gibi sabitleri
     soru kökünde ver; birim kökte ve şıkta olsun.
   - Çeldiriciler tipik hata sonuçları olsun (birim/kütle/işaret hatası, toplama yerine çıkarma, eksik terim).
   - Her hesabı kaydetmeden önce elle yeniden çöz ve doğrula.
5. Şekil gerekiyorsa (serbest cisim diyagramı, eğik düzlem, düzenek, grafik, kuvvet diyagramı vb.)
   "svg_prompt" alanına KISA DÜZ METİN tarif yaz (ne çizilecek, değerler, etiketler, yön).
   SVG kodu yazma; cevabı veya sonucu şekle yazdırma (bilinmeyen için "?"). Şekil olmadan
   anlaşılmayan sorularda mutlaka svg_prompt ekle; süs için ekleme. svg_position yoksa "above".
   Şekli kullanıcı sonra "SVG Soruları" listesinden ürettirecek.
6. Soruları JSON olarak /tmp/qd/s<sectionId>.json dosyasına yaz:
   {"ai_model":"Antigravity (Claude)","questions":[ ...prompt'taki şemaya birebir... ]}
   Kaydet (worker doğrulamasından geçirir, 'pending' ekler):
   npx tsx scripts/manual-question-draft.ts save <sectionId> /tmp/qd/s<sectionId>.json --model="Antigravity (Claude)"
   Reddedilen soru olursa düzeltip yeniden kaydet.
   Bir alt başlığın zaten bekleyen taslağı varsa yenisini ekleme; mevcut taslağa soru eklemek
   gerekirse ai_question_drafts.questions'ı güncelle (en fazla 7 soru; doğrulayıcıya
   {questions: [...]} nesnesi ver, dizi değil).
7. Alt başlıkları sırayla yap. Her konu bitince kısa rapor ver: alt başlık, taslak id, soru sayısı,
   kaçı hesaplı, kaçı SVG'li. Kapsam bitince dur ve kullanıcının incelemesini bekle.

Yasaklar / kurallar:
- Soruları doğrudan questions tablosuna yazma; yalnız ai_question_drafts 'pending'.
- Gizli anahtarları loglama. Kitapta olmayan bilgi sorma. Türkçe dersinde ayrıca worker'ın
  denetim adımını (36-turkce-questions-review.md) kendin uygula.
- "push yap" denmedikçe commit/push yapma.
