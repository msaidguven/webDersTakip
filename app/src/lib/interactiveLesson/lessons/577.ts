// 6. Sınıf Bilişim Teknolojileri ve Yazılım · İnternette İleri Düzey Arama (Konu #577)
// v3.3 Resimli, Sade ve Anlaşılır Etkileşimli Ders Pilotu.
// Canlı cron worker'ın üzerine yazmasını önlemek için elle yazılmış dersler listesinde (registry.ts) tutulur.
import type { LessonDefinitionV3 } from '../typesV3';

const BASE_IMG =
  'https://pwzbjhgrhkcdyowknmhe.supabase.co/storage/v1/object/public/topic-content-images/6-sinif/bilisim-teknolojileri-ve-yazilim/bilgisayar-aglari-ve-iletisim';

const BEAT_IMG = (name: string) => `${BASE_IMG}/interactive-577/${name}`;

export const lesson577: LessonDefinitionV3 = {
  version: 3,
  schemaVersion: '3.3',
  topicId: 577,
  courseLabel: '6. Sınıf Bilişim Teknolojileri',
  sceneId: 'generic',
  guide: {
    intro: 'Merhaba! Ben Atom. Bugün internette ileri düzey arama yapmayı resimli örneklerle adım adım keşfedeceğiz.',
    finish: 'Tebrikler! Arama motorlarını, operatörleri, bilgi doğrulamayı ve Web 2.0 araçlarını başarıyla tamamladın.',
  },
  sections: [
    {
      sectionId: 2189,
      tabLabel: '1. Arama Motorları',
      title: 'Arama Motorları ve İndeksleme Mantığı',
      accent: 'sky',
      beats: [
        {
          id: 's1-b1',
          kicker: 'Tarayıcı ve Arama Motoru',
          title: 'Tarayıcı mı, Arama Motoru mu?',
          imageUrl: BEAT_IMG('b1_browsers.webp'),
          imageAlt: 'İnternet tarayıcısı ve arama motoru farkı',
          fact: 'İnternete girmek için önce **Chrome, Firefox, Edge veya Safari** gibi bir **internet tarayıcısı** açarız. **Arama motoru** ise tarayıcının içinden açtığımız, bilgiyi arayıp listeleyen yazılımdır.',
          narration:
            'İnternete girmek için önce Chrome, Firefox, Edge veya Safari gibi bir internet tarayıcısı açarız. Arama motoru ise tarayıcının içinden açtığımız, bilgiyi arayıp listeleyen yazılımdır.',
        },
        {
          id: 's1-b2',
          kicker: 'Arama Ekranı',
          title: 'Arama Çubuğunu Tanıyalım',
          imageUrl: BEAT_IMG('b1_searchbar.webp'),
          imageAlt: 'Arama motoru çubuğunun bölümleri',
          fact: 'Arama çubuğuna **anahtar kelimeleri** yazarız. İstersek **ekran klavyesi**, mikrofonla **sesli arama** veya kamerayla **görselle arama** özelliklerini de kullanabiliriz.',
          narration:
            'Arama çubuğuna anahtar kelimeleri yazarız. İstersek ekran klavyesi, mikrofonla sesli arama veya kamerayla görselle arama özelliklerini de kullanabiliriz.',
          quickCheck: {
            prompt: 'Google Chrome ve Safari birer internet tarayıcısı mıdır, yoksa arama motoru mudur?',
            options: ['İnternet tarayıcısıdır', 'Arama motorudur'],
            answer: 0,
            okFeedback: 'Harika! Chrome ve Safari web sitelerine açılan kapı olan tarayıcılardır.',
            retryFeedback: 'Dikkat et! Chrome ve Safari arama motoru değil, ona ulaşmamızı sağlayan tarayıcılardır.',
          },
        },
        {
          id: 's1-b3',
          kicker: 'Önce Sorunu Gör',
          title: 'İndeks Olmasaydı Ne Olurdu?',
          imageUrl: BEAT_IMG('b1_unindexed.webp'),
          imageAlt: 'İndeks olmadan dağınık sitelerde tek tek arama',
          fact: 'İnternette milyarlarca web sitesi vardır. Arama motoru önceden hazırlık yapmasaydı, her aramada **bütün siteleri tek tek açıp** bakmak zorunda kalırdı ve sonuçlar saatlerce gelmezdi.',
          narration:
            'İnternette milyarlarca web sitesi vardır. Arama motoru önceden hazırlık yapmasaydı, her aramada bütün siteleri tek tek açıp bakmak zorunda kalırdı ve sonuçlar saatlerce gelmezdi.',
        },
        {
          id: 's1-b4',
          kicker: 'Çözüm: İndeksleme',
          title: 'İndeksleme Nasıl Hız Kazandırır?',
          imageUrl: `${BASE_IMG}/sections/2189-1795961038951.webp`,
          imageAlt: 'Arama motorlarında tarama yazılımı ve indeksleme süreci',
          fact: 'Arama motorları sen daha arama yapmadan **önce** web sayfalarını tarayıp tıpkı bir kitaplık dolabı gibi konularına göre düzenli kaydeder. Bu işleme **indeksleme** denir.',
          narration:
            'Arama motorları sen daha arama yapmadan önce web sayfalarını tarayıp tıpkı bir kitaplık dolabı gibi konularına göre düzenli kaydeder. Bu işleme indeksleme denir.',
          quickCheck: {
            prompt:
              'Arama motorlarının milyarlarca sayfa arasından saniyeler içinde sonuç getirmesini sağlayan işlem hangisidir?',
            options: [
              'Sayfaları önceden tarayıp düzenli kaydetmesi (İndeksleme)',
              'Arama yapıldığı anda tüm siteleri baştan sona okuması',
            ],
            answer: 0,
            okFeedback: 'Tebrikler! Önceden yapılan indeksleme sayesinde sonuçlar saniyede listelenir.',
            retryFeedback: 'Hatırla! Sitelerin önceden taranıp düzenli kaydedilmesi işlemine indeksleme denir.',
          },
        },
        {
          id: 's1-b5',
          kicker: 'Doğru Aracı Seç',
          title: 'Amaca Uygun Arama Motoru',
          imageUrl: BEAT_IMG('b1_purpose.webp'),
          imageAlt: 'Kullanım amacına göre arama motorları',
          fact: 'Genel aramalarda **Google, Bing ve Yandex**; kişisel gizlilik için **DuckDuckGo**; ders içerikleri için **EBA**; bilimsel araştırmalar için **akademik veri tabanları** kullanılır.',
          narration:
            'Genel aramalarda Google, Bing ve Yandex; kişisel gizlilik için DuckDuckGo; ders içerikleri için EBA; bilimsel araştırmalar için ise akademik veri tabanları kullanılır.',
        },
        {
          id: 's1-b6',
          kicker: 'Uygulama',
          title: 'Tarayıcı ve Arama Motorunu Ayır',
          fact: 'Tarayıcı web sitelerine açılan kapıdır; arama motoru ise bilgiyi bulan yazılımdır.',
          narration:
            'Şimdi sıra sende! Ekrandaki her aracı internet tarayıcısı mı yoksa arama motoru mu olduğuna göre doğru kutuya ayır.',
          visual: {
            kind: 'classify_tap',
            task: 'Her aracı doğru kategoriye ayır:',
            buckets: ['İnternet Tarayıcısı', 'Arama Motoru'],
            cards: [
              { text: 'Google Chrome', bucketIndex: 0, note: 'Web sayfalarını görüntülememizi sağlayan internet tarayıcısıdır.' },
              { text: 'DuckDuckGo', bucketIndex: 1, note: 'Kişisel gizliliğe önem verenlerin kullandığı arama motorudur.' },
              { text: 'Safari', bucketIndex: 0, note: 'Apple cihazlarda web sitelerini açan internet tarayıcısıdır.' },
              { text: 'Yandex', bucketIndex: 1, note: 'Anahtar kelimelerle internet sayfalarını listeleyen arama motorudur.' },
              { text: 'Mozilla Firefox', bucketIndex: 0, note: 'Açık kaynaklı bir internet tarayıcısıdır.' },
              { text: 'Bing', bucketIndex: 1, note: 'Genel amaçlı web aramaları yapan bir arama motorudur.' },
            ],
          },
          quickCheck: {
            prompt:
              'Arama geçmişinin takip edilmesini istemeyen, kişisel gizliliğine önem veren biri hangi arama motorunu seçmelidir?',
            options: ['DuckDuckGo', 'Yandex'],
            answer: 0,
            okFeedback: 'Harika! DuckDuckGo gizliliğe önem veren kullanıcıların tercih ettiği arama motorudur.',
            retryFeedback: 'Hatırla! Kişisel gizlilik odaklı arama motoru DuckDuckGo olur.',
          },
        },
      ],
      game: {
        kind: 'kavram_avi',
        title: 'Bölüm 1 — Kavram Avı',
        intro: '1. bölümü tamamladın! Şimdi 3 anahtar kavramı harf çemberinden bul.',
        rounds: [
          {
            word: 'ARAMA MOTORU',
            definition: 'İnternette bilgiye ve web sayfalarına ulaşmayı sağlayan yazılım.',
            praise: 'Tebrikler! Arama motoru kavramını doğru buldun.',
          },
          {
            word: 'İNDEKSLEME',
            definition: 'Web sayfalarının önceden taranarak düzenli bir kayıt hâline getirilmesi işlemi.',
            praise: 'Harika! İndeksleme kavramını başarıyla tamamladın.',
          },
          {
            word: 'DUCKDUCKGO',
            definition: 'Kişisel gizliliğe önem veren kullanıcıların tercih ettiği arama motoru.',
            praise: 'Süper! DuckDuckGo kavramını buldun.',
          },
        ],
      },
      checkQuestionIds: [12472, 12473],
    },
    {
      sectionId: 2190,
      tabLabel: '2. Arama Operatörleri',
      title: 'İleri Düzey Arama Operatörleri',
      accent: 'amber',
      beats: [
        {
          id: 's2-b1',
          kicker: 'Sonuçları Süzme',
          title: 'Arama Operatörleri ve Filtreleme',
          imageUrl: `${BASE_IMG}/sections/2190-1795961565865.webp`,
          imageAlt: 'Arama operatörleri ile sonuçları filtreleme',
          fact: 'Basit aramalarda milyonlarca ilgisiz sayfa çıkabilir. Sonuçları daraltıp tam aradığımız bilgiye ulaşmak için **arama operatörleri** kullanarak **filtreleme** yaparız.',
          narration:
            'Basit aramalarda milyonlarca ilgisiz sayfa çıkabilir. Sonuçları daraltıp tam aradığımız bilgiye ulaşmak için arama operatörleri kullanarak filtreleme yaparız.',
        },
        {
          id: 's2-b2',
          kicker: '1. Operatör',
          title: 'Tırnak İşareti (" ") Operatörü',
          imageUrl: BEAT_IMG('b2_quotes.webp'),
          imageAlt: 'Tırnak operatörü kullanılırsa ve kullanılmazsa farkı',
          fact: 'Kelimeleri **tırnak işareti** içine yazarsan, arama motoru o ifadeyi **tam yazdığın sırayla yan yana** arar. Tırnak kullanmazsan kelimelerin ayrı yerlerde geçtiği dağınık sayfalar da çıkar.',
          narration:
            'Kelimeleri tırnak işareti içine yazarsan, arama motoru o ifadeyi tam yazdığın sırayla yan yana arar. Tırnak kullanmazsan kelimelerin ayrı yerlerde geçtiği dağınık sayfalar da çıkar.',
        },
        {
          id: 's2-b3',
          kicker: '2. Operatör',
          title: 'site: Operatörü',
          imageUrl: BEAT_IMG('b2_site.webp'),
          imageAlt: 'site operatörü kullanılırsa ve kullanılmazsa farkı',
          fact: '**site:** operatörü aramayı yalnızca yazdığın web sitesiyle sınırlar. Örneğin **site:meb.gov.tr** yazdığında reklam ve bloglar elenir, sadece MEB sayfaları listelenir.',
          narration:
            'site operatörü aramayı yalnızca yazdığın web sitesiyle sınırlar. Örneğin site iki nokta meb nokta gov nokta tr yazdığında reklam ve bloglar elenir, sadece Milli Eğitim Bakanlığı sayfaları listelenir.',
        },
        {
          id: 's2-b4',
          kicker: '3. Operatör',
          title: 'filetype: Operatörü',
          imageUrl: BEAT_IMG('b2_filetype.webp'),
          imageAlt: 'filetype operatörü kullanılırsa ve kullanılmazsa farkı',
          fact: '**filetype:** operatörü yalnızca istediğin dosya türündeki belgeleri getirir. Örneğin **filetype:pdf** yazdığında resim ve sunumlar elenir, sadece PDF belgeleri çıkar.',
          narration:
            'filetype operatörü yalnızca istediğin dosya türündeki belgeleri getirir. Örneğin filetype iki nokta pdf yazdığında resim ve sunumlar elenir, sadece PDF belgeleri çıkar.',
        },
        {
          id: 's2-b5',
          kicker: '4. ve 5. Operatör',
          title: 'intitle: ve Eksi (-) Operatörü',
          imageUrl: BEAT_IMG('b2_intitle_minus.webp'),
          imageAlt: 'intitle ve eksi operatörlerinin kullanımı',
          fact: '**intitle:** kelimenin mutlaka **sayfa başlığında** geçmesini şart koşar. **Eksi (-)** operatörü ise istemediğin kelimeyi arama sonuçlarından çıkarır.',
          narration:
            'intitle operatörü aradığın kelimenin mutlaka sayfa başlığında geçmesini şart koşar. Eksi operatörü ise görmek istemediğin kelimeyi arama sonuçlarından çıkarır.',
          quickCheck: {
            prompt: 'Aranan kelimenin mutlaka sayfa başlığında bulunmasını şart koşan operatör hangisidir?',
            options: ['intitle:', 'filetype:'],
            answer: 0,
            okFeedback: 'Harika! intitle: operatörü kelimenin sayfa başlığında geçmesini şart koşar.',
            retryFeedback: 'Hatırla! Başlık anlamına gelen title kelimesinden aklında kalsın: intitle!',
          },
        },
        {
          id: 's2-b6',
          kicker: 'Uygulama',
          title: 'Operatörleri Birlikte Kullan!',
          fact: 'Operatörler aynı aramada birleştirilerek çok daha net sonuçlara ulaşılabilir.',
          narration:
            'Şimdi öğrendiğin operatörleri birleştir! Filtre anahtarlarını açarak sadece MEB sitesindeki iklim raporu PDF belgesini bul.',
          visual: {
            kind: 'filter_sandbox',
            task: 'Sadece MEB sitesindeki iklim raporu PDF dosyasını bul:',
            baseQuery: 'iklim raporu',
            filters: [
              { id: 'f1', label: 'site:meb.gov.tr', queryToken: 'site:meb.gov.tr', hint: 'Yalnızca meb.gov.tr sonuçlarını tutar' },
              { id: 'f2', label: 'filetype:pdf', queryToken: 'filetype:pdf', hint: 'Yalnızca PDF belgelerini tutar' },
              { id: 'f3', label: 'filetype:pptx', queryToken: 'filetype:pptx', hint: 'Yalnızca sunum dosyalarını tutar' },
            ],
            items: [
              { id: 'i1', title: 'İklim Raporu Belgesi', meta: 'meb.gov.tr/iklim.pdf', badge: 'PDF', matches: ['f1', 'f2'] },
              { id: 'i2', title: 'İklim Sınıf Sunumu', meta: 'meb.gov.tr/iklim.pptx', badge: 'PPTX', matches: ['f1', 'f3'] },
              { id: 'i3', title: 'İklim Haber Dosyası', meta: 'haberler.com/iklim.pdf', badge: 'PDF', matches: ['f2'] },
              { id: 'i4', title: 'Hava Durumu Blogu', meta: 'gunlukblog.net/hava', badge: 'WEB', matches: [] },
            ],
            goalFilterIds: ['f1', 'f2'],
            successNote: 'Tebrikler! İki operatörü birleştirerek yalnızca MEB sitesindeki PDF belgesini buldun.',
          },
        },
      ],
      game: {
        kind: 'kavram_avi',
        title: 'Bölüm 2 — Kavram Avı',
        intro: '2. bölüm tamamlandı! Şimdi 3 kavramı harf çemberinden yakala.',
        rounds: [
          {
            word: 'ARAMA OPERATÖRÜ',
            definition: 'Arama sonuçlarını daraltmak için kullanılan özel komutlar.',
            praise: 'Harika! Arama operatörü kavramını yakaladın.',
          },
          {
            word: 'FİLTRELEME',
            definition: 'Verileri belirli kriterlere göre ayıklama işlemi.',
            praise: 'Tebrikler! Filtreleme kavramını başarıyla buldun.',
          },
          {
            word: 'TIRNAK İŞARETİ',
            definition: 'Bir ifadenin yazıldığı sırayla birebir aranmasını sağlayan sembol.',
            praise: 'Süper! Tırnak işaretini buldun.',
          },
        ],
      },
      checkQuestionIds: [12476, 12478],
    },
    {
      sectionId: 2191,
      tabLabel: '3. Bilgi Güvenilirliği',
      title: 'Bilgi Güvenilirliği ve Doğrulama',
      accent: 'emerald',
      beats: [
        {
          id: 's3-b1',
          kicker: 'Bilgi Doğrulama',
          title: 'Her Sonuca Hemen Güvenme!',
          imageUrl: `${BASE_IMG}/sections/2191-1795962121553.webp`,
          imageAlt: 'İnternette bilgi doğrulama ölçütleri ve resmî kaynaklar',
          fact: 'Arama motorunda en üstte çıkan sayfa **reklam** veya **eski tarihli** olabilir. Bilginin **kaynağını, tarihini, amacını ve dilini** incele; **AFAD, Sağlık Bakanlığı, BTK ve üniversiteler** gibi bağımsız kaynaklarla karşılaştır.',
          narration:
            'Arama motorunda en üstte çıkan sayfa reklam veya eski tarihli olabilir. Bilginin kaynağını, tarihini, amacını ve dilini incele; AFAD, Sağlık Bakanlığı, BTK ve üniversiteler gibi resmî ve bağımsız kaynaklarla karşılaştır.',
        },
        {
          id: 's3-b2',
          kicker: 'İki Temel Beceri',
          title: 'Bilgi ve Dijital Okuryazarlık',
          imageUrl: BEAT_IMG('b3_literacy.webp'),
          imageAlt: 'Bilgi okuryazarlığı ve dijital okuryazarlık karşılaştırması',
          fact: '**Bilgi okuryazarlığı**, doğru bilgiyi bulup kaynağını değerlendirme becerisidir. **Dijital okuryazarlık** ise bilgisayar ve internet araçlarını güvenli ve etkili kullanma becerisidir.',
          narration:
            'Bilgi okuryazarlığı, doğru bilgiyi bulup kaynağını değerlendirme becerisidir. Dijital okuryazarlık ise bilgisayar ve internet araçlarını güvenli ve etkili kullanma becerisidir.',
          quickCheck: {
            prompt:
              'Aynı yazıyı birebir kopyalayıp paylaşan 4 farklı blog sitesi görmek, o bilginin doğrulandığı anlamına gelir mi?',
            options: [
              'Hayır, kopya metinler bağımsız doğrulama sayılmaz',
              'Evet, 4 sitede geçtiği için kesin doğrudur',
            ],
            answer: 0,
            okFeedback: 'Harika! Birbirinden kopyalanmış metinler bağımsız doğrulama sayılmaz.',
            retryFeedback: 'Dikkat! Aynı yazıyı kopyalayan siteler bağımsız kaynak değildir.',
          },
        },
        {
          id: 's3-b3',
          kicker: 'Uygulama',
          title: 'Güvenilir mi, Şüpheli mi?',
          fact: 'Resmî ve güncel kaynaklar güvenilirdir; reklam, yazarsız ve kopya içerikler şüpheyle incelenmelidir.',
          narration:
            'Şimdi sıra sende! Ekrandaki örnekleri güvenilir kaynak mı yoksa şüpheli içerik mi olduğuna göre doğru kutuya ayır.',
          visual: {
            kind: 'classify_tap',
            task: 'Her örneği doğru gruba ayır:',
            buckets: ['Güvenilir Kaynak', 'Şüpheli İçerik'],
            cards: [
              { text: 'meb.gov.tr adresindeki güncel ders duyurusu', bucketIndex: 0, note: 'Resmî kurum alan adı ve güncel içerik güvenilirdir.' },
              { text: 'Aramada en üstte çıkan "Sponsorlu" sağlık yazısı', bucketIndex: 1, note: 'Üst sırada görünen reklam bağlantıları her zaman doğru bilgi vermez.' },
              { text: 'Bir üniversitenin (.edu.tr) yayımladığı güncel araştırma', bucketIndex: 0, note: 'Akademik kurumların yayınları güvenilir başvuru kaynaklarıdır.' },
              { text: 'Eski tarihli ve yazarı belirtilmeyen forum mesajı', bucketIndex: 1, note: 'Eski ve yazarı belirsiz içerikler mutlaka doğrulanmalıdır.' },
              { text: 'AFAD resmî sitesindeki deprem bilgilendirmesi', bucketIndex: 0, note: 'Yetkili resmî kurum doğrudan güvenilir kaynaktır.' },
              { text: 'Aynı cümleleri kopyalayan 4 farklı kişisel blog', bucketIndex: 1, note: 'Kopyalanmış metinler bağımsız doğrulama sayılmaz.' },
            ],
          },
        },
      ],
      game: {
        kind: 'kavram_avi',
        title: 'Bölüm 3 — Kavram Avı',
        intro: '3. bölümü bitirdin! Şimdi 3 kavramı harf çemberinden yakala.',
        rounds: [
          {
            word: 'BİLGİ OKURYAZARLIĞI',
            definition: 'Bilgiyi etkili şekilde bulma ve değerlendirme becerisi.',
            praise: 'Mükemmel! Bilgi okuryazarlığını yakaladın.',
          },
          {
            word: 'DİJİTAL OKURYAZARLIK',
            definition: 'Teknolojiyi güvenli ve etkili kullanma becerisi.',
            praise: 'Harika! Dijital okuryazarlığı bildin.',
          },
          {
            word: 'BAĞIMSIZ KAYNAK',
            definition: 'Birbirinden kopyalanmamış, bilgiyi doğrulamayı sağlayan ayrı kaynak.',
            praise: 'Tebrikler! Bağımsız kaynağı buldun.',
          },
        ],
      },
      checkQuestionIds: [12482, 12484],
    },
    {
      sectionId: 2192,
      tabLabel: '4. Web 2.0 ve Verimlilik',
      title: 'Web 2.0 Araçları ve İnternette Verimlilik',
      accent: 'rose',
      beats: [
        {
          id: 's4-b1',
          kicker: 'Okuyucudan Üreticiye',
          title: 'Web 2.0 Teknolojisi Nedir?',
          imageUrl: BEAT_IMG('b4_web1_web2.webp'),
          imageAlt: 'Eski internetten Web 2.0 dönemine geçiş',
          fact: 'Eskiden internette yalnızca hazır yazılar okunabiliyordu. **Web 2.0** ile kullanıcılar kendi içeriklerini üretip **çevrim içi** ortamda arkadaşlarıyla birlikte çalışabilir hâle geldi.',
          narration:
            'Eskiden internette yalnızca hazır yazılar okunabiliyordu. Web iki sıfır ile kullanıcılar kendi içeriklerini üretip çevrim içi ortamda arkadaşlarıyla birlikte çalışabilir hâle geldi.',
        },
        {
          id: 's4-b2',
          kicker: 'Üretim ve Etik',
          title: 'Birlikte Üret, Güvenle Paylaş',
          imageUrl: `${BASE_IMG}/sections/2192-1795962421019.webp`,
          imageAlt: 'Web 2.0 araçlarıyla dijital üretim, verimlilik ve etik kurallar',
          fact: 'Web 2.0 araçlarıyla hazırlanan afiş, sunum ve belgeler **EBA** gibi güvenli platformlarda paylaşılarak zaman kazandırır (**verimlilik**). Paylaşırken **telif hakkı, tarafsızlık ve kişisel veri gizliliğine** uyulmalıdır.',
          narration:
            'Web iki sıfır araçlarıyla hazırlanan afiş, sunum ve belgeler EBA gibi güvenli platformlarda paylaşılarak zaman kazandırır ve verimlilik sağlar. Paylaşırken telif hakkı, tarafsızlık ve kişisel veri gizliliğine mutlaka uyulmalıdır.',
          quickCheck: {
            prompt: 'İnternet ağına bağlı olma ve internet üzerinden erişilebilme durumuna ne ad verilir?',
            options: ['Çevrim içi', 'İndeksleme'],
            answer: 0,
            okFeedback: 'Süpersin! İnternet ağına bağlı olma durumuna çevrim içi denir.',
            retryFeedback: 'Hatırla! İnternet üzerinden bağlı olma durumuna çevrim içi adı verilir.',
          },
        },
        {
          id: 's4-b3',
          kicker: 'Uygulama',
          title: 'Dijital Paylaşım Kuralları',
          fact: 'Telif haklarına saygı duymalı, tarafsız olmalı ve kişisel verilerin gizliliğini korumalıyız.',
          narration:
            'Son görev sende! Dijital ortamda yapılan bu davranışları uygun mu yoksa sakıncalı mı olduğuna göre ayır.',
          visual: {
            kind: 'classify_tap',
            task: 'Her dijital paylaşım davranışını doğru gruba ayır:',
            buckets: ['Uygun Davranış', 'Sakıncalı Davranış'],
            cards: [
              { text: 'Kullandığın fotoğrafın kaynağını ve sahibini belirtmek', bucketIndex: 0, note: 'Telif haklarına saygı göstermek sorumlu dijital vatandaşlıktır.' },
              { text: 'Grup ödevini EBA üzerinden öğretmeninle paylaşmak', bucketIndex: 0, note: 'Güvenli eğitim platformlarında paylaşım verimli iş birliği sağlar.' },
              { text: 'Arkadaşının telefon numarasını herkese açık yorumda yazmak', bucketIndex: 1, note: 'Kişisel verilerin gizliliği mutlaka korunmalıdır.' },
              { text: 'Başkasının hazırladığı afişi kendi adınla yayınlamak', bucketIndex: 1, note: 'İzinsiz kullanım telif haklarını ihlal eder.' },
              { text: 'Arkadaşınla çevrim içi ortak ödev belgesi düzenlemek', bucketIndex: 0, note: 'Web 2.0 araçlarıyla ortak çalışmak zaman kazandırır.' },
            ],
          },
        },
      ],
      game: {
        kind: 'kavram_avi',
        title: 'Bölüm 4 — Kavram Avı',
        intro: 'Son bölüme geldin! Bu 3 kavramı da yakala ve dersi tamamla.',
        rounds: [
          {
            word: 'WEB 2.0',
            definition: 'Kullanıcıların içerik oluşturup paylaşmasına imkân tanıyan web teknolojisi.',
            praise: 'Harika! Web 2.0 kavramını yakaladın.',
          },
          {
            word: 'ÇEVRİM İÇİ',
            definition: 'İnternet ağına bağlı olma ve internet üzerinden erişilme durumu.',
            praise: 'Süpersin! Çevrim içi kavramını bildin.',
          },
          {
            word: 'VERİMLİLİK',
            definition: 'Doğru bilgiye kısa sürede ulaşıp zaman kazanma durumu.',
            praise: 'Tebrikler! Verimlilik kavramıyla dersi tamamladın.',
          },
        ],
      },
      checkQuestionIds: [12485, 12488],
    },
  ],
};
