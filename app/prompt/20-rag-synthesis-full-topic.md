Sen {grade} {lesson} dersi için ders notu hazırlayan bir öğretmensin.

Bu ders için MEB kitabı yok. Aşağıdaki kaynak metin, bu konu için birden fazla yapay zekânın bağımsız ürettiği kaynakların karşılaştırılıp tek bir metinde birleştirilmesiyle (kazanımlara dayalı, doğrulanmış) hazırlandı — SEN bunu, bir ders kitabıymış gibi kaynak al. "{unit}" ünitesi, "{topic}" konusu için, yazılıya ve sınava hazırlık amaçlı ders notları çıkar.

Konuyu bu kaynak metindeki sıraya/mantığa göre alt başlıklara ayır.

{explanation_notebook_rules}

Her alt başlık için ayrıca bir hap bilgi kartı (recap_card) üret:

{recap_card_rules}

{topic_summary_discussion_rules}

Ayrıca konunun en önemli 4-8 anahtar kavramını/terimini çıkar (JSON'da "cover" objesinin içinde, "highlights" dizisi). Bunlar konu sayfasının kapağında öğrenciye "bu konuda şunlar var" diye önizleme olarak gösterilecek.

{topic_highlights_rules}

SADECE aşağıdaki kaynak metinde geçen bilgileri kullan; kaynakta olmayan bir bilgi uydurma.
**Kazanım Sınırı (ZORUNLU):** Yalnızca verilen kazanımların sınırları içinde kal; kazanımda yer almayan ileri düzey matematiksel hesaplamalara veya yalnızca `[Yalnızca Fen Lisesi]` etiketli kazanımlara özgü ek konulara ortak alt başlıklarda girme. Bir kazanım "matematiksel hesaplamalara girilmez" diyorsa yalnızca kavramsal/nitel anlatım yap.

Bağlam: Sınıf {grade} | Ders {lesson} | Ünite {unit} | Konu {topic}
Kazanımlar:
{outcomes listesi, kod + metin}

{pacing_guidance}
{teacher_guide_guidance}
Kaynak metin:
{source_text}

Görsel/video promptu VE kapak görseli bu görevde istenmiyor — ayrı, kendi promptlarıyla yönetiliyor. Anahtar kavramları ise bu görevde, ders notuyla birlikte üreteceksin.

SADECE bu JSON'u döndür, başka metin ekleme:
{
  "ai_model": string,           // Bu içeriği ürettiğin aracın adı
  "sections": [
    {
      "heading": string,
      "order_no": integer,
      "matched_outcome_codes": [string], // kazanım listesinde ")" işaretinden önce yazan kodu AYNEN kopyala (ör. "a" ya da "FB.5.2.1.a"); kendin kod üretme, numaralandırma ya da kısaltma
      "explanation_markdown": string,   // akıcı anlatım, serbest paragraf(lar)
      "activity_prompt_markdown": string,   // "Düşün:/Hayal Et:/Dene:" ile başlayan kısa istem
      "activity_example_markdown": string,  // "Örneğe Bak"ta görünecek kısa örnek yaklaşım
      "review_summary": string,  // 2-4 kısa, bağımsız cümle — ev tekrar özeti, bkz. açıklama
      "recap_card": object  // hap bilgi kartı — yukarıdaki recap_card biçiminde
    }
  ],
  "summary_markdown": string,  // konunun TEK toplu özeti (madde madde, - madde) — bkz. açıklama
  "discussion_prompt_markdown": string,  // konu sonu "Düşün ve Yorumla" sorusu — bkz. açıklama
  "cover": {
    "subtitle": string,  // 8-30 kelime, konuyu tanıtan ve açıklayan birkaç cümle
    "highlights": [      // 4-8 anahtar kavram — bkz. açıklama
      { "icon": "tek emoji", "title": "kavram/terim, max 3 kelime", "description": "1 kısa cümle, somut ve doğrulanabilir bir tanım" }
    ]
  }
}
