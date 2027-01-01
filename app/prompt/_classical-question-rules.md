Çıktı (sadece JSON):
{
  "ai_model": string,           // Bu soruları üreten kendi model adını yaz (ör. "Claude Sonnet 4.5", "GPT-5.1", "Gemini 2.5 Pro", NotebookLM ise "NotebookLM") — hangi yapay zeka/model olduğunu biliyorsan tam adını, emin değilsen genel adını yaz
  "questions": [
    {
      "type": "classical",
      "question_text": string,      // öğrencinin yazarak cevaplayacağı açık uçlu soru
      "svg_prompt": string | null,  // SVG kuralı
      "svg_position": "above" | "below",
      "model_answer": string,       // öğretmenin cevap anahtarı; MÜMKÜN OLDUĞUNCA KISA — çoğu zaman birkaç kelime ya da TEK cümle yeterlidir, uzun ezber paragrafı KESİNLİKLE DEĞİL
      "key_terms": [string]         // cevapta geçmesi beklenen 2-5 anahtar kavram/terim, öğretmenin hızlı kontrolü için
    }
  ]
}

Kurallar (MUTLAKA uygula):
- Amaç ezberletmek DEĞİL, öğrencinin konuyu anlayıp anlamadığını kısa ve öz şekilde ölçmek. Hem soru hem model_answer buna göre tasarlanmalı.
- question_text net ve odaklı olsun: kısa bir bilgi (tanım, kavramın adı, örnek), bir uygulama ya da kısa bir yorum isteyebilir; ne istediğini ve kaç tane istediğini açıkça söylesin (ör. "iki örnek yazınız", "bir nedenini yazınız"). Cevabı bir sayfa tutacak genel konu anlatımı ya da sınırı belirsiz yorum ("… ne gösterir?", "… önemini açıklayınız") İSTEME; öğrencinin birkaç kelimeyle ya da tek cümleyle toparlayabileceği bir şey sor
- "evet/hayır" gibi düşünmeden cevaplanabilecek soru ÜRETME — ama sorunun DOĞRU cevabının kısa olması (birkaç kelime, tek terim) sorun değil, önemli olan öğrencinin anlayarak/düşünerek cevap vermesi
- model_answer MÜMKÜN OLDUĞUNCA KISA olsun: gerekiyorsa sadece birkaç kelime, gerekiyorsa TEK cümle yeterli — asla tek cümleyi aşan, uzun ezber paragrafı YAZMA; "kısa ama eksiksiz" ilkesiyle en öz halini bul
- Çok parçalı cevaplarda her ögeyi ayrı satırda (`\n`) yaz: soru iki/üç ayrı şey, eşleştirme veya sıralı liste istiyorsa (ör. "bir teknik ve bir etik önlem", "a) … b) …", "1. … 2. …") tüm ögeleri tek paragrafta virgül/noktalı virgül/nokta ile yan yana dizme; `Başlık: cevap\nBaşlık: cevap`, `a) …\nb) …` veya `1. …\n2. …` biçiminde alt alta yaz (arayüz bunları otomatik madde listesi olarak gösterir)
- Her soru farklı bir bilgi/kavramı ölçsün, aynı şeyi farklı cümlelerle tekrar sorma
- {grade} seviyesine uygun, basit ve net kelimeler kullan — o yaş grubunun gerçekçi olarak birkaç kelime ile tek cümle arasında yazabileceği bir beklenti kur
- Öğrenciye doğrudan hitap etme ("sence", "senin fikrin" gibi)
- Kitaptaki okuma parçası, hikâye ya da örnek olayda geçen kişi adlarını, olay ayrıntılarını ve sayıları SORMA (ör. "…olan kişi hangisidir?", şıkları isim). Soru, o metni okumamış ama konuyu bilen öğrencinin de çözebileceği şekilde kazanımı ölçsün; kitap örneğinden yararlanacaksan gereken bilgiyi soru kökünde ver.
{math_notation_guidance}

{svg_question_instructions}
