import type { PreviewLessonProject, PreviewNarrationSegment, PreviewSceneDefinition } from '../types';

const BADGE = '7. Sınıf · Matematik';
const BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';

function segs(...items: PreviewNarrationSegment[]): PreviewNarrationSegment[] {
  return items;
}

function makeScene(
  def: Omit<PreviewSceneDefinition, 'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor'> & {
    accentColor?: string;
    narrationSegments: PreviewNarrationSegment[];
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#2ED3C6',
    backgroundGradient: BG,
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const kategorikVeNicelVeriDagilimlariProject: PreviewLessonProject = {
  id: 'preview-kategorik-ve-nicel-surekli-veri-dagilimlari',
  slug: 'kategorik-ve-nicel-surekli-veri-dagilimlari',
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Matematik',
  unitLabel: 'İstatistiksel Araştırma Süreci',
  topicTitle: 'Kategorik ve Nicel (Sürekli) Veri Dağılımları',
  sourceRoute:
    'https://www.derstakip.net/7-sinif/matematik/istatistiksel-arastirma-sureci/kategorik-ve-nicel-surekli-veri-dagilimlari',
  outcomes: [
    'MAT.7.6.1 — Kategorik veya nicel (kesikli/sürekli) veri gerektiren durumlarda araştırma sorusu oluşturur, plan yapar, veri toplar, uygun araçla analiz eder, sonucu gerekçelendirir ve yeniden planlar.',
    'MAT.7.6.2 — Başkaları tarafından sunulan istatistiksel sonuç ve iddiaları veriyle değerlendirir, hata ve yanlılığı tespit eder, iddiayı kabul eder veya çürütür.',
  ],
  scenes: [
    // 1. Koç kimi seçmeli?
    makeScene({
      id: 'scene-01-koc-kimi-secmeli',
      order: 1,
      title: 'Koç kimi seçmeli?',
      subtitle: 'Ortalamanın tek başına yetmediği an',
      learningObjective: 'Merak uyandırır; ortalamanın tek başına yetmeyebileceğini sezdirir.',
      curriculumOutcome: 'MAT.7.6.1.a',
      phase: 'merak-uyandirma',
      durationSec: 20,
      transition: 'crossfade',
      visualDescription:
        'Basketbol sahası, Ada (turkuaz) ve Deniz (sarı) formaları, maç sonuçları sütunları ve iki tarafta Ortalama 12 gösteren skor tabelası.',
      visualElements: [
        { id: 'court', label: 'Basketbol sahası ve pota', role: 'background' },
        { id: 'jerseys', label: 'Ada ve Deniz formaları', role: 'hero' },
        { id: 'scoreboard', label: 'Skor tabelası', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'jerseys', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Maç sonuçları sütun sütun belirir.' },
        { id: 'a2', target: 'scoreboard', type: 'highlight', startRatio: 0.35, endRatio: 0.65, description: 'Tabelada iki tarafta da Ortalama 12 yanar.' },
        { id: 'a3', target: 'scoreboard', type: 'compare', startRatio: 0.65, endRatio: 1, description: 'Seçim oku ikisi arasında kararsız kalır ve 4 sn beklenir.' },
      ],
      onScreenTexts: ['Kimi seçerdin?', 'Ortalama 12'],
      narrationSegments: segs(
        { text: 'Son maç, son şans. Koç tek bir oyuncu seçecek.' },
        { text: 'Tabelaya bak: İkisinin ortalaması da on iki!' },
        { text: 'Peki gerçekten aynı mı oynuyorlar? Tahminini yap.', pauseAfterSec: 4 }
      ),
    }),

    // 2. Başlık
    makeScene({
      id: 'scene-02-baslik',
      order: 2,
      title: 'Verinin Anlattıkları',
      subtitle: 'Kategorik ve Sürekli Veri Dağılımları',
      learningObjective: 'Konunun ana odağını ve veri dağılımlarını okumayı tanıtır.',
      curriculumOutcome: 'MAT.7.6.1',
      phase: 'giris',
      durationSec: 8,
      transition: 'zoom-through',
      visualDescription: 'Dağınık noktalar düzenli bir dağılım eğrisine dizilir.',
      visualElements: [
        { id: 'dots', label: 'Veri noktaları', role: 'visualization' },
        { id: 'title', label: 'Ders başlığı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'dots', type: 'transform', startRatio: 0, endRatio: 0.6, description: 'Noktalar dağılım şekline dizilir.' },
        { id: 'a2', target: 'title', type: 'reveal', startRatio: 0.2, endRatio: 1, description: 'Başlık netleşir.' },
      ],
      onScreenTexts: ['Verinin Anlattıkları', 'Kategorik ve Sürekli Veri Dağılımları'],
      narrationSegments: segs(
        { text: 'Bu sorunun cevabı verilerin içinde saklı. Onları okumayı öğrenelim.' }
      ),
    }),

    // 3. Sayı mı, özellik mi?
    makeScene({
      id: 'scene-03-sayi-mi-ozellik-mi',
      order: 3,
      title: 'Sayı mı, özellik mi?',
      subtitle: 'Kategorik ve nicel veri ayrımı',
      learningObjective: 'Kategorik ve nicel veriyi ayırt ettirir; forma numarasının kategorik olduğunu gösterir.',
      curriculumOutcome: 'MAT.7.6.1.a',
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription: 'Kategorik ve Nicel iki büyük sepet; üzerine tek tek gelen veri kartları.',
      visualElements: [
        { id: 'bins', label: 'Kategorik ve Nicel sepetleri', role: 'concept' },
        { id: 'card', label: 'Aktif veri kartı', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'card', type: 'slide-in', startRatio: 0, endRatio: 0.35, description: 'Kan grubu, sevilen ders, cinsiyet kategorik sepete.' },
        { id: 'a2', target: 'card', type: 'slide-in', startRatio: 0.35, endRatio: 0.65, description: 'Boy ve süre nicel sepete.' },
        { id: 'a3', target: 'card', type: 'compare', startRatio: 0.65, endRatio: 1, description: 'Forma no 23 nicelden sekip kategoriğe geçer.' },
      ],
      onScreenTexts: ['Kategorik: özellik', 'Nicel: sayısal büyüklük'],
      narrationSegments: segs(
        { text: 'Kan grubu ya da sevilen ders bir özelliği belirtir. Bunlar kategorik veridir.' },
        { text: 'Boy ve süre gibi sayılıp ölçülebilen büyüklükler nicel veridir.' },
        { text: 'Dikkat! Forma numarası sayıdır ama bir miktar göstermez. O da kategoriktir.' }
      ),
    }),

    // 4. Arada kaç değer var?
    makeScene({
      id: 'scene-04-arada-kac-deger-var',
      order: 4,
      title: 'Arada kaç değer var?',
      subtitle: 'Kesikli ve sürekli veri ayrımı',
      learningObjective: 'Kesikli ve sürekli nicel veri farkını görselleştirir.',
      curriculumOutcome: 'MAT.7.6.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 27,
      transition: 'crossfade',
      visualDescription: 'Önce ayrık kardeş sayısı basamakları, ardından iki kademeli yakınlaşmalı bitki boyu cetveli.',
      visualElements: [
        { id: 'steps', label: 'Ayrık basamaklar', role: 'diagram' },
        { id: 'ruler', label: 'Yakınlaşmalı sayı doğrusu', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'steps', type: 'move', startRatio: 0, endRatio: 0.25, description: 'Figür 1den 2ye zıplar.' },
        { id: 'a2', target: 'ruler', type: 'camera-zoom', startRatio: 0.25, endRatio: 0.72, description: '12–13 ve 12,4–12,5 arasına yakınlaşma.' },
        { id: 'a3', target: 'ruler', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Ayakkabı numarası 38,5 örneği belirir.' },
      ],
      onScreenTexts: ['Kesikli: ayrık değerler', 'Sürekli: aradaki her değer mümkün'],
      narrationSegments: segs(
        { text: 'Kardeş sayın bir ya da iki olabilir, bir buçuk olamaz. Bu kesikli veridir.' },
        { text: 'Boy ise on iki ile on üç santimetre arasında herhangi bir değer alabilir.' },
        { text: 'Yakınlaştıkça yeni ara değerler çıkar. Bu sürekli veridir.' },
        { text: 'Kesikli veri her zaman tam sayı değildir. Ayakkabı numarası otuz sekiz buçuk olabilir.' }
      ),
    }),

    // 5. Sıra sende: Kesikli mi, sürekli mi?
    makeScene({
      id: 'scene-05-sira-sende-kesikli-surekli',
      order: 5,
      title: 'Sıra sende: Kesikli mi, sürekli mi?',
      subtitle: 'Hızlı uygulama',
      learningObjective: 'Kesikli ve sürekli veri ayrımını günlük örneklerle uygulatır.',
      curriculumOutcome: 'MAT.7.6.1.a',
      phase: 'uygulama',
      durationSec: 27,
      transition: 'slide-left',
      visualDescription: 'Adım 1: öğrenci sayma ve fidan uzaması. Adım 2: kitap rafı ve terazi.',
      visualElements: [
        { id: 'pair1', label: 'Öğrenci sayısı ve fidan', role: 'example' },
        { id: 'pair2', label: 'Kitap sayısı ve kütle', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'pair1', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Öğrenciler sayılır, fidan uzar.' },
        { id: 'a2', target: 'pair1', type: 'highlight', startRatio: 0.35, endRatio: 0.5, description: 'Etiketler yapışır.' },
        { id: 'a3', target: 'pair2', type: 'reveal', startRatio: 0.5, endRatio: 0.85, description: 'Kitaplar dizilir, kitap teraziye iner.' },
        { id: 'a4', target: 'pair2', type: 'highlight', startRatio: 0.85, endRatio: 1, description: 'Etiketler yapışır.' },
      ],
      onScreenTexts: ['Kesikli mi, sürekli mi?'],
      narrationSegments: segs(
        { text: 'Sınıftaki öğrenci sayısı ile fidanın haftalık uzaması. Hangisi hangi tür?', pauseAfterSec: 4 },
        { text: 'Öğrenciler sayılır: kesikli. Fidanın uzaması ölçülür: sürekli.' },
        { text: 'Peki kütüphanedeki kitap sayısı ile bir kitabın gram olarak kütlesi?', pauseAfterSec: 4 },
        { text: 'Kitap sayısı kesikli, kitabın kütlesi sürekli nicel veridir.' }
      ),
    }),

    // 6. Hangi soru araştırılır?
    makeScene({
      id: 'scene-06-hangi-soru-arastirilir',
      order: 6,
      title: 'Hangi soru araştırılır?',
      subtitle: 'Değişebilirlik ve araştırma sorusu',
      learningObjective: 'Araştırma gerektiren durumu ve iyi araştırma sorusunu fark ettirir.',
      curriculumOutcome: 'MAT.7.6.1.a, MAT.7.6.1.b',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'crossfade',
      visualDescription: 'Sabah okul kapısı, farklı hızlarda öğrenciler ve soru balonları.',
      visualElements: [
        { id: 'gate', label: 'Okul kapısı', role: 'background' },
        { id: 'single-q', label: 'Tek cevaplı soru', role: 'example' },
        { id: 'research-q', label: 'Araştırma sorusu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'gate', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Öğrenciler okul kapısına gelir.' },
        { id: 'a2', target: 'single-q', type: 'reveal', startRatio: 0.25, endRatio: 0.45, description: 'Tek nokta belirir.' },
        { id: 'a3', target: 'research-q', type: 'reveal', startRatio: 0.45, endRatio: 0.78, description: 'Değişen noktalar yayılır.' },
        { id: 'a4', target: 'research-q', type: 'compare', startRatio: 0.78, endRatio: 1, description: 'Yürüyen ve servis karşılaştırması eklenir.' },
      ],
      onScreenTexts: ['Tek cevap', 'Değişen cevaplar'],
      narrationSegments: segs(
        { text: 'Kimi erken geliyor, kimi koşarak. Burada araştırılacak bir şey var.' },
        { text: 'Kendi süreni sormanın tek cevabı olur.' },
        { text: 'Yedinci sınıfların süreleri nasıl değişiyor? İşte bu, değişebilirliği inceleyen bir araştırma sorusudur.' },
        { text: 'Yürüyenlerle servistekileri karşılaştırmayı da sorabiliriz.' }
      ),
    }),

    // 7. Araştırmanın dört durağı
    makeScene({
      id: 'scene-07-arastirmanin-dort-duragi',
      order: 7,
      title: 'Araştırmanın dört durağı',
      subtitle: 'Süreç ve planlama',
      learningObjective: 'İstatistiksel araştırma sürecini ve planlamayı öğretir.',
      curriculumOutcome: 'MAT.7.6.1.c',
      phase: 'sistem-mantigi',
      durationSec: 20,
      transition: 'crossfade',
      visualDescription: 'Döngü biçiminde dört durak: büyüteç, not defteri, grafik, karar oku.',
      visualElements: [
        { id: 'cycle', label: 'Araştırma döngüsü', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'cycle', type: 'highlight', startRatio: 0, endRatio: 0.25, description: 'Soru durağı.' },
        { id: 'a2', target: 'cycle', type: 'highlight', startRatio: 0.25, endRatio: 0.5, description: 'Veri toplama durağı.' },
        { id: 'a3', target: 'cycle', type: 'highlight', startRatio: 0.5, endRatio: 0.75, description: 'Analiz durağı.' },
        { id: 'a4', target: 'cycle', type: 'highlight', startRatio: 0.75, endRatio: 1, description: 'Yorum ve karar durağı.' },
      ],
      onScreenTexts: ['Soru → Veri toplama → Analiz → Yorum ve karar'],
      narrationSegments: segs(
        { text: 'Önce araştırma sorusunu belirleriz.' },
        { text: 'Sonra veriyi toplar ve analize hazırlarız.' },
        { text: 'Ardından analiz ederiz.' },
        { text: 'Son olarak yorumlayıp karar veririz. Başlamadan önce de kimden, nasıl veri toplayacağımızı planlarız.' }
      ),
    }),

    // 8. Herkese soramazsak?
    makeScene({
      id: 'scene-08-herkese-soramazsak',
      order: 8,
      title: 'Herkese soramazsak?',
      subtitle: 'Evren ve örneklem',
      learningObjective: 'Evren, örneklem ve yansız seçim ilişkisini kurar.',
      curriculumOutcome: 'MAT.7.6.1.c',
      phase: 'kavram-ogretimi',
      durationSec: 15,
      transition: 'zoom-through',
      visualDescription: 'Kuş bakışı kurgu şehir, okullar, öğrenci noktaları; büyük evren halkası ve yansız örneklem halkası.',
      visualElements: [
        { id: 'city', label: 'Kurgu şehir şeması', role: 'background' },
        { id: 'population', label: 'Evren halkası', role: 'concept' },
        { id: 'sample', label: 'Örneklem halkası', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'population', type: 'draw', startRatio: 0, endRatio: 0.45, description: 'Büyük halka tüm noktaları sarar.' },
        { id: 'a2', target: 'sample', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'Farklı okullardan rastgele noktalar küçük halkaya uçar.' },
      ],
      onScreenTexts: ['Evren: hedeflenen tüm grup', 'Örneklem: yansız seçilen temsilciler'],
      narrationSegments: segs(
        { text: 'Araştırmanın hedeflediği en geniş gruba evren denir.' },
        { text: 'Onu temsil etmek için yansız biçimde seçilen küçük grup ise örneklemdir.' }
      ),
    }),

    // 9. Tek sınıf herkesi anlatır mı?
    makeScene({
      id: 'scene-09-tek-sinif-herkesi-anlatir-mi',
      order: 9,
      title: 'Tek sınıf herkesi anlatır mı?',
      subtitle: 'Örneklem yanlılığı',
      learningObjective: 'Örneklem yanlılığını tespit ettirir ve yansız seçim önerir.',
      curriculumOutcome: 'MAT.7.6.2.b',
      phase: 'yanilgi-giderme',
      durationSec: 32,
      transition: 'crossfade',
      visualDescription: 'İl haritasını andıran kurgu şema, yalnızca 7/A üzerinde mercan uyarı; sonra farklı bölgelerden rastgele kantinler.',
      visualElements: [
        { id: 'map', label: 'Kurgu il şeması', role: 'diagram' },
        { id: 'bias', label: 'Yanlı örneklem uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'bias', type: 'camera-zoom', startRatio: 0, endRatio: 0.35, description: 'Büyüteç 7/Aya kilitlenir.' },
        { id: 'a2', target: 'bias', type: 'highlight', startRatio: 0.35, endRatio: 0.62, description: 'Mercan uyarı çerçevesi.' },
        { id: 'a3', target: 'map', type: 'reveal', startRatio: 0.62, endRatio: 1, description: 'Farklı bölgelerden kantinler aydınlanır.' },
      ],
      onScreenTexts: ['Yanlı örneklem', 'Farklı bölgeler, rastgele seçim'],
      narrationSegments: segs(
        { text: 'Bir ildeki tüm ortaokulluların su tüketimi araştırılıyor. Ama yalnızca A okulunun yedi A sınıfındaki otuz öğrenciye soruluyor. Sorun ne?', pauseAfterSec: 4 },
        { text: 'Evren ildeki tüm ortaokul öğrencileri. Tek sınıf onları temsil edemez. Bu sınıf, kendi okulunun tamamını bile iyi temsil etmeyebilir.' },
        { text: 'Sen olsan kantin fiyatlarını araştırmak için nereden veri alırdın?', pauseAfterSec: 4 },
        { text: 'İlin farklı bölgelerindeki ortaokullardan rastgele kantinler seçmek daha iyi temsil sağlar.' }
      ),
    }),

    // 10. İyi anket yönlendirmez
    makeScene({
      id: 'scene-10-iyi-anket-yonlendirmez',
      order: 10,
      title: 'İyi anket yönlendirmez',
      subtitle: 'Planlama ve soru yanlılığı',
      learningObjective: 'Plan yapmayı, uygun anket sorusunu ve soru yanlılığını öğretir.',
      curriculumOutcome: 'MAT.7.6.1.c, MAT.7.6.1.ç, MAT.7.6.2.b',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      visualDescription: 'Özgün tablet anket arayüzü ve veri tablosu.',
      visualElements: [
        { id: 'tablet', label: 'Anket tableti', role: 'hero' },
        { id: 'table', label: 'Örnek veri tablosu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'tablet', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Yönlendirici soru mercanla çizilir.' },
        { id: 'a2', target: 'tablet', type: 'transform', startRatio: 0.25, endRatio: 0.5, description: 'Açık soru yazılır.' },
        { id: 'a3', target: 'table', type: 'reveal', startRatio: 0.5, endRatio: 1, description: 'Kim/Ne zaman/Nasıl simgeleri ve yanıtlar.' },
      ],
      onScreenTexts: ['Kim?', 'Ne zaman?', 'Nasıl?'],
      narrationSegments: segs(
        { text: 'Bu soru cevabı yönlendiriyor ve aradığımız süreyi ölçmüyor.' },
        { text: 'Bu soru ise açık ve ölçülebilir.' },
        { text: 'Planımız: Yedinci sınıfların tüm şubelerinden rastgele dokuz öğrenciye, aynı sabah, dakika olarak soracağız.' },
        { text: 'Dokuz kişi hesabı kolay izlemek için seçilmiş küçük bir örnektir.' }
      ),
    }),

    // 11. Noktalar nerede toplanıyor?
    makeScene({
      id: 'scene-11-noktalar-nerede-toplaniyor',
      order: 11,
      title: 'Noktalar nerede toplanıyor?',
      subtitle: 'Nokta grafiği',
      learningObjective: 'Nokta grafiğini kurdurur ve seçme gerekçesini verir.',
      curriculumOutcome: 'MAT.7.6.1.d, MAT.7.6.1.e',
      phase: 'kavram-ogretimi',
      durationSec: 17,
      transition: 'crossfade',
      visualDescription: '10–26 arası dakika ekseni; düşen veri noktaları ve 15te biriken üç nokta.',
      visualElements: [
        { id: 'dotplot', label: 'Nokta grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'dotplot', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Noktalar eksene düşer.' },
        { id: 'a2', target: 'dotplot', type: 'highlight', startRatio: 0.4, endRatio: 1, description: 'Üç adet 15 üst üste yığılıp parlar.' },
      ],
      onScreenTexts: ['Nokta grafiği', 'Okula geliş süresi (dk)'],
      narrationSegments: segs(
        { text: 'Her öğrencinin süresi eksende bir nokta.' },
        { text: 'Aynı değerler üst üste birikiyor.' },
        { text: 'Az sayıda veride nerede toplandıklarını görmek için nokta grafiği çok kullanışlıdır.' }
      ),
    }),

    // 12. Denge noktası: Ortalama
    makeScene({
      id: 'scene-12-denge-noktasi-ortalama',
      order: 12,
      title: 'Denge noktası: Ortalama',
      subtitle: 'Aritmetik ortalama',
      learningObjective: 'Ortalamayı hem işlem hem denge noktası olarak anlatır.',
      curriculumOutcome: 'MAT.7.6.1.d, MAT.7.6.1.e',
      phase: 'kavram-ogretimi',
      durationSec: 17,
      transition: 'crossfade',
      visualDescription: 'Noktalar tahterevalli üzerinde; destek 17de dengelenir; işlem alanı.',
      visualElements: [
        { id: 'seesaw', label: 'Denge tahtası', role: 'visualization' },
        { id: 'formula', label: '153 ÷ 9 = 17 dk', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'formula', type: 'reveal', startRatio: 0, endRatio: 0.55, description: 'Toplam 153 ve bölme işlemi.' },
        { id: 'a2', target: 'seesaw', type: 'move', startRatio: 0.55, endRatio: 1, description: 'Destek 17de dengelenir.' },
      ],
      onScreenTexts: ['153 ÷ 9 = 17 dk'],
      narrationSegments: segs(
        { text: 'Tüm süreleri toplarız: yüz elli üç dakika.' },
        { text: 'Veri sayısı dokuza böleriz. Aritmetik ortalama on yedi dakikadır.' },
        { text: 'Ortalamayı dağılımın denge noktası gibi düşünebilirsin.' }
      ),
    }),

    // 13. Ortadaki ve en sık olan
    makeScene({
      id: 'scene-13-ortadaki-ve-en-sik-olan',
      order: 13,
      title: 'Ortadaki ve en sık olan',
      subtitle: 'Ortanca ve tepe değer',
      learningObjective: 'Ortanca ile tepe değeri ayırır; çift sayıda veride ortancayı öğretir.',
      curriculumOutcome: 'MAT.7.6.1.d, MAT.7.6.1.e',
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription: 'Sıralı 9 veri kartı; sonra mini dizi 4, 6, 8, 10.',
      visualElements: [
        { id: 'cards', label: 'Sıralı veri kartları', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'cards', type: 'compare', startRatio: 0, endRatio: 0.3, description: 'İki uçtan kapanarak 15 kalır.' },
        { id: 'a2', target: 'cards', type: 'highlight', startRatio: 0.3, endRatio: 0.55, description: 'Üç adet 15 yükselir.' },
        { id: 'a3', target: 'cards', type: 'transform', startRatio: 0.55, endRatio: 1, description: '4, 6, 8, 10 mini dizisi ve (6+8)÷2=7.' },
      ],
      onScreenTexts: ['Ortanca: 15', 'Tepe değer: 15', '(6 + 8) ÷ 2 = 7'],
      narrationSegments: segs(
        { text: 'Verileri sıralayınca tam ortadaki değer ortancadır: on beş.' },
        { text: 'En çok tekrar eden değer tepe değerdir: yine on beş.' },
        { text: 'Veri sayısı çiftse ortadaki iki değerin ortalamasını alırız.' },
        { text: 'Bazı veri gruplarında tepe değer olmayabilir ya da birden fazla olabilir.' }
      ),
    }),

    // 14. En uçtan en uca: Açıklık
    makeScene({
      id: 'scene-14-en-uctan-en-uca-aciklik',
      order: 14,
      title: 'En uçtan en uca: Açıklık',
      subtitle: 'Merkezî eğilim ve yayılım ayrımı',
      learningObjective: 'Açıklığı öğretir ve sporcunun 15–19 sayıları örneğini çözdürür.',
      curriculumOutcome: 'MAT.7.6.1.d, MAT.7.6.1.e',
      phase: 'uygulama',
      durationSec: 25,
      transition: 'crossfade',
      visualDescription: '15, 16, 17, 18, 19 basamakları; eşitleme ve en uçlar arası ölçüm cetveli.',
      visualElements: [
        { id: 'bars', label: 'Skor basamakları', role: 'visualization' },
        { id: 'ruler', label: 'Açıklık cetveli', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'bars', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Basamaklar belirir ve 4 sn beklenir.' },
        { id: 'a2', target: 'bars', type: 'transform', startRatio: 0.45, endRatio: 0.65, description: 'Basamaklar 17de eşitlenir.' },
        { id: 'a3', target: 'ruler', type: 'draw', startRatio: 0.65, endRatio: 1, description: '19 ve 15 arası cetvel gerilir.' },
      ],
      onScreenTexts: ['85 ÷ 5 = 17', '19 − 15 = 4'],
      narrationSegments: segs(
        { text: 'Bir sporcu son beş maçta on beş, on altı, on yedi, on sekiz ve on dokuz sayı atmış. Ortalaması ve açıklığı kaç?', pauseAfterSec: 4 },
        { text: 'Toplam seksen beş; ortalama on yedi.' },
        { text: 'En büyükten en küçüğü çıkarırız: açıklık dört.' },
        { text: 'Ortalama merkezi, açıklık yayılımı anlatır. Ama açıklık yalnızca iki uca bakar.' }
      ),
    }),

    // 15. Ortalamadan ne kadar uzak?
    makeScene({
      id: 'scene-15-ortalamadan-ne-kadar-uzak',
      order: 15,
      title: 'Ortalamadan ne kadar uzak?',
      subtitle: 'Ortalama mutlak sapma (OMS)',
      learningObjective: 'Ortalama mutlak sapmayı uzaklık ipleriyle somutlaştırır.',
      curriculumOutcome: 'MAT.7.6.1.d, MAT.7.6.1.e',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription: '17 dikey çizgisine uzanan uzaklık ipleri (7, 5, 2, 2, 2, 1, 3, 5, 9), 36lık şerit ve 9 eşit parça.',
      visualElements: [
        { id: 'strings', label: 'Uzaklık ipleri', role: 'visualization' },
        { id: 'tape', label: '36 birim şerit', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'strings', type: 'draw', startRatio: 0, endRatio: 0.35, description: 'Her noktadan 17ye ip uzanır.' },
        { id: 'a2', target: 'tape', type: 'transform', startRatio: 0.35, endRatio: 0.65, description: 'İpler uç uca 36 şeridi oluşturur.' },
        { id: 'a3', target: 'tape', type: 'compare', startRatio: 0.65, endRatio: 1, description: 'Şerit 9 eşit parçaya bölünür: 4 dk.' },
      ],
      onScreenTexts: ['Uzaklıklar toplamı: 36', '36 ÷ 9 = 4 dk'],
      narrationSegments: segs(
        { text: 'Her sürenin ortalamaya uzaklığını ölçelim. Solda da sağda da uzaklık pozitiftir.' },
        { text: 'Uzaklıkların toplamı otuz altı.' },
        { text: 'Dokuza bölünce ortalama mutlak sapma dört dakika olur.' },
        { text: 'Yani süreler ortalamadan, ortalama olarak dört dakika uzaktadır. Bu da bir yayılım ölçüsüdür.' }
      ),
    }),

    // 16. Koçun cevabı
    makeScene({
      id: 'scene-16-kocun-cevabi',
      order: 16,
      title: 'Koçun cevabı',
      subtitle: 'Eşit ortalamada yayılım ve istikrar',
      learningObjective: 'Açılış sorusunu açıklık ve ortalama mutlak sapma ile gerekçelendirir.',
      curriculumOutcome: 'MAT.7.6.1.e, MAT.7.6.2.a',
      phase: 'karar-verme',
      durationSec: 26,
      transition: 'crossfade',
      visualDescription: 'Aynı ölçekli eksende Ada ve Deniz nokta grafikleri, 12 ortalama çizgisi ve uzaklık ipleri.',
      visualElements: [
        { id: 'compare-dots', label: 'Ada ve Deniz nokta grafikleri', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'compare-dots', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Eşit ortalama çizgisi ve 4 sn bekleme.' },
        { id: 'a2', target: 'compare-dots', type: 'draw', startRatio: 0.35, endRatio: 0.7, description: 'Açıklık ve OMS değerleri belirir.' },
        { id: 'a3', target: 'compare-dots', type: 'highlight', startRatio: 0.7, endRatio: 1, description: 'İstikrar kararı vurgulanır.' },
      ],
      onScreenTexts: ['Ada: açıklık 2, OMS 0,4', 'Deniz: açıklık 12, OMS 3,6'],
      narrationSegments: segs(
        { text: 'Ortalamaları eşit iki oyuncudan hangisi daha istikrarlı? Neye bakarsın?', pauseAfterSec: 4 },
        { text: 'Açıklık Ada için iki, Deniz için on iki.' },
        { text: 'Ortalama mutlak sapma Ada’da sıfır virgül dört, Deniz’de üç virgül altı.' },
        { text: 'Ada daha istikrarlı. Koç istikrar istiyorsa Ada’yı seçmeli. Çok yüksek sayı ihtimali arıyorsa Deniz’i de düşünebilir.' }
      ),
    }),

    // 17. Ateş nasıl değişti?
    makeScene({
      id: 'scene-17-ates-nasil-degisti',
      order: 17,
      title: 'Ateş nasıl değişti?',
      subtitle: 'Çizgi grafiği ve eğilim',
      learningObjective: 'Çizgi grafiğinde eğilim okutur; ara değerlerin ölçülmemiş olduğunu vurgular.',
      curriculumOutcome: 'MAT.7.6.1.d',
      phase: 'uygulama',
      durationSec: 23,
      transition: 'crossfade',
      visualDescription: 'Termometre ve kırık eksenli (36–39 °C) saat–sıcaklık çizgi grafiği.',
      visualElements: [
        { id: 'linechart', label: 'Çizgi grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'linechart', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Ölçümler belirir ve 4 sn beklenir.' },
        { id: 'a2', target: 'linechart', type: 'draw', startRatio: 0.4, endRatio: 0.72, description: 'Noktalar düz çizgilerle birleşir.' },
        { id: 'a3', target: 'linechart', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Toplam 1,7 °C düşüş oku çıkar.' },
      ],
      onScreenTexts: ['Çizgi grafiği', '38,5 − 36,8 = 1,7 °C düşüş'],
      narrationSegments: segs(
        { text: 'Bir hastanın beş saatlik sıcaklık ölçümleri. Hangi grafik uygun, toplam değişim kaç?', pauseAfterSec: 4 },
        { text: 'Zamanla değişen sürekli veri için çizgi grafiği uygundur.' },
        { text: 'Sıcaklık toplam bir virgül yedi derece düşmüştür.' },
        { text: 'Noktaları birleştiren çizgi eğilimi gösterir; aradaki değerler ölçülmüş değildir.' }
      ),
    }),

    // 18. Doğru grafiği seç
    makeScene({
      id: 'scene-18-dogru-grafigi-sec',
      order: 18,
      title: 'Doğru grafiği seç',
      subtitle: 'Araç seçme gerekçesi',
      learningObjective: 'Verinin amacına göre çizgi, sütun ve nokta grafiği seçtirir.',
      curriculumOutcome: 'MAT.7.6.1.d',
      phase: 'arac-turleri',
      durationSec: 25,
      transition: 'slide-left',
      visualDescription: 'Her seferinde tek veri kartı ve tek grafik önizlemesi.',
      visualElements: [
        { id: 'panel', label: 'Veri kartı ve grafik önizleme', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'panel', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Sıcaklık ve altın fiyatı -> çizgi grafiği.' },
        { id: 'a2', target: 'panel', type: 'slide-in', startRatio: 0.4, endRatio: 0.72, description: 'Ulaşım türü -> sütun grafiği.' },
        { id: 'a3', target: 'panel', type: 'slide-in', startRatio: 0.72, endRatio: 1, description: 'Süre listesi -> nokta grafiği.' },
      ],
      onScreenTexts: ['Zamanla değişim: çizgi', 'Kategori sıklığı: sütun', 'Yığılma: nokta'],
      narrationSegments: segs(
        { text: 'Bir haftalık sıcaklık takibinde neden çizgi grafiği seçilir?', pauseAfterSec: 4 },
        { text: 'Çünkü zamana bağlı yükseliş ve düşüşü açıkça gösterir. Altın fiyatının günlük değişimi de böyle izlenir.' },
        { text: 'Ulaşım türlerinin sıklığını karşılaştırmak için sütun grafiği uygundur. Burada tepe değer anlamlıdır ama ortalama hesaplanmaz.' },
        { text: 'Sayısal değerlerin nerede yığıldığını görmek için nokta grafiği kullanabiliriz.' }
      ),
    }),

    // 19. Sorumuza cevap verdik mi?
    makeScene({
      id: 'scene-19-sorumuza-cevap-verdik-mi',
      order: 19,
      title: 'Sorumuza cevap verdik mi?',
      subtitle: 'Gerekçeli sonuç ve yeniden planlama',
      learningObjective: 'Sınırlılığı fark edip araştırmayı yeniden planlamayı öğretir.',
      curriculumOutcome: 'MAT.7.6.1.f, MAT.7.6.1.g',
      phase: 'degerlendirme',
      durationSec: 23,
      transition: 'crossfade',
      visualDescription: 'Geliş süresi grafiği, sonuç kartı ve takvim.',
      visualElements: [
        { id: 'result', label: 'Sonuç kartı', role: 'output' },
        { id: 'calendar', label: 'Takvim ve döngü oku', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'result', type: 'reveal', startRatio: 0, endRatio: 0.35, description: '10–26 dk, ort. 17 dk.' },
        { id: 'a2', target: 'calendar', type: 'highlight', startRatio: 0.35, endRatio: 0.65, description: 'Tek gün yanar ve 4 sn beklenir.' },
        { id: 'a3', target: 'calendar', type: 'draw', startRatio: 0.65, endRatio: 1, description: 'Farklı günler eklenir, döngü oku döner.' },
      ],
      onScreenTexts: ['Ortalama 17 dk · OMS 4 dk', 'Tek gün yeterli mi?'],
      narrationSegments: segs(
        { text: 'Örneğimizde süreler on ile yirmi altı dakika arasında, ortalama on yedi dakika.' },
        { text: 'Bu, o sabahki değişimi anlatıyor. Ama her güne genelleyebilir miyiz?', pauseAfterSec: 4 },
        { text: 'Hayır. Yağmur ya da trafik etkili olabilir. Planı değiştirip farklı günlerde ve daha geniş bir örneklemden veri toplamalıyız.' }
      ),
    }),

    // 20. Reklam doğru mu?
    makeScene({
      id: 'scene-20-reklam-dogru-mu',
      order: 20,
      title: 'Reklam doğru mu?',
      subtitle: 'İddiayı veriyle sınama',
      learningObjective: 'İstatistiksel iddiayı veriye dayanarak çürütür veya sınırlılık belirtir.',
      curriculumOutcome: 'MAT.7.6.2.a, MAT.7.6.2.c',
      phase: 'uygulamali-karsilastirma',
      durationSec: 25,
      transition: 'crossfade',
      visualDescription: 'Markasız otomobil, 5 deneme yolu (11, 10, 13, 12, 14 km) ve 13 km hedef çizgisi.',
      visualElements: [
        { id: 'trials', label: '5 deneme yolu', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'trials', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Araçlar durur, 4 sn beklenir.' },
        { id: 'a2', target: 'trials', type: 'draw', startRatio: 0.4, endRatio: 0.72, description: 'Ortalama 12 çizgisi ve hedefle farkı.' },
        { id: 'a3', target: 'trials', type: 'highlight', startRatio: 0.72, endRatio: 1, description: '13ün altındaki 3 deneme vurgulanır.' },
      ],
      onScreenTexts: ['İddia: en az 13 km', '60 ÷ 5 = 12 km'],
      narrationSegments: segs(
        { text: 'Firma, aracın bir litre benzinle en az on üç kilometre gittiğini söylüyor. Kabul mü, ret mi?', pauseAfterSec: 4 },
        { text: 'Beş denemenin toplamı altmış, ortalaması on iki kilometre.' },
        { text: 'Üç deneme de on üçün altında. Bu veriler iddiayı desteklemiyor.' },
        { text: 'Yine de beş deneme azdır; daha fazla ölçüm sonucu güçlendirir.' }
      ),
    }),

    // 21. Manşete inanma, kontrol et
    makeScene({
      id: 'scene-21-mansete-inanma-kontrol-et',
      order: 21,
      title: 'Manşete inanma, kontrol et',
      subtitle: 'Yanlı örneklem tespiti',
      learningObjective: 'Kitap fuarı örneği üzerinden örneklem yanlılığını tespit ettirir.',
      curriculumOutcome: 'MAT.7.6.2.b, MAT.7.6.2.c',
      phase: 'yanilgi-giderme',
      durationSec: 20,
      transition: 'crossfade',
      visualDescription: 'Kurgu gazete manşeti, arkasında yalnızca ziyaretçilerin aydınlandığı kitap fuarı ve Kanıt yetersiz damgası.',
      visualElements: [
        { id: 'newspaper', label: 'Kurgu gazete manşeti', role: 'source' },
        { id: 'fair', label: 'Kitap fuarı alanı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'newspaper', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Manşet gelir ve 4 sn beklenir.' },
        { id: 'a2', target: 'fair', type: 'camera-zoom', startRatio: 0.45, endRatio: 1, description: 'Fuar içi aydınlanır, damga vurulur.' },
      ],
      onScreenTexts: ['Kime soruldu?'],
      narrationSegments: segs(
        { text: 'Bu haber yalnızca bir kitap fuarındakilere sorularak yazıldıysa nasıl karşı çıkarsın?', pauseAfterSec: 4 },
        { text: 'Fuar ziyaretçileri tüm Türkiye’nin yaşlarını ve ilgilerini temsil etmez. Bu veriyle böyle bir genelleme yapılamaz.' }
      ),
    }),

    // 22. Bir gölden diğerine
    makeScene({
      id: 'scene-22-bir-golden-digerine',
      order: 22,
      title: 'Bir gölden diğerine',
      subtitle: 'Hatalı genelleme',
      learningObjective: 'Hatalı genellemeyi çürütür, verinin desteklediği yorumu kabul ettirir.',
      curriculumOutcome: 'MAT.7.6.2.b, MAT.7.6.2.c',
      phase: 'yanilgi-giderme',
      durationSec: 19,
      transition: 'slide-left',
      visualDescription: 'A gölü düşüş grafiği, B gölüne kopyalama denemesinde mercan çarpı ve A gölünde onay tiki.',
      visualElements: [
        { id: 'lakes', label: 'A ve B gölleri', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'lakes', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'A gölü grafiği ve 4 sn bekleme.' },
        { id: 'a2', target: 'lakes', type: 'move', startRatio: 0.45, endRatio: 0.72, description: 'Grafik Bden çarpı ile geri döner.' },
        { id: 'a3', target: 'lakes', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'A gölü tik ile onaylanır.' },
      ],
      onScreenTexts: ['A’nın verisi, B’yi anlatmaz'],
      narrationSegments: segs(
        { text: 'A gölünde su seviyesi düşmüş. O hâlde B gölünde de düşmüş diyebilir miyiz?', pauseAfterSec: 4 },
        { text: 'Hayır. B gölünden veri toplamadık.' },
        { text: 'A gölünde ölçülen dönem boyunca seviyenin düştüğü yorumunu ise grafik destekler.' }
      ),
    }),

    // 23. Kısa özet
    makeScene({
      id: 'scene-23-kisa-ozet',
      order: 23,
      title: 'Kısa özet',
      subtitle: 'Üç adımlı veri rehberi',
      learningObjective: 'Öğrenilen kavramları bütüncül akışta pekiştirir.',
      curriculumOutcome: 'MAT.7.6.1, MAT.7.6.2',
      phase: 'ozet',
      durationSec: 18,
      transition: 'crossfade',
      visualDescription: 'Üç adımlı büyük akış: Veriyi tanı → Adil topla → Merkez ve yayılıma bak.',
      visualElements: [
        { id: 'flow', label: 'Üç adımlı özet', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'flow', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Veriyi tanı.' },
        { id: 'a2', target: 'flow', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Adil topla.' },
        { id: 'a3', target: 'flow', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Merkez ve yayılıma bak.' },
      ],
      onScreenTexts: ['Veriyi tanı', 'Adil topla', 'Merkez ve yayılıma bak'],
      narrationSegments: segs(
        { text: 'Önce verinin kategorik mi, kesikli mi, sürekli mi olduğunu belirle.' },
        { text: 'Açık bir soru sor ve yansız örneklemden veri topla.' },
        { text: 'Grafiği amaca göre seç; merkeze ve yayılıma birlikte bakıp kararını gerekçelendir.' }
      ),
    }),

    // 24. Kendini kontrol et
    makeScene({
      id: 'scene-24-kendini-kontrol-et',
      order: 24,
      title: 'Kendini kontrol et',
      subtitle: 'Dört hızlı soru',
      learningObjective: 'Öğrenmeyi ölçer ve ortalamanın tek başına yetip yetmediğini tartıştırır.',
      curriculumOutcome: 'MAT.7.6.1, MAT.7.6.2',
      phase: 'kapanis',
      durationSec: 44,
      transition: 'crossfade',
      visualDescription: 'Her seferinde tek büyük soru kartı; 4 sn bekleme sonrası dönüp cevabı gösterir; kapanışta noktalar dağılım oluşturur.',
      visualElements: [
        { id: 'quiz-card', label: 'Soru ve cevap kartı', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Soru 1.' },
        { id: 'a2', target: 'quiz-card', type: 'transform', startRatio: 0.25, endRatio: 0.5, description: 'Soru 2.' },
        { id: 'a3', target: 'quiz-card', type: 'transform', startRatio: 0.5, endRatio: 0.75, description: 'Soru 3.' },
        { id: 'a4', target: 'quiz-card', type: 'transform', startRatio: 0.75, endRatio: 1, description: 'Soru 4 ve kapanış dağılımı.' },
      ],
      onScreenTexts: ['Kendini kontrol et'],
      narrationSegments: segs(
        { text: 'Bir karpuzun kütlesi hangi tür veridir?', pauseAfterSec: 4 },
        { text: 'Sürekli nicel veri.' },
        { text: 'Dört, altı, altı, sekiz. Ortalama ve açıklık kaç?', pauseAfterSec: 4 },
        { text: 'Ortalama altı, açıklık dört.' },
        { text: 'Okulun en sevilen sporunu bulmak için yalnızca basketbol takımına sormak uygun mu?', pauseAfterSec: 4 },
        { text: 'Hayır, bu yanlı bir örneklemdir.' },
        { text: 'Son soru sana: Bir sınıfın matematik başarısını değerlendirirken yalnızca ortalama yeterli mi?', pauseAfterSec: 4 },
        { text: 'Ortalama mutlak sapmaya da bakmak, puanların ne kadar yayıldığını gösterir ve daha kapsamlı bir karar sağlar.' }
      ),
    }),
  ],
};
