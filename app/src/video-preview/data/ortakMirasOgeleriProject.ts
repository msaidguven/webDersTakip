import type { PreviewLessonProject } from '../types';
import { SOFT_SLATE_BG } from '../scenes/ortak-miras-ogeleri/shared';

export const ortakMirasOgeleriProject: PreviewLessonProject = {
  id: 'preview-ortak-miras-ogeleri',
  slug: 'ortak-miras-ogeleri',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Sosyal Bilgiler',
  unitLabel: 'Ortak Mirasımız',
  topicTitle: 'Ortak Miras Ögeleri',
  sourceRoute:
    'https://www.derstakip.net/5-sinif/sosyal-bilgiler/ortak-mirasimiz/ortak-miras-ogeleri',
  outcomes: [
    'SB.5.3.1 — Yaşadığı ildeki ortak miras ögelerine ilişkin oluşturduğu ürünü paylaşabilme.',
    'SB.5.3.1.a — Somut ve somut olmayan kültürel miras ögelerinden hareketle ortak mirasın önemi hakkında çıkarım yapar.',
    'SB.5.3.1.b — Çıkarımlarından hareketle ortak mirasın önemini açıklayan bir ürün oluşturur.',
    'SB.5.3.1.c — Oluşturduğu ürünü paylaşır.',
  ],
  scenes: [
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Ortak Miras Ögeleri',
      subtitle: 'Zamanın İzinde – Ortak Mirasın Peşinde',
      learningObjective:
        'Dersin başlığını, üç temel öğrenme hedefini ve keşif yolculuğunun başlangıç noktasını görmek.',
      curriculumOutcome: 'SB.5.3.1',
      phase: 'giris',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: 'Ders Girişi',
      accentColor: '#1e3a5f',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Ders başlığı, üç öğrenme hedefi kartı ve keşif başlangıç şeridi.',
      visualElements: [
        { id: 'lesson-title', label: 'Ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Öğrenme hedefleri', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Başlık görünür.' },
        { id: 'a2', target: 'learning-goals', type: 'reveal', startRatio: 0.25, endRatio: 0.72, description: 'Hedefler sunulur.' },
        { id: 'a3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı vurgulanır.' },
      ],
      onScreenTexts: [
        'Ortak Miras Ögeleri',
        'Bu Derste Neler Öğreneceğiz?',
        'Zamanın İzinde – Ortak Mirasın Peşinde',
      ],
      narrationScript:
        'Bu dersimizde Ortak Miras Ögeleri konusunu keşfedeceğiz. Tarihî mekân, eser ve nesne arasındaki farkları, somut ve somut olmayan kültürel mirası, dünyadan ve ülkemizden eşsiz örnekleri ve bu mirası nasıl koruyacağımızı öğreneceğiz. Hazırsan bir zaman kapsülüyle yolculuğumuza başlayalım.',
    },
    {
      id: 'scene-01-zamanin-izleri',
      order: 1,
      title: 'Zamanın İzleri',
      subtitle: 'Bunların ortak noktası ne?',
      learningObjective:
        'Farklı tarihî ve kültürel değerlerin insanlık için ortak bir önem taşıdığını fark etmek.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'merak-uyandirma',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: 'Keşif Başlıyor',
      accentColor: '#1e3a5f',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Müze galerisi ışığında sırayla eski bir sikke, dokuma halı, büyük bir saray silueti ve ardından keşif haritası ile konu başlığı.',
      visualElements: [
        { id: 'coin', label: 'Tarihî sikke', role: 'hero' },
        { id: 'carpet', label: 'Tarihî halı', role: 'hero' },
        { id: 'palace', label: 'Saray silueti', role: 'hero' },
        { id: 'discovery-map', label: 'Keşif haritası', role: 'overlay' },
      ],
      animations: [
        { id: 'a1', target: 'coin', type: 'camera-pan', startRatio: 0, endRatio: 0.25, description: 'Kamera sikke ve halıdan geçer.' },
        { id: 'a2', target: 'palace', type: 'reveal', startRatio: 0.25, endRatio: 0.55, description: 'Saray silueti belirir ve soru açılır.' },
        { id: 'a3', target: 'discovery-map', type: 'camera-zoom', startRatio: 0.65, endRatio: 1, description: 'Keşif haritası ve konu başlığı açılır.' },
      ],
      onScreenTexts: ['Bunların ortak noktası ne?', 'Ortak Miras Ögeleri'],
      narrationScript:
        'Bir saray, yüzlerce yıllık bir halı ve büyükannenizin size öğrettiği bir gelenek... Bunlar birbirinden çok farklı görünüyor, değil mi? Peki, hepsinin insanlık için ortak bir değeri olabileceğini hiç düşündünüz mü? Biraz düşünelim... İşte bütün bu değerler bizi tek bir kavramda buluşturuyor: Ortak Miras Ögeleri.',
      narrationSegments: [
        {
          text: 'Bir saray, yüzlerce yıllık bir halı ve büyükannenizin size öğrettiği bir gelenek... Bunlar birbirinden çok farklı görünüyor, değil mi?',
          pauseAfterSec: 0.5,
        },
        {
          text: 'Peki, hepsinin insanlık için ortak bir değeri olabileceğini hiç düşündünüz mü?',
          pauseAfterSec: 2.2,
        },
        {
          text: 'İşte bütün bu değerler bizi tek bir kavramda buluşturuyor: Ortak Miras Ögeleri.',
        },
      ],
    },
    {
      id: 'scene-02-gecmisten-kalan-degerler',
      order: 2,
      title: 'Geçmişten Kalan Değerler',
      subtitle: 'Tarihî varlık nedir?',
      learningObjective:
        'İnsanların geçmişten günümüze bıraktığı maddi ve manevi değerlerin tarihî varlık oluşturduğunu anlamak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: 'Tarihî Varlık',
      accentColor: '#b45309',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Soldan sağa akan zaman şeridinde eski bir yerleşimin günümüzdeki arkeolojik kalıntılara dönüşmesi.',
      visualElements: [
        { id: 'ancient-settlement', label: 'Antik yerleşim', role: 'hero' },
        { id: 'time-bridge', label: 'Zaman köprüsü', role: 'process' },
        { id: 'modern-remains', label: 'Günümüz kalıntıları', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'ancient-settlement', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Eski yerleşim canlanır.' },
        { id: 'a2', target: 'time-bridge', type: 'draw', startRatio: 0.35, endRatio: 0.7, description: 'Zaman çizgisi bugüne ilerler.' },
        { id: 'a3', target: 'modern-remains', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Tarihî izler günümüzde görünür.' },
      ],
      onScreenTexts: ['Geçmişte Yaşayan İnsanlar', 'Zaman', 'Tarihî Varlıklar'],
      narrationScript:
        'Yüzyıllar önce yaşamış insanlar evler kurdu, yollar yaptı, eşyalar üretti ve gelenekler oluşturdu. Zaman geçti ama bu çalışmaların izleri silinmedi. Geçmişten günümüze ulaşan ve insanlığın ortak hafızasını taşıyan bütün bu değerlere tarihî varlık diyoruz. Onlar bize geçmişteki yaşamı anlatan birer pencere gibidir.',
    },
    {
      id: 'scene-03-uc-farkli-tarihi-varlik',
      order: 3,
      title: 'Üç Farklı Tarihî Varlık',
      subtitle: 'Mekân, eser ve nesne ayrımı',
      learningObjective:
        'Tarihî mekân, tarihî eser ve tarihî nesne kavramlarını örnekleriyle ayırt etmek.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'kavram-ayrimi',
      durationSec: 42,
      transition: 'slide-left',
      badgeLabel: 'Sınıflandırma',
      accentColor: '#1e3a5f',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Sırayla ekranda belirginleşen üç özgün görsel sahne: Çatalhöyük yerleşimi, Topkapı Sarayı ve müze vitrininde Selçuklu parası ile diğer örnek listeleri.',
      visualElements: [
        { id: 'mekan', label: 'Tarihî mekân', role: 'hero' },
        { id: 'eser', label: 'Tarihî eser', role: 'hero' },
        { id: 'nesne', label: 'Tarihî nesne', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'mekan', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'Tarihî mekân örnekleri öne çıkar.' },
        { id: 'a2', target: 'eser', type: 'reveal', startRatio: 0.34, endRatio: 0.67, description: 'Tarihî eser örnekleri öne çıkar.' },
        { id: 'a3', target: 'nesne', type: 'reveal', startRatio: 0.67, endRatio: 1, description: 'Tarihî nesne örnekleri öne çıkar.' },
      ],
      onScreenTexts: [
        'Tarihî Mekân: Çatalhöyük, Tarihî Yarımada, Çanakkale Şehitliği',
        'Tarihî Eser: Topkapı Sarayı, Süleymaniye Camii, Efes',
        'Tarihî Nesne: Selçuklu paraları, Pazırık Halısı, Kaşıkçı Elması',
      ],
      narrationScript:
        'Tarihî varlıkları üç grupta inceleriz. İlki tarihî mekân. Bunlar yalnızca tek bir bina değil, insanların geçmişte yaşadığı ve iz bıraktığı alanlardır. Tarihî Yarımada, Çatalhöyük ve Çanakkale Şehitliği buna örnektir. İkincisi tarihî eser. İnsanların inşa ettiği yapılardır: Topkapı Sarayı, Süleymaniye Camii, İshak Paşa Sarayı, Sümela Manastırı ve Efes Antik Kenti gibi. Üçüncüsü ise tarihî nesne. Kaşıkçı Elması, Pazırık Halısı, Selçuklu paraları ve müzelerde sergilenen tarihî takılar birer tarihî nesnedir.',
    },
    {
      id: 'scene-04-eser-mi-nesne-mi',
      order: 4,
      title: 'Eser mi, Nesne mi?',
      subtitle: 'Taşınabilirlik karşılaştırması',
      learningObjective:
        'Tarihî eser ile tarihî nesne arasındaki farkı taşınabilirlik ölçütüyle açıklamak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'uygulamali-karsilastirma',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: 'Dikkat',
      accentColor: '#d97706',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Sol tarafta yerinde sabit duran Topkapı Sarayı, sağ tarafta müze vitrinine doğru hareket edebilen Selçuklu sikkesi ve düşünme sorusu.',
      visualElements: [
        { id: 'saray', label: 'Topkapı Sarayı', role: 'comparison' },
        { id: 'sikke', label: 'Selçuklu parası', role: 'comparison' },
        { id: 'soru', label: 'Taşınabilirlik sorusu', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'saray', type: 'compare', startRatio: 0, endRatio: 0.4, description: 'Saray sabit kalır.' },
        { id: 'a2', target: 'sikke', type: 'move', startRatio: 0.35, endRatio: 0.7, description: 'Sikke vitrine taşınır.' },
        { id: 'a3', target: 'soru', type: 'reveal', startRatio: 0.68, endRatio: 1, description: 'Cevap ve kural belirir.' },
      ],
      onScreenTexts: [
        'Bir sarayı başka bir müzeye taşıyabilir miyiz?',
        'Tarihî eser: Taşınamaz yapı',
        'Tarihî nesne: Taşınabilir eşya',
      ],
      narrationScript:
        'Unutmayın! İnsanlar tarafından inşa edilen tarihî yapılar tarihî eser, geçmişten kalan ve taşınabilen eşyalar ise tarihî nesne olarak adlandırılır. Bir sarayı başka bir müzeye taşıyabilir miyiz? Peki eski bir parayı? Düşünelim... Elbette Topkapı Sarayı gibi büyük bir yapıyı taşıyamayız; o bir tarihî eserdir. Ancak Selçuklu parasını koruma altında bir müzeye taşıyabiliriz; o da bir tarihî nesnedir.',
      narrationSegments: [
        {
          text: 'Unutmayın! İnsanlar tarafından inşa edilen tarihî yapılar tarihî eser, geçmişten kalan ve taşınabilen eşyalar ise tarihî nesne olarak adlandırılır.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Bir sarayı başka bir müzeye taşıyabilir miyiz? Peki eski bir parayı?',
          pauseAfterSec: 2.5,
        },
        {
          text: 'Elbette Topkapı Sarayı gibi büyük bir yapıyı taşıyamayız; o bir tarihî eserdir. Ancak Selçuklu parasını koruma altında bir müzeye taşıyabiliriz; o da bir tarihî nesnedir.',
        },
      ],
    },
    {
      id: 'scene-05-unesco-ile-tanisalim',
      order: 5,
      title: 'UNESCO ile Tanışalım',
      subtitle: 'Birleşmiş Milletler Eğitim, Bilim ve Kültür Kuruluşu',
      learningObjective:
        'UNESCO’nun görevini, Dünya Mirası Listesi’ni ve Türkiye’nin kurucu üyeliğini öğrenmek.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: 'UNESCO',
      accentColor: '#0284c7',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Dünya haritası üzerinde evrensel değer taşıyan noktalar, markasız uluslararası koruma merkezi simgesi ve Türkiye’nin 16 Kasım 1945 kurucu üyelik vurgusu.',
      visualElements: [
        { id: 'world-map', label: 'Dünya haritası', role: 'hero' },
        { id: 'unesco-pillars', label: 'Eğitim, Bilim ve Kültür', role: 'concept' },
        { id: 'turkey-badge', label: 'Kurucu üye Türkiye', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'world-map', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Dünya haritasındaki miras alanları belirir.' },
        { id: 'a2', target: 'unesco-pillars', type: 'highlight', startRatio: 0.35, endRatio: 0.7, description: 'Eğitim, Bilim ve Kültür sütunları gösterilir.' },
        { id: 'a3', target: 'turkey-badge', type: 'reveal', startRatio: 0.7, endRatio: 1, description: '16 Kasım 1945 ve güncel Türkiye sayıları vurgulanır.' },
      ],
      onScreenTexts: [
        'UNESCO: Eğitim, Bilim ve Kültür Kuruluşu',
        'Türkiye kurucu üye: 16 Kasım 1945',
        '22 Dünya Mirası alanı • 36 Somut Olmayan Miras ögesi',
      ],
      narrationScript:
        'Bu eşsiz değerlerin yalnızca bir ülkeye değil, tüm insanlığa ait olduğunu savunan uluslararası kuruluş UNESCO’dur. UNESCO, Birleşmiş Milletler bünyesindeki eğitim, bilim ve kültür kuruluşudur. Evrensel değer taşıyan alanları Dünya Mirası Listesi’nde, yaşayan gelenekleri ise Somut Olmayan Kültürel Miras listelerinde tanıtır. Ancak UNESCO bütün eserleri tek başına onarmaz; ülkeleri koruma konusunda destekler. Türkiye, Kuruluş Anayasası 16 Kasım 1945’te imzalanan UNESCO’nun kurucu üyelerindendir. Bugün ülkemizin 22 Dünya Mirası alanı ve Aralık 2026 itibarıyla 36 somut olmayan kültürel miras ögesi bu listelerdedir.',
    },
    {
      id: 'scene-06-somut-ve-somut-olmayan',
      order: 6,
      title: 'Somut ve Somut Olmayan Miras',
      subtitle: 'Görülebilen yapılar ve yaşayan gelenekler',
      learningObjective:
        'Somut kültürel miras ile somut olmayan kültürel miras arasındaki farkı açıklamak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'kavram-ayrimi',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: 'Miras Türleri',
      accentColor: '#7c3aed',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'İkiye ayrılmış net karşılaştırma: solda fiziksel yapılar ve anıtlar, sağda misafire çay ikram edilen ev ortamı ve halk oyunu.',
      visualElements: [
        { id: 'tangible', label: 'Somut miras', role: 'comparison' },
        { id: 'intangible', label: 'Somut olmayan miras', role: 'comparison' },
        { id: 'tea-metaphor', label: 'Çay ikramı sahnesi', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'tangible', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Somut miras örnekleri öne çıkar.' },
        { id: 'a2', target: 'intangible', type: 'reveal', startRatio: 0.3, endRatio: 0.65, description: 'Çay ikramı ve gelenek canlanır.' },
        { id: 'a3', target: 'tea-metaphor', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Düşünme sorusu cevaplanır.' },
      ],
      onScreenTexts: [
        'Somut Kültürel Miras',
        'Somut Olmayan Kültürel Miras',
        'Bir halk oyunu elle tutulabilir mi?',
      ],
      narrationScript:
        'Kültürel miras iki ana gruba ayrılır. Solda somut kültürel miras var: tarihî yapılar, anıtlar ve arkeolojik alanlar gibi dokunabileceğimiz fiziksel varlıklar. Sağda ise somut olmayan kültürel miras yer alır: gelenekler, halk oyunları, yemek kültürü ve el sanatları. Örneğin misafire çay ikramında bardak fiziksel bir nesnedir; ama asıl miras misafirperverlik geleneğidir. Peki bir halk oyunu elle tutulabilir mi? Hayır! Ama kuşaktan kuşağa aktarıldığı ve toplumu bir araya getirdiği için çok değerli bir kültürel mirastır.',
      narrationSegments: [
        {
          text: 'Kültürel miras iki ana gruba ayrılır. Solda somut kültürel miras var: tarihî yapılar, anıtlar ve arkeolojik alanlar gibi dokunabileceğimiz fiziksel varlıklar. Sağda ise somut olmayan kültürel miras yer alır: gelenekler, halk oyunları, yemek kültürü ve el sanatları. Örneğin misafire çay ikramında bardak fiziksel bir nesnedir; ama asıl miras misafirperverlik geleneğidir.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Peki bir halk oyunu elle tutulabilir mi?',
          pauseAfterSec: 2.0,
        },
        {
          text: 'Hayır! Ama kuşaktan kuşağa aktarıldığı ve toplumu bir araya getirdiği için çok değerli bir kültürel mirastır.',
        },
      ],
    },
    {
      id: 'scene-07-dunyanin-ortak-mirasi',
      order: 7,
      title: 'Dünyanın Ortak Mirası',
      subtitle: 'Dört kıta, dört farklı hikâye',
      learningObjective:
        'Mostar Köprüsü, Ceviche, Dabkeh ve Hiroşima Barış Anıtı üzerinden kültürel çeşitliliği tanımak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-anlatimi',
      durationSec: 46,
      transition: 'zoom-through',
      badgeLabel: 'Dünya Örnekleri',
      accentColor: '#0284c7',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Dünya haritasından dört odak sahneye akıcı geçiş: taş kemerli Mostar Köprüsü, Peru’dan Ceviche mutfağı, Filistin’den el ele Dabkeh halk oyunu ve Hiroşima Barış Anıtı.',
      visualElements: [
        { id: 'mostar', label: 'Mostar Köprüsü', role: 'example' },
        { id: 'ceviche', label: 'Ceviche – Peru', role: 'example' },
        { id: 'dabkeh', label: 'Dabkeh – Filistin', role: 'example' },
        { id: 'hiroshima', label: 'Hiroşima Barış Anıtı', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'mostar', type: 'camera-pan', startRatio: 0, endRatio: 0.25, description: 'Mostar Köprüsü gösterilir.' },
        { id: 'a2', target: 'ceviche', type: 'transform', startRatio: 0.25, endRatio: 0.5, description: 'Ceviche hazırlanışı canlanır.' },
        { id: 'a3', target: 'dabkeh', type: 'move', startRatio: 0.5, endRatio: 0.75, description: 'Dabkeh dansçıları ritmik hareket eder.' },
        { id: 'a4', target: 'hiroshima', type: 'reveal', startRatio: 0.75, endRatio: 1, description: 'Hiroşima Barış Anıtı saygıyla sunulur.' },
      ],
      onScreenTexts: [
        'Mostar Köprüsü • Bosna Hersek',
        'Ceviche • Peru',
        'Dabkeh • Filistin',
        'Hiroşima Barış Anıtı • Japonya',
      ],
      narrationScript:
        'Dünyanın dört bir yanında ortak miras örnekleri vardır. Bosna Hersek’teki Mostar Köprüsü, taş kemeriyle nehrin iki yakasını birleştirir ve kültürler arası barışın simgesidir. Peru’da hazırlanan Ceviche ise mutfak kültürünü yaşatan somut olmayan bir mirastır. Filistin’deki Dabkeh halk oyununda insanlar el ele verip ritim tutar; bu oyun toplumsal birlikteliği kuşaktan kuşağa taşır. Japonya’daki Hiroşima Barış Anıtı ise 6 Ağustos 1945’teki atom bombası saldırısını unutturmadan tüm dünyaya barışın değerini hatırlatır.',
    },
    {
      id: 'scene-08-turkiyenin-miras-haritasi',
      order: 8,
      title: 'Türkiye’nin Miras Haritası',
      subtitle: 'Beş şehir, beş eşsiz değer',
      learningObjective:
        'Türkiye’deki başlıca ortak miras örneklerini harita üzerindeki konumlarıyla eşleştirmek.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-anlatimi',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: 'Türkiye Haritası',
      accentColor: '#b45309',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Coğrafi olarak doğru Türkiye haritası üzerinde Adıyaman, Nevşehir, Denizli, Antalya ve Karabük duraklarının sırayla parlaması ve rota çizgisiyle bağlanması.',
      visualElements: [
        { id: 'turkey-map', label: 'Türkiye haritası', role: 'hero' },
        { id: 'route-pins', label: 'Beş şehir durağı', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'turkey-map', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Harita açılır.' },
        { id: 'a2', target: 'route-pins', type: 'draw', startRatio: 0.25, endRatio: 1, description: 'Şehir durakları sırayla işaretlenir.' },
      ],
      onScreenTexts: [
        'Adıyaman • Nemrut Dağı',
        'Nevşehir • Kapadokya',
        'Denizli • Pamukkale',
        'Antalya • Karain Mağarası',
        'Karabük • Safranbolu Evleri',
      ],
      narrationScript:
        'Şimdi kendi ülkemize dönelim ve harita üzerinde beş özel durağa uğrayalım. Doğuda Adıyaman’da Nemrut Dağı, İç Anadolu’da Nevşehir’de Kapadokya, batıda Denizli’de Pamukkale, güneyde Antalya’da Karain Mağarası ve Karadeniz’in iç kesiminde Karabük’te Safranbolu Evleri. Her biri farklı bir dönemin ve kültürün izini taşır.',
    },
    {
      id: 'scene-09-nemrut-dagi',
      order: 9,
      title: 'Nemrut Dağı',
      subtitle: 'Adıyaman • Kommagene Krallığı',
      learningObjective:
        'Nemrut Dağı’ndaki dev heykellerin ve tümülüsün tarihî önemini ve ölçeğini kavramak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-anlatimi',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: 'Adıyaman',
      accentColor: '#b45309',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Nemrut Dağı zirvesinde kamera aşağıdan yukarı yükselerek yaklaşık 10 metre boyundaki taş heykelleri ve arkadaki tümülüsü insan ölçeğiyle birlikte gösterir.',
      visualElements: [
        { id: 'statues', label: 'Dev taş heykeller', role: 'hero' },
        { id: 'tumulus', label: 'Tümülüs', role: 'background' },
        { id: 'scale-human', label: '10 metre ölçeği', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'statues', type: 'camera-pan', startRatio: 0, endRatio: 0.6, description: 'Kamera heykellerin yanından yükselir.' },
        { id: 'a2', target: 'scale-human', type: 'draw', startRatio: 0.55, endRatio: 1, description: '10 m boy çizgisi belirir.' },
      ],
      onScreenTexts: ['Kommagene Krallığı', 'Yaklaşık 10 metre yükseklik', 'Tümülüs ve taş heykeller'],
      narrationScript:
        'Adıyaman’daki Nemrut Dağı, binlerce yıl önce kurulan Kommagene Krallığı’ndan kalan görkemli bir mirastır. Krallık, gücünü ve inançlarını bu devasa taş heykellerle gelecek kuşaklara taşımak istemişti. Yaklaşık 10 metre yüksekliğindeki heykellerin yanında bir insanın ne kadar küçük kaldığına dikkat et! Arkadaki taş yığını tümülüs de bu alanın önemini artırır.',
    },
    {
      id: 'scene-10-kapadokya-ve-pamukkale',
      order: 10,
      title: 'Kapadokya ve Pamukkale',
      subtitle: 'Doğal ve kültürel miras birlikte',
      learningObjective:
        'Kapadokya’nın peribacaları ile yer altı şehirlerini ve Pamukkale’de traverten oluşumunu ayırt etmek.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-anlatimi',
      durationSec: 36,
      transition: 'slide-left',
      badgeLabel: 'Nevşehir & Denizli',
      accentColor: '#0284c7',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Önce Kapadokya’da peribacaları ve açılan yer altı şehri kesiti; ardından Denizli Pamukkale travertenlerinde akan su ve kalsiyum birikimi animasyonu.',
      visualElements: [
        { id: 'kapadokya', label: 'Peribacaları ve yer altı şehri', role: 'hero' },
        { id: 'pamukkale', label: 'Traverten oluşumu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'kapadokya', type: 'reveal', startRatio: 0, endRatio: 0.5, description: 'Yer altı şehri kesiti açılır.' },
        { id: 'a2', target: 'pamukkale', type: 'travel', startRatio: 0.5, endRatio: 1, description: 'Su travertenlerden aşağı akar ve kalsiyum birikir.' },
      ],
      onScreenTexts: [
        'Göreme ve Kapadokya • Nevşehir',
        'Yer altı yaşam alanları',
        'Pamukkale Travertenleri • Denizli',
        'Su ve kalsiyum birikimi',
      ],
      narrationScript:
        'Nevşehir’deki Göreme Millî Parkı ve Kapadokya hem doğal hem kültürel bir mirastır. Rüzgâr ve yağmurun şekillendirdiği peribacalarının içine insanlar evler ve yer altı şehirleri oymuş; kayaların içinde kat kat yaşam alanları kurmuştur. Denizli’deki Pamukkale Travertenleri ise eşsiz bir doğal mirastır. Sıcak kaynak sularındaki kalsiyum zamanla katman katman birikerek bu bembeyaz basamakları oluşturmuştur.',
    },
    {
      id: 'scene-11-karain-ve-safranbolu',
      order: 11,
      title: 'Karain Mağarası ve Safranbolu',
      subtitle: 'Tarih öncesi izler ve geleneksel evler',
      learningObjective:
        'Karain Mağarası’nın arkeolojik önemini ve Safranbolu Evleri’nin geleneksel mimari dokusunu kavramak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-anlatimi',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: 'Antalya & Karabük',
      accentColor: '#78716c',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Solda kazı yapılan katmanlı Karain Mağarası kesiti; sağda geleneksel ahşap çıkmalı Safranbolu evleri sokağı.',
      visualElements: [
        { id: 'karain', label: 'Karain Mağarası katmanları', role: 'hero' },
        { id: 'safranbolu', label: 'Safranbolu evleri', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'karain', type: 'scan', startRatio: 0, endRatio: 0.5, description: 'Mağara katmanlarında arkeolojik tarama.' },
        { id: 'a2', target: 'safranbolu', type: 'camera-zoom', startRatio: 0.5, endRatio: 1, description: 'Ahşap pencere ve çatı ayrıntıları öne çıkar.' },
      ],
      onScreenTexts: [
        'Karain Mağarası • Antalya (~500.000 yıl)',
        'Safranbolu Evleri • Karabük (~2.000 konut)',
      ],
      narrationScript:
        'Antalya’daki Karain Mağarası, tarih öncesi dönemlere uzanan çok eski izler barındırır. Arkeologlar mağara katmanlarında yaklaşık 500 bin yıl öncesine dayanan insan izleri ve fosiller araştırmaktadır. Karabük’teki Safranbolu ise geleneksel yaşamın mimariye nasıl yansıdığını gösterir. Yaklaşık 2.000 geleneksel ahşap konut; çıkmaları, pencereleri ve çatılarıyla geçmişin mahalle kültürünü bugün de yaşatır.',
    },
    {
      id: 'scene-12-cay-kulturu',
      order: 12,
      title: 'Yaşayan Miras: Çay Kültürü',
      subtitle: 'Türkiye ve Azerbaycan ortak geleneği',
      learningObjective:
        'Çay kültürünün misafirperverlik ve kuşaklar arası paylaşım yoluyla somut olmayan miras olduğunu anlamak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-anlatimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: 'Somut Olmayan Miras',
      accentColor: '#c2410c',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Aynı masa etrafında farklı kuşakların bulunduğu sıcak bir çay ikramı sahnesi; çaydanlıktan bardağa dökülen çay ve yükselen buhar.',
      visualElements: [
        { id: 'teapot', label: 'Çay demleme ve döküm', role: 'hero' },
        { id: 'generations', label: 'Farklı kuşaklar', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'teapot', type: 'travel', startRatio: 0, endRatio: 0.55, description: 'Çay ince belli bardağa dökülür ve buhar yükselir.' },
        { id: 'a2', target: 'generations', type: 'highlight', startRatio: 0.5, endRatio: 1, description: 'Misafirperverlik vurgulanır.' },
      ],
      onScreenTexts: ['Türkiye ve Azerbaycan', 'Misafirperverlik', 'Kuşaklar arası paylaşım'],
      narrationScript:
        'Ortak mirasımız yalnızca taş yapılar değildir. Türkiye ve Azerbaycan’da paylaşılan çay kültürü, günlük yaşamın en sıcak somut olmayan miraslarından biridir. Çayın demlenmesi, ince belli bardağa dökülmesi ve farklı kuşaklardan insanların aynı sofrada sohbet etmesi; misafirperverliği ve dostluğu canlı tutar.',
    },
    {
      id: 'scene-13-neden-korumaliyiz',
      order: 13,
      title: 'Neden Korumalıyız?',
      subtitle: 'Zamanın yıprattığı miras',
      learningObjective:
        'Zaman, doğa koşulları ve ihmal nedeniyle yıpranan mirasın neden korunması gerektiğini kavramak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: 'Koruma Bilinci',
      accentColor: '#be123c',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Soldan sağa geçişte taşları çatlamış ve ahşabı aşınmış tarihî bir yapının özenli korumayla sağlamlaşması.',
      visualElements: [
        { id: 'weathered', label: 'Yıpranan yapı', role: 'comparison' },
        { id: 'restored', label: 'Korunan yapı', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'weathered', type: 'transform', startRatio: 0, endRatio: 0.5, description: 'Çatlaklar ve aşınma belirginleşir.' },
        { id: 'a2', target: 'restored', type: 'reveal', startRatio: 0.5, endRatio: 1, description: 'Koruma ve gelecek kuşaklar vurgulanır.' },
      ],
      onScreenTexts: ['Zaman • Hava Koşulları • İhmal', 'Gelecek Kuşaklara Aktarmak'],
      narrationScript:
        'Tarihî yapılar yüzlerce yıl boyunca ayakta kalabilir. Ancak zaman, hava koşulları ve ihmaller onları yıpratabilir. Taşlar çatlar, ahşap bölümler aşınır. İşte bu nedenle ortak mirasın korunması gerekir; çünkü onu kaybedersek geçmişimizi ve gelecek kuşaklara bırakacağımız hikâyeyi de kaybederiz.',
    },
    {
      id: 'scene-14-mirasi-kim-koruyor',
      order: 14,
      title: 'Mirası Kim Koruyor?',
      subtitle: '1972 sözleşmesi ve görevli kurumlar',
      learningObjective:
        'UNESCO 1972 Sözleşmesi’ni, Türkiye’nin kabul tarihini ve koruma kurumlarının rollerini tanımak.',
      curriculumOutcome: 'SB.5.3.1.b',
      phase: 'konu-anlatimi',
      durationSec: 36,
      transition: 'slide-left',
      badgeLabel: 'Koruma Kurumları',
      accentColor: '#1e3a5f',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Üstte 1972–1983 zaman çizelgesi, altta Türkiye haritası etrafında iki ayrı turda sadeleştirilmiş kurum kartları.',
      visualElements: [
        { id: 'timeline-72-83', label: '1972 ve 1983 tarih çizelgesi', role: 'diagram' },
        { id: 'institutions', label: 'Koruma kurumları', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'timeline-72-83', type: 'draw', startRatio: 0, endRatio: 0.35, description: '1972 ve 1983 tarihleri işaretlenir.' },
        { id: 'a2', target: 'institutions', type: 'reveal', startRatio: 0.35, endRatio: 1, description: 'Kurumlar iki sade grupta tanıtılır.' },
      ],
      onScreenTexts: [
        '1972: UNESCO Dünya Mirası Sözleşmesi',
        '16 Mart 1983: Türkiye kabul etti',
        'Kültür ve Turizm Bakanlığı • Vakıflar • Müzeler',
        'Valilikler • Yerel Yönetimler • STK’ler',
      ],
      narrationScript:
        'UNESCO, 1972 yılında Dünya Kültürel ve Doğal Mirasın Korunmasına Dair Sözleşme’yi kabul etti. Türkiye ise bu sözleşmeye 16 Mart 1983 tarihinde katıldı. Ülkemizde bu koruma çalışmalarını T.C. Kültür ve Turizm Bakanlığı, Vakıflar Genel Müdürlüğü ve Kültür Varlıkları ve Müzeler Genel Müdürlüğü yürütür. Ayrıca valilikler, yerel yönetimler ve sivil toplum kuruluşları da mirası korumak için el ele çalışır.',
    },
    {
      id: 'scene-15-gelenekler-nasil-yasatilir',
      order: 15,
      title: 'Gelenekler Nasıl Yaşatılır?',
      subtitle: 'Giresun Çanakçı • Islık Dili',
      learningObjective:
        'Somut olmayan mirasın uygulanarak ve yeni kuşaklara öğretilerek yaşatıldığını kavramak.',
      curriculumOutcome: 'SB.5.3.1.b',
      phase: 'konu-anlatimi',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: 'Giresun',
      accentColor: '#047857',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Giresun Çanakçı’nın dağlık vadisinde iki kişi arasında ilerleyen ıslık ses dalgaları ve ardından Halk Eğitimi Merkezi kurs sahnesi.',
      visualElements: [
        { id: 'whistle-valley', label: 'Dağlık vadi ve ses dalgaları', role: 'hero' },
        { id: 'course', label: 'Halk Eğitimi kursu', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'whistle-valley', type: 'travel', startRatio: 0, endRatio: 0.55, description: 'Ses dalgaları karşı yamaca ulaşır.' },
        { id: 'a2', target: 'course', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Kurs ortamı ve temel mesaj belirir.' },
      ],
      onScreenTexts: [
        'Giresun • Çanakçı',
        'Halk Eğitimi Merkezleri',
        'Uygulanarak ve öğretilerek yaşatılır',
      ],
      narrationScript:
        'Peki taş olmayan bir miras nasıl korunur? Giresun’un Çanakçı ilçesindeki Islık Dili harika bir örnektir. Dağlık vadilerde insanlar uzaktan birbirine ıslık sesleriyle ulaşır. Bu geleneğin unutulmaması için Halk Eğitimi Merkezlerinde kurslar açılıyor. Unutmayalım: Bir gelenek yalnızca anlatılarak değil, uygulanarak ve yeni kuşaklara öğretilerek yaşatılır.',
    },
    {
      id: 'scene-16-teknolojiyle-gecmisi-korumak',
      order: 16,
      title: 'Teknolojiyle Geçmişi Korumak',
      subtitle: 'Restorasyon ve dijital belgeleme',
      learningObjective:
        'Restorasyon, dijital üç boyutlu belgeleme ve koruma altındaki ahşap direkli camiler örneğini anlamak.',
      curriculumOutcome: 'SB.5.3.1.b',
      phase: 'derinlestirme',
      durationSec: 40,
      transition: 'zoom-through',
      badgeLabel: 'Dijital Koruma',
      accentColor: '#7c3aed',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Cacabey Medresesi restorasyonu, Notre Dame Katedrali’nin üç boyutlu tel kafes dijital taraması ve Selçuklu-Osmanlı beş ahşap direkli cami kesiti.',
      visualElements: [
        { id: 'cacabey', label: 'Cacabey Medresesi', role: 'example' },
        { id: 'notre-dame', label: 'Notre Dame dijital model', role: 'example' },
        { id: 'wooden-mosque', label: 'Beş ahşap direkli cami', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'cacabey', type: 'transform', startRatio: 0, endRatio: 0.34, description: 'Medrese onarımı tamamlanır.' },
        { id: 'a2', target: 'notre-dame', type: 'scan', startRatio: 0.34, endRatio: 0.72, description: 'Dijital tarama çizgisi modeli oluşturur.' },
        { id: 'a3', target: 'wooden-mosque', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Beş ahşap sütun vurgulanır.' },
      ],
      onScreenTexts: [
        'Cacabey Medresesi • Kırşehir',
        'Notre Dame • Önce dijital belgele, sonra onar',
        'Beş ahşap direkli cami mirası',
      ],
      narrationScript:
        'Tarihî yapıları korumada uzmanlar ve teknoloji birlikte çalışır. Kırşehir’deki Cacabey Medresesi’nde yıpranan bölümler aslına uygun onarılarak yeniden ziyarete açılır. Fransa’daki Notre Dame Katedrali’nde ise yangın sonrası onarım için üç boyutlu dijital modellerden yararlanıldı. Temel ilke şudur: Önce dijital olarak belgele, sonra gerektiğinde bu bilgilerden yararlanarak onar. Ülkemizde Selçuklu ve Osmanlı dönemlerinden beş ahşap direkli cami de bu koruma anlayışıyla UNESCO Dünya Mirası Listesi’ne alınmıştır.',
    },
    {
      id: 'scene-17-sen-de-mirasin-koruyucususun',
      order: 17,
      title: 'Sen de Mirasın Koruyucususun',
      subtitle: 'Kendi şehrindeki izleri keşfet',
      learningObjective:
        'Öğrencinin yaşadığı ildeki tarihî mekân, eser/nesne ve gelenekleri kendi kendine düşünmesini sağlamak.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: 'Sıra Sende',
      accentColor: '#d97706',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'İsimsiz şehir mozaikleri üzerinde üç keşif kartı: Şehrimdeki tarihî mekân, nesne/eser ve yaşatılan gelenek.',
      visualElements: [
        { id: 'city-mosaic', label: 'İsimsiz şehir mozaiği', role: 'background' },
        { id: 'prompt-cards', label: 'Üç keşif kartı', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'city-mosaic', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Şehir mozaiği görünür.' },
        { id: 'a2', target: 'prompt-cards', type: 'reveal', startRatio: 0.35, endRatio: 1, description: 'Üç düşünme kartı sabit netlikte durur.' },
      ],
      onScreenTexts: [
        'Şehrimdeki tarihî mekân',
        'Şehrimdeki tarihî nesne veya eser',
        'Şehrimde yaşatılan gelenek',
      ],
      narrationScript:
        'Şimdi sıra sende! Yaşadığın şehirde geçmişten kalan hangi yapılar, eşyalar veya gelenekler var? Bunlardan hangileri gelecekte de yaşatılmalı? Biraz düşün... Kendi şehrindeki bir tarihî mekânı, bir eseri ya da nesneyi ve yaşatılan bir geleneği zihninde belirle.',
      narrationSegments: [
        {
          text: 'Şimdi sıra sende! Yaşadığın şehirde geçmişten kalan hangi yapılar, eşyalar veya gelenekler var? Bunlardan hangileri gelecekte de yaşatılmalı?',
          pauseAfterSec: 3.0,
        },
        {
          text: 'Kendi şehrindeki bir tarihî mekânı, bir eseri ya da nesneyi ve yaşatılan bir geleneği zihninde belirle.',
        },
      ],
    },
    {
      id: 'scene-18-ogrendiklerimizi-paylasalim',
      order: 18,
      title: 'Öğrendiklerimizi Paylaşalım',
      subtitle: 'Kendi mini miras posterini hazırla',
      learningObjective:
        'SB.5.3.1 kazanımının ürün oluşturma ve paylaşma basamaklarını gerçekleştirmek.',
      curriculumOutcome: 'SB.5.3.1.b',
      phase: 'uygulama',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: 'Ürün ve Paylaşım',
      accentColor: '#047857',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Üç bölümlü bir mini posterin adım adım tamamlanması ve öğrencinin çalışmasını sınıf arkadaşlarıyla paylaşması.',
      visualElements: [
        { id: 'poster', label: 'Üç bölümlü poster', role: 'hero' },
        { id: 'share-flow', label: 'Sınıfla paylaşma', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'poster', type: 'draw', startRatio: 0, endRatio: 0.65, description: 'Poster bölümleri dolar.' },
        { id: 'a2', target: 'share-flow', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Paylaşım vurgulanır.' },
      ],
      onScreenTexts: [
        '1. Şehrimdeki ortak miras',
        '2. Neden önemli?',
        '3. Nasıl koruyabiliriz?',
      ],
      narrationScript:
        'Bir ortak miras posteri hazırlayabilir, araştırdığın örnekleri arkadaşlarına anlatabilir ve onların da bu değerleri tanımasını sağlayabilirsin. Posterine üç kısa bölüm ekle: Şehrimdeki ortak miras, neden önemli ve nasıl koruyabiliriz? Çünkü ortak miras ancak tanınır, korunur ve paylaşılırsa geleceğe taşınabilir.',
    },
    {
      id: 'scene-19-buyuk-tekrar',
      order: 19,
      title: 'Büyük Tekrar',
      subtitle: 'Altı temel kavram',
      learningObjective:
        'Videoda öğrenilen temel kavramları kısa ve net kartlarla pekiştirmek.',
      curriculumOutcome: 'SB.5.3.1.a',
      phase: 'konu-ozeti',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: 'Özet',
      accentColor: '#1e3a5f',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Altı kavram kartından oluşan dengeli ve sade tekrar ızgarası.',
      visualElements: [
        { id: 'summary-grid', label: 'Altı kavram kartı', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'summary-grid', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Kartlar konuşma sırasıyla işaretlenir.' },
      ],
      onScreenTexts: [
        'Tarihî Mekân',
        'Tarihî Eser',
        'Tarihî Nesne',
        'Somut Miras',
        'Somut Olmayan Miras',
        'Koruma ve Paylaşım',
      ],
      narrationScript:
        'Öğrendiklerimizi kısaca toparlayalım. Tarihî mekân geçmişte yaşanan alanları, tarihî eser taşınamayan yapıları, tarihî nesne ise taşınabilen eşyaları anlatır. Somut miras dokunabildiğimiz varlıklardır; somut olmayan miras ise yaşayan geleneklerimizdir. Hepsini korumak ve paylaşmak bizim ortak sorumluluğumuzdur.',
    },
    {
      id: 'scene-20-kendini-dene',
      order: 20,
      title: 'Kendini Dene',
      subtitle: 'Üç kısa kontrol sorusu',
      learningObjective:
        'Tarihî nesne, somut olmayan miras ve dijital belgeleme kavramlarını kontrol etmek.',
      curriculumOutcome: 'SB.5.3.1.c',
      phase: 'degerlendirme',
      durationSec: 52,
      transition: 'crossfade',
      badgeLabel: 'Değerlendirme',
      accentColor: '#1e3a5f',
      backgroundGradient: SOFT_SLATE_BG,
      visualDescription:
        'Her soru kendi sırası geldiğinde temiz biçimde açılır; düşünme süresi sonrası doğru seçenek görsel olarak onaylanır.',
      visualElements: [
        { id: 'quiz-card', label: 'Soru ve seçenekler', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'Birinci soru.' },
        { id: 'a2', target: 'quiz-card', type: 'reveal', startRatio: 0.34, endRatio: 0.67, description: 'İkinci soru.' },
        { id: 'a3', target: 'quiz-card', type: 'reveal', startRatio: 0.67, endRatio: 1, description: 'Üçüncü soru.' },
      ],
      onScreenTexts: [
        'Soru 1: Taşınabilen eski bir para hangi türdür?',
        'Soru 2: Çay ikram etme geleneği hangi miras türüdür?',
        'Soru 3: Dijital kopyanın temel amacı nedir?',
      ],
      narrationScript:
        'Şimdi kendini dene! Birinci soru: Müzede sergilenen ve taşınabilen eski bir para hangi tarihî varlık türüdür? A tarihî mekân, B tarihî nesne, C tarihî yapı. Doğru cevap B: Tarihî nesne. İkinci soru: Misafire çay ikram etme geleneği hangi miras türüne örnektir? A somut olmayan kültürel miras, B tarihî nesne, C tarihî mekân. Doğru cevap A: Somut olmayan kültürel miras. Üçüncü soru: Tarihî bir yapının dijital kopyasının oluşturulmasının temel amaçlarından biri nedir? A yapıyı değiştirmek, B yapıyı daha yeni göstermek, C yapının özelliklerini belgeleyerek korunmasına yardımcı olmak. Doğru cevap C!',
      narrationSegments: [
        {
          text: 'Şimdi kendini dene! Birinci soru: Müzede sergilenen ve taşınabilen eski bir para hangi tarihî varlık türüdür? A tarihî mekân, B tarihî nesne, C tarihî yapı.',
          pauseAfterSec: 2.2,
        },
        {
          text: 'Doğru cevap B: Tarihî nesne.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'İkinci soru: Misafire çay ikram etme geleneği hangi miras türüne örnektir? A somut olmayan kültürel miras, B tarihî nesne, C tarihî mekân.',
          pauseAfterSec: 2.2,
        },
        {
          text: 'Doğru cevap A: Somut olmayan kültürel miras.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Üçüncü soru: Tarihî bir yapının dijital kopyasının oluşturulmasının temel amaçlarından biri nedir? A yapıyı değiştirmek, B yapıyı daha yeni göstermek, C yapının özelliklerini belgeleyerek korunmasına yardımcı olmak.',
          pauseAfterSec: 2.2,
        },
        {
          text: 'Doğru cevap C: Yapının özelliklerini belgeleyerek korunmasına yardımcı olmak. Tebrikler! Kendi şehrindeki bir ortak miras ögesini araştırıp sınıfında paylaşmayı unutma.',
        },
      ],
    },
  ],
};
