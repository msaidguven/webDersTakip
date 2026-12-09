// 8. sınıf T.C. İnkılap Tarihi ve Atatürkçülük dersinin 2026-2027 MEB Yıllık Planı'na göre
// ünite, konu, kazanım ve hafta aralıklarını veritabanına yazar (idempotent).
//
// Kullanım:
//   npx tsx scripts/import-inkilap-8.ts --dry-run
//   npx tsx scripts/import-inkilap-8.ts

import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const LESSON_ID = 8; // T.C. İnkılap Tarihi ve Atatürkçülük
const GRADE_ID = 8;
const CURRICULUM_YEAR = '2026-2027';
const WEEKLY_HOURS = 2;

type TopicInput = {
  orderNo: number;
  title: string;
  curriculumCode: string;
  outcomeCode: string;
  outcomeDescription: string;
  contentGoals: string[];
  weeks: Array<{ start: number; end: number }>;
};

type UnitInput = {
  orderNo: number;
  title: string;
  description: string;
  startWeek: number;
  endWeek: number;
  topics: TopicInput[];
};

const UNITS: UnitInput[] = [
  {
    orderNo: 1,
    title: 'Bir Kahraman Doğuyor',
    description: 'Bir Kahraman Doğuyor ünitesi',
    startWeek: 1,
    endWeek: 4,
    topics: [
      {
        orderNo: 1,
        title: "Avrupa'daki Gelişmeler ve Osmanlı Devleti",
        curriculumCode: '8.1.1',
        outcomeCode: 'İTA.8.1.1',
        outcomeDescription:
          'Avrupa’daki gelişmelerin yansımaları bağlamında Osmanlı Devleti’nin yirminci yüzyılın başlarındaki siyasi ve sosyal durumunu kavrar.',
        contentGoals: [
          'Fransız İhtilali ile ortaya çıkan siyasi düşüncelere, Avrupa devletlerinin sömürgecilik faaliyetlerine, Tanzimat ve Meşrutiyet dönemlerinin Osmanlı siyasi ve sosyal yapısına etkisine kısaca değinilir.',
          'Osmanlı Devleti ile Avrupa devletlerinin yirminci yüzyılın başlarındaki durumu harita üzerinde gösterilir.',
          'Osmanlı Devleti’nin son döneminde siyasi ve sosyal hayatı etkileyen başlıca fikir akımlarına (Osmanlıcılık, İslamcılık, Türkçülük, Batıcılık) kısaca değinilir.',
        ],
        weeks: [{ start: 1, end: 1 }],
      },
      {
        orderNo: 2,
        title: "Mustafa Kemal'in Çocukluk ve Öğrenim Hayatı",
        curriculumCode: '8.1.2',
        outcomeCode: 'İTA.8.1.2',
        outcomeDescription:
          'Mustafa Kemal’in çocukluk ve öğrenim hayatından hareketle onun kişilik özelliklerinin oluşumu hakkında çıkarımlarda bulunur.',
        contentGoals: [
          'Mustafa Kemal’in kişilik gelişimi ve yetişmesinde rol oynayan şahsiyetlere değinilir.',
        ],
        weeks: [{ start: 2, end: 2 }],
      },
      {
        orderNo: 3,
        title: "Mustafa Kemal'in Fikir Hayatını Etkileyen Kişiler ve Olaylar",
        curriculumCode: '8.1.3',
        outcomeCode: 'İTA.8.1.3',
        outcomeDescription:
          'Gençlik döneminde Mustafa Kemal’in fikir hayatını etkileyen önemli kişileri ve olayları kavrar.',
        contentGoals: [],
        weeks: [{ start: 3, end: 3 }],
      },
      {
        orderNo: 4,
        title: "Mustafa Kemal'in Askerlik Hayatı",
        curriculumCode: '8.1.4',
        outcomeCode: 'İTA.8.1.4',
        outcomeDescription:
          'Mustafa Kemal’in askerlik hayatı ile ilgili olayları ve olguları onun kişilik özellikleri ile ilişkilendirir.',
        contentGoals: [
          'Mustafa Kemal’in Birinci Dünya Savaşı öncesinde yaptığı görev ve hizmetler üzerinde durulur.',
          '31 Mart Olayı, Trablusgarp Savaşı, Balkan Savaşları’na kısaca değinilir.',
        ],
        weeks: [{ start: 4, end: 4 }],
      },
    ],
  },
  {
    orderNo: 2,
    title: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
    description: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar ünitesi',
    startWeek: 5,
    endWeek: 13,
    topics: [
      {
        orderNo: 1,
        title: "Birinci Dünya Savaşı'na Yol Açan Gelişmeler",
        curriculumCode: '8.2.1',
        outcomeCode: 'İTA.8.2.1',
        outcomeDescription:
          'Birinci Dünya Savaşı’nın sebeplerini ve savaşın başlamasına yol açan gelişmeleri kavrar.',
        contentGoals: [
          'Savaş öncesinde ülkeler arasındaki bloklaşmalara değinilir.',
        ],
        weeks: [{ start: 5, end: 5 }],
      },
      {
        orderNo: 2,
        title: "Birinci Dünya Savaşı'nda Osmanlı Devleti",
        curriculumCode: '8.2.2',
        outcomeCode: 'İTA.8.2.2',
        outcomeDescription:
          'Birinci Dünya Savaşı’nda Osmanlı Devleti’nin durumu hakkında çıkarımlarda bulunur.',
        contentGoals: [
          'Birinci Dünya Savaşı’nda Osmanlı Devleti’nin savaştığı cepheler taarruz ve savunma özellikleri belirtilerek (Kafkas, Kanal, Çanakkale, Hicaz-Yemen, Irak ve Suriye) harita üzerinde gösterilir.',
          'Çanakkale Cephesi’ndeki deniz ve kara zaferleri ile Irak Cephesi’ndeki Kut’ül-Amâre Zaferi’ne ve Kafkas Cephesi’ndeki Sarıkamış Harekâtı’na değinilir.',
          'Mustafa Kemal Paşa ve diğer önemli şahsiyetlerin cephelerdeki görev ve başarıları çeşitli alıntılar üzerinden ele alınır.',
          '1915 Olayları ve Tehcir Kanunu’na değinilir.',
          'Birinci Dünya Savaşı’nın sonuçları ele alınır.',
        ],
        weeks: [{ start: 6, end: 6 }],
      },
      {
        orderNo: 3,
        title: 'Mondros Ateşkes Antlaşması ve İşgaller',
        curriculumCode: '8.2.3',
        outcomeCode: 'İTA.8.2.3',
        outcomeDescription:
          'Mondros Ateşkes Antlaşması’nın imzalanması ve uygulanması karşısında Osmanlı yönetiminin, Mustafa Kemal’in ve halkın tutumunu analiz eder.',
        contentGoals: [
          'Mustafa Kemal’in ve halkın tepkisi millî birlik ve beraberlik ile vatanseverlik açısından ele alınır.',
        ],
        weeks: [{ start: 7, end: 7 }],
      },
      {
        orderNo: 4,
        title: 'Kuvâ-yı Millîye ve Cemiyetler',
        curriculumCode: '8.2.4',
        outcomeCode: 'İTA.8.2.4',
        outcomeDescription:
          'Kuvâ-yı Millîye’nin oluşum sürecini ve sonrasında meydana gelen gelişmeleri kavrar.',
        contentGoals: [
          'Millî cemiyetler ve millî varlığa düşman cemiyetlerin başlıca özelliklerine değinilir.',
        ],
        weeks: [{ start: 8, end: 8 }],
      },
      {
        orderNo: 5,
        title: 'Millî Mücadelenin Hazırlık Dönemi',
        curriculumCode: '8.2.5',
        outcomeCode: 'İTA.8.2.5',
        outcomeDescription:
          'Millî Mücadele’nin hazırlık döneminde Mustafa Kemal’in yaptığı çalışmaları analiz eder.',
        contentGoals: [
          'Mustafa Kemal’in Samsun’a çıkışı, Havza Genelgesi, Amasya Genelgesi, Erzurum Kongresi, Sivas Kongresi ve Amasya Görüşmeleri ele alınır.',
          'Millî Mücadele’nin hazırlık aşamasında karşılaşılan sorunlara Mustafa Kemal’in bulduğu çözüm yollarına değinilir.',
          'Millî Mücadele Dönemi’nde basının rolüne kısaca değinilir.',
        ],
        weeks: [{ start: 9, end: 10 }],
      },
      {
        orderNo: 6,
        title: 'Misakımilli ve Büyük Millet Meclisinin Açılışı',
        curriculumCode: '8.2.6',
        outcomeCode: 'İTA.8.2.6',
        outcomeDescription:
          'Misakımilli’nin kabulünü ve Büyük Millet Meclisinin açılışını vatanın bütünlüğü esası ile “ulusal egemenlik” ve “tam bağımsızlık” ilkeleri ile ilişkilendirir.',
        contentGoals: [
          'Birinci Büyük Millet Meclisinin nasıl teşekkül ettiğine kısaca değinilir.',
        ],
        weeks: [{ start: 11, end: 11 }],
      },
      {
        orderNo: 7,
        title: 'Büyük Millet Meclisine Karşı Ayaklanmalar',
        curriculumCode: '8.2.7',
        outcomeCode: 'İTA.8.2.7',
        outcomeDescription:
          'Büyük Millet Meclisine karşı ayaklanmalar ile ayaklanmaların bastırılması için alınan tedbirleri analiz eder.',
        contentGoals: [
          'Hıyanet-i Vataniye Kanunu’nun çıkarılma gerekçelerine ve kanunun uygulanma sürecine değinilir.',
        ],
        weeks: [{ start: 12, end: 12 }],
      },
      {
        orderNo: 8,
        title: 'Sevr Antlaşması ve Tepkiler',
        curriculumCode: '8.2.8',
        outcomeCode: 'İTA.8.2.8',
        outcomeDescription:
          'Mustafa Kemal’in ve Türk milletinin Sevr Antlaşması’na karşı tepkilerini değerlendirir.',
        contentGoals: [],
        weeks: [{ start: 13, end: 13 }],
      },
    ],
  },
  {
    orderNo: 3,
    title: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    description: 'Millî Bir Destan: Ya İstiklal Ya Ölüm! ünitesi',
    startWeek: 14,
    endWeek: 20,
    topics: [
      {
        orderNo: 1,
        title: 'Doğu ve Güney Cepheleri',
        curriculumCode: '8.3.1',
        outcomeCode: 'İTA.8.3.1',
        outcomeDescription:
          'Millî Mücadele Dönemi’nde Doğu Cephesi ve Güney Cephesi’nde meydana gelen gelişmeleri kavrar.',
        contentGoals: [
          'Doğu Cephesi’nde kazanılan başarılar ve bunların siyasi önemi açıklanır.',
          'Güney Cephesi’nde vatanseverlik duygularıyla hareket eden Türk milletinin örgütlenmesi vurgulanarak millî ve yerel kahramanlara değinilir.',
        ],
        weeks: [{ start: 14, end: 14 }],
      },
      {
        orderNo: 2,
        title: 'Batı Cephesi',
        curriculumCode: '8.3.2',
        outcomeCode: 'İTA.8.3.2',
        outcomeDescription:
          'Millî Mücadele Dönemi’nde Batı Cephesi’nde meydana gelen gelişmeleri kavrar.',
        contentGoals: [
          'Kuvâ-yı Millîye birliklerinin faaliyetleri ve düzenli ordunun kurulma süreci ele alınır.',
          'I. İnönü ve II. İnönü Muharebeleri ile Kütahya-Eskişehir Muharebeleri ele alınır.',
          'Teşkilat-ı Esasiye Kanunu’nun kabul edilmesi, Londra Konferansı, Afganistan ile Dostluk Antlaşması, İstiklal Marşı’nın kabul edilmesi ve Moskova Antlaşması’na değinilir.',
        ],
        weeks: [{ start: 15, end: 16 }],
      },
      {
        orderNo: 3,
        title: 'Maarif Kongresi ve Millî Eğitim',
        curriculumCode: '8.3.3',
        outcomeCode: 'İTA.8.3.3',
        outcomeDescription:
          'Millî Mücadele’nin zor bir döneminde Maarif Kongresi yapan Atatürk’ün, millî ve çağdaş eğitime verdiği önemi kavrar.',
        contentGoals: [],
        weeks: [{ start: 17, end: 17 }],
      },
      {
        orderNo: 4,
        title: 'Tekalif-i Millîye Emirleri ve Millî Dayanışma',
        curriculumCode: '8.3.4',
        outcomeCode: 'İTA.8.3.4',
        outcomeDescription:
          'Türk milletinin millî birlik, beraberlik ve dayanışmasının bir örneği olarak Tekalif-i Millîye Emirleri doğrultusunda yapılan uygulamaları analiz eder.',
        contentGoals: [
          'Millî birlik, beraberlik ve dayanışma için sorumluluk almanın önemi vurgulanır.',
        ],
        weeks: [{ start: 17, end: 17 }],
      },
      {
        orderNo: 5,
        title: 'Sakarya Meydan Savaşı ve Büyük Taarruz',
        curriculumCode: '8.3.5',
        outcomeCode: 'İTA.8.3.5',
        outcomeDescription:
          'Sakarya Meydan Savaşı’nın kazanılmasında ve Büyük Taarruz’un başarılı olmasında Mustafa Kemal’in rolüne ilişkin çıkarımlarda bulunur.',
        contentGoals: [
          'Kars Antlaşması, Ankara Antlaşması ve Mudanya Ateşkes Antlaşması üzerinde durulur.',
        ],
        weeks: [{ start: 18, end: 18 }],
      },
      {
        orderNo: 6,
        title: 'Lozan Barış Antlaşması',
        curriculumCode: '8.3.6',
        outcomeCode: 'İTA.8.3.6',
        outcomeDescription:
          'Lozan Antlaşması’nın sağladığı kazanımları analiz eder.',
        contentGoals: [],
        weeks: [{ start: 19, end: 19 }],
      },
      {
        orderNo: 7,
        title: 'Sanat ve Edebiyatta Millî Mücadele',
        curriculumCode: '8.3.7',
        outcomeCode: 'İTA.8.3.7',
        outcomeDescription:
          'Millî Mücadele Dönemi’nin siyasi, sosyal ve kültürel olaylarının sanat ve edebiyat ürünlerine yansımalarına kanıtlar gösterir.',
        contentGoals: [],
        weeks: [{ start: 20, end: 20 }],
      },
    ],
  },
  {
    orderNo: 4,
    title: 'Atatürkçülük ve Çağdaşlaşan Türkiye',
    description: 'Atatürkçülük ve Çağdaşlaşan Türkiye ünitesi',
    startWeek: 21,
    endWeek: 26,
    topics: [
      {
        orderNo: 1,
        title: 'Atatürk İlkeleri',
        curriculumCode: '8.4.1',
        outcomeCode: 'İTA.8.4.1',
        outcomeDescription:
          'Çağdaşlaşan Türkiye’nin temeli olan Atatürk ilkelerini açıklar.',
        contentGoals: [
          'Cumhuriyetçilik, Milliyetçilik, Halkçılık, Devletçilik, Laiklik ve İnkılapçılık ilkeleri kavramsal düzeyde ele alınır.',
        ],
        weeks: [{ start: 21, end: 21 }],
      },
      {
        orderNo: 2,
        title: 'Siyasi Alanda Yapılan İnkılaplar',
        curriculumCode: '8.4.2',
        outcomeCode: 'İTA.8.4.2',
        outcomeDescription: 'Siyasi alanda meydana gelen gelişmeleri kavrar.',
        contentGoals: [
          'Saltanatın kaldırılması, Ankara’nın başkent oluşu, Cumhuriyet’in ilan edilmesi, Halifeliğin kaldırılması, Şeriye ve Evkâf Vekâleti’nin kaldırılması ile Erkân-ı Harbiye Vekâleti’nin kaldırılmasının neden ve sonuçları ele alınır.',
          '1924 Anayasası’nın kabulüne değinilir.',
        ],
        weeks: [{ start: 22, end: 22 }],
      },
      {
        orderNo: 3,
        title: 'Hukuk Alanında Yapılan İnkılaplar',
        curriculumCode: '8.4.3',
        outcomeCode: 'İTA.8.4.3',
        outcomeDescription:
          'Hukuk alanında meydana gelen gelişmelerin toplumsal hayata yansımalarını kavrar.',
        contentGoals: [
          'Hukuki düzenlemelerin gerekçeleri kısaca açıklanır.',
          'Türk Medeni Kanunu’nun aile yapısında ve kadının toplumsal statüsünde meydana getirdiği değişim vurgulanır.',
        ],
        weeks: [{ start: 22, end: 22 }],
      },
      {
        orderNo: 4,
        title: 'Eğitim ve Kültür Alanında Yapılan İnkılaplar',
        curriculumCode: '8.4.4',
        outcomeCode: 'İTA.8.4.4',
        outcomeDescription:
          'Eğitim ve kültür alanında yapılan inkılapları ve gelişmeleri kavrar.',
        contentGoals: [
          'Tevhid-i Tedrisat Kanunu, Harf İnkılabı, Millet Mektepleri, Türk Tarih Kurumu ve Türk Dil Kurumu ele alınır.',
          '1933 Üniversite Reformu’ndan hareketle Atatürk’ün bilimsel gelişme ve kalkınmaya verdiği önem vurgulanır.',
          'Atatürk’ün güzel sanatlara ve spora verdiği önem örneklerle açıklanır.',
        ],
        weeks: [{ start: 23, end: 23 }],
      },
      {
        orderNo: 5,
        title: 'Toplumsal Alanda Yapılan İnkılaplar',
        curriculumCode: '8.4.5',
        outcomeCode: 'İTA.8.4.5',
        outcomeDescription:
          'Toplumsal alanda yapılan inkılapları ve meydana gelen gelişmeleri kavrar.',
        contentGoals: [
          'Şapka ve kıyafetler konusunda yapılan düzenlemeler, tekke, zaviye ve türbelerin kapatılması, takvim, saat ve ölçülerde değişim ile Soyadı Kanunu ele alınır.',
          'Türk kadınına eğitim alanı ile sosyal, kültürel ve siyasi alanlarda sağlanan haklar ele alınır ve bu haklar diğer ülkelerde kadınlara verilen haklar ile karşılaştırılır.',
        ],
        weeks: [{ start: 23, end: 23 }],
      },
      {
        orderNo: 6,
        title: 'Ekonomi Alanında Yapılan İnkılaplar',
        curriculumCode: '8.4.6',
        outcomeCode: 'İTA.8.4.6',
        outcomeDescription: 'Ekonomi alanında meydana gelen gelişmeleri kavrar.',
        contentGoals: [
          'İzmir İktisat Kongresi’nde alınan kararlar millî iktisat anlayışı ve tasarruf bilinci açılarından incelenir.',
          'Tarım, sanayi, ticaret ve denizcilik alanlarında yapılan çalışmalar üzerinde durulur.',
          '1929 Dünya Ekonomik Bunalımı’nın Türkiye ekonomisine etkilerine değinilir.',
        ],
        weeks: [{ start: 24, end: 24 }],
      },
      {
        orderNo: 7,
        title: 'Sağlık Alanında Yapılan Çalışmalar',
        curriculumCode: '8.4.7',
        outcomeCode: 'İTA.8.4.7',
        outcomeDescription:
          'Atatürk Dönemi’nde sağlık alanında yapılan çalışmaları devletin temel görevleri ile ilişkilendirir.',
        contentGoals: [],
        weeks: [{ start: 24, end: 24 }],
      },
      {
        orderNo: 8,
        title: 'Cumhuriyetin Kazanımları ve Gençliğe Hitabe',
        curriculumCode: '8.4.8',
        outcomeCode: 'İTA.8.4.8',
        outcomeDescription:
          'Cumhuriyet’in sağladığı kazanımları ve Atatürk’ün Türk milleti için gösterdiği hedefleri analiz eder.',
        contentGoals: [
          'Büyük Nutuk ve Onuncu Yıl Nutku ele alınır.',
          'Atatürk’ün Gençliğe Hitabesi’nden hareketle Cumhuriyet’in korunmasında ve sürekliliğinin sağlanmasında gençliğe verilen görev ve sorumluluklar vurgulanır.',
          'Atatürk’ün kişilik özelliklerinden; çok yönlülüğü, akılcılığı, bilimselliği ve çağdaşlığı vurgulanır.',
        ],
        weeks: [{ start: 25, end: 25 }],
      },
      {
        orderNo: 9,
        title: 'Atatürk İlke ve İnkılaplarının Temel Esasları',
        curriculumCode: '8.4.9',
        outcomeCode: 'İTA.8.4.9',
        outcomeDescription:
          'Atatürk ilke ve inkılaplarını oluşturan temel esasları kavrar.',
        contentGoals: [
          'Atatürk ilkeleri; millî tarih bilinci, bağımsızlık ve özgürlük, egemenliğin millete ait olması, millî kültürün geliştirilmesi, Türk milletini çağdaş uygarlık düzeyinin üzerine çıkarma ideali, millî birlik ve beraberlik ile ülke bütünlüğü bağlamında açıklanır.',
        ],
        weeks: [{ start: 26, end: 26 }],
      },
    ],
  },
  {
    orderNo: 5,
    title: 'Demokratikleşme Çabaları',
    description: 'Demokratikleşme Çabaları ünitesi',
    startWeek: 27,
    endWeek: 29,
    topics: [
      {
        orderNo: 1,
        title: 'Çok Partili Hayata Geçiş Denemeleri',
        curriculumCode: '8.5.1',
        outcomeCode: 'İTA.8.5.1',
        outcomeDescription:
          'Atatürk Dönemi’ndeki demokratikleşme yolunda atılan adımları açıklar.',
        contentGoals: [
          'Cumhuriyet Halk Fırkası, Terakkiperver Cumhuriyet Fırkası ve Serbest Cumhuriyet Fırkası ele alınır.',
          'Demokratikleşme çabalarına ilişkin olarak Büyük Nutuk’ta yer alan kısımlardan kanıtlar gösterilir.',
        ],
        weeks: [{ start: 27, end: 27 }],
      },
      {
        orderNo: 2,
        title: "Mustafa Kemal'e Suikast Girişimi",
        curriculumCode: '8.5.2',
        outcomeCode: 'İTA.8.5.2',
        outcomeDescription: 'Mustafa Kemal’e suikast girişimini analiz eder.',
        contentGoals: [],
        weeks: [{ start: 28, end: 28 }],
      },
      {
        orderNo: 3,
        title: 'Cumhuriyete Yönelik Tehditler',
        curriculumCode: '8.5.3',
        outcomeCode: 'İTA.8.5.3',
        outcomeDescription:
          'Cumhuriyetin ilk yıllarında Türkiye Cumhuriyetine yönelik tehditleri analiz eder.',
        contentGoals: [],
        weeks: [{ start: 29, end: 29 }],
      },
    ],
  },
  {
    orderNo: 6,
    title: 'Atatürk Dönemi Türk Dış Politikası',
    description: 'Atatürk Dönemi Türk Dış Politikası ünitesi',
    startWeek: 30,
    endWeek: 32,
    topics: [
      {
        orderNo: 1,
        title: 'Türk Dış Politikasının Temel İlkeleri',
        curriculumCode: '8.6.1',
        outcomeCode: 'İTA.8.6.1',
        outcomeDescription:
          'Atatürk Dönemi Türk dış politikasının temel ilkelerini ve amaçlarını açıklar.',
        contentGoals: [
          'Tam bağımsızlık, gerçekçilik, akılcılık, mütekabiliyet, barış, millî menfaatleri esas alma, Türk ve dünya kamuoyunu dikkate alma ilkeleri, Atatürk dönemi Türk dış politikası çerçevesinde işlenerek Atatürk’ün ileri görüşlülüğü vurgulanır.',
        ],
        weeks: [{ start: 30, end: 30 }],
      },
      {
        orderNo: 2,
        title: 'Atatürk Dönemi Dış Politika Gelişmeleri',
        curriculumCode: '8.6.2',
        outcomeCode: 'İTA.8.6.2',
        outcomeDescription:
          'Atatürk Dönemi Türk dış politikasında yaşanan gelişmeleri analiz eder.',
        contentGoals: [
          'Lozan Barış Antlaşması, Atatürk dönemi Türk dış politikasının temel ilkeleri ile ilişkilendirilir.',
          'Yabancı okullar, Dış Borçlar Sorunu, Musul Sorunu, Nüfus Mübadelesi ve Montrö Boğazlar Sözleşmesi Atatürk dönemi Türk dış politikası açısından ele alınır.',
          'Milletler Cemiyeti’ne girişte izlenen politika vurgulanır.',
          'Balkan Antantı ve Sadabat Paktı ele alınır.',
        ],
        weeks: [{ start: 31, end: 31 }],
      },
      {
        orderNo: 3,
        title: "Hatay'ın Anavatana Katılması",
        curriculumCode: '8.6.3',
        outcomeCode: 'İTA.8.6.3',
        outcomeDescription:
          'Atatürk’ün Hatay’ı ülkemize katmak konusunda yaptıklarına ve bu uğurda gösterdiği özveriye kanıtlar gösterir.',
        contentGoals: [
          'Atatürk Dönemi Türk dış politikasının temel ilkeleri ile Hatay’ın anavatana katılması ilişkilendirilir.',
        ],
        weeks: [{ start: 32, end: 32 }],
      },
    ],
  },
  {
    orderNo: 7,
    title: "Atatürk'ün Ölümü ve Sonrası",
    description: "Atatürk'ün Ölümü ve Sonrası ünitesi",
    startWeek: 33,
    endWeek: 36,
    topics: [
      {
        orderNo: 1,
        title: "Atatürk'ün Ölümü ve Yankıları",
        curriculumCode: '8.7.1',
        outcomeCode: 'İTA.8.7.1',
        outcomeDescription:
          'Atatürk’ün ölümüne ilişkin yansıma ve değerlendirmelerden hareketle onun fikir ve eserlerinin evrensel değerine ilişkin çıkarımlarda bulunur.',
        contentGoals: [
          'Atatürk’ün ölümüne ilişkin yerli ve yabancı basında çıkan haber ve yorumlara değinilir.',
          'İsmet İnönü’nün cumhurbaşkanı seçilmesine değinilir.',
        ],
        weeks: [{ start: 33, end: 33 }],
      },
      {
        orderNo: 2,
        title: "Atatürk'ün Bıraktığı Eserler",
        curriculumCode: '8.7.2',
        outcomeCode: 'İTA.8.7.2',
        outcomeDescription:
          'Atatürk’ün Türk Milleti’ne bıraktığı eserlerinden örnekler verir.',
        contentGoals: [
          'Atatürk’ün “En büyük eserim Türkiye Cumhuriyeti’dir.” sözüne ve yazılı eserlerine değinilir.',
        ],
        weeks: [{ start: 34, end: 34 }],
      },
      {
        orderNo: 3,
        title: "İkinci Dünya Savaşı ve Türkiye'nin Denge Siyaseti",
        curriculumCode: '8.7.3',
        outcomeCode: 'İTA.8.7.3',
        outcomeDescription:
          'Atatürk’ün İkinci Dünya Savaşı öncesi tespitleri ve girişimleri Türkiye’nin savaşta izlediği denge siyaseti ile ilişkilendirilir.',
        contentGoals: [
          'İTA.8.6.1. kazanımı ile ilişkilendirilir.',
        ],
        weeks: [{ start: 35, end: 35 }],
      },
      {
        orderNo: 4,
        title: "İkinci Dünya Savaşı'nın Türkiye'ye Etkileri",
        curriculumCode: '8.7.4',
        outcomeCode: 'İTA.8.7.4',
        outcomeDescription:
          'İkinci Dünya Savaşı’ndaki gelişmelerin ve bu savaşın sonuçlarının Türkiye’ye etkilerini analiz eder.',
        contentGoals: [
          'İkinci Dünya Savaşı’nın Türkiye’ye etkileri; siyasi, sosyal ve ekonomik yönden ele alınır.',
        ],
        weeks: [{ start: 35, end: 35 }],
      },
      {
        orderNo: 5,
        title: 'Çok Partili Siyasi Hayata Geçiş',
        curriculumCode: '8.7.5',
        outcomeCode: 'İTA.8.7.5',
        outcomeDescription:
          'Türkiye’de çok partili siyasi hayata geçişi hızlandıran gelişmeleri, demokrasinin gerekleri açısından analiz eder.',
        contentGoals: [
          'Konu işlenişi, 1946 yılında gerçekleştirilen ilk çok partili genel seçime değinilerek bitirilir.',
        ],
        weeks: [{ start: 36, end: 36 }],
      },
    ],
  },
];

function slugifyTr(input: string): string {
  const map: Record<string, string> = {
    â: 'a',
    Â: 'a',
    ç: 'c',
    Ç: 'c',
    ğ: 'g',
    Ğ: 'g',
    ı: 'i',
    İ: 'i',
    î: 'i',
    Î: 'i',
    ö: 'o',
    Ö: 'o',
    ş: 's',
    Ş: 's',
    û: 'u',
    Û: 'u',
    ü: 'u',
    Ü: 'u',
  };
  return (
    input
      .replace(/[âÂçÇğĞıİîÎöÖşŞûÛüÜ]/g, (c) => map[c] ?? c)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'konu'
  );
}

function loadEnv(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const line of readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split('\n')) {
    const m = line.match(/^(?:export\s+)?([^#=]+)=(.*)$/);
    if (m) vars[m[1].trim()] = m[2].trim().replace(/^['"]|['"]$/g, '');
  }
  return vars;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const env = loadEnv();
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error('NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_KEY eksik');

  const supabase = createClient(url, key, { auth: { persistSession: false } });

  const totalTopics = UNITS.reduce((s, u) => s + u.topics.length, 0);
  console.log(`${dryRun ? '[DRY-RUN] ' : ''}8. Sınıf T.C. İnkılap Tarihi ve Atatürkçülük: ${UNITS.length} ünite, ${totalTopics} konu/kazanım`);

  if (dryRun) {
    for (const u of UNITS) {
      console.log(`Ünite ${u.orderNo}: ${u.title} (${slugifyTr(u.title)}) [Hafta ${u.startWeek}-${u.endWeek}]`);
      for (const t of u.topics) {
        console.log(`  Konu ${t.orderNo}: ${t.title} [${t.curriculumCode}] -> ${t.outcomeCode} (${t.contentGoals.length} açıklama)`);
      }
    }
    return;
  }

  const { error: lgErr } = await supabase
    .from('lesson_grades')
    .upsert(
      { lesson_id: LESSON_ID, grade_id: GRADE_ID, is_active: true, weekly_hours: WEEKLY_HOURS },
      { onConflict: 'lesson_id,grade_id' },
    );
  if (lgErr) throw new Error(`lesson_grades: ${lgErr.message}`);

  for (const u of UNITS) {
    const unitSlug = slugifyTr(u.title);
    const { data: unitRow, error: uErr } = await supabase
      .from('units')
      .upsert(
        {
          lesson_id: LESSON_ID,
          grade_id: GRADE_ID,
          order_no: u.orderNo,
          title: u.title,
          slug: unitSlug,
          description: u.description,
          start_week: u.startWeek,
          end_week: u.endWeek,
          is_active: true,
        },
        { onConflict: 'lesson_id,grade_id,order_no' },
      )
      .select('id')
      .single();
    if (uErr || !unitRow) throw new Error(`unit (${u.title}): ${uErr?.message}`);
    const unitId = unitRow.id as number;

    for (const t of u.topics) {
      const topicSlug = slugifyTr(t.title);
      const { data: topicRow, error: tErr } = await supabase
        .from('topics')
        .upsert(
          {
            unit_id: unitId,
            order_no: t.orderNo,
            title: t.title,
            slug: topicSlug,
            curriculum_code: t.curriculumCode,
            learning_outcome: `${t.outcomeCode}. ${t.outcomeDescription}`,
            content_goals: t.contentGoals.length > 0 ? t.contentGoals : null,
            is_active: true,
            order_status: 'approved',
          },
          { onConflict: 'unit_id,order_no' },
        )
        .select('id')
        .single();
      if (tErr || !topicRow) throw new Error(`topic (${t.title}): ${tErr?.message}`);
      const topicId = topicRow.id as number;

      const { data: oldOutcomes } = await supabase.from('outcomes').select('id').eq('topic_id', topicId);
      if (oldOutcomes?.length) {
        const oldIds = oldOutcomes.map((x) => x.id);
        await supabase.from('outcome_weeks').delete().in('outcome_id', oldIds);
        await supabase.from('outcomes').delete().in('id', oldIds);
      }

      const { data: outRow, error: oErr } = await supabase
        .from('outcomes')
        .insert({
          topic_id: topicId,
          code: t.outcomeCode,
          description: t.outcomeDescription,
          order_index: 1,
          curriculum_year: CURRICULUM_YEAR,
          is_current: true,
        })
        .select('id')
        .single();
      if (oErr || !outRow) throw new Error(`outcome (${t.outcomeCode}): ${oErr?.message}`);

      if (t.weeks.length > 0) {
        const { error: wErr } = await supabase
          .from('outcome_weeks')
          .insert(t.weeks.map((w) => ({ outcome_id: outRow.id, start_week: w.start, end_week: w.end })));
        if (wErr) throw new Error(`outcome_weeks (${t.outcomeCode}): ${wErr.message}`);
      }
    }
  }

  console.log('Tamamlandı: 8. Sınıf T.C. İnkılap Tarihi ve Atatürkçülük veritabanına aktarıldı.');
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
