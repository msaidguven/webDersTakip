import type { PreviewLessonProject } from '../types';

export const iklimSistemininBilesenVeDegiskenleriProject: PreviewLessonProject = {
  id: 'preview-iklim-sisteminin-bilesen-ve-degiskenleri',
  slug: 'iklim-sisteminin-bilesen-ve-degiskenleri',
  gradeLabel: '9. Sınıf',
  subjectLabel: 'Coğrafya',
  unitLabel: 'Doğal Sistemler ve Süreçler',
  topicTitle: 'İklim Sisteminin Bileşen ve Değişkenleri',
  sourceRoute:
    'https://www.derstakip.net/9-sinif/cografya/dogal-sistemler-ve-surecler/iklim-sisteminin-bilesen-ve-degiskenleri',
  outcomes: [
    'COĞ.9.3.2.a — İklim sisteminin bileşen ve değişkenlerini belirler.',
    'COĞ.9.3.2.b — İklim sistemine ait değişkenler arasındaki ilişkileri belirler.',
  ],
  chapters: [
    {
      id: 'ch-bilesenler-ve-atmosfer',
      title: 'İklim Bileşenleri ve Atmosfer',
      subtitle: 'Beş doğal küre ve katmanlar',
      sceneIds: [
        'iklim-s01-acilis-bilmece',
        'iklim-s02-bes-dogal-kure',
        'iklim-s03-atmosfer-katmanlari',
      ],
    },
    {
      id: 'ch-sicaklik-ve-basinc',
      title: 'Sıcaklık ve Basınç',
      subtitle: 'Astronomik, coğrafi faktörler ve merkezler',
      sceneIds: [
        'iklim-s04-sicaklik-astronomik',
        'iklim-s05-sicaklik-cografi',
        'iklim-s06-basinc-ve-merkezler',
        'iklim-s07-turkiye-basinc-merkezleri',
      ],
    },
    {
      id: 'ch-ruzgar-nem-ve-yagis',
      title: 'Rüzgâr, Nem ve Yağış',
      subtitle: 'Hava dolaşımı, yağış tipleri ve çözüm',
      sceneIds: [
        'iklim-s08-ruzgar-surekli-devirli',
        'iklim-s09-yerel-ruzgarlar-fon',
        'iklim-s10-nem-ve-hissedilen-sicaklik',
        'iklim-s11-yagis-olusum-tipleri',
        'iklim-s12-turkiye-yagis-cozum',
        'iklim-s13-ozet-ve-kontrol',
      ],
    },
  ],
  scenes: [
    {
      id: 'iklim-s01-acilis-bilmece',
      order: 1,
      title: 'Aynı Gün, Üç Farklı Hava',
      subtitle: '9. Sınıf · Coğrafya',
      learningObjective:
        'Aynı gün içinde farklı hava koşullarının oluşmasında iklim sisteminin bileşen ve değişkenlerinin birlikte çalıştığını sezmek.',
      curriculumOutcome: 'COĞ.9.3.2.b',
      phase: 'merak-uyandirma',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: 'Açılış Olayı',
      accentColor: '#0369A1',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Sadeleştirilmiş Türkiye haritasında aynı gün içinde Karadeniz kıyısında sağanak yağış, İç Anadolu’da kuru toprak ve güneybatıdan esen ılık rüzgâr gösterilir; ardından konu başlığı belirir.',
      visualElements: [
        { id: 'turkey-map-hook', label: 'Türkiye haritası', role: 'hero' },
        { id: 'rain-coast', label: 'Sağanak yağış', role: 'effect' },
        { id: 'dry-interior', label: 'Kuru iç kesim', role: 'effect' },
        { id: 'warm-wind', label: 'Ilık rüzgâr', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'rain-coast', type: 'reveal', startRatio: 0.1, endRatio: 0.35, description: 'Karadeniz kıyısında sağanak yağmur başlar.' },
        { id: 'a2', target: 'dry-interior', type: 'reveal', startRatio: 0.25, endRatio: 0.5, description: 'Tuz Gölü çevresinde kurak güneş simgesi belirir.' },
        { id: 'a3', target: 'warm-wind', type: 'travel', startRatio: 0.4, endRatio: 0.65, description: 'Güneybatıdan ılık rüzgâr okları eser.' },
        { id: 'a4', target: 'turkey-map-hook', type: 'highlight', startRatio: 0.68, endRatio: 1, description: 'Konu başlığı sade biçimde açılır.' },
      ],
      onScreenTexts: [
        'Aynı gün, aynı ülke… Peki nasıl?',
        '9. Sınıf · Coğrafya',
        'İklim Sisteminin Bileşen ve Değişkenleri',
      ],
      narrationScript:
        'Aynı gün içinde, birbirine birkaç saat mesafedeki üç yerde bambaşka hava olayları yaşandığını düşün. Bir yanda şemsiyeyi uçuran sağanak yağmur, biraz ileride tek bir damlanın bile düşmediği kuru toprak, hemen yakınındaki ovada ise karları hızla eriten ılık bir rüzgâr. Sence bu üç farklı hava durumunu aynı anda ne yönetiyor? Biraz tahmin et. Bugün, iklim sistemini oluşturan beş doğal küreyi ve sıcaklıktan yağışa kadar bu sistemi çalıştıran tüm değişkenleri çözeceğiz. Dersin sonunda bu bilmecenin cevabını birlikte bulacağız.',
    },
    {
      id: 'iklim-s02-bes-dogal-kure',
      order: 2,
      title: 'İklim Sisteminin Beş Doğal Küresi',
      subtitle: 'Sürekli etkileşim hâlindeki doğal bileşenler',
      learningObjective:
        'Atmosfer, hidrosfer, litosfer, kriyosfer ve biyosferin iklim sistemindeki işlevlerini belirlemek.',
      curriculumOutcome: 'COĞ.9.3.2.a',
      phase: 'kavram-ogretimi',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: 'Beş Doğal Küre',
      accentColor: '#047857',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Ortada sade Dünya modeli; iki adımda önce Atmosfer, Hidrosfer ve Litosfer; ardından Kriyosfer (yüksek albedo) ve Biyosfer (CO₂ dengesi) etkileşimleri gösterilir.',
      visualElements: [
        { id: 'earth-globe', label: 'Dünya kesiti', role: 'hero' },
        { id: 'step1-spheres', label: 'Atmosfer, Hidrosfer, Litosfer', role: 'diagram' },
        { id: 'step2-spheres', label: 'Kriyosfer ve Biyosfer', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'step1-spheres', type: 'reveal', startRatio: 0.1, endRatio: 0.55, description: 'İlk üç küre sırayla işlev oklarıyla belirir.' },
        { id: 'a2', target: 'step2-spheres', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Kriyosfer albedo yansıması ve biyosfer CO₂ dengesi gösterilir.' },
      ],
      onScreenTexts: [
        'Atmosfer',
        'Hidrosfer',
        'Litosfer',
        'Kriyosfer · Yüksek Albedo',
        'Biyosfer · CO₂ Dengesi',
      ],
      narrationScript:
        'Dünya’daki iklim tek bir parçanın işi değildir; beş büyük doğal küre sürekli birbiriyle etkileşir. İlki atmosfer; ısıyı, nemi ve bulutları taşıyan en hareketli bileşendir. İkincisi hidrosfer; okyanuslar Güneş enerjisini depolar, akıntılarla sıcaklığı Ekvator’dan kutuplara taşır. Üçüncüsü litosfer; dağ sıralarının uzanışı ve volkanik patlamalarla uzun vadede iklimi etkiler. Dördüncüsü kriyosfer; kar ve buz yüzeyleri yüksek albedo etkisiyle Güneş ışınlarını uzaya geri yansıtarak enerji dengesini korur. Beşincisi ise biyosfer; bitkiler ve denizlerdeki fitoplanktonlar karbondioksit depolayarak gaz dengesini sağlar. Bu beş küreden biri değişirse diğerleri de etkilenir.',
    },
    {
      id: 'iklim-s03-atmosfer-katmanlari',
      order: 3,
      title: 'Atmosferin Beş Katmanı ve Sıcaklık',
      subtitle: 'Troposfer ile stratosfer neden farklı ısınır?',
      learningObjective:
        'Atmosfer katmanlarını işlevlerine ve yükseldikçe sıcaklık değişimlerine göre karşılaştırmak.',
      curriculumOutcome: 'COĞ.9.3.2.a',
      phase: 'karsilastirma',
      durationSec: 50,
      transition: 'crossfade',
      badgeLabel: 'Atmosfer Katmanları',
      accentColor: '#0369A1',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Dikey atmosfer kesiti ve sağda sıcaklık eğrisi. Alt katmanlarda troposfer ve stratosfer karşılaştırması, düşünme sorusu ve ardından mezosfer, termosfer ve ekzosfer gösterilir.',
      visualElements: [
        { id: 'atmosphere-layers', label: 'Atmosfer kesiti', role: 'hero' },
        { id: 'temp-curve', label: 'Sıcaklık eğrisi', role: 'diagram' },
        { id: 'comparison-box', label: 'Troposfer / Stratosfer karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'atmosphere-layers', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Troposfer yerden ışıma ve hava olayları.' },
        { id: 'a2', target: 'temp-curve', type: 'draw', startRatio: 0.3, endRatio: 0.65, description: 'Stratosferde ozon tabakası UV emer ve sıcaklık artar.' },
        { id: 'a3', target: 'comparison-box', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Üst katmanlar: mezosfer, termosfer, ekzosfer.' },
      ],
      onScreenTexts: [
        'Troposfer · ~%80 gaz · Su buharı',
        'Stratosfer · Ozon · UV süzer',
        'Mezosfer · Gök taşları',
        'Termosfer · İyonlaşma · Kutup ışıkları',
        'Ekzosfer · En zayıf yer çekimi',
      ],
      narrationScript:
        'Atmosfer yukarı doğru beş ana katmana ayrılır. En altta troposfer bulunur. Atmosfer gazlarının yaklaşık yüzde seksenini ve su buharının tamamına yakınını barındırdığı için tüm hava olayları burada gerçekleşir. Dikkat et: troposfer doğrudan Güneş’ten değil, yerden yansıyan ışıma ile ısınır; bu yüzden yükseldikçe sıcaklık düşer. Üstündeki stratosferde ise dikey hava hareketi yoktur. Peki burada yükseldikçe sıcaklık neden artar? Bir saniye düşün... Çünkü stratosferdeki ozon tabakası zararlı morötesi ışınları emer ve ısınır. Daha yukarıda mezosfer uzaydan gelen gök taşlarını parçalar. Termosfer gazların iyonlaşmasıyla radyo dalgalarını iletir ve kutup ışıklarına ev sahipliği yapar. En dıştaki ekzosferde ise yer çekimi artık en zayıf düzeydedir.',
    },
    {
      id: 'iklim-s04-sicaklik-astronomik',
      order: 4,
      title: 'Sıcaklık ve Astronomik Faktörler',
      subtitle: 'Güneş ışınlarının geliş açısı ve eksen eğikliği',
      learningObjective:
        'Sıcaklığın ölçümünü, enleme bağlı geliş açısını ve 23° 27′ eksen eğikliğiyle özel tarihleri açıklamak.',
      curriculumOutcome: 'COĞ.9.3.2.a',
      phase: 'kavram-ogretimi',
      durationSec: 44,
      transition: 'crossfade',
      badgeLabel: 'Sıcaklık Değişkeni',
      accentColor: '#B45309',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        '23° 27′ eksen eğikliğine sahip Dünya ve paralel Güneş ışınları; 21 Haziran, ekinoks ve 21 Aralık konumları ile sağda termometre.',
      visualElements: [
        { id: 'tilted-earth', label: 'Eğik eksenli Dünya', role: 'hero' },
        { id: 'sun-rays', label: 'Güneş ışınları', role: 'diagram' },
        { id: 'thermometer', label: 'Termometre', role: 'tool' },
      ],
      animations: [
        { id: 'a1', target: 'sun-rays', type: 'draw', startRatio: 0.15, endRatio: 0.45, description: 'Geoit şekil nedeniyle kutuplara eğik geliş.' },
        { id: 'a2', target: 'tilted-earth', type: 'transform', startRatio: 0.45, endRatio: 1, description: '21 Haziran, 21 Aralık ve ekinoks konumları.' },
      ],
      onScreenTexts: [
        'Termometre (°C)',
        '23° 27′ Eksen Eğikliği',
        '21 Haz · Yengeç Dönencesi',
        '21 Ara · Oğlak Dönencesi',
        '21 Mar / 23 Eyl · Ekvator',
      ],
      narrationScript:
        'Şimdi iklim sisteminin en belirleyici değişkenine bakalım: sıcaklık. Termometre ile derece selsiyus olarak ölçtüğümüz sıcaklık; basınçtan yağışa kadar diğer tüm değişkenleri doğrudan etkiler. Sıcaklığı belirleyen ilk neden Güneş ışınlarının geliş açısıdır. Dünya’nın geoit şekli yüzünden ışınlar Ekvator’dan kutuplara doğru daha eğik düşer ve sıcaklık genellikle azalır. Günlük dönüş gün içi sıcaklık farklarını doğururken, yirmi üç derece yirmi yedi dakikalık eksen eğikliği ve yıllık hareket mevsimleri oluşturur. Işınlar yirmi bir Haziran’da Yengeç Dönencesi’ne, yirmi bir Aralık’ta Oğlak Dönencesi’ne dik düşer; yirmi bir Mart ve yirmi üç Eylül ekinoks tarihlerinde ise Ekvator’a dik gelir.',
    },
    {
      id: 'iklim-s05-sicaklik-cografi',
      order: 5,
      title: 'Sıcaklığı Etkileyen Coğrafi Faktörler',
      subtitle: 'Bakı, yükselti, denizellik ve kentsel ısı adası',
      learningObjective:
        'Bakı etkisi, yükselti–sıcaklık ilişkisi, indirgenmiş sıcaklık, özgül ısı farkı ve kentsel ısı adasını açıklamak.',
      curriculumOutcome: 'COĞ.9.3.2.b',
      phase: 'kavram-ogretimi',
      durationSec: 54,
      transition: 'crossfade',
      badgeLabel: 'Coğrafi Faktörler',
      accentColor: '#B45309',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'İlk adımda dağ kesiti (bakı, her 200 m’de 1 °C azalma ve indirgenmiş düzlem); ikinci adımda denizel–karasal şehir karşılaştırması ve kentsel ısı adası kubbesi.',
      visualElements: [
        { id: 'mountain-aspect', label: 'Dağ ve bakı kesiti', role: 'hero' },
        { id: 'coastal-continental', label: 'Denizel ve karasal şehir', role: 'comparison' },
        { id: 'urban-heat-island', label: 'Kentsel ısı adası', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'mountain-aspect', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Bakı yamaçları ve 200 m basamakları.' },
        { id: 'a2', target: 'coastal-continental', type: 'compare', startRatio: 0.4, endRatio: 0.8, description: 'Düşünme sorusu ve özgül ısı farkı.' },
        { id: 'a3', target: 'urban-heat-island', type: 'reveal', startRatio: 0.8, endRatio: 1, description: 'Betonlaşma kaynaklı kentsel ısı adası.' },
      ],
      onScreenTexts: [
        'Bakı · KYK: Güney · GYK: Kuzey',
        'Her 200 m → -1 °C',
        'İndirgenmiş Sıcaklık',
        'Özgül Isı Farkı (Temsili örnek)',
        'Kentsel Isı Adası',
      ],
      narrationScript:
        'Aynı enlemde bile sıcaklık neden değişir? Çünkü coğrafi faktörler devreye girer. Önce bakı etkisi: Kuzey Yarım Küre’de, yani Türkiye’de dağların güney yamaçları Güneş’e dönük olduğu için daha çok ısınır; Güney Yarım Küre’de ise kuzey yamaçlar bakı etkisindedir. Yükselti arttıkça troposferde her iki yüz metrede sıcaklık yaklaşık bir derece azalır. İndirgenmiş sıcaklık haritaları çizilirken yükseltinin bu etkisi tamamen ortadan kaldırılır. Şimdi bir düşün: aynı enlemde deniz kıyısındaki bir şehir ile iç kesimdeki karasal şehirden hangisinde gece ve gündüz sıcaklık farkı daha fazladır? Kısaca tahmin et... Doğru cevap karasal şehir. Çünkü denizlerin özgül ısısı yüksektir; yavaş ısınır, yavaş soğurlar. Karalar ise çabuk ısınıp çabuk soğuduğu için fark büyür. Büyük şehirlerde beton ve asfaltın ısıyı tutması ise kırsala göre daha sıcak bir ortam, yani kentsel ısı adası oluşturur.',
    },
    {
      id: 'iklim-s06-basinc-ve-merkezler',
      order: 6,
      title: 'Hava Basıncı ve Basınç Merkezleri',
      subtitle: 'Barometre, izobar, siklon ve antisiklon',
      learningObjective:
        'Hava basıncının ölçümünü, standart değeri, yükseltiyle değişimini, termik/dinamik kuşakları ve siklon–antisiklon hareketini kavramak.',
      curriculumOutcome: 'COĞ.9.3.2.a',
      phase: 'kavram-ogretimi',
      durationSec: 56,
      transition: 'crossfade',
      badgeLabel: 'Hava Basıncı',
      accentColor: '#5B21B6',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Üç adım: barometre/1013 mb ve izobar halkaları; yükseğe çıkarken kulak tıkanması sorusu; alçak (siklon) vs yüksek basınç (antisiklon) ve 0°–30°–60°–90° kuşakları.',
      visualElements: [
        { id: 'barometer-isobar', label: 'Barometre ve izobarlar', role: 'tool' },
        { id: 'pressure-centers', label: 'Siklon ve antisiklon', role: 'comparison' },
        { id: 'pressure-belts', label: 'Basınç kuşakları', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'barometer-isobar', type: 'reveal', startRatio: 0, endRatio: 0.35, description: '1013 mb standart basınç ve izobar.' },
        { id: 'a2', target: 'pressure-centers', type: 'compare', startRatio: 0.5, endRatio: 0.85, description: 'Yükselici ve alçalıcı hava hareketleri.' },
        { id: 'a3', target: 'pressure-belts', type: 'reveal', startRatio: 0.85, endRatio: 1, description: 'Termik ve dinamik kuşaklar.' },
      ],
      onScreenTexts: [
        'Barometre · 1013 mb (hPa)',
        'İzobar = Eş Basınç',
        'Alçak Basınç (Siklon)',
        'Yüksek Basınç (Antisiklon)',
        '0° TAB · 30° DYB · 60° DAB · 90° TYB',
      ],
      narrationScript:
        'Sıcaklık değiştikçe atmosfer gazlarının ağırlığı, yani hava basıncı da değişir. Basınç barometreyle, milibar ya da hektopaskal cinsinden ölçülür. Deniz seviyesinde, on beş derece sıcaklıkta ve kırk beş derece enleminde ölçülen bin on üç milibar standart basınç sayılır; haritalarda aynı basınca sahip noktaları birleştiren eğrilere izobar denir. Günlük hayattan bir soru: yükseğe tırmanırken ya da uçakta kulaklarımız neden tıkanır? Bir saniye düşün... Yükseldikçe üzerimizdeki gazların yoğunluğu azaldığı için dış basınç düşer; iç kulakla oluşan bu fark kulak zarını gerer. Basınç merkezlerine bakarsak, alçak basınçta hava çevreden merkeze toplanır, yükselir ve bulutlu yağışlı bir ortam oluşturur. Yüksek basınçta ise hava alçalır, merkezden çevreye yayılır ve gökyüzü genellikle açıktır. Ekvator ve kutuplarda sıcaklığa bağlı termik; Dünya’nın dönüşüyle otuz ve altmış derece enlemlerinde ise dinamik basınç kuşakları oluşur.',
    },
    {
      id: 'iklim-s07-turkiye-basinc-merkezleri',
      order: 7,
      title: 'Türkiye’yi Etkileyen Basınç Merkezleri',
      subtitle: 'Kış ve yaz mevsiminde dört ana merkez',
      learningObjective:
        'İzlanda, Sibirya, Asor ve Basra basınç merkezlerinin Türkiye iklimine mevsimlik etkilerini açıklamak.',
      curriculumOutcome: 'COĞ.9.3.2.b',
      phase: 'uygulama',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: 'Türkiye Basınçları',
      accentColor: '#5B21B6',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Sadeleştirilmiş Türkiye haritasında kış görünümü (İzlanda DAB ve Sibirya TYB) ile yaz görünümü (Asor DYB ve Basra TAB) arasında temiz geçiş.',
      visualElements: [
        { id: 'turkey-pressure-map', label: 'Türkiye basınç haritası', role: 'hero' },
        { id: 'winter-centers', label: 'İzlanda ve Sibirya', role: 'effect' },
        { id: 'summer-centers', label: 'Asor ve Basra', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'winter-centers', type: 'travel', startRatio: 0.1, endRatio: 0.5, description: 'Kışın İzlanda ve Sibirya okları Türkiye’ye yönelir.' },
        { id: 'a2', target: 'summer-centers', type: 'travel', startRatio: 0.52, endRatio: 1, description: 'Yazın Asor ve Basra okları etkili olur.' },
      ],
      onScreenTexts: [
        'Kış: İzlanda (DAB) · Sibirya (TYB)',
        'Yaz: Asor (DYB) · Basra (TAB)',
      ],
      narrationScript:
        'Bu basınç merkezleri Türkiye’nin mevsimlerini doğrudan şekillendirir. Kışın kuzeybatıdan gelen İzlanda dinamik alçak basıncı ılık ve yağışlı havalar getirir. Aynı mevsimde kuzeydoğudan sokulan Sibirya termik yüksek basıncı ise dondurucu soğuk ve ayaz yaşatır. Yaz geldiğinde bu kez güneybatıdaki Asor dinamik yüksek basıncı ile güneydoğudaki Basra termik alçak basıncı öne çıkar. Asor yazın kuraklığı artırırken kışın etkili olduğunda havayı ılıtır; Basra ise yaz aylarında çöl sıcaklarını ve kuru havayı taşır.',
    },
    {
      id: 'iklim-s08-ruzgar-surekli-devirli',
      order: 8,
      title: 'Rüzgârlar: Oluşum, Sürekli ve Devirli',
      subtitle: 'Yüksek basınçtan alçak basınca yatay hava akımı',
      learningObjective:
        'Rüzgârın oluşumunu, anemometreyi, hız faktörlerini, Coriolis sapmasını, sürekli rüzgârları ve musonları açıklamak.',
      curriculumOutcome: 'COĞ.9.3.2.a',
      phase: 'kavram-ogretimi',
      durationSec: 56,
      transition: 'crossfade',
      badgeLabel: 'Rüzgâr Sistemleri',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Üç adım: YB→AB akışı, anemometre ve kâğıt yelpaze benzetmesi; Dünya üzerinde Alize, Batı ve Kutup rüzgârları; kara–okyanus kesitinde Yaz ve Kış Musonu.',
      visualElements: [
        { id: 'wind-flow-box', label: 'YB→AB ve anemometre', role: 'diagram' },
        { id: 'global-winds', label: 'Alize, Batı ve Kutup', role: 'hero' },
        { id: 'monsoon-compare', label: 'Yaz ve Kış Musonu', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'wind-flow-box', type: 'travel', startRatio: 0, endRatio: 0.4, description: 'Yüksek basınçtan alçak basınca hava hareketi.' },
        { id: 'a2', target: 'global-winds', type: 'draw', startRatio: 0.45, endRatio: 0.78, description: 'KYK sağa, GYK sola sapan sürekli rüzgârlar.' },
        { id: 'a3', target: 'monsoon-compare', type: 'compare', startRatio: 0.78, endRatio: 1, description: 'Yaz musonu yağışlı, kış musonu kuru.' },
      ],
      onScreenTexts: [
        'YB → AB · Anemometre (m/sn, km/sa)',
        'KYK: Sağa · GYK: Sola sapma',
        'Alize · Batı · Kutup',
        'Yaz Musonu: Yağışlı · Kış Musonu: Kuru',
      ],
      narrationScript:
        'Basınç farkı olduğunda doğa bunu dengelemek için havayı harekete geçirir; buna rüzgâr diyoruz. Rüzgâr daima yüksek basınçtan alçak basınca doğru eser ve anemometre ile ölçülür. Basınç farkı arttıkça hız artar; merkezler arası mesafe ve sürtünme arttıkça hız azalır. Bir kâğıt yelpazeyi salladığında oluşan hava akımı sence buna neden benzer? Bir saniye düşün... Yelpaze havayı sıkıştırıp geçici bir yüksek basınç oluşturur, hava da hemen düşük basınçlı yere akar. Dünya kendi ekseninde döndüğü için rüzgârlar Kuzey Yarım Küre’de sağa, Güney Yarım Küre’de sola sapar. Yıl boyunca aynı yönde esen sürekli rüzgârlar; otuz derece enlemlerinden Ekvator’a esen Alizeler, otuzdan altmışa esen Batı rüzgârları ve kutuplardan altmışa yönelen Kutup rüzgârlarıdır. Kara ve denizlerin mevsimlik ısınma farkından doğan musonlarda ise dikkat et: yaz musonu denizden karaya estiği için bol yağış bırakır, kış musonu karadan denize estiği için kurudur.',
    },
    {
      id: 'iklim-s09-yerel-ruzgarlar-fon',
      order: 9,
      title: 'Yerel Rüzgârlar, Fön ve Türkiye',
      subtitle: 'Meltemler, adyabatik ısınma ve yönlerin etkisi',
      learningObjective:
        'Meltemleri, fön rüzgârının basınçla sıkışarak ısınmasını ve Türkiye’de soğutan/ısıtan yerel rüzgârları ayırt etmek.',
      curriculumOutcome: 'COĞ.9.3.2.b',
      phase: 'uygulama',
      durationSec: 42,
      transition: 'crossfade',
      badgeLabel: 'Yerel Rüzgârlar',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'İlk adımda meltemler ve dağ yamacından alçalırken basınçla sıkışıp ısınan fön rüzgârı (+1 °C / 100 m); ikinci adımda Türkiye haritasında Karayel, Yıldız, Poyraz ve Samyeli, Kıble, Lodos.',
      visualElements: [
        { id: 'foehn-profile', label: 'Dağ ve fön kesiti', role: 'diagram' },
        { id: 'turkey-winds-map', label: 'Türkiye yerel rüzgâr haritası', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'foehn-profile', type: 'travel', startRatio: 0, endRatio: 0.45, description: 'Dağ yamacından inen hava sıkışarak ısınır.' },
        { id: 'a2', target: 'turkey-winds-map', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Kuzeyden soğutan ve güneyden ısıtan rüzgâr okları.' },
      ],
      onScreenTexts: [
        'Meltemler: Deniz · Kara · Dağ · Vadi',
        'Fön: Alçalırken sıkışır (+1 °C / 100 m)',
        'Soğutan: Karayel, Yıldız, Poyraz',
        'Isıtan: Samyeli, Kıble, Lodos',
      ],
      narrationScript:
        'Daha dar alanlarda günlük sıcaklık farklarıyla deniz, kara, dağ ve vadi meltemleri oluşur. Bir dağ yamacını aşarak aşağı inen hava ise alçaldıkça artan atmosfer basıncıyla sıkışır; her yüz metrede yaklaşık bir derece ısınır ve kurutucu fön rüzgârına dönüşür. Türkiye haritasına baktığımızda yön belirleyicidir: kuzeyden esen Karayel, Yıldız ve Poyraz sıcaklığı düşürür. Güneyden esen Samyeli yani Keşişleme, Kıble ve Lodos ise sıcaklığı artırır. Özellikle güneybatıdan esen Lodos ılık ve nemlidir; kış aylarında karların hızla erimesine neden olur.',
    },
    {
      id: 'iklim-s10-nem-ve-hissedilen-sicaklik',
      order: 10,
      title: 'Nem, Doyma Noktası ve Sen Olsan?',
      subtitle: 'Higrometre, plüviyometre ve hissedilen sıcaklık',
      learningObjective:
        'Nem, doyma noktası, yoğuşma/kırağılaşma süreçlerini ve yüksek nemin insan sağlığına etkilerini açıklamak.',
      curriculumOutcome: 'COĞ.9.3.2.a',
      phase: 'kavram-ogretimi',
      durationSec: 48,
      transition: 'crossfade',
      badgeLabel: 'Nem ve Yoğuşma',
      accentColor: '#0E7490',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Solda buharlaşma→doyma noktası→bulut→yağış şeması ile higrometre ve plüviyometre; sağda "Sen Olsan?" belediye önlemleri.',
      visualElements: [
        { id: 'humidity-cycle', label: 'Su buharı ve yoğuşma', role: 'diagram' },
        { id: 'humidity-tools', label: 'Higrometre ve plüviyometre', role: 'tool' },
        { id: 'sen-olsan-cards', label: 'Belediye önlemleri', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'humidity-cycle', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Buharlaşma ve doyma noktası akışı.' },
        { id: 'a2', target: 'sen-olsan-cards', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Üç halk sağlığı önlemi açılır.' },
      ],
      onScreenTexts: [
        'Higrometre (Nem)',
        'Doyma Noktası · Yoğuşma / Kırağılaşma',
        'Plüviyometre (Yağış · mm)',
        'Sen Olsan?',
      ],
      narrationScript:
        'Nem, buharlaşma ve terlemeyle atmosfere karışan su buharıdır ve higrometreyle ölçülür. Nemli hava soğuyup taşıyabileceği en yüksek sınıra, yani doyma noktasına ulaştığında su buharı yoğuşarak suya ya da kırağılaşarak buza dönüşür; sis, bulut ve yağış oluşur. Yere düşen yağış miktarını ise plüviyometre ile milimetre cinsinden ölçeriz. Yüksek nem terleme yoluyla serinlememizi zorlaştırdığı için hissedilen sıcaklığı yükseltir. Sen olsan ne yapardın? Yüksek nemli bir yaz gününde bir şehrin belediye başkanı olsan halk sağlığını nasıl korurdun? Bir saniye düşün... Parklara ücretsiz soğuk su büfeleri kurmak, yaşlılar ve kronik hastalar için klimalı dinlenme alanları açmak ve en sıcak saatlerde açık alanda ağır çalışmayı kısıtlamak etkili önlemler olur.',
    },
    {
      id: 'iklim-s11-yagis-olusum-tipleri',
      order: 11,
      title: 'Üç Yağış Oluşum Tipi',
      subtitle: 'Yükselim, yamaç ve cephesel yağışlar',
      learningObjective:
        'Konveksiyonel, orografik ve frontal yağışların oluşum mekanizmalarını ve görüldükleri alanları ayırt etmek.',
      curriculumOutcome: 'COĞ.9.3.2.b',
      phase: 'karsilastirma',
      durationSec: 44,
      transition: 'crossfade',
      badgeLabel: 'Yağış Tipleri',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Yan yana sabit netlikte üç özgün kesit şeması: Yükselim (dikey ısınma), Yamaç (dağa çarpan nemli hava), Cephesel (soğuk ve sıcak hava karşılaşması).',
      visualElements: [
        { id: 'convective', label: 'Yükselim (Konveksiyonel)', role: 'diagram' },
        { id: 'orographic', label: 'Yamaç (Orografik)', role: 'diagram' },
        { id: 'frontal', label: 'Cephesel (Frontal)', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'convective', type: 'travel', startRatio: 0.1, endRatio: 0.4, description: 'Isınan hava dikey yükselip sağanak bırakır.' },
        { id: 'a2', target: 'orographic', type: 'travel', startRatio: 0.4, endRatio: 0.7, description: 'Nemli hava dağ yamacı boyunca yükselir.' },
        { id: 'a3', target: 'frontal', type: 'travel', startRatio: 0.7, endRatio: 1, description: 'Sıcak hava soğuk havanın üzerine tırmanır.' },
      ],
      onScreenTexts: [
        '1. Yükselim (Konveksiyonel)',
        '2. Yamaç (Orografik)',
        '3. Cephesel (Frontal)',
      ],
      narrationScript:
        'Hava kütlesi üç farklı yolla yükselip soğuyarak yağış bırakır. Birincisi yükselim, yani konveksiyonel yağış: ısınan hava dikey yükselir, hızla soğur ve sağanak oluşturur. Ekvator’da yıl boyunca, iç kesimlerimizde ise ilkbahar ve yaz başında görülür. İkincisi yamaç, yani orografik yağış: denizden gelen nemli hava bir dağ yamacı boyunca yükselip soğur; ülkemizde Kuzey Anadolu Dağları ile Toroslar’da yaygındır. Üçüncüsü cephesel, yani frontal yağış: sıcak ve soğuk hava kütleleri karşılaştığında sıcak hava soğuğun üzerine tırmanır ve yağış bırakır. Yani yükselim ısınmayla, yamaç ve cephe yağışları ise yer şekli ya da hava kütlelerinin karşılaşmasıyla oluşur.',
    },
    {
      id: 'iklim-s12-turkiye-yagis-cozum',
      order: 12,
      title: 'Türkiye’de Yağış ve Bilmecenin Çözümü',
      subtitle: 'Rize, Tuz Gölü çevresi, Iğdır Ovası ve Lodos',
      learningObjective:
        'Türkiye’de en fazla ve en az yağış alan yerleri göstermek ve açılış olayını iklim değişkenleriyle açıklamak.',
      curriculumOutcome: 'COĞ.9.3.2.b',
      phase: 'uygulama',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: 'Çözüm',
      accentColor: '#047857',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Türkiye haritasında Rize/Doğu Karadeniz (en fazla yağış), Tuz Gölü çevresi ve Iğdır Ovası (en az yağış) ile güneybatıdan gelen Lodos oku.',
      visualElements: [
        { id: 'turkey-rain-map', label: 'Türkiye yağış haritası', role: 'hero' },
        { id: 'rize-rain', label: 'Rize / Doğu Karadeniz', role: 'detail' },
        { id: 'dry-basins', label: 'Tuz Gölü ve Iğdır Ovası', role: 'detail' },
      ],
      animations: [
        { id: 'a1', target: 'rize-rain', type: 'highlight', startRatio: 0.1, endRatio: 0.4, description: 'Rize kıyısında yoğun yamaç yağışı.' },
        { id: 'a2', target: 'dry-basins', type: 'highlight', startRatio: 0.4, endRatio: 0.7, description: 'Tuz Gölü çevresi ve Iğdır Ovası kurak.' },
        { id: 'a3', target: 'turkey-rain-map', type: 'travel', startRatio: 0.7, endRatio: 1, description: 'Lodos ve fön ile ılık rüzgâr çözümü.' },
      ],
      onScreenTexts: [
        'En Fazla: Rize / Doğu Karadeniz',
        'En Az: Tuz Gölü Çevresi · Iğdır Ovası',
        'Bilmece Çözüldü',
      ],
      narrationScript:
        'Şimdi videonun başındaki bilmeceye dönelim. Türkiye’de en fazla yağış, nemli rüzgârların dağlara çarptığı Rize ve Doğu Karadeniz kıyılarına düşer; işte kıyıdaki sağanak buydu. En az yağış ise etrafı dağlarla çevrili olan Tuz Gölü çevresi ile Iğdır Ovası’nda görülür; kuru kalan yerin sırrı bu. Dağ yamacından inerken sıkışıp ısınan hava ve güneybatıdan esen Lodos da aynı gün içinde kar eriten o ılık rüzgârı oluşturdu. Beş doğal küre ve iklim değişkenleri işte böyle tek bir sistem olarak birlikte çalışır.',
    },
    {
      id: 'iklim-s13-ozet-ve-kontrol',
      order: 13,
      title: 'Kısa Özet ve Kontrol Soruları',
      subtitle: 'Kendini dene, kendi cümlelerinle yorumla',
      learningObjective:
        'Konunun temel kavramlarını özetlemek ve üç hızlı kontrol sorusuyla öğrenmeyi pekiştirmek.',
      curriculumOutcome: 'COĞ.9.3.2',
      phase: 'ozet',
      durationSec: 48,
      transition: 'crossfade',
      badgeLabel: 'Özet ve Kontrol',
      accentColor: '#0369A1',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Üç adımlı sade kapanış: üç kompakt özet kartı, ardından 3 hızlı kontrol sorusu ve kapanışta Düşün ve Yorumla etkinliği.',
      visualElements: [
        { id: 'summary-cards', label: 'Kısa özet kartları', role: 'concept' },
        { id: 'quiz-cards', label: 'Üç kontrol sorusu', role: 'feedback' },
        { id: 'closing-reflection', label: 'Düşün ve Yorumla', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'summary-cards', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Özet grupları gösterilir.' },
        { id: 'a2', target: 'quiz-cards', type: 'reveal', startRatio: 0.3, endRatio: 0.85, description: 'Üç kontrol sorusu sırayla cevaplanır.' },
        { id: 'a3', target: 'closing-reflection', type: 'reveal', startRatio: 0.85, endRatio: 1, description: 'Kapanış tartışma sorusu belirir.' },
      ],
      onScreenTexts: [
        '5 Bileşen · Katmanlar · Değişkenler',
        'Stratosfer · YB → AB · Tuz Gölü ve Iğdır',
        'Düşün ve Yorumla',
      ],
      narrationScript:
        'Toparlayalım. İklim sistemi; atmosfer, hidrosfer, litosfer, kriyosfer ve biyosferin ortak çalışmasıdır. Hava olaylarının yaşandığı troposferde yükseldikçe sıcaklık düşerken stratosferde ozon nedeniyle artar. Sıcaklık; basıncı, rüzgârı, nemi ve yağışı doğrudan yönlendirir. Şimdi üç hızlı kontrol sorusu. Bir: hangi katmanda yükseldikçe sıcaklık artar? Düşün... Cevap stratosfer. İki: rüzgâr hangi yönde eser? Düşün... Yüksek basınçtan alçak basınca doğru. Üç: Türkiye’de en az yağış alan iki yer neresidir? Düşün... Tuz Gölü çevresi ve Iğdır Ovası. Son bir soru da sana: sence iklim sisteminin beş bileşeninden hangisindeki insani bozulma, gezegenimizdeki yaşamı ve iklim dengesini en hızlı tehdit eder? Düşüncelerini kendi cümlelerinle özetle.',
    },
  ],
};
