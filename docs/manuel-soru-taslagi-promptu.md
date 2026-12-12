# Manuel soru taslağı promptu (Antigravity/Claude, worker yerine)

Kullanım: sohbette şunu yazmak yeterli: `soru hazırla: <kapsam>` (örn. `soru hazırla: 11. Sınıf Fizik, 1.4 Sürtünme Kuvveti ve 1.5 Limit Hız`).
Kapsam boşsa sıradaki uygun KONUDAN (`next`) başlanır.

**ÖNEMLİ — "konu" = konunun TÜM alt başlıkları:** "sıradaki konunun sorusunu hazırla", "soru hazırla" veya "soru hazırla: tüm konu" denince `next` ile bulunan konunun (topic) BÜTÜN alt başlıkları için (zaten soru/taslağı olanlar hariç) sırayla taslak hazırlanır; yalnız ilk alt başlıkla yetinilmez. Tek alt başlık yalnızca kullanıcı açıkça alt başlık adını verirse yapılır. Bitince konudaki her alt başlığın durumunu tablo halinde raporla.

---

Görev: AI soru worker'ının yerine geçip soruları hazırla, zorunlu hata kontrolünden (denetim) geçir,
hatasız hâliyle `ai_question_drafts`'a kaydedip otomatik olarak `questions` tablosuna yayınla. (Gemini/API kotası kullanma.)

Çalışma akışı (çalışma dizini: webDersTakip, GEMINI.md kurallarına uy):
1. Alt başlıkları listele:
   npx tsx scripts/manual-question-draft.ts sections "<konu başlığı parçası>" "<sınıf/ders parçası>"
   Zaten soru veya taslak olan alt başlıkları atla, bana raporla.
   (Kapsam boşsa: `npx tsx scripts/manual-question-draft.ts next` AI worker ile çakışmayı önlemek için ilk 2 uygun konuyu atlayıp **+2. (3. sıradaki)** uygun konunun ilk alt başlığını bulur; toplam 3'ten az uygun konu kalmışsa son uygun konuya düşer. İstenirse `--skip=0` ile en öndeki konu da alınabilir.)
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
   Şekli kullanıcı sonra "SVG Soruları" listesinden ürettirecek (kullanıcı açıkça "SVG'lerini de çiz"
   derse `docs/svg-cizim-promptu.md` akışıyla çizip onay kuyruğuna at).
   *(Soru Çeşitliliği & Kalite Rehberi — zorunlu değil, alt başlık uygun düştükçe uygula:)*
   - Kök çeşitliliği: Aynı alt başlıkta olumsuz kökleri (*değildir/yanlıştır*) 1 ile sınırlamaya çalış; uygun yerlerde günlük yaşam senaryosu, deney/değişken yorumu (*"X artarsa Y nasıl değişir?"*) veya I–II–III öncüllü kurgulara yer ver.
   - Tür çeşitliliği: Yalnızca çoktan seçmeliye yığılmak yerine alt başlık uygunsa arada `blank` (boşluk doldurma) veya `matching` (eşleştirme) sorusu da ekle.
   - Çeldirici kalitesi: Yanlış şıkları mümkün olduğunca o sınıf düzeyindeki bilinen kavram yanılgılarından kur.
   - Seviye tonu: 5–6. sınıfta kısa ve somut kökler; 8. sınıf (LGS) ve 9–11. sınıfta (TYT/AYT) neden-sonuç ve veri/şekil yorumu tercih et.
6. **Zorunlu Hata Kontrolü (Denetim):**
   Soruları yazdıktan sonra hemen kaydetme! `app/prompt/37-questions-review.md` (Türkçe dersinde `app/prompt/36-turkce-questions-review.md`) dosyasındaki denetim listesini her soru ve her şık için tek tek uygula:
   - Doğru cevap kitap ve bilimsel bilgiye göre gerçekten doğru mu? Başka bir şık da savunulabilir mi?
   - Sayısal sorularda işlemi sıfırdan çöz; sonuç doğru şıkla birebir aynı mı?
   - Kapsam/kazanım, anlaşılırlık ("şıkları kapat" testi: kök şıklara bakmadan ne istendiğini net anlatıyor mu?), çözüm tutarlılığı (`A seçeneğinde` gibi harf atfı yok), SVG gerekliliği, kaynak atfı yasağı, biçim (kalın yazı sadece olumsuz kökte/vurguda, tek `_____`), çeldirici ve dil bilgisi uyumu, `difficulty` (1-5) tutarlı mı?
   Hata bulursan düzelt (ve değiştirdiğin soruyu yeniden kontrol et); düzeltilemeyecek soruyu çıkar.
7. Soruları JSON olarak `/tmp/qd/s<sectionId>.json` dosyasına yaz:
   `{"ai_model":"Antigravity (Gemini)","questions":[ ...prompt'taki şemaya birebir... ]}`
   Kaydet ve otomatik yayınla (`questions` tablosuna ekler, taslağı `auto_published` yapar, önbelleği yeniler; SVG isteyen sorular otomatik `is_active: false` olarak çizim bekleyen listesine düşer):
   `NODE_OPTIONS=--conditions=react-server npx tsx scripts/manual-question-draft.ts save <sectionId> /tmp/qd/s<sectionId>.json --model="Antigravity (Gemini)" --publish`
   (Mevcut `pending` bir taslağı sonradan yayınlamak için: `NODE_OPTIONS=--conditions=react-server npx tsx scripts/manual-question-draft.ts publish <draftId>`.)
   Reddedilen soru olursa düzeltip yeniden kaydet/yayınla.
   Bir alt başlığın zaten `pending` veya `auto_published`/`approved` taslağı varsa yenisini ekleme.
8. Alt başlıkları sırayla yap. Konu bitince tablo halinde rapor ver: alt başlık, taslak id, soru sayısı, kaçı hesaplı, kaçı SVG'li, yayın durumu (`auto_published` / eklenen soru sayısı) ve varsa denetimde düzeltilen/çıkarılan hatalar.

Yasaklar / kurallar:
- Denetim adımından geçirmeden hiçbir soruyu yayınlama; doğrudan `questions` tablosuna elle SQL insert atma, mutlaka `manual-question-draft.ts` (`save --publish` / `publish`) üzerinden geçir.
- Gizli anahtarları loglama. Kitapta olmayan bilgi sorma.
- "push yap" denmedikçe commit/push yapma.
