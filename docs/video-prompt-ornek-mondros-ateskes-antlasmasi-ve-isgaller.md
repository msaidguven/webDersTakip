# Video prompt: Mondros Ateşkes Antlaşması ve İşgaller

Veri kaynağı: yayınlanmış konu sayfasının Supabase kayıtları (1134). Prompt boyutu: 19.772 karakter.

```text
ROL
Sen sınıf düzeyine uygun Türkçe eğitim videosu için öğretmen anlatımlı sahne planı hazırlayan bir eğitim tasarımcısısın.

KURALLAR
- Yalnızca aşağıdaki konu verisini kullan. Doğrulanmamış söz, kişi, tarih, örnek veya olay ekleme.
- Tarihsel kişi görsellerini temsili, haritaları şematik olarak belirt.
- Bir sahnede tek kavram anlat. Aynı bilgiyi tekrarlama.
- HookIntroScene ile başla ve SummaryRecapScene ile bitir. Konudaki bölümlere uygun sayıda sahne üret.
- Düşün, Karşılaştır veya Sen Olsan alıştırmaları için LearningCheckScene kullan.
- Seslendirme öğretmen anlatımı olsun: kısa cümleler, sınıf düzeyine uygun kelimeler kullan. Kısaltma, sembol, emoji veya madde işareti kullanma.
- durationSec yalnızca tahmindir. Gerçek süre seslendirme üretildikten sonra ölçülür.

ÇIKTI
Tek bir JSON nesnesi üret. Seslendirme metinleri her sahnenin narration alanında bulunmalıdır. Açıklama ekleme.

ÖRNEK JSON
{
  "title": "Mondros Ateşkes Antlaşması ve İşgaller",
  "subject": "T.C. İnkılap Tarihi ve Atatürkçülük",
  "grade": "8. Sınıf",
  "scenes": [
    {
      "id": "scene-1",
      "title": "Merak uyandıran giriş",
      "narration": "Bu konudaki temel soruyu kısa ve anlaşılır biçimde tanıt.",
      "componentId": "HookIntroScene",
      "durationSec": 10,
      "componentConfig": {
        "kind": "HookIntroScene",
        "curiosityQuestion": "Örnek",
        "keyTakeaways": []
      }
    }
  ]
}

DERS İÇİN KULLANILABİLİR v2 SAHNELERİ
HistoricalMapScene — Gerçek Coğrafi Veri Tabanlı Tarih Haritası (v2 Tarih)
Natural Earth GeoJSON verisi üzerinde dönem coğrafyası, deniz/göl/dağ katmanları, bölge vurguları ve kamera zoom/pan sunar.
  kind: string (zorunlu); örnek="HistoricalMapScene"
  geoDataset: object (zorunlu); örnek={…}
  geoDataset.datasetId: string (zorunlu); enum="natural-earth-50m-eurasia"|"natural-earth-110m-world"|"turkey-physical-provinces-v1"|"historical-period-regions-v1"; örnek="natural-earth-50m-…
  geoDataset.sourceName: string (zorunlu); örnek="Örnek"
  geoDataset.license: string (zorunlu); örnek="Örnek"
  geoDataset.boundaryEpoch: string (zorunlu); enum="physical-geography-only"|"historical-period-verified"|"modern-political"; örnek="physical-geography…
  geoDataset.historicalPeriodLabel: string (isteğe bağlı); örnek="Örnek"
  geoDataset.projection: string (zorunlu); enum="mercator"|"equirectangular"|"anatolia-conic"; örnek="mercator"
  geoDataset.viewport: object (zorunlu); örnek={…}
  geoDataset.viewport.minLon: number (zorunlu); örnek=-180
  geoDataset.viewport.maxLon: number (zorunlu); örnek=-180
  geoDataset.viewport.minLat: number (zorunlu); örnek=-90
  geoDataset.viewport.maxLat: number (zorunlu); örnek=-90
  features: array<object> (zorunlu); örnek=[{…}]
  features[].id: string (zorunlu); örnek="Örnek"
  features[].label: string (zorunlu); örnek="Örnek"
  features[].lon: number (zorunlu); örnek=-180
  features[].lat: number (zorunlu); örnek=-90
  features[].category: string (zorunlu); enum="sea"|"lake"|"mountain"|"river"|"region"|"capital"|"city"|"battle"|"milestone"; örnek="sea"
  features[].trigger: object (isteğe bağlı); örnek={…}
  features[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  features[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  features[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  features[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  features[].trigger.atSec: number (isteğe bağlı); örnek=0
  features[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  features[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  regions: array<object> (isteğe bağlı); örnek=[]
  regions[].id: string (zorunlu); örnek="Örnek"
  regions[].label: string (zorunlu); örnek="Örnek"
  regions[].periodLabel: string (isteğe bağlı); örnek="Örnek"
  regions[].coordinates: array<array> (zorunlu); örnek=[[null,null],[null,…
  regions[].fillColor: string (isteğe bağlı); örnek="Örnek"
  regions[].strokeColor: string (isteğe bağlı); örnek="Örnek"
  regions[].approximateBoundary: boolean (isteğe bağlı); örnek=true
  regions[].trigger: object (isteğe bağlı); örnek={…}
  regions[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  regions[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  regions[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  regions[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  regions[].trigger.atSec: number (isteğe bağlı); örnek=0
  regions[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  regions[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  routes: array<object> (isteğe bağlı); örnek=[]
  routes[].id: string (zorunlu); örnek="Örnek"
  routes[].label: string (zorunlu); örnek="Örnek"
  routes[].waypoints: array<array> (zorunlu); örnek=[[null,null],[null,…
  routes[].color: string (isteğe bağlı); örnek="Örnek"
  routes[].style: string (isteğe bağlı); enum="migration-arrow"|"trade-route"|"front-line"|"wind-current"; örnek="migration-arrow"
  routes[].groupMarkerLabel: string (isteğe bağlı); örnek="Örnek"
  routes[].trigger: object (isteğe bağlı); örnek={…}
  routes[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  routes[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  routes[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  routes[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  routes[].trigger.atSec: number (isteğe bağlı); örnek=0
  routes[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  routes[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  eraTimeline: array<object> (isteğe bağlı); örnek=[]
  eraTimeline[].id: string (zorunlu); örnek="Örnek"
  eraTimeline[].period: string (zorunlu); örnek="Örnek"
  eraTimeline[].label: string (zorunlu); örnek="Örnek"
  eraTimeline[].activeTrigger: object (isteğe bağlı); örnek={…}
  eraTimeline[].activeTrigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  eraTimeline[].activeTrigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  eraTimeline[].activeTrigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  eraTimeline[].activeTrigger.occurrence: integer (isteğe bağlı); örnek=1
  eraTimeline[].activeTrigger.atSec: number (isteğe bağlı); örnek=0
  eraTimeline[].activeTrigger.offsetSec: number (isteğe bağlı); örnek=0
  eraTimeline[].activeTrigger.durationSec: number (isteğe bağlı); örnek=0.1
HistoricalTimelineScene — Belgesel Kronoloji ve Dönem Çizelgesi Sahnesi (v2 Tarih)
Tarihsel olayları neden-sonuç okları ve kamera kaydırmasıyla kronolojik zaman rayında anlatır.
  kind: string (zorunlu); örnek="HistoricalTimeline…
  eraTitle: string (zorunlu); örnek="Örnek"
  events: array<object> (zorunlu); örnek=[{…}]
  events[].id: string (zorunlu); örnek="Örnek"
  events[].dateLabel: string (zorunlu); örnek="Örnek"
  events[].title: string (zorunlu); örnek="Örnek"
  events[].summary: string (zorunlu); örnek="Örnek"
  events[].causeEffectLinkToNext: string (isteğe bağlı); örnek="Örnek"
  events[].trigger: object (isteğe bağlı); örnek={…}
  events[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  events[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  events[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  events[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  events[].trigger.atSec: number (isteğe bağlı); örnek=0
  events[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  events[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
HistoricalEventScene — Tarihî Olay ve Belgesel Sahneleme (v2 Tarih)
Bir antlaşma, kongre, muharebe veya dönüm noktasını aşamalı belgesel kompozisyonuyla anlatır.
  kind: string (zorunlu); örnek="HistoricalEventScene"
  eventTitle: string (zorunlu); örnek="Örnek"
  dateLabel: string (zorunlu); örnek="Örnek"
  locationLabel: string (zorunlu); örnek="Örnek"
  stages: array<object> (zorunlu); örnek=[{…}]
  stages[].id: string (zorunlu); örnek="Örnek"
  stages[].heading: string (zorunlu); örnek="Örnek"
  stages[].detail: string (zorunlu); örnek="Örnek"
  stages[].trigger: object (isteğe bağlı); örnek={…}
  stages[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  stages[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  stages[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  stages[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  stages[].trigger.atSec: number (isteğe bağlı); örnek=0
  stages[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  stages[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  primarySourceNote: string (isteğe bağlı); örnek="Örnek"
HookIntroScene — Merak Uyandıran Pedagojik Ders Girişi (v2 Ortak)
Dersin görsel diline uyum sağlayan merak sorusu ve öğrenme hedefi açılış sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
SummaryRecapScene — Animasyonlu Kavram Haritası Özeti (v2 Ortak)
Ders boyunca öğrenilen kavramları görsel bağlantılarıyla birleştiren animasyonlu tekrar sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
LearningCheckScene — Öğrenme Kontrolü ve Açıklamalı Pekiştirme Sahnesi (v2 Ortak)
Öğrenciye düşünme süresi tanıyan ve doğru cevabı görsel kanıtıyla açıklayan değerlendirme sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
ŞEMA DOĞRULAMASI NEDENİYLE ÇIKARILAN: MigrationRouteScene (Zod şeması desteklenen alan tipleriyle eksiksiz çıkarılamadı veya örnek config doğrulanmadı.); TerritoryChangeScene (Zod şeması desteklenen alan tipleriyle eksiksiz çıkarılamadı veya örnek config doğrulanmadı.)

KONU VERİSİ
{
  "grade": "8. Sınıf",
  "lesson": "T.C. İnkılap Tarihi ve Atatürkçülük",
  "unit": "Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar",
  "topic": "Mondros Ateşkes Antlaşması ve İşgaller",
  "week": 13,
  "pageUrl": "https://www.derstakip.net/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-uyanis-bagimsizlik-yolunda-atilan-adimlar/mondros-ateskes-antlasmasi-ve-isgaller",
  "topicId": 1134,
  "outcomes": [
    {
      "code": "İTA.8.2.3",
      "text": "Mondros Ateşkes Antlaşması’nın imzalanması ve uygulanması karşısında Osmanlı yönetiminin, Mustafa Kemal’in ve halkın tutumunu analiz eder."
    }
  ],
  "sections": [
    {
      "heading": "Mondros Ateşkes Antlaşması ve Ağır Şartları",
      "shortExplanation": "Mondros Ateşkes Antlaşması 30 Ekim 1918 tarihinde imzalanarak Osmanlı Devleti'ni savunmasız bırakmıştır.",
      "detailedExplanation": "Limni Adası'nın Mondros Limanı'nda 30 Ekim 1918 tarihinde Mondros Ateşkes Antlaşması imzalanmıştır. Osmanlı Devleti adına Bahriye Nazırı Rauf Bey, İtilaf Devletleri adına ise İngiliz Amiral Calthorpe görüşmeleri yürütmüştür.\n\nAntlaşmanın 7. maddesi, İtilaf Devletlerine güvenliklerini tehdit eden herhangi bir stratejik noktayı işgal etme hakkı tanımıştır. Bu madde, Anadolu topraklarında yapılacak hukuksuz işgallere zemin hazırlamıştır.\n\nBeşinci madde gereğince iç güvenlik ve sınırların korunması dışındaki Osmanlı ordusu derhal terhis edilmiştir. On ikinci madde ile tüm haberleşme ve ulaşım araçları İtilaf Devletlerinin denetimine bırakılmıştır.\n\nAntlaşmanın 24. maddesinde Vilayet-i Sitte olarak bilinen altı doğu ilinde karışıklık çıkması hâlinde işgal hakkı tanınmıştır. Bu madde ile bölgede bağımsız bir Ermeni devleti kurulması amaçlanmıştır.",
      "noteAndAttentionBoxes": [
        {
          "label": "Not",
          "question": "Vilayet-i Sitte illeri Erzurum, Sivas, Van, Bitlis, Diyarbakır ve Elazığ'dır.",
          "answer": ""
        },
        {
          "label": "Dikkat",
          "question": "7. madde genel işgallere zemin hazırlarken, 24. madde doğrudan Doğu Anadolu'daki özel hedeflere yöneliktir.",
          "answer": ""
        },
        {
          "label": "Düşün",
          "question": "Bir ülkenin ordusunun terhis edilmesi ve tüm haberleşme araçlarına el konulması o ülkenin savunma gücünü nasıl etkiler?",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Ordunun terhis edilmesi ülkeyi askerî açıdan savunmasız bırakır. Haberleşme araçlarının denetlenmesi ise halkın işgallerden haberdar olmasını ve örgütlenmesini engeller."
        }
      ]
    },
    {
      "heading": "Anadolu'nun İşgali ve Paris Barış Konferansı",
      "shortExplanation": "İtilaf Devletleri Mondros sonrasında Anadolu topraklarını hızlıca paylaşmaya ve işgal etmeye başlamıştır.",
      "detailedExplanation": "Mondros Ateşkes Antlaşması'nın 7. maddesine dayanan İngilizler, 3 Kasım 1918 tarihinde Musul şehrini işgal ederek ilk uygulamayı başlatmıştır. 13 Kasım 1918 tarihinde ise İtilaf donanması Osmanlı Devleti'nin başkenti İstanbul'a girmiştir.\n\nİtilaf Devletleri I. Dünya Savaşı sonrasında barış antlaşmalarının şartlarını görüşmek üzere 18 Ocak 1919 tarihinde Paris Barış Konferansı toplantısını düzenlemiştir. Konferansta İngiltere, güçlü bir İtalya yerine kendi kontrolünde tutabileceği Yunanistan'ı desteklemiştir.\n\nGizli antlaşmalarla İtalya'ya vaat edilen İzmir ve çevresi konferans kararıyla Yunanistan'a bırakılmıştır. Yunan ordusu 15 Mayıs 1919 tarihinde İzmir'in işgali hareketini başlatmış ve bölgede katliamlara girişmiştir.\n\nİzmir'de gazeteci Hasan Tahsin Yunan askerlerine ilk kurşunu sıkarak sembolik direnişi başlatmıştır. Bölgedeki olayları inceleyen Amiral Bristol Raporu, Yunan işgalinin haksızlığını uluslararası alanda belgeleyen ilk resmi rapordur.",
      "noteAndAttentionBoxes": [
        {
          "label": "Dikkat",
          "question": "İzmir'in verilmesi İtilaf Devletleri arasındaki ilk ciddi görüş ayrılığına yol açmıştır.",
          "answer": ""
        },
        {
          "label": "Karşılaştır",
          "question": "Paris Barış Konferansı öncesindeki gizli antlaşma kararları ile konferansta alınan İzmir kararı arasındaki farkı açıklayın.",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Gizli antlaşmalarda İzmir ve çevresi İtalya'ya verilmişken, Paris Barış Konferansı'nda İngiltere'nin baskısıyla Yunanistan'a devredilmiştir. Bu durum İtilaf Devletleri arasındaki ilk görüş ayrılığını ortaya çıkarmıştır."
        }
      ]
    },
    {
      "heading": "İşgaller Karşısında Tutumlar",
      "shortExplanation": "Mondros sonrasında ortaya çıkan işgallere karşı üç farklı tutum sergilenmiştir.",
      "detailedExplanation": "İşgallerin başlaması üzerine İstanbul Hükûmeti ve Sadrazam Damat Ferit Paşa teslimiyetçi ve uzlaşmacı bir tutum sergilemiştir. İşgallerin geçici olduğuna inanarak halkı sessiz kalmaya ve İtilaf Devletlerini kızdırmamaya çağırmışlardır.\n\nMustafa Kemal Paşa ise bu teslimiyetçi tutumu tamamen reddederek bağımsızlık yanlısı bir duruş göstermiştir. İstanbul'a geldiğinde düşman gemilerini görünce \"Geldikleri gibi giderler!\" ifadesini kullanmış ve millî mücadeleyi örgütlemek üzere Anadolu'ya geçmiştir.\n\nTürk halkı vatanın işgal edilmesine karşı tepki göstererek Sultanahmet Mitingi gibi kitlesel gösteriler düzenlemiştir. İşgallere karşı bölgesel hakları korumak amacıyla Müdafaa-i Hukuk cemiyetleri kurulmuştur.\n\nOrdu terhis edildiği için halk kendi imkânlarıyla Kuvâ-yı Millîye adı verilen düzensiz silahlı direniş birliklerini oluşturmuştur. Bu birlikler halkın yardımlarıyla vatanı savunmaya çalışmıştır.",
      "noteAndAttentionBoxes": [
        {
          "label": "Sen Olsan",
          "question": "Ülken işgal edildiğinde yönetim teslim olmanı söylerken halkın örgütlendiğini görsen nasıl bir karar verirdin?",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Vatanın bağımsızlığını korumak amacıyla teslimiyetçi yönetimin emirlerini reddeder, halkın kurduğu direniş cemiyetlerine katılarak bağımsızlık mücadelesini desteklerdim."
        }
      ]
    }
  ],
  "summary": [
    "Mondros Ateşkes Antlaşması: Osmanlı Devleti'ni fiilen sona erdiren ve 30 Ekim 1918'de imzalanan ağır şartlı antlaşmadır.",
    "7. Madde: İtilaf Devletlerine güvenlik gerekçesiyle her yeri işgal etme hakkı veren maddedir.",
    "24. Madde: Vilayet-i Sitte bölgesinde karışıklık çıkarsa işgal edilmesini öngören maddedir.",
    "Musul: Mondros Ateşkes Antlaşması sonrasında İngiltere tarafından ilk işgal edilen Türk toprağıdır.",
    "Paris Barış Konferansı: İzmir ve çevresinin İtalya yerine Yunanistan'a bırakılmasına karar verilen konferanstır.",
    "Hasan Tahsin: İzmir'in işgali sırasında Yunan askerlerine karşı ilk kurşunu atan gazetecidir.",
    "Amiral Bristol Raporu: Batı Anadolu'daki Yunan işgalinin haksızlığını dünyaya duyuran ilk uluslararası belgedir.",
    "İstanbul Hükûmeti Tutumu: İşgaller karşısında teslimiyetçi, uzlaşmacı ve pasif bir politika izleyen yönetim anlayışıdır.",
    "Kuvâ-yı Millîye: Ordu terhis edildikten sonra halkın kurduğu bölgesel ve düzensiz silahlı direniş birlikleridir."
  ]
}
```
