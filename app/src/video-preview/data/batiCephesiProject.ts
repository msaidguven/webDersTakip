import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

export const BATI_CEPHESI_SLUG = 'bati-cephesi';

export const BATI_CEPHESI_TOPIC_ROUTE =
  '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-bir-destan-ya-istiklal-ya-olum/bati-cephesi';

export type SceneArchetype =
  | 'interface-simulation'
  | 'before-after'
  | 'process-flow'
  | 'data-visualization'
  | 'macro-focus'
  | 'knowledge-challenge'
  | 'spatial-transformation'
  | 'timeline-map';

export interface CueBeat {
  id: string;
  phrase: string;
  visualAction: string;
  animationId: string;
  learningPurpose: string;
}

export interface SceneVisualPlan {
  sceneId: string;
  title: string;
  learningObjective: string;
  archetype: SceneArchetype;
  narrationScript: string;
  narrationSegments: Array<{
    id: string;
    text: string;
    pauseAfterSec?: number;
  }>;
  visualTransformation: {
    initialState: string;
    action: string;
    finalState: string;
    physicalMovement: string;
    educationalMeaning: string;
  };
  cueBeats: CueBeat[];
  typography: string;
  soundDesign: string;
}

function estimateDurationSec(segments: Array<{ text: string; pauseAfterSec?: number }>): number {
  const totalChars = segments.reduce((sum, s) => sum + s.text.trim().length, 0);
  const totalPause = segments.reduce((sum, s) => sum + (s.pauseAfterSec ?? 0), 0);
  // Natural Turkish TTS ~13.0 chars/sec + pauses + 1.5s breathing room
  return Math.max(12, Math.ceil(totalChars / 13.0 + totalPause + 1.5));
}

function buildSceneDef(
  plan: SceneVisualPlan,
  order: number,
  subtitle: string,
  badgeLabel: string,
  phase: PreviewSceneDefinition['phase'],
  transition: PreviewSceneDefinition['transition'] = 'crossfade'
): PreviewSceneDefinition {
  const narrationSegments: PreviewNarrationSegment[] = plan.narrationSegments.map((s) => ({
    text: s.text,
    ...(s.pauseAfterSec !== undefined ? { pauseAfterSec: s.pauseAfterSec } : {}),
  }));
  const durationSec = estimateDurationSec(plan.narrationSegments);

  return {
    id: plan.sceneId,
    order,
    title: plan.title,
    subtitle,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'İTA.8.3.2',
    phase,
    durationSec,
    transition,
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.typography, role: 'hero' },
      { id: `${plan.sceneId}-motion`, label: plan.visualTransformation.physicalMovement, role: 'process' },
    ],
    animations: plan.cueBeats.map((cb, idx) => ({
      id: cb.animationId,
      target: cb.phrase,
      type: idx === 0 ? 'reveal' : 'highlight',
      startRatio: Number((idx / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      endRatio: Number(((idx + 1) / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      description: cb.visualAction,
    })),
    onScreenTexts: [plan.title, plan.typography],
    narrationScript: plan.narrationScript,
    narrationSegments,
    accentColor: '#991B1B',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    badgeLabel,
  };
}

const SCENE_PLANS: Array<{
  plan: SceneVisualPlan;
  subtitle: string;
  badgeLabel: string;
  phase: PreviewSceneDefinition['phase'];
  transition: PreviewSceneDefinition['transition'];
}> = [
  // ── 01 ──
  {
    subtitle: 'Mondros Sonrası Anadolu',
    badgeLabel: 'Tarihsel Arka Plan',
    phase: 'merak-uyandirma',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-01-mondros',
      title: 'Bir Ülke İşgal Altında',
      learningObjective: 'Mondros Ateşkes Antlaşması sonrasında Anadolu’nun işgale açık hâle geldiğini kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        'Bir ülke düşünün... Ordusu dağıtılmış, toprakları işgal edilmeye başlanmış. Mondros Ateşkes Antlaşması sonrasında Osmanlı ordusu terhis edildi. Anadolu’nun birçok bölgesinde işgaller başladı. Türk milleti için artık çok zor bir dönem başlamıştı. Peki, bu işgallere karşı nasıl bir direniş ortaya çıkacaktı?',
      narrationSegments: [
        { id: 's01-1', text: 'Bir ülke düşünün... Ordusu dağıtılmış, toprakları işgal edilmeye başlanmış.' },
        { id: 's01-2', text: 'Mondros Ateşkes Antlaşması sonrasında Osmanlı ordusu terhis edildi.' },
        { id: 's01-3', text: 'Anadolu’nun birçok bölgesinde işgaller başladı.' },
        { id: 's01-4', text: 'Türk milleti için artık çok zor bir dönem başlamıştı.' },
        { id: 's01-5', text: 'Peki, bu işgallere karşı nasıl bir direniş ortaya çıkacaktı?' },
      ],
      visualTransformation: {
        initialState: 'Açık renkli Anadolu haritası görünür.',
        action: 'İşgal bölgeleri sırayla belirir ve Batı Anadolu kırmızı tonla vurgulanır.',
        finalState: 'Anadolu üzerinde işgal baskısını gösteren sade tarihsel harita.',
        physicalMovement: 'Harita üzerinde yavaş kamera yaklaşması ve işgal odaklarının açılması.',
        educationalMeaning: 'İşgallerin coğrafi etkisini göstermek.',
      },
      cueBeats: [
        { id: 'c01-1', phrase: 'Bir ülke düşünün', visualAction: 'Harita açılır.', animationId: 'map-open', learningPurpose: 'Coğrafi bağlam kurmak.' },
        { id: 'c01-2', phrase: 'Osmanlı ordusu terhis edildi', visualAction: 'Dağıtılan birlik işaretleri silinir.', animationId: 'army-disband', learningPurpose: 'Askerî boşluğu göstermek.' },
        { id: 'c01-3', phrase: 'işgaller başladı', visualAction: 'İşgal bölgeleri belirir.', animationId: 'occupation-reveal', learningPurpose: 'İşgal yayılımını göstermek.' },
        { id: 'c01-4', phrase: 'nasıl bir direniş', visualAction: 'Batı Anadolu odaklanır.', animationId: 'west-focus', learningPurpose: 'Merak sorusunu vurgulamak.' },
      ],
      typography: 'Mondros Sonrası Anadolu',
      soundDesign: 'Düşük yoğunluklu belgesel müziği ve harita geçişi.',
    },
  },
  // ── 02 ──
  {
    subtitle: 'Bölgesel ve Düzensiz Direniş',
    badgeLabel: 'İlk Direniş',
    phase: 'kavram-ogretimi',
    transition: 'layered-slide',
    plan: {
      sceneId: 'bati-02-kuvayi-milliye',
      title: 'Kuvâ-yı Millîye Direnişi',
      learningObjective: 'Kuvâ-yı Millîye birliklerinin bölgesel ve düzensiz yapısını anlamak.',
      archetype: 'macro-focus',
      narrationScript:
        'İşgallere karşı ilk direniş Kuvâ-yı Millîye birlikleriyle başladı. Anadolu’nun farklı bölgelerinde halk kendi imkânlarıyla savunmaya geçti. Ancak bu birlikler tek bir merkezden yönetilmiyordu. Her bölge kendi imkânlarıyla mücadele ediyordu. Bu durum, büyük ve düzenli bir düşman ordusunu durdurmayı zorlaştırıyordu.',
      narrationSegments: [
        { id: 's02-1', text: 'İşgallere karşı ilk direniş Kuvâ-yı Millîye birlikleriyle başladı.' },
        { id: 's02-2', text: 'Anadolu’nun farklı bölgelerinde halk kendi imkânlarıyla savunmaya geçti.' },
        { id: 's02-3', text: 'Ancak bu birlikler tek bir merkezden yönetilmiyordu.' },
        { id: 's02-4', text: 'Her bölge kendi imkânlarıyla mücadele ediyordu.' },
        { id: 's02-5', text: 'Bu durum, büyük ve düzenli bir düşman ordusunu durdurmayı zorlaştırıyordu.' },
      ],
      visualTransformation: {
        initialState: 'Kuvâ-yı Millîye fotoğrafı ve bölgesel harita noktaları.',
        action: 'Farklı bölgelerdeki birlikler bağımsız olarak açılır; aralarında merkezî bağ eksikliği kesikli çizgiyle gösterilir.',
        finalState: 'Dağınık direniş yapısını gösteren kompozisyon.',
        physicalMovement: 'Kamera bölgesel odaklara geçer.',
        educationalMeaning: 'Bölgesel direnişin güçlü ve zayıf yönlerini göstermek.',
      },
      cueBeats: [
        { id: 'c02-1', phrase: 'Kuvâ-yı Millîye', visualAction: 'İlk birlik belirir.', animationId: 'km-first', learningPurpose: 'Kavramı tanıtmak.' },
        { id: 'c02-2', phrase: 'farklı bölgelerinde', visualAction: 'Bölgesel noktalar açılır.', animationId: 'km-regions', learningPurpose: 'Yayılımı göstermek.' },
        { id: 'c02-3', phrase: 'tek bir merkezden', visualAction: 'Bağlantı eksikliği vurgulanır.', animationId: 'km-disconnect', learningPurpose: 'Sınırlılığı göstermek.' },
        { id: 'c02-4', phrase: 'zorlaştırıyordu', visualAction: 'Düzenli ordu ihtiyacı belirir.', animationId: 'km-limit', learningPurpose: 'Geçiş nedeni kurmak.' },
      ],
      typography: 'Bölgesel ve Düzensiz Direniş',
      soundDesign: 'Hafif tarihî atmosfer.',
    },
  },
  // ── 03 ──
  {
    subtitle: 'Merkezî Komuta – Askerî Disiplin',
    badgeLabel: 'Karşılaştırma',
    phase: 'kavram-ayrimi',
    transition: 'scale-morph',
    plan: {
      sceneId: 'bati-03-duzenli-ordu',
      title: 'Düzenli Orduya Geçiş',
      learningObjective: 'Kuvâ-yı Millîye ile düzenli ordu arasındaki farkı açıklamak.',
      archetype: 'before-after',
      narrationScript:
        'Dağınık birliklerle büyük bir savaşı kazanmak kolay değildi. Çünkü birlikler arasında ortak komuta ve askerî disiplin eksikti. Büyük Millet Meclisi, güçlü ve merkezden yönetilen bir ordu kurulmasına karar verdi. Böylece düzenli ordu dönemi başladı. Artık askerî birlikler ortak emirlerle hareket edecekti.',
      narrationSegments: [
        { id: 's03-1', text: 'Dağınık birliklerle büyük bir savaşı kazanmak kolay değildi.' },
        { id: 's03-2', text: 'Çünkü birlikler arasında ortak komuta ve askerî disiplin eksikti.' },
        { id: 's03-3', text: 'Büyük Millet Meclisi, güçlü ve merkezden yönetilen bir ordu kurulmasına karar verdi.' },
        { id: 's03-4', text: 'Böylece düzenli ordu dönemi başladı.' },
        { id: 's03-5', text: 'Artık askerî birlikler ortak emirlerle hareket edecekti.' },
      ],
      visualTransformation: {
        initialState: 'Birbirinden bağımsız düzensiz birlik düğümleri.',
        action: 'TBMM merkezî komuta simgesi belirir ve düğümler düzenli sıralara bağlanır.',
        finalState: 'Tek merkezden yönetilen disiplinli düzenli ordu yapısı.',
        physicalMovement: 'Düğümler hizalanıp merkezî komuta hatları çizilir.',
        educationalMeaning: 'Merkezî komutanın askerî önemini göstermek.',
      },
      cueBeats: [
        { id: 'c03-1', phrase: 'Dağınık birliklerle', visualAction: 'Düzensiz yapı görünür.', animationId: 'irregular-show', learningPurpose: 'İlk durumu göstermek.' },
        { id: 'c03-2', phrase: 'ortak komuta', visualAction: 'Eksik bağ uyarısı belirir.', animationId: 'no-command', learningPurpose: 'Sorunu somutlaştırmak.' },
        { id: 'c03-3', phrase: 'Büyük Millet Meclisi', visualAction: 'Merkezî komuta açılır.', animationId: 'bmm-command', learningPurpose: 'Karar mercini göstermek.' },
        { id: 'c03-4', phrase: 'düzenli ordu dönemi', visualAction: 'Düzenli birlikler hizalanır.', animationId: 'regular-align', learningPurpose: 'Dönüşümü göstermek.' },
        { id: 'c03-5', phrase: 'ortak emirlerle', visualAction: 'Komuta çizgileri tamamlanır.', animationId: 'command-links', learningPurpose: 'Disiplini vurgulamak.' },
      ],
      typography: 'Merkezî Komuta – Askerî Disiplin',
      soundDesign: 'Ritmik dönüşüm vurgusu.',
    },
  },
  // ── 04 ──
  {
    subtitle: 'Batı Cephesi – Güney Cephesi',
    badgeLabel: 'Teşkilatlanma',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-04-gediz',
      title: 'Gediz Taarruzu ve Cepheler',
      learningObjective: 'Gediz Taarruzu sonrasında Batı Cephesi’nin ikiye ayrılmasını kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        '1920 yılının Ekim ayında gerçekleştirilen Gediz Taarruzu başarısız oldu. Bunun üzerine Büyük Millet Meclisi, Batı Cephesi’nde yeni bir düzenlemeye gitti. Ali Fuat Paşa Batı Cephesi komutanlığından alındı. Cephe ikiye ayrıldı. Batı Cephesi Komutanlığına İsmet Bey, Güney Cephesi Komutanlığına ise Refet Bey atandı.',
      narrationSegments: [
        { id: 's04-1', text: '1920 yılının Ekim ayında gerçekleştirilen Gediz Taarruzu başarısız oldu.' },
        { id: 's04-2', text: 'Bunun üzerine Büyük Millet Meclisi, Batı Cephesi’nde yeni bir düzenlemeye gitti.' },
        { id: 's04-3', text: 'Ali Fuat Paşa Batı Cephesi komutanlığından alındı.' },
        { id: 's04-4', text: 'Cephe ikiye ayrıldı.' },
        { id: 's04-5', text: 'Batı Cephesi Komutanlığına İsmet Bey, Güney Cephesi Komutanlığına ise Refet Bey atandı.' },
      ],
      visualTransformation: {
        initialState: 'Birleşik Batı Anadolu cephe haritası.',
        action: 'Harita iki ayrı sorumluluk alanına ayrılır ve komutan etiketleri belirir.',
        finalState: 'Batı (İsmet Bey) ve Güney (Refet Bey) cephe alanları.',
        physicalMovement: 'Bölge çizgisi haritayı ikiye ayırır.',
        educationalMeaning: 'Cephe teşkilatlanmasındaki değişimi göstermek.',
      },
      cueBeats: [
        { id: 'c04-1', phrase: 'Gediz Taarruzu', visualAction: 'Gediz konumu vurgulanır.', animationId: 'gediz-pin', learningPurpose: 'Olay yerini göstermek.' },
        { id: 'c04-2', phrase: 'Ali Fuat Paşa', visualAction: 'Önceki komutan bilgisi açılır.', animationId: 'ali-fuat', learningPurpose: 'Değişimi göstermek.' },
        { id: 'c04-3', phrase: 'Cephe ikiye ayrıldı', visualAction: 'Ayrım çizgisi çizilir.', animationId: 'front-split', learningPurpose: 'İki cepheyi ayırmak.' },
        { id: 'c04-4', phrase: 'İsmet Bey', visualAction: 'Batı Cephesi etiketi belirir.', animationId: 'ismet-assign', learningPurpose: 'Komutanı tanıtmak.' },
        { id: 'c04-5', phrase: 'Refet Bey', visualAction: 'Güney Cephesi etiketi belirir.', animationId: 'refet-assign', learningPurpose: 'Güney komutanını tanıtmak.' },
      ],
      typography: 'Batı Cephesi – Güney Cephesi',
      soundDesign: 'Harita katman geçişi.',
    },
  },
  // ── 05 ──
  {
    subtitle: 'Merkezî Askerî Otorite',
    badgeLabel: 'İç Gelişme',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-05-ayaklanmalar',
      title: 'Düzenli Orduya Direniş',
      learningObjective: 'Çerkez Ethem ve Demirci Mehmet Efe ayaklanmalarını anlamak.',
      archetype: 'process-flow',
      narrationScript:
        'Düzenli ordu kurulurken bazı Kuvâ-yı Millîye liderleri bu karara karşı çıktı. Çerkez Ethem ve Demirci Mehmet Efe düzenli orduya katılmayı reddederek ayaklanma çıkardı. Ancak Büyük Millet Meclisi, yeni kurulan düzenli birliklerle bu isyanları bastırdı. Böylece merkezî askerî otorite güçlendi.',
      narrationSegments: [
        { id: 's05-1', text: 'Düzenli ordu kurulurken bazı Kuvâ-yı Millîye liderleri bu karara karşı çıktı.' },
        { id: 's05-2', text: 'Çerkez Ethem ve Demirci Mehmet Efe düzenli orduya katılmayı reddederek ayaklanma çıkardı.' },
        { id: 's05-3', text: 'Ancak Büyük Millet Meclisi, yeni kurulan düzenli birliklerle bu isyanları bastırdı.' },
        { id: 's05-4', text: 'Böylece merkezî askerî otorite güçlendi.' },
      ],
      visualTransformation: {
        initialState: 'Düzenli ordu komuta şeması.',
        action: 'İki bağlantı ayrılır; ardından düzenli birlikler devrede gösterilip otorite güçlenir.',
        finalState: 'Tek merkezden yönetilen güçlü komuta yapısı.',
        physicalMovement: 'Bağlantı kopuşu ve yeniden kilitlenme.',
        educationalMeaning: 'Merkezî otoritenin sağlanmasını göstermek.',
      },
      cueBeats: [
        { id: 'c05-1', phrase: 'bazı Kuvâ-yı Millîye liderleri', visualAction: 'Ayrım çizgileri belirir.', animationId: 'rebel-split', learningPurpose: 'Karşı çıkışı göstermek.' },
        { id: 'c05-2', phrase: 'Çerkez Ethem', visualAction: 'İlk isim açılır.', animationId: 'ethem-show', learningPurpose: 'Lideri tanıtmak.' },
        { id: 'c05-3', phrase: 'Demirci Mehmet Efe', visualAction: 'İkinci isim açılır.', animationId: 'demirci-show', learningPurpose: 'İkinci lideri tanıtmak.' },
        { id: 'c05-4', phrase: 'isyanları bastırdı', visualAction: 'Merkezî bağ yeniden kurulur.', animationId: 'suppress', learningPurpose: 'Sonucu göstermek.' },
        { id: 'c05-5', phrase: 'otorite güçlendi', visualAction: 'Tamamlanan otorite şeması.', animationId: 'authority-lock', learningPurpose: 'Kazanımı pekiştirmek.' },
      ],
      typography: 'Merkezî Askerî Otorite',
      soundDesign: 'Kontrollü gerilim ve çözülme vurgusu.',
    },
  },
  // ── 06 ──
  {
    subtitle: 'I. İnönü – 10 Ocak 1921',
    badgeLabel: 'İlk Zafer',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-06-birinci-inonu',
      title: 'I. İnönü Zaferi',
      learningObjective: 'I. İnönü Muharebesi’nin gelişimini ve önemini kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        'Yunan ordusu, Çerkez Ethem Ayaklanması’ndan yararlanarak Ankara’ya ulaşmayı ve Büyük Millet Meclisini kapatmayı hedefledi. 6 Ocak 1921’de harekete geçen Yunan kuvvetleri, 9 Ocak’ta İnönü mevzilerine ulaştı. İsmet Bey komutasındaki düzenli ordu, 10 Ocak 1921’de Yunan kuvvetlerini geri püskürttü. Bu, düzenli ordunun Batı Cephesi’ndeki ilk askerî zaferiydi.',
      narrationSegments: [
        { id: 's06-1', text: 'Yunan ordusu, Çerkez Ethem Ayaklanması’ndan yararlanarak Ankara’ya ulaşmayı ve Büyük Millet Meclisini kapatmayı hedefledi.' },
        { id: 's06-2', text: '6 Ocak 1921’de harekete geçen Yunan kuvvetleri, 9 Ocak’ta İnönü mevzilerine ulaştı.' },
        { id: 's06-3', text: 'İsmet Bey komutasındaki düzenli ordu, 10 Ocak 1921’de Yunan kuvvetlerini geri püskürttü.' },
        { id: 's06-4', text: 'Bu, düzenli ordunun Batı Cephesi’ndeki ilk askerî zaferiydi.' },
      ],
      visualTransformation: {
        initialState: 'Batı Anadolu harekât haritası.',
        action: 'Yunan ilerleme oku Ankara yönüne uzanır; İnönü hattında Türk savunması oku geri çevirir.',
        finalState: '10 Ocak 1921 İlk Düzenli Ordu Zaferi.',
        physicalMovement: 'Saldırı oku durur ve geri çekilme yönüne döner.',
        educationalMeaning: 'I. İnönü Zaferi’nin askerî anlamını göstermek.',
      },
      cueBeats: [
        { id: 'c06-1', phrase: 'Ankara’ya ulaşmayı', visualAction: 'Taarruz oku belirir.', animationId: 'greek-arrow', learningPurpose: 'Saldırı hedefini göstermek.' },
        { id: 'c06-2', phrase: '6 Ocak 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'date-6jan', learningPurpose: 'Başlangıç tarihini vermek.' },
        { id: 'c06-3', phrase: 'İnönü mevzilerine', visualAction: 'Savunma hattı çizilir.', animationId: 'inonu-line', learningPurpose: 'Çarpışma yerini göstermek.' },
        { id: 'c06-4', phrase: 'geri püskürttü', visualAction: 'Ok tersine döner.', animationId: 'push-back', learningPurpose: 'Zaferi görselleştirmek.' },
        { id: 'c06-5', phrase: 'ilk askerî zaferiydi', visualAction: 'Zafer etiketi belirir.', animationId: 'victory-tag', learningPurpose: 'Önemi vurgulamak.' },
      ],
      typography: 'I. İnönü – 10 Ocak 1921',
      soundDesign: 'Askerî atmosfer ve zafer vurgusu.',
    },
  },
  // ── 07 ──
  {
    subtitle: 'İsmet Bey → General',
    badgeLabel: 'Komutanlık',
    phase: 'konu-anlatimi',
    transition: 'layered-slide',
    plan: {
      sceneId: 'bati-07-ismet-pasa',
      title: 'İsmet Bey Generalliğe Yükseliyor',
      learningObjective: 'I. İnönü Zaferi sonrasında İsmet Bey’in rütbesinin yükseltilmesini öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        'I. İnönü Zaferi’nin ardından İsmet Bey’in başarısı takdir edildi ve rütbesi generalliğe yükseltildi. Bu gelişme, yeni kurulan düzenli ordunun kazandığı başarının önemini de gösteriyordu.',
      narrationSegments: [
        { id: 's07-1', text: 'I. İnönü Zaferi’nin ardından İsmet Bey’in başarısı takdir edildi ve rütbesi generalliğe yükseltildi.' },
        { id: 's07-2', text: 'Bu gelişme, yeni kurulan düzenli ordunun kazandığı başarının önemini de gösteriyordu.' },
      ],
      visualTransformation: {
        initialState: 'İsmet Bey’in tarihî portre fotoğrafı.',
        action: 'Fotoğrafa yumuşak yakınlaşma yapılır ve rütbe dönüşümü açılır.',
        finalState: 'İsmet Bey ve generallik unvanı.',
        physicalMovement: 'Portre üzerinde kontrollü zoom-in.',
        educationalMeaning: 'Zaferin komuta üzerindeki sonucunu göstermek.',
      },
      cueBeats: [
        { id: 'c07-1', phrase: 'I. İnönü Zaferi', visualAction: 'Portre ve bağlam açılır.', animationId: 'ismet-photo', learningPurpose: 'Komutanı tanıtmak.' },
        { id: 'c07-2', phrase: 'generalliğe yükseltildi', visualAction: 'Rütbe rozeti belirir.', animationId: 'rank-up', learningPurpose: 'Rütbe artışını vurgulamak.' },
        { id: 'c07-3', phrase: 'başarının önemini', visualAction: 'Sonuç kartı açılır.', animationId: 'impact-note', learningPurpose: 'Tarihsel önemi pekiştirmek.' },
      ],
      typography: 'İsmet Bey → General',
      soundDesign: 'Sade tarihî vurgu.',
    },
  },
  // ── 08 ──
  {
    subtitle: '20 Ocak 1921',
    badgeLabel: 'İlk Anayasa',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-08-teskilat-esasiye',
      title: 'Teşkilat-ı Esasiye Kanunu',
      learningObjective: '1921 Anayasası’nın kabulünü ve millî egemenlik ilkesini kavramak.',
      archetype: 'interface-simulation',
      narrationScript:
        'I. İnönü Zaferi yalnızca cephede kazanılmış bir başarı değildi. Meclis, 20 Ocak 1921’de Yeni Türk Devleti’nin ilk anayasası olan Teşkilat-ı Esasiye Kanunu’nu kabul etti. Bu anayasa, egemenliğin kayıtsız şartsız millete ait olduğunu ilan etti. Ayrıca güçler birliği ilkesi benimsendi.',
      narrationSegments: [
        { id: 's08-1', text: 'I. İnönü Zaferi yalnızca cephede kazanılmış bir başarı değildi.' },
        { id: 's08-2', text: 'Meclis, 20 Ocak 1921’de Yeni Türk Devleti’nin ilk anayasası olan Teşkilat-ı Esasiye Kanunu’nu kabul etti.' },
        { id: 's08-3', text: 'Bu anayasa, egemenliğin kayıtsız şartsız millete ait olduğunu ilan etti.' },
        { id: 's08-4', text: 'Ayrıca güçler birliği ilkesi benimsendi.' },
      ],
      visualTransformation: {
        initialState: '1921 Anayasası tarihî belge görünümü.',
        action: 'Belge yakınlaşır; millî egemenlik ve güçler birliği ilkeleri sırayla açılır.',
        finalState: 'Anayasal temel ve iki ana ilke.',
        physicalMovement: 'Belgeye yumuşak kamera yaklaşması.',
        educationalMeaning: 'Millî egemenliğin anayasal güvenceye alınmasını göstermek.',
      },
      cueBeats: [
        { id: 'c08-1', phrase: '20 Ocak 1921', visualAction: 'Tarih rozeti görünür.', animationId: 'date-20jan', learningPurpose: 'Kabul tarihini vermek.' },
        { id: 'c08-2', phrase: 'Teşkilat-ı Esasiye', visualAction: 'Belge odaklanır.', animationId: 'doc-focus', learningPurpose: 'Belgeyi tanıtmak.' },
        { id: 'c08-3', phrase: 'egemenliğin kayıtsız şartsız', visualAction: 'Millî egemenlik ilkesi açılır.', animationId: 'sovereignty', learningPurpose: 'Ana maddeyi vurgulamak.' },
        { id: 'c08-4', phrase: 'güçler birliği', visualAction: 'İkinci ilke kartı açılır.', animationId: 'unity-powers', learningPurpose: 'Yönetim yapısını açıklamak.' },
      ],
      typography: 'Egemenlik Kayıtsız Şartsız Milletindir',
      soundDesign: 'Belge açılma ve hafif vurgu.',
    },
  },
  // ── 09 ──
  {
    subtitle: '12 Mart 1921',
    badgeLabel: 'Millî Marş',
    phase: 'konu-anlatimi',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-09-istiklal-marsi',
      title: 'İstiklal Marşı’nın Kabulü',
      learningObjective: 'İstiklal Marşı’nın kabul tarihini ve Mehmet Akif’in rolünü öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        '12 Mart 1921’de Mehmet Akif Bey’in yazdığı İstiklal Marşı, millî marş olarak kabul edildi. Cephede verilen mücadele, milletin bağımsızlık inancını da güçlendiriyordu. Artık bu mücadeleyi temsil eden güçlü bir millî marş vardı.',
      narrationSegments: [
        { id: 's09-1', text: '12 Mart 1921’de Mehmet Akif Bey’in yazdığı İstiklal Marşı, millî marş olarak kabul edildi.' },
        { id: 's09-2', text: 'Cephede verilen mücadele, milletin bağımsızlık inancını da güçlendiriyordu.' },
        { id: 's09-3', text: 'Artık bu mücadeleyi temsil eden güçlü bir millî marş vardı.' },
      ],
      visualTransformation: {
        initialState: 'İstiklal Marşı tarihî basım görüntüsü.',
        action: 'Tarih ve Mehmet Akif bilgisi sırayla açılır, belgeye yakınlaşılır.',
        finalState: 'Millî marşın kabulünü gösteren kompozisyon.',
        physicalMovement: 'Tarihî belge üzerinde yavaş zoom-in.',
        educationalMeaning: 'Millî sembollerin bağımsızlık ruhundaki yerini göstermek.',
      },
      cueBeats: [
        { id: 'c09-1', phrase: '12 Mart 1921', visualAction: 'Tarih belirir.', animationId: 'date-12mar', learningPurpose: 'Tarihi öğretmek.' },
        { id: 'c09-2', phrase: 'Mehmet Akif Bey', visualAction: 'Şair bilgisi açılır.', animationId: 'akif-card', learningPurpose: 'Yazarı tanıtmak.' },
        { id: 'c09-3', phrase: 'millî marş olarak kabul edildi', visualAction: 'Kabul vurgusu açılır.', animationId: 'anthem-accept', learningPurpose: 'Sonucu vurgulamak.' },
      ],
      typography: '12 Mart 1921 – İstiklal Marşı',
      soundDesign: 'Ölçülü tarihî müzik (telifsiz).',
    },
  },
  // ── 10 ──
  {
    subtitle: '21 Şubat – 12 Mart 1921',
    badgeLabel: 'Diplomasi',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-10-londra-konferansi',
      title: 'Londra Konferansı',
      learningObjective: 'Londra Konferansı’nın TBMM açısından önemini kavramak.',
      archetype: 'interface-simulation',
      narrationScript:
        'İtilaf devletleri, Sevr Antlaşması’nı yumuşatarak kabul ettirmek amacıyla Londra Konferansı’nı düzenledi. 21 Şubat ile 12 Mart 1921 arasında yapılan toplantıya hem İstanbul Hükûmeti hem de TBMM davet edildi. Osmanlı temsilcisi Tevfik Paşa, söz hakkını TBMM temsilcisi Bekir Sami Bey’e bıraktı. Böylece Türk milletinin gerçek temsilcisinin TBMM olduğu uluslararası alanda gösterildi.',
      narrationSegments: [
        { id: 's10-1', text: 'İtilaf devletleri, Sevr Antlaşması’nı yumuşatarak kabul ettirmek amacıyla Londra Konferansı’nı düzenledi.' },
        { id: 's10-2', text: '21 Şubat ile 12 Mart 1921 arasında yapılan toplantıya hem İstanbul Hükûmeti hem de TBMM davet edildi.' },
        { id: 's10-3', text: 'Osmanlı temsilcisi Tevfik Paşa, söz hakkını TBMM temsilcisi Bekir Sami Bey’e bıraktı.' },
        { id: 's10-4', text: 'Böylece Türk milletinin gerçek temsilcisinin TBMM olduğu uluslararası alanda gösterildi.' },
      ],
      visualTransformation: {
        initialState: 'Londra Konferansı tarihî fotoğrafı.',
        action: 'İki temsilci kartı açılır ve söz hakkı oku Tevfik Paşa’dan Bekir Sami Bey’e aktarılır.',
        finalState: 'TBMM’nin diplomatik meşruiyetinin vurgulanması.',
        physicalMovement: 'Temsil oku iki isim arasında akar.',
        educationalMeaning: 'TBMM’nin uluslararası alanda tanınmasını açıklamak.',
      },
      cueBeats: [
        { id: 'c10-1', phrase: 'Londra Konferansı', visualAction: 'Konferans fotoğrafı öne çıkar.', animationId: 'london-photo', learningPurpose: 'Ortamı tanıtmak.' },
        { id: 'c10-2', phrase: 'İstanbul Hükûmeti', visualAction: 'İlk temsilci açılır.', animationId: 'ist-rep', learningPurpose: 'İkiliği göstermek.' },
        { id: 'c10-3', phrase: 'TBMM davet edildi', visualAction: 'İkinci temsilci açılır.', animationId: 'tbmm-rep', learningPurpose: 'TBMM davetini göstermek.' },
        { id: 'c10-4', phrase: 'Bekir Sami Bey’e bıraktı', visualAction: 'Söz hakkı oku aktarılır.', animationId: 'yield-floor', learningPurpose: 'Kırılma anını göstermek.' },
        { id: 'c10-5', phrase: 'uluslararası alanda', visualAction: 'Meşruiyet sonucu açılır.', animationId: 'recognition', learningPurpose: 'Sonucu pekiştirmek.' },
      ],
      typography: 'TBMM’nin Diplomatik Tanınması',
      soundDesign: 'Diplomatik geçiş atmosferi.',
    },
  },
  // ── 11 ──
  {
    subtitle: 'Afganistan – 1 Mart 1921',
    badgeLabel: 'Diplomasi',
    phase: 'konu-anlatimi',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-11-afganistan',
      title: 'Afganistan ile Dostluk Antlaşması',
      learningObjective: 'Afganistan’ın TBMM’yi tanıyan ilk İslam devleti olmasını öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        '1 Mart 1921’de Afganistan ile Dostluk Antlaşması imzalandı. Bu gelişme, yeni Türk devletinin uluslararası alanda güç kazandığını gösteriyordu. Afganistan, TBMM’yi tanıyan ilk İslam devleti oldu.',
      narrationSegments: [
        { id: 's11-1', text: '1 Mart 1921’de Afganistan ile Dostluk Antlaşması imzalandı.' },
        { id: 's11-2', text: 'Bu gelişme, yeni Türk devletinin uluslararası alanda güç kazandığını gösteriyordu.' },
        { id: 's11-3', text: 'Afganistan, TBMM’yi tanıyan ilk İslam devleti oldu.' },
      ],
      visualTransformation: {
        initialState: 'Avrasya haritasında Ankara ve Kâbil konumu.',
        action: 'İki başkent arasında dostluk yayı çizilir.',
        finalState: 'Diplomatik bağ ve ilk İslam devleti sonucu.',
        physicalMovement: 'Kıvrımlı bağlantı çizgisi Ankara’dan Afganistan’a çizilir.',
        educationalMeaning: 'Uluslararası tanınmanın coğrafi boyutunu göstermek.',
      },
      cueBeats: [
        { id: 'c11-1', phrase: '1 Mart 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'afg-date', learningPurpose: 'Tarihi öğretmek.' },
        { id: 'c11-2', phrase: 'Dostluk Antlaşması', visualAction: 'Bağlantı çizgisi çizilir.', animationId: 'afg-arc', learningPurpose: 'İlişkiyi göstermek.' },
        { id: 'c11-3', phrase: 'ilk İslam devleti', visualAction: 'Sonuç kartı belirir.', animationId: 'afg-first', learningPurpose: 'Ana bilgiyi vurgulamak.' },
      ],
      typography: 'Afganistan – 1 Mart 1921',
      soundDesign: 'Hafif diplomatik geçiş.',
    },
  },
  // ── 12 ──
  {
    subtitle: 'Moskova Antlaşması – 16 Mart 1921',
    badgeLabel: 'Diplomasi',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-12-moskova',
      title: 'Moskova Antlaşması',
      learningObjective: 'Moskova Antlaşması’nın Misakımillî ve Batum açısından sonuçlarını kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        '16 Mart 1921’de Sovyet Rusya ile Moskova Antlaşması imzalandı. Sovyet Rusya, Misakımillî’yi tanıyan büyük Avrupa devletlerinden biri oldu ve kapitülasyonların kaldırılmasını kabul etti. Ancak Batum’un Gürcistan’a bırakılması, Misakımillî’den verilen ilk taviz olarak tarihe geçti.',
      narrationSegments: [
        { id: 's12-1', text: '16 Mart 1921’de Sovyet Rusya ile Moskova Antlaşması imzalandı.' },
        { id: 's12-2', text: 'Sovyet Rusya, Misakımillî’yi tanıyan büyük Avrupa devletlerinden biri oldu ve kapitülasyonların kaldırılmasını kabul etti.' },
        { id: 's12-3', text: 'Ancak Batum’un Gürcistan’a bırakılması, Misakımillî’den verilen ilk taviz olarak tarihe geçti.' },
      ],
      visualTransformation: {
        initialState: 'Kafkasya ve Doğu Karadeniz haritası.',
        action: 'Misakımillî ve kapitülasyon kazanımları açılır; ardından Batum bölgesi odaklanır.',
        finalState: 'Kazançlar ve ilk taviz (Batum) birlikte görünür.',
        physicalMovement: 'Batum pini ve diplomatik bağlantı yayı çizilir.',
        educationalMeaning: 'Antlaşmanın çift yönlü sonuçlarını göstermek.',
      },
      cueBeats: [
        { id: 'c12-1', phrase: '16 Mart 1921', visualAction: 'Tarih ve harita açılır.', animationId: 'msk-date', learningPurpose: 'Tarihi göstermek.' },
        { id: 'c12-2', phrase: 'Misakımillî’yi tanıyan', visualAction: 'İlk kazanım açılır.', animationId: 'msk-misak', learningPurpose: 'Diplomatik başarıyı göstermek.' },
        { id: 'c12-3', phrase: 'kapitülasyonların kaldırılmasını', visualAction: 'Ekonomik madde açılır.', animationId: 'msk-kapit', learningPurpose: 'Ekonomik kazanımı vurgulamak.' },
        { id: 'c12-4', phrase: 'Batum’un Gürcistan’a bırakılması', visualAction: 'Batum haritada vurgulanır.', animationId: 'msk-batum', learningPurpose: 'İlk tavizi göstermek.' },
      ],
      typography: 'Moskova Antlaşması – 16 Mart 1921',
      soundDesign: 'Harita geçişi.',
    },
  },
  // ── 13 ──
  {
    subtitle: '23 Mart – 1 Nisan 1921',
    badgeLabel: 'İkinci Zafer',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-13-ikinci-inonu',
      title: 'II. İnönü Zaferi',
      learningObjective: 'II. İnönü Muharebesi’nin gelişimini ve sonuçlarını öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        'Londra Konferansı’ndan sonuç alınamaması üzerine Yunan ordusu yeniden taarruza geçti. 23 Mart 1921’de başlayan II. İnönü Muharebesi’nde İsmet Paşa komutasındaki Türk ordusu, Yunan kuvvetlerini bir kez daha geri püskürttü. 1 Nisan 1921’de Yunan ordusu geri çekilmek zorunda kaldı.',
      narrationSegments: [
        { id: 's13-1', text: 'Londra Konferansı’ndan sonuç alınamaması üzerine Yunan ordusu yeniden taarruza geçti.' },
        { id: 's13-2', text: '23 Mart 1921’de başlayan II. İnönü Muharebesi’nde İsmet Paşa komutasındaki Türk ordusu, Yunan kuvvetlerini bir kez daha geri püskürttü.' },
        { id: 's13-3', text: '1 Nisan 1921’de Yunan ordusu geri çekilmek zorunda kaldı.' },
      ],
      visualTransformation: {
        initialState: 'İnönü cephe haritası.',
        action: 'İkinci taarruz oku savunma hattında durdurulur ve geri çekilme oku çizilir.',
        finalState: '1 Nisan 1921 zafer hattı.',
        physicalMovement: 'Saldırı ve geri çekilme okları sırayla hareket eder.',
        educationalMeaning: 'Düzenli ordunun savunma istikrarını göstermek.',
      },
      cueBeats: [
        { id: 'c13-1', phrase: 'yeniden taarruza', visualAction: 'İlerleme oku belirir.', animationId: 'inonu2-atk', learningPurpose: 'Taarruzu göstermek.' },
        { id: 'c13-2', phrase: '23 Mart 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'inonu2-date', learningPurpose: 'Tarihi vermek.' },
        { id: 'c13-3', phrase: 'geri püskürttü', visualAction: 'Türk savunması öne çıkar.', animationId: 'inonu2-def', learningPurpose: 'Başarıyı göstermek.' },
        { id: 'c13-4', phrase: '1 Nisan 1921', visualAction: 'Geri çekilme oku tamamlanır.', animationId: 'inonu2-retreat', learningPurpose: 'Sonucu göstermek.' },
      ],
      typography: 'II. İnönü – 23 Mart / 1 Nisan 1921',
      soundDesign: 'Kontrollü askerî vurgu.',
    },
  },
  // ── 14 ──
  {
    subtitle: 'Tarihî Telgraf',
    badgeLabel: 'Moral ve Güven',
    phase: 'konu-anlatimi',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-14-makus-talih',
      title: 'Milletin Makus Talihi Yenildi',
      learningObjective: 'II. İnönü Zaferi’nin Mustafa Kemal tarafından nasıl değerlendirildiğini öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        'II. İnönü Zaferi’nin ardından Mustafa Kemal Paşa, İsmet Paşa’ya gönderdiği telgrafta şu sözleri kullandı: Siz orada yalnız düşmanı değil, milletin makus talihini de yendiniz. Bu söz, zaferin Türk milleti açısından taşıdığı büyük anlamı ifade ediyordu.',
      narrationSegments: [
        { id: 's14-1', text: 'II. İnönü Zaferi’nin ardından Mustafa Kemal Paşa, İsmet Paşa’ya gönderdiği telgrafta şu sözleri kullandı:' },
        { id: 's14-2', text: 'Siz orada yalnız düşmanı değil, milletin makus talihini de yendiniz.' },
        { id: 's14-3', text: 'Bu söz, zaferin Türk milleti açısından taşıdığı büyük anlamı ifade ediyordu.' },
      ],
      visualTransformation: {
        initialState: 'Mustafa Kemal Paşa ve İsmet Paşa fotoğrafı.',
        action: 'Tarihî telgraf alıntısı kelime sırasıyla belirir ve vurgulanır.',
        finalState: 'Fotoğraf ve tarihî alıntı kartı.',
        physicalMovement: 'Fotoğrafta yumuşak yaklaşma, alıntıda odaklanma.',
        educationalMeaning: 'Zaferin psikolojik ve millî etkisini göstermek.',
      },
      cueBeats: [
        { id: 'c14-1', phrase: 'İsmet Paşa’ya gönderdiği telgrafta', visualAction: 'Telgraf başlığı açılır.', animationId: 'tg-header', learningPurpose: 'Bağlamı göstermek.' },
        { id: 'c14-2', phrase: 'milletin makus talihini', visualAction: 'Tarihî söz vurgulanır.', animationId: 'tg-quote', learningPurpose: 'Ana ifadeyi öğretmek.' },
        { id: 'c14-3', phrase: 'büyük anlamı', visualAction: 'Anlam kartı belirir.', animationId: 'tg-meaning', learningPurpose: 'Yorumu pekiştirmek.' },
      ],
      typography: 'Milletin Makus Talihi',
      soundDesign: 'Sakin, anlamlı müzik.',
    },
  },
  // ── 15 ──
  {
    subtitle: 'Nisan 1921',
    badgeLabel: 'Zorlu Sınav',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-15-aslihanlar',
      title: 'Aslıhanlar-Dumlupınar Taarruzu',
      learningObjective: 'Aslıhanlar-Dumlupınar taarruzunun başarısız olmasının etkisini kavramak.',
      archetype: 'before-after',
      narrationScript:
        'II. İnönü Zaferi’nin ardından Türk ordusu, Aslıhanlar-Dumlupınar yönünde bir taarruz gerçekleştirdi. Ancak bu girişim başarılı olamadı. Türk ordusunun taarruz gücündeki eksiklikler, Yunan ordusunun yeniden cesaret kazanmasına yol açtı.',
      narrationSegments: [
        { id: 's15-1', text: 'II. İnönü Zaferi’nin ardından Türk ordusu, Aslıhanlar-Dumlupınar yönünde bir taarruz gerçekleştirdi.' },
        { id: 's15-2', text: 'Ancak bu girişim başarılı olamadı.' },
        { id: 's15-3', text: 'Türk ordusunun taarruz gücündeki eksiklikler, Yunan ordusunun yeniden cesaret kazanmasına yol açtı.' },
      ],
      visualTransformation: {
        initialState: 'Türk taarruz oku başlangıcı.',
        action: 'Ok sınırlı ilerleyip durur; ardından karşı tarafın hazırlık oku belirir.',
        finalState: 'Taarruz gücünün henüz yeterli olmadığını gösteren durum.',
        physicalMovement: 'Ok ilerler ve durma noktasına kilitlenir.',
        educationalMeaning: 'Savaşın her aşamasının kolay olmadığını göstermek.',
      },
      cueBeats: [
        { id: 'c15-1', phrase: 'Aslıhanlar-Dumlupınar', visualAction: 'Bölge ve ok açılır.', animationId: 'asli-pin', learningPurpose: 'Harekât yerini göstermek.' },
        { id: 'c15-2', phrase: 'başarılı olamadı', visualAction: 'İlerleme durur.', animationId: 'asli-stop', learningPurpose: 'Sonucu göstermek.' },
        { id: 'c15-3', phrase: 'yeniden cesaret kazanmasına', visualAction: 'Karşı taraf hazırlık işareti.', animationId: 'asli-next', learningPurpose: 'Sonraki muharebeye bağlamak.' },
      ],
      typography: 'Aslıhanlar-Dumlupınar',
      soundDesign: 'Ölçülü gerilim.',
    },
  },
  // ── 16 ──
  {
    subtitle: 'Temmuz 1921',
    badgeLabel: 'Kritik Dönem',
    phase: 'konu-anlatimi',
    transition: 'iris-reveal',
    plan: {
      sceneId: 'bati-16-kutahya-eskisehir',
      title: 'Kütahya-Eskişehir Muharebeleri',
      learningObjective: 'Kütahya-Eskişehir Muharebeleri’nin gelişimini ve işgal edilen şehirleri öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        '10 Temmuz 1921’de Yunan ordusu büyük bir taarruz başlattı. Kütahya-Eskişehir Muharebeleri başladı. Çarpışmalar sonucunda Afyon, Kütahya ve Eskişehir Yunan işgaline uğradı. Bu gelişme, Batı Cephesi’nde Türk ordusunun yaşadığı en ağır askerî yenilgilerden biri oldu.',
      narrationSegments: [
        { id: 's16-1', text: '10 Temmuz 1921’de Yunan ordusu büyük bir taarruz başlattı.' },
        { id: 's16-2', text: 'Kütahya-Eskişehir Muharebeleri başladı.' },
        { id: 's16-3', text: 'Çarpışmalar sonucunda Afyon, Kütahya ve Eskişehir Yunan işgaline uğradı.' },
        { id: 's16-4', text: 'Bu gelişme, Batı Cephesi’nde Türk ordusunun yaşadığı en ağır askerî yenilgilerden biri oldu.' },
      ],
      visualTransformation: {
        initialState: 'Batı Anadolu haritası.',
        action: 'Afyon, Kütahya ve Eskişehir sırayla kırmızı işgal işaretleriyle belirir.',
        finalState: 'Üç önemli şehrin kaybını gösteren harita.',
        physicalMovement: 'Taarruz okları ve şehir işaretleri sırayla çizilir.',
        educationalMeaning: 'Yenilginin coğrafi kapsamını göstermek.',
      },
      cueBeats: [
        { id: 'c16-1', phrase: '10 Temmuz 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'ke-date', learningPurpose: 'Başlangıç tarihini vermek.' },
        { id: 'c16-2', phrase: 'Afyon', visualAction: 'Afyon işaretlenir.', animationId: 'ke-afyon', learningPurpose: 'İlk şehri göstermek.' },
        { id: 'c16-3', phrase: 'Kütahya', visualAction: 'Kütahya işaretlenir.', animationId: 'ke-kutahya', learningPurpose: 'İkinci şehri göstermek.' },
        { id: 'c16-4', phrase: 'Eskişehir', visualAction: 'Eskişehir işaretlenir.', animationId: 'ke-eskisehir', learningPurpose: 'Üçüncü şehri göstermek.' },
      ],
      typography: 'Kütahya – Eskişehir Muharebeleri',
      soundDesign: 'Tarihî belgesel gerilimi.',
    },
  },
  // ── 17 ──
  {
    subtitle: 'Stratejik Geri Çekilme',
    badgeLabel: 'Askerî Strateji',
    phase: 'konu-anlatimi',
    transition: 'layered-slide',
    plan: {
      sceneId: 'bati-17-sakarya-cekilme',
      title: 'Sakarya’nın Doğusuna Çekilme',
      learningObjective: 'Türk ordusunun Sakarya’nın doğusuna çekilme nedenlerini anlamak.',
      archetype: 'spatial-transformation',
      narrationScript:
        'Mustafa Kemal Paşa’nın emriyle Türk ordusu, daha fazla kayıp vermemek için Sakarya Irmağı’nın doğusuna çekildi. Bu karar bir teslimiyet değildi. Amaç, ordunun imha edilmesini önlemek ve yeniden toparlanmak için zaman kazanmaktı. Yunan ordusu ise ikmal merkezlerinden uzaklaşarak daha geniş bir alana yayıldı.',
      narrationSegments: [
        { id: 's17-1', text: 'Mustafa Kemal Paşa’nın emriyle Türk ordusu, daha fazla kayıp vermemek için Sakarya Irmağı’nın doğusuna çekildi.' },
        { id: 's17-2', text: 'Bu karar bir teslimiyet değildi.' },
        { id: 's17-3', text: 'Amaç, ordunun imha edilmesini önlemek ve yeniden toparlanmak için zaman kazanmaktı.' },
        { id: 's17-4', text: 'Yunan ordusu ise ikmal merkezlerinden uzaklaşarak daha geniş bir alana yayıldı.' },
      ],
      visualTransformation: {
        initialState: 'İç Anadolu – Eskişehir hattı.',
        action: 'Türk hattı Sakarya’nın doğusuna kayar; Yunan ikmal hattı uzar.',
        finalState: 'Yeni savunma hattı ve zorlaşan Yunan ikmali.',
        physicalMovement: 'Savunma hattı nehrin doğusuna taşınır.',
        educationalMeaning: 'Stratejik geri çekilmenin mantığını göstermek.',
      },
      cueBeats: [
        { id: 'c17-1', phrase: 'Sakarya Irmağı’nın doğusuna', visualAction: 'Geri çekilme oku çizilir.', animationId: 'sak-retreat', learningPurpose: 'Hamleyi göstermek.' },
        { id: 'c17-2', phrase: 'teslimiyet değildi', visualAction: 'Kavram düzeltme kartı açılır.', animationId: 'sak-not-surrender', learningPurpose: 'Yanılgıyı gidermek.' },
        { id: 'c17-3', phrase: 'zaman kazanmaktı', visualAction: 'Savunma hattı güçlenir.', animationId: 'sak-time', learningPurpose: 'Amacı vurgulamak.' },
        { id: 'c17-4', phrase: 'ikmal merkezlerinden uzaklaşarak', visualAction: 'Uzayan ikmal hattı gösterilir.', animationId: 'sak-supply', learningPurpose: 'Düşman dezavantajını göstermek.' },
      ],
      typography: 'Stratejik Geri Çekilme',
      soundDesign: 'Ciddi düşünsel atmosfer.',
    },
  },
  // ── 18 ──
  {
    subtitle: 'İnebolu → Ankara',
    badgeLabel: 'Lojistik Hat',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-18-istiklal-yolu',
      title: 'İstiklal Yolu',
      learningObjective: 'İstiklal Yolu’nun Millî Mücadele’deki önemini kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        'Ordunun yalnızca askerlere değil, silaha, cephaneye ve diğer askerî malzemelere de ihtiyacı vardı. İnebolu’dan Ankara’ya uzanan güzergâh, bu ihtiyaçların taşınmasında büyük rol oynadı. Bu tarihî güzergâha İstiklal Yolu adı verildi.',
      narrationSegments: [
        { id: 's18-1', text: 'Ordunun yalnızca askerlere değil, silaha, cephaneye ve diğer askerî malzemelere de ihtiyacı vardı.' },
        { id: 's18-2', text: 'İnebolu’dan Ankara’ya uzanan güzergâh, bu ihtiyaçların taşınmasında büyük rol oynadı.' },
        { id: 's18-3', text: 'Bu tarihî güzergâha İstiklal Yolu adı verildi.' },
      ],
      visualTransformation: {
        initialState: 'Karadeniz – Ankara arası harita.',
        action: 'İnebolu–Kastamonu–Çankırı–Ankara hattı çizilir ve hareketli noktalar cepheye akar.',
        finalState: 'İstiklal Yolu lojistik hattı.',
        physicalMovement: 'Lojistik noktaları hat boyunca Ankara’ya taşınır.',
        educationalMeaning: 'Cephe gerisi desteğinin önemini göstermek.',
      },
      cueBeats: [
        { id: 'c18-1', phrase: 'silaha, cephaneye', visualAction: 'Malzeme rozetleri açılır.', animationId: 'iy-items', learningPurpose: 'İhtiyaçları tanıtmak.' },
        { id: 'c18-2', phrase: 'İnebolu’dan Ankara’ya', visualAction: 'Rota çizilir.', animationId: 'iy-route', learningPurpose: 'Güzergâhı göstermek.' },
        { id: 'c18-3', phrase: 'İstiklal Yolu', visualAction: 'Rota adı belirir.', animationId: 'iy-title', learningPurpose: 'Kavramı pekiştirmek.' },
      ],
      typography: 'İnebolu → Ankara',
      soundDesign: 'Yolculuk ve hareket atmosferi.',
    },
  },
  // ── 19 ──
  {
    subtitle: '15–21 Temmuz 1921',
    badgeLabel: 'Eğitim Vizyonu',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-19-maarif-kongresi',
      title: 'Maarif Kongresi',
      learningObjective: 'Maarif Kongresi’nin toplanma amacını ve önemini kavramak.',
      archetype: 'macro-focus',
      narrationScript:
        'Millî Mücadele’nin en zor günlerinde, 15-21 Temmuz 1921 tarihleri arasında Ankara’da Maarif Kongresi toplandı. Mustafa Kemal Paşa, düşman Ankara’ya yaklaşırken bile kongrenin ertelenmesine izin vermedi. Çünkü ona göre cehaletle mücadele de düşmanla mücadele kadar önemliydi. Bu karar, bağımsızlığın yalnızca savaş alanında değil, eğitimle de korunacağını gösteriyordu.',
      narrationSegments: [
        { id: 's19-1', text: 'Millî Mücadele’nin en zor günlerinde, 15-21 Temmuz 1921 tarihleri arasında Ankara’da Maarif Kongresi toplandı.' },
        { id: 's19-2', text: 'Mustafa Kemal Paşa, düşman Ankara’ya yaklaşırken bile kongrenin ertelenmesine izin vermedi.' },
        { id: 's19-3', text: 'Çünkü ona göre cehaletle mücadele de düşmanla mücadele kadar önemliydi.' },
        { id: 's19-4', text: 'Bu karar, bağımsızlığın yalnızca savaş alanında değil, eğitimle de korunacağını gösteriyordu.' },
      ],
      visualTransformation: {
        initialState: 'Maarif Kongresi tarihî fotoğrafı.',
        action: 'Tarih, karar ve eğitim vizyonu kartları sırayla açılır.',
        finalState: 'Savaş sürerken eğitimin önemini vurgulayan sahne.',
        physicalMovement: 'Fotoğrafa yumuşak kamera yaklaşması.',
        educationalMeaning: 'Atatürk’ün eğitime verdiği önemi göstermek.',
      },
      cueBeats: [
        { id: 'c19-1', phrase: '15-21 Temmuz 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'mk-date', learningPurpose: 'Zamanlamayı göstermek.' },
        { id: 'c19-2', phrase: 'Maarif Kongresi', visualAction: 'Kongre fotoğrafı odaklanır.', animationId: 'mk-photo', learningPurpose: 'Olayı göstermek.' },
        { id: 'c19-3', phrase: 'cehaletle mücadele', visualAction: 'Ana fikir kartı belirir.', animationId: 'mk-edu', learningPurpose: 'Eğitim vizyonunu vurgulamak.' },
      ],
      typography: 'Savaş Sürerken Eğitim',
      soundDesign: 'Umut veren hafif müzik.',
    },
  },
  // ── 20 ──
  {
    subtitle: '5 Ağustos 1921',
    badgeLabel: 'Yetki Devri',
    phase: 'konu-anlatimi',
    transition: 'scale-morph',
    plan: {
      sceneId: 'bati-20-baskomutanlik',
      title: 'Başkomutanlık Kanunu',
      learningObjective: 'Başkomutanlık Kanunu’nun kabulünü ve yetki devrini öğrenmek.',
      archetype: 'interface-simulation',
      narrationScript:
        'Kütahya-Eskişehir yenilgisi Mecliste büyük tartışmalara yol açtı. Bunun üzerine Büyük Millet Meclisi, 5 Ağustos 1921’de Başkomutanlık Kanunu’nu kabul etti. Meclis, yasama ve yürütme yetkilerini üç ay süreyle Mustafa Kemal Paşa’ya devretti. Böylece savaşın yönetiminde hızlı karar alınması amaçlandı.',
      narrationSegments: [
        { id: 's20-1', text: 'Kütahya-Eskişehir yenilgisi Mecliste büyük tartışmalara yol açtı.' },
        { id: 's20-2', text: 'Bunun üzerine Büyük Millet Meclisi, 5 Ağustos 1921’de Başkomutanlık Kanunu’nu kabul etti.' },
        { id: 's20-3', text: 'Meclis, yasama ve yürütme yetkilerini üç ay süreyle Mustafa Kemal Paşa’ya devretti.' },
        { id: 's20-4', text: 'Böylece savaşın yönetiminde hızlı karar alınması amaçlandı.' },
      ],
      visualTransformation: {
        initialState: 'TBMM ve Mustafa Kemal Paşa yetki diyagramı.',
        action: 'Yasama ve yürütme akış çizgileri üç ay etiketiyle Başkomutanlığa bağlanır.',
        finalState: 'Hızlı karar mekanizmasını gösteren yetki şeması.',
        physicalMovement: 'Yetki çizgileri TBMM’den Başkomutana akar.',
        educationalMeaning: 'Olağanüstü dönemdeki hızlı karar yapısını açıklamak.',
      },
      cueBeats: [
        { id: 'c20-1', phrase: '5 Ağustos 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'bk-date', learningPurpose: 'Tarihi vermek.' },
        { id: 'c20-2', phrase: 'Başkomutanlık Kanunu', visualAction: 'TBMM belgesi açılır.', animationId: 'bk-doc', learningPurpose: 'Kararı göstermek.' },
        { id: 'c20-3', phrase: 'yasama ve yürütme', visualAction: 'İki yetki oku hareket eder.', animationId: 'bk-powers', learningPurpose: 'Devredilen yetkileri göstermek.' },
        { id: 'c20-4', phrase: 'üç ay süreyle', visualAction: 'Süre rozeti belirir.', animationId: 'bk-duration', learningPurpose: 'Süreyi vurgulamak.' },
      ],
      typography: '5 Ağustos 1921 – Başkomutanlık',
      soundDesign: 'Belge ve karar vurgusu.',
    },
  },
  // ── 21 ──
  {
    subtitle: '7–8 Ağustos 1921',
    badgeLabel: 'Millî Seferberlik',
    phase: 'konu-anlatimi',
    transition: 'layered-slide',
    plan: {
      sceneId: 'bati-21-tekalif',
      title: 'Tekalif-i Millîye Emirleri',
      learningObjective: 'Tekalif-i Millîye Emirleri’nin amacını ve kapsamını kavramak.',
      archetype: 'process-flow',
      narrationScript:
        'Başkomutan Mustafa Kemal Paşa, ordunun acil ihtiyaçlarını karşılamak amacıyla 7-8 Ağustos 1921’de Tekalif-i Millîye Emirleri’ni yayımladı. Bu emirlerle halkın elindeki giyecek, yiyecek, taşıt, binek hayvanı ve silahların belirlenen oranları orduya ayrıldı. İlçelerde komisyonlar kuruldu. Böylece Türk milleti, ordusuna büyük bir dayanışmayla destek verdi.',
      narrationSegments: [
        { id: 's21-1', text: 'Başkomutan Mustafa Kemal Paşa, ordunun acil ihtiyaçlarını karşılamak amacıyla 7-8 Ağustos 1921’de Tekalif-i Millîye Emirleri’ni yayımladı.' },
        { id: 's21-2', text: 'Bu emirlerle halkın elindeki giyecek, yiyecek, taşıt, binek hayvanı ve silahların belirlenen oranları orduya ayrıldı.' },
        { id: 's21-3', text: 'İlçelerde komisyonlar kuruldu.' },
        { id: 's21-4', text: 'Böylece Türk milleti, ordusuna büyük bir dayanışmayla destek verdi.' },
      ],
      visualTransformation: {
        initialState: 'Tekalif-i Millîye belge kartı.',
        action: 'Giyecek, yiyecek, taşıt/hayvan ve silah grupları sırayla komisyonlara bağlanır.',
        finalState: 'Topyekûn seferberlik akış şeması.',
        physicalMovement: 'Kaynak hatları komisyon merkezine birleşir.',
        educationalMeaning: 'Seferberliğin kapsamını somutlaştırmak.',
      },
      cueBeats: [
        { id: 'c21-1', phrase: '7-8 Ağustos 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'tm-date', learningPurpose: 'Tarihi vermek.' },
        { id: 'c21-2', phrase: 'giyecek, yiyecek', visualAction: 'İlk ihtiyaç grubu belirir.', animationId: 'tm-food', learningPurpose: 'Temel ihtiyaçları göstermek.' },
        { id: 'c21-3', phrase: 'taşıt, binek hayvanı ve silahların', visualAction: 'İkinci ihtiyaç grubu açılır.', animationId: 'tm-gear', learningPurpose: 'Askerî desteği göstermek.' },
        { id: 'c21-4', phrase: 'komisyonlar kuruldu', visualAction: 'Komisyon düğümü bağlanır.', animationId: 'tm-comm', learningPurpose: 'Uygulamayı göstermek.' },
      ],
      typography: 'Tekalif-i Millîye – Millî Dayanışma',
      soundDesign: 'Nesne hareketleriyle senkron efektler.',
    },
  },
  // ── 22 ──
  {
    subtitle: 'Topyekûn Millî Dayanışma',
    badgeLabel: 'Toplumsal Destek',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-22-milli-dayanisma',
      title: 'Halkın Millî Dayanışması',
      learningObjective: 'Tekalif-i Millîye sürecinde halkın katkısını anlamak.',
      archetype: 'process-flow',
      narrationScript:
        'Tekalif-i Millîye yalnızca askerî bir düzenleme değildi. Türk milleti, elindeki imkânları ordusuyla paylaştı. Kimi yiyecek sağladı, kimi giyecek, kimi taşıma aracı veya askerî malzeme sundu. İstiklal Mahkemeleri de emirlerin uygulanmasını ve güvenliğini sağladı. Bu süreç, millî dayanışmanın güçlü bir örneğiydi.',
      narrationSegments: [
        { id: 's22-1', text: 'Tekalif-i Millîye yalnızca askerî bir düzenleme değildi.' },
        { id: 's22-2', text: 'Türk milleti, elindeki imkânları ordusuyla paylaştı.' },
        { id: 's22-3', text: 'Kimi yiyecek sağladı, kimi giyecek, kimi taşıma aracı veya askerî malzeme sundu.' },
        { id: 's22-4', text: 'İstiklal Mahkemeleri de emirlerin uygulanmasını ve güvenliğini sağladı.' },
        { id: 's22-5', text: 'Bu süreç, millî dayanışmanın güçlü bir örneğiydi.' },
      ],
      visualTransformation: {
        initialState: 'Merkezde ordu ikmal noktası.',
        action: 'Yiyecek, giyecek, taşıma aracı ve İstiklal Mahkemeleri halkaları sırayla merkeze bağlanır.',
        finalState: 'Millet–Ordu bütünleşmesini gösteren şema.',
        physicalMovement: 'Kaynak düğümleri akış çizgileriyle merkeze yönelir.',
        educationalMeaning: 'Topyekûn mücadelenin gücünü göstermek.',
      },
      cueBeats: [
        { id: 'c22-1', phrase: 'elindeki imkânları', visualAction: 'Merkez düğüm açılır.', animationId: 'md-center', learningPurpose: 'Odak noktayı kurmak.' },
        { id: 'c22-2', phrase: 'yiyecek sağladı', visualAction: 'Yiyecek kolu bağlanır.', animationId: 'md-food', learningPurpose: 'İlk katkıyı göstermek.' },
        { id: 'c22-3', phrase: 'giyecek', visualAction: 'Giyecek kolu bağlanır.', animationId: 'md-clothes', learningPurpose: 'İkinci katkıyı göstermek.' },
        { id: 'c22-4', phrase: 'taşıma aracı', visualAction: 'Taşıma kolu bağlanır.', animationId: 'md-transport', learningPurpose: 'Üçüncü katkıyı göstermek.' },
        { id: 'c22-5', phrase: 'İstiklal Mahkemeleri', visualAction: 'Güvence kolu açılır.', animationId: 'md-courts', learningPurpose: 'Kurumsal desteği göstermek.' },
      ],
      typography: 'Topyekûn Millî Dayanışma',
      soundDesign: 'Umut veren hafif müzik.',
    },
  },
  // ── 23 ──
  {
    subtitle: '23 Ağustos 1921',
    badgeLabel: 'Büyük Savunma',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-23-sakarya',
      title: 'Sakarya Meydan Savaşı Başlıyor',
      learningObjective: 'Sakarya Meydan Savaşı’nın tarihini ve önemini öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        'Türk ordusu hazırlıklarını tamamladı ve 23 Ağustos 1921’de Sakarya Meydan Savaşı başladı. Muharebe geniş bir alana yayıldı. Yaklaşık 100 kilometrelik cephe boyunca şiddetli çarpışmalar yaşandı. Bu nedenle savaş, tarihe Subaylar Savaşı olarak geçti.',
      narrationSegments: [
        { id: 's23-1', text: 'Türk ordusu hazırlıklarını tamamladı ve 23 Ağustos 1921’de Sakarya Meydan Savaşı başladı.' },
        { id: 's23-2', text: 'Muharebe geniş bir alana yayıldı.' },
        { id: 's23-3', text: 'Yaklaşık 100 kilometrelik cephe boyunca şiddetli çarpışmalar yaşandı.' },
        { id: 's23-4', text: 'Bu nedenle savaş, tarihe Subaylar Savaşı olarak geçti.' },
      ],
      visualTransformation: {
        initialState: 'Sakarya bölgesi ve Ankara çevresi haritası.',
        action: '100 kilometrelik cephe çizgisi genişleyerek belirginleşir.',
        finalState: 'Geniş cepheli Sakarya savunması ve Subaylar Savaşı vurgusu.',
        physicalMovement: 'Cephe hattı harita üzerinde büyür.',
        educationalMeaning: 'Muharebenin genişliğini ve fedakârlığı göstermek.',
      },
      cueBeats: [
        { id: 'c23-1', phrase: '23 Ağustos 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'sak23-date', learningPurpose: 'Başlangıç tarihini vermek.' },
        { id: 'c23-2', phrase: '100 kilometrelik cephe', visualAction: 'Mesafe bandı çizilir.', animationId: 'sak23-100km', learningPurpose: 'Ölçeği göstermek.' },
        { id: 'c23-3', phrase: 'Subaylar Savaşı', visualAction: 'Kavram etiketi belirir.', animationId: 'sak23-subay', learningPurpose: 'Tarihî adını öğretmek.' },
      ],
      typography: 'Sakarya Meydan Savaşı',
      soundDesign: 'Kontrollü savaş atmosferi.',
    },
  },
  // ── 24 ──
  {
    subtitle: 'Bütün Vatan Savunmadır',
    badgeLabel: 'Askerî Doktrin',
    phase: 'konu-anlatimi',
    transition: 'scale-morph',
    plan: {
      sceneId: 'bati-24-sathi-mudafaa',
      title: 'Sathı Müdafaa Stratejisi',
      learningObjective: 'Alan savunması stratejisini geleneksel çizgi savunmasından ayırt etmek.',
      archetype: 'spatial-transformation',
      narrationScript:
        'Başkomutan Mustafa Kemal Paşa, Sakarya Savaşı sırasında çok önemli bir emir verdi: Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır. Bu stratejide savunma yalnızca tek bir çizgi üzerinde yapılmıyordu. Düşmanın ilerlediği her bölgede yeni bir savunma hattı oluşturuluyordu. Böylece bir noktanın kaybedilmesi bütün savunmanın sona ermesi anlamına gelmiyordu.',
      narrationSegments: [
        { id: 's24-1', text: 'Başkomutan Mustafa Kemal Paşa, Sakarya Savaşı sırasında çok önemli bir emir verdi:' },
        { id: 's24-2', text: 'Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.' },
        { id: 's24-3', text: 'Bu stratejide savunma yalnızca tek bir çizgi üzerinde yapılmıyordu.' },
        { id: 's24-4', text: 'Düşmanın ilerlediği her bölgede yeni bir savunma hattı oluşturuluyordu.' },
        { id: 's24-5', text: 'Böylece bir noktanın kaybedilmesi bütün savunmanın sona ermesi anlamına gelmiyordu.' },
      ],
      visualTransformation: {
        initialState: 'Tek bir dikey çizgi savunması (Hattı müdafaa).',
        action: 'Tek çizgi kırılsa da yerini çok katmanlı alan savunması (Sathı müdafaa) alır.',
        finalState: 'Kırılmaz çok noktalı vatan savunması.',
        physicalMovement: 'Çizgi genişleyip çoklu savunma ağına dönüşür.',
        educationalMeaning: 'Sathı müdafaa kavramını somutlaştırmak.',
      },
      cueBeats: [
        { id: 'c24-1', phrase: 'Hattı müdafaa yoktur', visualAction: 'Tek çizgi görünür.', animationId: 'sm-line', learningPurpose: 'Eski yöntemi göstermek.' },
        { id: 'c24-2', phrase: 'sathı müdafaa vardır', visualAction: 'Alan savunması açılır.', animationId: 'sm-area', learningPurpose: 'Yeni yöntemi göstermek.' },
        { id: 'c24-3', phrase: 'yeni bir savunma hattı', visualAction: 'Yedek savunma noktaları belirir.', animationId: 'sm-nodes', learningPurpose: 'Esnekliği göstermek.' },
        { id: 'c24-4', phrase: 'sona ermesi anlamına gelmiyordu', visualAction: 'Tam savunma ağı vurgulanır.', animationId: 'sm-complete', learningPurpose: 'Sonucu pekiştirmek.' },
      ],
      typography: 'Hattı Müdafaa Değil, Sathı Müdafaa',
      soundDesign: 'Stratejik vurgu.',
    },
  },
  // ── 25 ──
  {
    subtitle: '23 Ağustos – 13 Eylül 1921',
    badgeLabel: 'Zaman Akışı',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-25-22-gun',
      title: '22 Gün 22 Gece',
      learningObjective: 'Sakarya Meydan Savaşı’nın süresini ve sonucunu öğrenmek.',
      archetype: 'data-visualization',
      narrationScript:
        'Sakarya Meydan Savaşı 22 gün 22 gece sürdü. Uzun ve zorlu çarpışmalar sonunda Türk ordusu büyük bir zafer kazandı. Yunan ordusu Sakarya Irmağı’nın batısına çekilmek zorunda kaldı. Böylece savaşın askerî dengesi Türk ordusu lehine değişti.',
      narrationSegments: [
        { id: 's25-1', text: 'Sakarya Meydan Savaşı 22 gün 22 gece sürdü.' },
        { id: 's25-2', text: 'Uzun ve zorlu çarpışmalar sonunda Türk ordusu büyük bir zafer kazandı.' },
        { id: 's25-3', text: 'Yunan ordusu Sakarya Irmağı’nın batısına çekilmek zorunda kaldı.' },
        { id: 's25-4', text: 'Böylece savaşın askerî dengesi Türk ordusu lehine değişti.' },
      ],
      visualTransformation: {
        initialState: '1’den 22’ye gün zaman çizelgesi.',
        action: 'Gün çubuğu 22 güne dolar, ardından askerî denge göstergesi Türk lehine döner.',
        finalState: '22 gün 22 gece sonunda kazanılan dönüm noktası.',
        physicalMovement: 'Zaman sayacı ve denge çubuğu ilerler.',
        educationalMeaning: 'Savaşın uzunluğunu ve dönüm noktası etkisini göstermek.',
      },
      cueBeats: [
        { id: 'c25-1', phrase: '22 gün 22 gece', visualAction: '22 günlük sayaç ilerler.', animationId: 'd22-bar', learningPurpose: 'Süreyi görselleştirmek.' },
        { id: 'c25-2', phrase: 'büyük bir zafer', visualAction: 'Zafer etiketi belirir.', animationId: 'd22-win', learningPurpose: 'Sonucu göstermek.' },
        { id: 'c25-3', phrase: 'batısına çekilmek', visualAction: 'Çekilme yönü gösterilir.', animationId: 'd22-retreat', learningPurpose: 'Coğrafi sonucu göstermek.' },
        { id: 'c25-4', phrase: 'askerî dengesi', visualAction: 'Denge ibresi değişir.', animationId: 'd22-balance', learningPurpose: 'Tarihsel dönüşümü vurgulamak.' },
      ],
      typography: '22 Gün – 22 Gece',
      soundDesign: 'Zaman ilerleyişi ve zafer vurgusu.',
    },
  },
  // ── 26 ──
  {
    subtitle: '19 Eylül 1921',
    badgeLabel: 'Onur ve Rütbe',
    phase: 'konu-anlatimi',
    transition: 'layered-slide',
    plan: {
      sceneId: 'bati-26-gazi-maresal',
      title: 'Gazi ve Mareşal',
      learningObjective: 'Sakarya Zaferi sonrasında Mustafa Kemal’e verilen unvan ve rütbeyi öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        'Sakarya Zaferi’nin ardından Büyük Millet Meclisi, Mustafa Kemal Paşa’ya Gazi unvanını ve Mareşal rütbesini verdi. Bu gelişme, kazanılan zaferin askerî ve millî öneminin bir göstergesiydi.',
      narrationSegments: [
        { id: 's26-1', text: 'Sakarya Zaferi’nin ardından Büyük Millet Meclisi, Mustafa Kemal Paşa’ya Gazi unvanını ve Mareşal rütbesini verdi.' },
        { id: 's26-2', text: 'Bu gelişme, kazanılan zaferin askerî ve millî öneminin bir göstergesiydi.' },
      ],
      visualTransformation: {
        initialState: 'Mustafa Kemal Paşa fotoğrafı.',
        action: 'Gazi ve Mareşal rozetleri sırayla belirir.',
        finalState: 'İki tarihî unvan birlikte görünür.',
        physicalMovement: 'Fotoğrafa yumuşak zoom-in.',
        educationalMeaning: 'TBMM’nin zaferi taçlandıran kararını göstermek.',
      },
      cueBeats: [
        { id: 'c26-1', phrase: 'Gazi unvanını', visualAction: 'Gazi kartı açılır.', animationId: 'gm-gazi', learningPurpose: 'İlk unvanı göstermek.' },
        { id: 'c26-2', phrase: 'Mareşal rütbesini', visualAction: 'Mareşal kartı açılır.', animationId: 'gm-maresal', learningPurpose: 'Rütbeyi göstermek.' },
        { id: 'c26-3', phrase: 'göstergesiydi', visualAction: 'Tarihî anlam vurgulanır.', animationId: 'gm-note', learningPurpose: 'Önemi pekiştirmek.' },
      ],
      typography: 'Gazi – Mareşal',
      soundDesign: 'Ölçülü başarı vurgusu.',
    },
  },
  // ── 27 ──
  {
    subtitle: '13 Ekim 1921',
    badgeLabel: 'Doğu Sınırı',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-27-kars',
      title: 'Kars Antlaşması',
      learningObjective: 'Kars Antlaşması’nın doğu sınırına etkisini öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        'Sakarya Zaferi’nin ardından diplomatik başarılar da devam etti. 13 Ekim 1921’de Kafkas Cumhuriyetleri ile Kars Antlaşması imzalandı. Bu antlaşma sayesinde Türkiye’nin doğu sınırı kesinleşti.',
      narrationSegments: [
        { id: 's27-1', text: 'Sakarya Zaferi’nin ardından diplomatik başarılar da devam etti.' },
        { id: 's27-2', text: '13 Ekim 1921’de Kafkas Cumhuriyetleri ile Kars Antlaşması imzalandı.' },
        { id: 's27-3', text: 'Bu antlaşma sayesinde Türkiye’nin doğu sınırı kesinleşti.' },
      ],
      visualTransformation: {
        initialState: 'Doğu Anadolu – Kafkasya haritası.',
        action: 'Kars ve Kafkas Cumhuriyetleri vurgulanıp doğu sınırı kilitlenir.',
        finalState: 'Kesinleşen doğu sınırı.',
        physicalMovement: 'Sınır çizgisi çizilip belirginleşir.',
        educationalMeaning: 'Askerî zaferin diplomatik etkisini göstermek.',
      },
      cueBeats: [
        { id: 'c27-1', phrase: '13 Ekim 1921', visualAction: 'Tarih açılır.', animationId: 'kars-date', learningPurpose: 'Tarihi vermek.' },
        { id: 'c27-2', phrase: 'Kafkas Cumhuriyetleri', visualAction: 'Bölge işaretlenir.', animationId: 'kars-caucasus', learningPurpose: 'Tarafları göstermek.' },
        { id: 'c27-3', phrase: 'doğu sınırı kesinleşti', visualAction: 'Sınır hattı sabitlenir.', animationId: 'kars-border', learningPurpose: 'Sonucu vurgulamak.' },
      ],
      typography: 'Kars Antlaşması – 13 Ekim 1921',
      soundDesign: 'Diplomatik geçiş.',
    },
  },
  // ── 28 ──
  {
    subtitle: '20 Ekim 1921',
    badgeLabel: 'Güney Cephesi',
    phase: 'konu-anlatimi',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-28-ankara-antlasmasi',
      title: 'Ankara Antlaşması',
      learningObjective: 'Ankara Antlaşması’nın Fransa ve Güney Cephesi açısından önemini öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        '20 Ekim 1921’de Fransa ile Ankara Antlaşması imzalandı. Fransa, TBMM’yi ve Misakımillî’yi tanıyan ilk İtilaf devleti oldu. Antlaşma sonucunda Güney Cephesi kapandı ve Fransız birlikleri işgal ettikleri bölgelerden çekilmeye başladı. Hatay ise özerk bir yönetime kavuştu.',
      narrationSegments: [
        { id: 's28-1', text: '20 Ekim 1921’de Fransa ile Ankara Antlaşması imzalandı.' },
        { id: 's28-2', text: 'Fransa, TBMM’yi ve Misakımillî’yi tanıyan ilk İtilaf devleti oldu.' },
        { id: 's28-3', text: 'Antlaşma sonucunda Güney Cephesi kapandı ve Fransız birlikleri işgal ettikleri bölgelerden çekilmeye başladı.' },
        { id: 's28-4', text: 'Hatay ise özerk bir yönetime kavuştu.' },
      ],
      visualTransformation: {
        initialState: 'Güney Anadolu haritası.',
        action: 'Fransız çekilme okları güneye yönelir; Güney Cephesi kapanır ve Hatay vurgulanır.',
        finalState: 'Kapanan Güney Cephesi ve Hatay özel durumu.',
        physicalMovement: 'Çekilme okları çizilir ve Hatay pini belirir.',
        educationalMeaning: 'Diplomatik başarının askerî cepheyi kapatmasını göstermek.',
      },
      cueBeats: [
        { id: 'c28-1', phrase: '20 Ekim 1921', visualAction: 'Tarih rozeti açılır.', animationId: 'ank-date', learningPurpose: 'Tarihi vermek.' },
        { id: 'c28-2', phrase: 'ilk İtilaf devleti', visualAction: 'Tanınma kartı belirir.', animationId: 'ank-first', learningPurpose: 'Önemi vurgulamak.' },
        { id: 'c28-3', phrase: 'Güney Cephesi kapandı', visualAction: 'Çekilme okları çizilir.', animationId: 'ank-close', learningPurpose: 'Sonucu göstermek.' },
        { id: 'c28-4', phrase: 'Hatay', visualAction: 'Hatay vurgulanır.', animationId: 'ank-hatay', learningPurpose: 'Özel durumu göstermek.' },
      ],
      typography: 'Ankara Antlaşması – 20 Ekim 1921',
      soundDesign: 'Diplomatik başarı vurgusu.',
    },
  },
  // ── 29 ──
  {
    subtitle: 'Bir Yıllık Hazırlık',
    badgeLabel: 'Taarruz Hazırlığı',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-29-hazirlik',
      title: 'Büyük Taarruz Öncesi Hazırlık',
      learningObjective: 'Sakarya Zaferi sonrasında Büyük Taarruz’a kadar yapılan hazırlıkları öğrenmek.',
      archetype: 'process-flow',
      narrationScript:
        'Sakarya Zaferi’nden sonra Türk ordusu, düşmanı tamamen yurttan atmak için yaklaşık bir yıl hazırlık yaptı. Askerlerin eğitimi geliştirildi, askerî malzemeler tamamlandı ve ordunun taarruz gücü artırıldı. Başkomutanlık süresi de süresiz uzatıldı. Artık son büyük harekât için hazırlıklar tamamlanıyordu.',
      narrationSegments: [
        { id: 's29-1', text: 'Sakarya Zaferi’nden sonra Türk ordusu, düşmanı tamamen yurttan atmak için yaklaşık bir yıl hazırlık yaptı.' },
        { id: 's29-2', text: 'Askerlerin eğitimi geliştirildi, askerî malzemeler tamamlandı ve ordunun taarruz gücü artırıldı.' },
        { id: 's29-3', text: 'Başkomutanlık süresi de süresiz uzatıldı.' },
        { id: 's29-4', text: 'Artık son büyük harekât için hazırlıklar tamamlanıyordu.' },
      ],
      visualTransformation: {
        initialState: 'Hazırlık süreci başlangıç noktası.',
        action: 'Eğitim, malzeme ve süresiz Başkomutanlık adımları sırayla tamamlanır.',
        finalState: 'Taarruza hazır düzenli ordu.',
        physicalMovement: 'Üç hazırlık adımı ilerleme çubuğuyla birleşir.',
        educationalMeaning: 'Büyük Taarruz’un planlı bir hazırlıkla kazanıldığını göstermek.',
      },
      cueBeats: [
        { id: 'c29-1', phrase: 'yaklaşık bir yıl', visualAction: 'Zaman bandı açılır.', animationId: 'hz-year', learningPurpose: 'Süreyi göstermek.' },
        { id: 'c29-2', phrase: 'Askerlerin eğitimi', visualAction: 'Eğitim adımı tamamlanır.', animationId: 'hz-train', learningPurpose: 'İlk hazırlığı göstermek.' },
        { id: 'c29-3', phrase: 'askerî malzemeler', visualAction: 'Lojistik adımı tamamlanır.', animationId: 'hz-supply', learningPurpose: 'İkinci hazırlığı göstermek.' },
        { id: 'c29-4', phrase: 'süresiz uzatıldı', visualAction: 'Komuta adımı tamamlanır.', animationId: 'hz-cmd', learningPurpose: 'Yönetim gücünü göstermek.' },
      ],
      typography: 'Bir Yıllık Hazırlık',
      soundDesign: 'Yükselen belgesel müziği.',
    },
  },
  // ── 30 ──
  {
    subtitle: '26 Ağustos 1922',
    badgeLabel: 'Büyük Taarruz',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-30-kocatepe',
      title: 'Kocatepe ve Büyük Taarruz',
      learningObjective: 'Büyük Taarruz’un başlangıç tarihini ve yerini öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        '26 Ağustos 1922 sabahı... Afyon Kocatepe’de beklenen büyük harekât başladı. Mustafa Kemal Paşa’nın başkomutanlığında Türk ordusu, düşman kuvvetlerine karşı taarruza geçti. Yaklaşık bir yıllık hazırlık artık sahaya yansıyordu.',
      narrationSegments: [
        { id: 's30-1', text: '26 Ağustos 1922 sabahı... Afyon Kocatepe’de beklenen büyük harekât başladı.' },
        { id: 's30-2', text: 'Mustafa Kemal Paşa’nın başkomutanlığında Türk ordusu, düşman kuvvetlerine karşı taarruza geçti.' },
        { id: 's30-3', text: 'Yaklaşık bir yıllık hazırlık artık sahaya yansıyordu.' },
      ],
      visualTransformation: {
        initialState: 'Kocatepe tarihî fotoğrafı.',
        action: 'Tarih, Afyon Kocatepe ve taarruz başlangıcı sırayla vurgulanır.',
        finalState: 'Büyük Taarruz başlangıç sahnesi.',
        physicalMovement: 'Kocatepe fotoğrafına yavaş kamera yaklaşması.',
        educationalMeaning: 'Harekâtın tarihî sembolünü göstermek.',
      },
      cueBeats: [
        { id: 'c30-1', phrase: '26 Ağustos 1922', visualAction: 'Tarih rozeti açılır.', animationId: 'koc-date', learningPurpose: 'Başlangıç tarihini vermek.' },
        { id: 'c30-2', phrase: 'Afyon Kocatepe', visualAction: 'Konum vurgulanır.', animationId: 'koc-loc', learningPurpose: 'Yeri göstermek.' },
        { id: 'c30-3', phrase: 'taarruza geçti', visualAction: 'Sonuç kartı belirir.', animationId: 'koc-go', learningPurpose: 'Harekâtın başladığını vurgulamak.' },
      ],
      typography: '26 Ağustos 1922 – Büyük Taarruz',
      soundDesign: 'Sinematik yükseliş.',
    },
  },
  // ── 31 ──
  {
    subtitle: 'Afyon’dan Başlayan Harekât',
    badgeLabel: 'Taarruz Planı',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-31-taarruz-haritasi',
      title: 'Büyük Taarruz Harekâtı',
      learningObjective: 'Büyük Taarruz’un askerî ilerleyişini anlamak.',
      archetype: 'timeline-map',
      narrationScript:
        'Büyük Taarruz, Fevzi Paşa’nın hazırladığı askerî plan doğrultusunda yürütüldü. Türk ordusu, Afyon bölgesindeki düşman savunmasını aşarak ilerlemeye başladı. Harekâtın temel amacı, Yunan ana kuvvetlerini etkisiz hâle getirerek işgali sona erdirmekti.',
      narrationSegments: [
        { id: 's31-1', text: 'Büyük Taarruz, Fevzi Paşa’nın hazırladığı askerî plan doğrultusunda yürütüldü.' },
        { id: 's31-2', text: 'Türk ordusu, Afyon bölgesindeki düşman savunmasını aşarak ilerlemeye başladı.' },
        { id: 's31-3', text: 'Harekâtın temel amacı, Yunan ana kuvvetlerini etkisiz hâle getirerek işgali sona erdirmekti.' },
      ],
      visualTransformation: {
        initialState: 'Afyon merkezli Batı Anadolu haritası.',
        action: 'Türk taarruz okları savunma hattını yararak batıya ilerler.',
        finalState: 'Çevrilme ve ilerleme harekâtı.',
        physicalMovement: 'Oklar Afyon’dan batıya hareket eder.',
        educationalMeaning: 'Planlı harekâtın yönünü göstermek.',
      },
      cueBeats: [
        { id: 'c31-1', phrase: 'Fevzi Paşa', visualAction: 'Plan bilgisi açılır.', animationId: 'bt-fevzi', learningPurpose: 'Planlayıcıyı tanıtmak.' },
        { id: 'c31-2', phrase: 'Afyon bölgesindeki', visualAction: 'Afyon hattı yakınlaşır.', animationId: 'bt-afyon', learningPurpose: 'Yarma noktasını göstermek.' },
        { id: 'c31-3', phrase: 'etkisiz hâle getirerek', visualAction: 'Çevirme okları tamamlanır.', animationId: 'bt-goal', learningPurpose: 'Stratejik hedefi vurgulamak.' },
      ],
      typography: 'Afyon’dan Başlayan Büyük Harekât',
      soundDesign: 'Askerî hareket atmosferi.',
    },
  },
  // ── 32 ──
  {
    subtitle: '30 Ağustos 1922',
    badgeLabel: 'Büyük Zafer',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-32-dumlupinar',
      title: 'Başkomutanlık Meydan Muharebesi',
      learningObjective: '30 Ağustos 1922 tarihli Başkomutanlık Meydan Muharebesi’nin önemini kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        '30 Ağustos 1922’de Dumlupınar’da Başkomutanlık Meydan Muharebesi gerçekleşti. Türk ordusu, Yunan ana kuvvetlerini ağır bir yenilgiye uğrattı. Yunan ordusunun başkomutanı General Trikupis esir alındı. Bu zafer, Büyük Taarruz’un kesin sonucunu belirledi.',
      narrationSegments: [
        { id: 's32-1', text: '30 Ağustos 1922’de Dumlupınar’da Başkomutanlık Meydan Muharebesi gerçekleşti.' },
        { id: 's32-2', text: 'Türk ordusu, Yunan ana kuvvetlerini ağır bir yenilgiye uğrattı.' },
        { id: 's32-3', text: 'Yunan ordusunun başkomutanı General Trikupis esir alındı.' },
        { id: 's32-4', text: 'Bu zafer, Büyük Taarruz’un kesin sonucunu belirledi.' },
      ],
      visualTransformation: {
        initialState: 'Dumlupınar bölgesi haritası.',
        action: 'Türk birlikleri Dumlupınar çevresini kuşatır; Trikupis bilgisi ve 30 Ağustos sonucu açılır.',
        finalState: 'Kesin zaferin tarihî haritası.',
        physicalMovement: 'Kuşatma çemberi ve zafer etiketi belirir.',
        educationalMeaning: '30 Ağustos’un kesin sonucunu göstermek.',
      },
      cueBeats: [
        { id: 'c32-1', phrase: '30 Ağustos 1922', visualAction: 'Tarih rozeti açılır.', animationId: 'dm-date', learningPurpose: 'Zafer tarihini vermek.' },
        { id: 'c32-2', phrase: 'Dumlupınar’da', visualAction: 'Dumlupınar vurgulanır.', animationId: 'dm-loc', learningPurpose: 'Yeri göstermek.' },
        { id: 'c32-3', phrase: 'General Trikupis', visualAction: 'Esir alınma kartı açılır.', animationId: 'dm-trik', learningPurpose: 'Kesin yenilgiyi göstermek.' },
      ],
      typography: '30 Ağustos 1922 – Büyük Zafer',
      soundDesign: 'Kontrollü zafer müziği.',
    },
  },
  // ── 33 ──
  {
    subtitle: '9 Eylül 1922 – İzmir’in Kurtuluşu',
    badgeLabel: 'Kurtuluş',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-33-izmir',
      title: 'Ordular İlk Hedefiniz Akdeniz',
      learningObjective: 'Büyük Taarruz sonrasında Batı Anadolu’nun kurtuluş sürecini öğrenmek.',
      archetype: 'timeline-map',
      narrationScript:
        'Mustafa Kemal Paşa, ordulara şu emri verdi: Ordular, ilk hedefiniz Akdeniz’dir. İleri! Türk ordusu ilerleyişini sürdürdü. 9 Eylül 1922’de İzmir’e, 10 Eylül’de Bursa’ya ulaşıldı. 18 Eylül 1922 itibarıyla Batı Anadolu Yunan işgalinden tamamen temizlendi.',
      narrationSegments: [
        { id: 's33-1', text: 'Mustafa Kemal Paşa, ordulara şu emri verdi: Ordular, ilk hedefiniz Akdeniz’dir. İleri!' },
        { id: 's33-2', text: 'Türk ordusu ilerleyişini sürdürdü.' },
        { id: 's33-3', text: '9 Eylül 1922’de İzmir’e, 10 Eylül’de Bursa’ya ulaşıldı.' },
        { id: 's33-4', text: '18 Eylül 1922 itibarıyla Batı Anadolu Yunan işgalinden tamamen temizlendi.' },
      ],
      visualTransformation: {
        initialState: 'Batı Anadolu haritası.',
        action: 'İlerleme okları İzmir ve Bursa’ya ulaşır; kurtuluş tarihleri sırayla açılır.',
        finalState: '18 Eylül 1922 kurtarılmış Batı Anadolu.',
        physicalMovement: 'Oklar Ege ve Marmara yönünde ilerler.',
        educationalMeaning: 'Batı Anadolu’nun kurtuluş kronolojisini göstermek.',
      },
      cueBeats: [
        { id: 'c33-1', phrase: 'ilk hedefiniz Akdeniz’dir', visualAction: 'Tarihî emir açılır.', animationId: 'iz-order', learningPurpose: 'Emri göstermek.' },
        { id: 'c33-2', phrase: '9 Eylül 1922', visualAction: 'İzmir işaretlenir.', animationId: 'iz-9sep', learningPurpose: 'İzmir tarihini vermek.' },
        { id: 'c33-3', phrase: '10 Eylül’de Bursa', visualAction: 'Bursa işaretlenir.', animationId: 'iz-10sep', learningPurpose: 'Bursa tarihini vermek.' },
        { id: 'c33-4', phrase: '18 Eylül 1922', visualAction: 'Tam kurtuluş vurgulanır.', animationId: 'iz-18sep', learningPurpose: 'Sonucu göstermek.' },
      ],
      typography: '9 Eylül 1922 – İzmir’in Kurtuluşu',
      soundDesign: 'Zafer ve ilerleyiş atmosferi.',
    },
  },
  // ── 34 ──
  {
    subtitle: '11 Ekim 1922',
    badgeLabel: 'Ateşkes',
    phase: 'konu-anlatimi',
    transition: 'layered-slide',
    plan: {
      sceneId: 'bati-34-mudanya',
      title: 'Mudanya Ateşkes Antlaşması',
      learningObjective: 'Mudanya Ateşkes Antlaşması’nın askerî ve diplomatik sonuçlarını kavramak.',
      archetype: 'macro-focus',
      narrationScript:
        'Büyük Taarruz sonrasında Türk ordusunun İstanbul ve Boğazlar yönünde ilerlemesi, İtilaf devletlerini barış görüşmelerine yöneltti. 11 Ekim 1922’de Mudanya Ateşkes Antlaşması imzalandı. Görüşmeleri TBMM adına İsmet Paşa yürüttü. Doğu Trakya, İstanbul ve Boğazlar savaş yapılmadan kurtarıldı. Böylece Millî Mücadele’nin silahlı dönemi sona erdi.',
      narrationSegments: [
        { id: 's34-1', text: 'Büyük Taarruz sonrasında Türk ordusunun İstanbul ve Boğazlar yönünde ilerlemesi, İtilaf devletlerini barış görüşmelerine yöneltti.' },
        { id: 's34-2', text: '11 Ekim 1922’de Mudanya Ateşkes Antlaşması imzalandı.' },
        { id: 's34-3', text: 'Görüşmeleri TBMM adına İsmet Paşa yürüttü.' },
        { id: 's34-4', text: 'Doğu Trakya, İstanbul ve Boğazlar savaş yapılmadan kurtarıldı.' },
        { id: 's34-5', text: 'Böylece Millî Mücadele’nin silahlı dönemi sona erdi.' },
      ],
      visualTransformation: {
        initialState: 'Mudanya Konferansı tarihî fotoğrafı.',
        action: 'İsmet Paşa bilgisi, kurtarılan bölgeler ve silahlı dönemin sonu sırayla açılır.',
        finalState: 'Askerî dönemden diplomasiye geçiş.',
        physicalMovement: 'Fotoğrafta yumuşak yaklaşma, yan kartlarda sıralı belirme.',
        educationalMeaning: 'Mudanya’nın kansız zafer niteliğini göstermek.',
      },
      cueBeats: [
        { id: 'c34-1', phrase: '11 Ekim 1922', visualAction: 'Tarih rozeti açılır.', animationId: 'mud-date', learningPurpose: 'Tarihi vermek.' },
        { id: 'c34-2', phrase: 'İsmet Paşa yürüttü', visualAction: 'Temsilci bilgisi belirir.', animationId: 'mud-ismet', learningPurpose: 'Temsilciyi göstermek.' },
        { id: 'c34-3', phrase: 'Doğu Trakya, İstanbul ve Boğazlar', visualAction: 'Bölgeler listelenir.', animationId: 'mud-regions', learningPurpose: 'Kazanımı göstermek.' },
        { id: 'c34-4', phrase: 'silahlı dönemi sona erdi', visualAction: 'Sonuç bandı açılır.', animationId: 'mud-end', learningPurpose: 'Dönem değişimini vurgulamak.' },
      ],
      typography: 'Mudanya – 11 Ekim 1922',
      soundDesign: 'Sakin diplomatik müziğe geçiş.',
    },
  },
  // ── 35 ──
  {
    subtitle: '1 Kasım 1922',
    badgeLabel: 'Saltanatın Kaldırılması',
    phase: 'konu-anlatimi',
    transition: 'scale-morph',
    plan: {
      sceneId: 'bati-35-lozan-yolu',
      title: 'Lozan’a Giden Yol',
      learningObjective: 'Lozan Konferansı öncesinde saltanatın kaldırılmasının nedenini kavramak.',
      archetype: 'process-flow',
      narrationScript:
        'İtilaf devletleri, Lozan Barış Konferansı’na hem TBMM Hükûmetini hem de İstanbul Hükûmetini davet etti. Bu durum Türk milletinin tek temsilcisinin kim olduğu konusunda yeni bir sorun oluşturuyordu. Büyük Millet Meclisi, 1 Kasım 1922’de saltanatı kaldırdı. Böylece Türk milletinin tek temsilcisinin TBMM olduğu açıkça ortaya kondu.',
      narrationSegments: [
        { id: 's35-1', text: 'İtilaf devletleri, Lozan Barış Konferansı’na hem TBMM Hükûmetini hem de İstanbul Hükûmetini davet etti.' },
        { id: 's35-2', text: 'Bu durum Türk milletinin tek temsilcisinin kim olduğu konusunda yeni bir sorun oluşturuyordu.' },
        { id: 's35-3', text: 'Büyük Millet Meclisi, 1 Kasım 1922’de saltanatı kaldırdı.' },
        { id: 's35-4', text: 'Böylece Türk milletinin tek temsilcisinin TBMM olduğu açıkça ortaya kondu.' },
      ],
      visualTransformation: {
        initialState: 'İkili temsil düğümleri (İstanbul Hükûmeti & TBMM).',
        action: '1 Kasım 1922 kararıyla İstanbul Hükûmeti düğümü kapanır, TBMM tek temsilci olur.',
        finalState: 'Tek temsilci: TBMM.',
        physicalMovement: 'İkili yapı tek merkezî düğüme dönüşür.',
        educationalMeaning: 'Lozan öncesi siyasi birliğin sağlanmasını göstermek.',
      },
      cueBeats: [
        { id: 'c35-1', phrase: 'İstanbul Hükûmetini davet etti', visualAction: 'İkili yapı görünür.', animationId: 'lz-dual', learningPurpose: 'Sorunu göstermek.' },
        { id: 'c35-2', phrase: '1 Kasım 1922', visualAction: 'Tarih rozeti belirir.', animationId: 'lz-1nov', learningPurpose: 'Karar tarihini vermek.' },
        { id: 'c35-3', phrase: 'saltanatı kaldırdı', visualAction: 'İstanbul Hükûmeti kalkar.', animationId: 'lz-abolish', learningPurpose: 'Değişimi göstermek.' },
        { id: 'c35-4', phrase: 'tek temsilcisinin TBMM', visualAction: 'Tek temsilci vurgusu.', animationId: 'lz-sole', learningPurpose: 'Sonucu pekiştirmek.' },
      ],
      typography: '1 Kasım 1922 – Saltanatın Kaldırılması',
      soundDesign: 'Siyasi dönüşüm vurgusu.',
    },
  },
  // ── 36 ──
  {
    subtitle: 'Bağımsızlık Masada Savunuluyor',
    badgeLabel: 'Müzakereler',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-36-lozan-konferansi',
      title: 'Lozan Konferansı',
      learningObjective: 'Lozan görüşmelerini ve Türk heyetinin temel tutumunu öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        'Lozan Konferansı’nda Türk heyetine Dışişleri Bakanı İsmet Paşa başkanlık etti. Türk heyetine, kapitülasyonlar ve Ermeni yurdu konusunda kesinlikle taviz verilmemesi talimatı verilmişti. Musul, Boğazlar ve borçlar gibi konulardaki anlaşmazlıklar nedeniyle görüşmeler Şubat 1923’te kesintiye uğradı.',
      narrationSegments: [
        { id: 's36-1', text: 'Lozan Konferansı’nda Türk heyetine Dışişleri Bakanı İsmet Paşa başkanlık etti.' },
        { id: 's36-2', text: 'Türk heyetine, kapitülasyonlar ve Ermeni yurdu konusunda kesinlikle taviz verilmemesi talimatı verilmişti.' },
        { id: 's36-3', text: 'Musul, Boğazlar ve borçlar gibi konulardaki anlaşmazlıklar nedeniyle görüşmeler Şubat 1923’te kesintiye uğradı.' },
      ],
      visualTransformation: {
        initialState: 'Lozan Konferansı tarihî fotoğrafı.',
        action: 'Kırmızı çizgi konular (kapitülasyonlar, Ermeni yurdu) ve tartışmalı başlıklar açılır.',
        finalState: 'Zorlu diplomatik müzakere tablosu.',
        physicalMovement: 'Fotoğrafta yumuşak kaydırma, konu kartlarında sıralı açılış.',
        educationalMeaning: 'Türk heyetinin bağımsızlık kararlılığını göstermek.',
      },
      cueBeats: [
        { id: 'c36-1', phrase: 'İsmet Paşa başkanlık', visualAction: 'Heyet başkanı vurgulanır.', animationId: 'lc-ismet', learningPurpose: 'Temsilciyi göstermek.' },
        { id: 'c36-2', phrase: 'kapitülasyonlar ve Ermeni yurdu', visualAction: 'Kırmızı çizgi kartı açılır.', animationId: 'lc-redlines', learningPurpose: 'Taviz verilmeyen konuları göstermek.' },
        { id: 'c36-3', phrase: 'kesintiye uğradı', visualAction: 'Şubat 1923 ara bilgisi açılır.', animationId: 'lc-pause', learningPurpose: 'Sürecin zorluğunu göstermek.' },
      ],
      typography: 'Lozan’da Bağımsızlık Mücadelesi',
      soundDesign: 'Diplomatik atmosfer.',
    },
  },
  // ── 37 ──
  {
    subtitle: '24 Temmuz 1923',
    badgeLabel: 'Barış Antlaşması',
    phase: 'konu-anlatimi',
    transition: 'masked-reveal',
    plan: {
      sceneId: 'bati-37-lozan-imza',
      title: 'Lozan Barış Antlaşması',
      learningObjective: 'Lozan Barış Antlaşması’nın imza tarihini ve tarihsel önemini kavramak.',
      archetype: 'macro-focus',
      narrationScript:
        '24 Temmuz 1923... İsviçre’nin Lozan şehrinde tarihî bir antlaşma imzalandı. Lozan Barış Antlaşması, Yeni Türk Devleti’nin bağımsızlığını uluslararası alanda kabul ettirdi. Millî Mücadele’nin askerî zaferleri, böylece büyük bir diplomatik başarıyla tamamlandı.',
      narrationSegments: [
        { id: 's37-1', text: '24 Temmuz 1923... İsviçre’nin Lozan şehrinde tarihî bir antlaşma imzalandı.' },
        { id: 's37-2', text: 'Lozan Barış Antlaşması, Yeni Türk Devleti’nin bağımsızlığını uluslararası alanda kabul ettirdi.' },
        { id: 's37-3', text: 'Millî Mücadele’nin askerî zaferleri, böylece büyük bir diplomatik başarıyla tamamlandı.' },
      ],
      visualTransformation: {
        initialState: 'Lozan Antlaşması imza töreni fotoğrafı.',
        action: 'Tarih ve uluslararası bağımsızlık tescili vurgulanır.',
        finalState: '24 Temmuz 1923 tarihî başarı.',
        physicalMovement: 'Belge ve imza fotoğrafına yaklaşma.',
        educationalMeaning: 'Lozan’ın bağımsızlığı tescillemesini göstermek.',
      },
      cueBeats: [
        { id: 'c37-1', phrase: '24 Temmuz 1923', visualAction: 'Tarih rozeti açılır.', animationId: 'li-date', learningPurpose: 'İmza tarihini vermek.' },
        { id: 'c37-2', phrase: 'bağımsızlığını uluslararası alanda', visualAction: 'Tescil kartı belirir.', animationId: 'li-indep', learningPurpose: 'Ana sonucu göstermek.' },
        { id: 'c37-3', phrase: 'diplomatik başarıyla tamamlandı', visualAction: 'Süreç tamamlanır.', animationId: 'li-done', learningPurpose: 'Askerî-diplomatik bağı kurmak.' },
      ],
      typography: '24 Temmuz 1923 – Lozan',
      soundDesign: 'Güçlü ve umutlu müzik.',
    },
  },
  // ── 38 ──
  {
    subtitle: 'Kapitülasyonlar Kaldırıldı',
    badgeLabel: 'Ekonomik Bağımsızlık',
    phase: 'konu-anlatimi',
    transition: 'scale-morph',
    plan: {
      sceneId: 'bati-38-kapitülasyonlar',
      title: 'Kapitülasyonlar ve Ekonomi',
      learningObjective: 'Lozan ile kapitülasyonların kaldırılmasının önemini anlamak.',
      archetype: 'before-after',
      narrationScript:
        'Lozan Antlaşması ile kapitülasyonlar tamamen kaldırıldı. Düyûn-ı Umûmiye İdaresi de sona erdi. Böylece yabancı devletlerin Osmanlı döneminden kalan ekonomik ayrıcalıkları ortadan kalktı. Yeni Türk Devleti, ekonomik bağımsızlık yolunda önemli bir adım attı.',
      narrationSegments: [
        { id: 's38-1', text: 'Lozan Antlaşması ile kapitülasyonlar tamamen kaldırıldı.' },
        { id: 's38-2', text: 'Düyûn-ı Umûmiye İdaresi de sona erdi.' },
        { id: 's38-3', text: 'Böylece yabancı devletlerin Osmanlı döneminden kalan ekonomik ayrıcalıkları ortadan kalktı.' },
        { id: 's38-4', text: 'Yeni Türk Devleti, ekonomik bağımsızlık yolunda önemli bir adım attı.' },
      ],
      visualTransformation: {
        initialState: 'Kapitülasyonlar ve Düyûn-ı Umûmiye kısıtlama şeması.',
        action: 'Eski ayrıcalık bağları kaldırılır ve bağımsız ekonomi yapısı açılır.',
        finalState: 'Tam ekonomik bağımsızlık adımı.',
        physicalMovement: 'Kısıtlamalar söner, yeni bağımsız yapı parlar.',
        educationalMeaning: 'Ekonomik egemenliğin önemini göstermek.',
      },
      cueBeats: [
        { id: 'c38-1', phrase: 'kapitülasyonlar tamamen kaldırıldı', visualAction: 'İlk kısıtlama kaldırılır.', animationId: 'kap-1', learningPurpose: 'Ayrıcalık sonunu göstermek.' },
        { id: 'c38-2', phrase: 'Düyûn-ı Umûmiye', visualAction: 'İkinci kısıtlama kalkar.', animationId: 'kap-2', learningPurpose: 'Borç idaresini göstermek.' },
        { id: 'c38-3', phrase: 'ekonomik bağımsızlık', visualAction: 'Yeni yapı vurgulanır.', animationId: 'kap-3', learningPurpose: 'Sonucu pekiştirmek.' },
      ],
      typography: 'Kapitülasyonlar Kaldırıldı',
      soundDesign: 'Dönüşüm vurgusu.',
    },
  },
  // ── 39 ──
  {
    subtitle: 'Siyasi ve Coğrafi Sonuçlar',
    badgeLabel: 'Lozan Kararları',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    plan: {
      sceneId: 'bati-39-lozan-kararlar',
      title: 'Lozan’ın Diğer Kararları',
      learningObjective: 'Lozan’ın azınlıklar, Karaağaç, Boğazlar ve Musul konularındaki kararlarını öğrenmek.',
      archetype: 'process-flow',
      narrationScript:
        'Lozan Antlaşması ile azınlıklar Türk vatandaşı kabul edildi. Yunanistan sınırı Meriç Nehri olarak belirlendi ve Karaağaç savaş tazminatı olarak Türkiye’ye bırakıldı. Boğazlar ise başkanı Türk olan uluslararası bir komisyona verildi. Musul sorunu Lozan’da çözülemedi ve Türkiye ile İngiltere arasındaki görüşmelere bırakıldı.',
      narrationSegments: [
        { id: 's39-1', text: 'Lozan Antlaşması ile azınlıklar Türk vatandaşı kabul edildi.' },
        { id: 's39-2', text: 'Yunanistan sınırı Meriç Nehri olarak belirlendi ve Karaağaç savaş tazminatı olarak Türkiye’ye bırakıldı.' },
        { id: 's39-3', text: 'Boğazlar ise başkanı Türk olan uluslararası bir komisyona verildi.' },
        { id: 's39-4', text: 'Musul sorunu Lozan’da çözülemedi ve Türkiye ile İngiltere arasındaki görüşmelere bırakıldı.' },
      ],
      visualTransformation: {
        initialState: 'Türkiye haritası üzerinde 4 odak noktası.',
        action: 'Azınlıklar, Meriç/Karaağaç, Boğazlar ve Musul bilgileri sırayla açılır.',
        finalState: 'Lozan’ın dört temel karar özeti.',
        physicalMovement: 'Harita işaretçileri sırayla belirir.',
        educationalMeaning: 'Lozan kararlarını coğrafyayla ilişkilendirmek.',
      },
      cueBeats: [
        { id: 'c39-1', phrase: 'azınlıklar Türk vatandaşı', visualAction: 'İlk karar kartı açılır.', animationId: 'lzk-1', learningPurpose: 'Vatandaşlık ilkesini göstermek.' },
        { id: 'c39-2', phrase: 'Karaağaç savaş tazminatı', visualAction: 'Batı sınırı vurgulanır.', animationId: 'lzk-2', learningPurpose: 'Sınır ve tazminatı göstermek.' },
        { id: 'c39-3', phrase: 'Boğazlar', visualAction: 'Boğazlar komisyon notu açılır.', animationId: 'lzk-3', learningPurpose: 'Komisyon şartını göstermek.' },
        { id: 'c39-4', phrase: 'Musul sorunu Lozan’da çözülemedi', visualAction: 'Musul pini belirir.', animationId: 'lzk-4', learningPurpose: 'Çözülemeyen konuyu göstermek.' },
      ],
      typography: 'Lozan’ın Siyasi ve Coğrafi Sonuçları',
      soundDesign: 'Sade harita efektleri.',
    },
  },
  // ── 40 ──
  {
    subtitle: 'Sevr: Dayatma – Lozan: Bağımsızlık',
    badgeLabel: 'Karşılaştırma',
    phase: 'karsilastirma',
    transition: 'scale-morph',
    plan: {
      sceneId: 'bati-40-sevr-lozan',
      title: 'Sevr ve Lozan Karşılaştırması',
      learningObjective: 'Sevr ve Lozan antlaşmalarının Türk milletinin bağımsızlığı açısından farkını kavramak.',
      archetype: 'before-after',
      narrationScript:
        'Sevr Antlaşması, Türk milletinin bağımsızlığını ortadan kaldırmayı hedefliyordu. Lozan ise Millî Mücadele’nin askerî zaferlerini diplomatik başarıya dönüştürdü. Kapitülasyonlar kaldırıldı ve Yeni Türk Devleti’nin bağımsızlığı uluslararası alanda kabul edildi. Sevr bir dayatma, Lozan ise bağımsızlığın tescili oldu.',
      narrationSegments: [
        { id: 's40-1', text: 'Sevr Antlaşması, Türk milletinin bağımsızlığını ortadan kaldırmayı hedefliyordu.' },
        { id: 's40-2', text: 'Lozan ise Millî Mücadele’nin askerî zaferlerini diplomatik başarıya dönüştürdü.' },
        { id: 's40-3', text: 'Kapitülasyonlar kaldırıldı ve Yeni Türk Devleti’nin bağımsızlığı uluslararası alanda kabul edildi.' },
        { id: 's40-4', text: 'Sevr bir dayatma, Lozan ise bağımsızlığın tescili oldu.' },
      ],
      visualTransformation: {
        initialState: 'Sol tarafta Sevr (dayatma), sağ tarafta Lozan önizlemesi.',
        action: 'Karşılaştırma maddeleri sırayla açılır, Lozan tarafı netleşir.',
        finalState: 'Bağımsızlık karşılaştırma tablosu.',
        physicalMovement: 'Soldan sağa dönüşüm ve netleşme.',
        educationalMeaning: 'İki antlaşmanın tarihî zıtlığını göstermek.',
      },
      cueBeats: [
        { id: 'c40-1', phrase: 'Sevr Antlaşması', visualAction: 'Sevr sütunu odaklanır.', animationId: 'sl-sevr', learningPurpose: 'Dayatmayı göstermek.' },
        { id: 'c40-2', phrase: 'Lozan ise', visualAction: 'Lozan sütunu netleşir.', animationId: 'sl-lozan', learningPurpose: 'Başarıyı göstermek.' },
        { id: 'c40-3', phrase: 'bağımsızlığın tescili', visualAction: 'Özet bandı açılır.', animationId: 'sl-sum', learningPurpose: 'Temel farkı pekiştirmek.' },
      ],
      typography: 'Sevr: Dayatma – Lozan: Bağımsızlık',
      soundDesign: 'Sade karşılaştırma vurgusu.',
    },
  },
  // ── 41 ──
  {
    subtitle: 'Edebiyat – Millî Mücadele',
    badgeLabel: 'Kültür ve Edebiyat',
    phase: 'konu-anlatimi',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-41-sanat',
      title: 'Millî Mücadele’nin Edebiyata Yansıması',
      learningObjective: 'Millî Mücadele’nin edebiyat eserlerine yansımalarını kavramak.',
      archetype: 'macro-focus',
      narrationScript:
        'Millî Mücadele yalnızca savaş meydanlarında yaşanmadı. Yaşanan fedakârlıklar edebiyatçılara ve sanatçılara da ilham verdi. Halide Edip Adıvar, Ateşten Gömlek romanında Kurtuluş Savaşı’nı anlattı. Yakup Kadri’nin Yaban ve Tarık Buğra’nın Küçük Ağa romanları da dönemin ruhunu yansıttı. Mustafa Kemal Paşa ise Nutuk adlı eserinde Millî Mücadele sürecini anlattı.',
      narrationSegments: [
        { id: 's41-1', text: 'Millî Mücadele yalnızca savaş meydanlarında yaşanmadı. Yaşanan fedakârlıklar edebiyatçılara ve sanatçılara da ilham verdi.' },
        { id: 's41-2', text: 'Halide Edip Adıvar, Ateşten Gömlek romanında Kurtuluş Savaşı’nı anlattı.' },
        { id: 's41-3', text: 'Yakup Kadri’nin Yaban ve Tarık Buğra’nın Küçük Ağa romanları da dönemin ruhunu yansıttı.' },
        { id: 's41-4', text: 'Mustafa Kemal Paşa ise Nutuk adlı eserinde Millî Mücadele sürecini anlattı.' },
      ],
      visualTransformation: {
        initialState: 'Halide Edip Adıvar ve Nutuk arşiv fotoğrafları.',
        action: 'Eser kartları seslendirme sırasına göre açılır.',
        finalState: 'Dört temel edebî/tarihî eserin birlikteliği.',
        physicalMovement: 'Eser kartları sırayla belirir ve vurgulanır.',
        educationalMeaning: 'Edebiyatın tarihî hafızayı yaşatmasını göstermek.',
      },
      cueBeats: [
        { id: 'c41-1', phrase: 'Ateşten Gömlek', visualAction: 'Halide Edip kartı açılır.', animationId: 'ed-1', learningPurpose: 'İlk eseri tanıtmak.' },
        { id: 'c41-2', phrase: 'Yaban', visualAction: 'Yaban kartı açılır.', animationId: 'ed-2', learningPurpose: 'İkinci eseri tanıtmak.' },
        { id: 'c41-3', phrase: 'Küçük Ağa', visualAction: 'Küçük Ağa kartı açılır.', animationId: 'ed-3', learningPurpose: 'Üçüncü eseri tanıtmak.' },
        { id: 'c41-4', phrase: 'Nutuk', visualAction: 'Nutuk öne çıkar.', animationId: 'ed-4', learningPurpose: 'Başat kaynağı göstermek.' },
      ],
      typography: 'Edebiyat – Millî Mücadele',
      soundDesign: 'Sakin kültürel belgesel müziği.',
    },
  },
  // ── 42 ──
  {
    subtitle: 'Sanatla Yaşayan Millî Mücadele',
    badgeLabel: 'Şiir, Resim, Heykel',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-42-gorsel-sanat',
      title: 'Şiir ve Görsel Sanatlar',
      learningObjective: 'Millî Mücadele’nin şiir, resim ve heykel sanatına yansımalarını öğrenmek.',
      archetype: 'macro-focus',
      narrationScript:
        'Millî Mücadele şiirlere de yansıdı. Nâzım Hikmet’in Kuvây-ı Millîye Destanı ve Fazıl Hüsnü Dağlarca’nın Üç Şehitler Destanı bu eserler arasındadır. Ressam Halil Dikmen, Mermi Taşıyan Kadınlar tablosunda cephe gerisindeki fedakârlığı anlattı. Zühtü Müridoğlu ve İlhan Koman gibi sanatçılar da anıt ve rölyeflerle bağımsızlık mücadelesini yaşattı.',
      narrationSegments: [
        { id: 's42-1', text: 'Millî Mücadele şiirlere de yansıdı.' },
        { id: 's42-2', text: 'Nâzım Hikmet’in Kuvây-ı Millîye Destanı ve Fazıl Hüsnü Dağlarca’nın Üç Şehitler Destanı bu eserler arasındadır.' },
        { id: 's42-3', text: 'Ressam Halil Dikmen, Mermi Taşıyan Kadınlar tablosunda cephe gerisindeki fedakârlığı anlattı.' },
        { id: 's42-4', text: 'Zühtü Müridoğlu ve İlhan Koman gibi sanatçılar da anıt ve rölyeflerle bağımsızlık mücadelesini yaşattı.' },
      ],
      visualTransformation: {
        initialState: 'Şiir ve sanat eserleri galerisi.',
        action: 'Şiir eserleri, Mermi Taşıyan Kadınlar ve Anıtkabir rölyefleri sırayla vurgulanır.',
        finalState: 'Edebiyat ve görsel sanatların tarihî hafızadaki yeri.',
        physicalMovement: 'Galeri çerçevelerinde kontrollü paralaks ve odak.',
        educationalMeaning: 'Sanatın millî bilinci aktarmasını göstermek.',
      },
      cueBeats: [
        { id: 'c42-1', phrase: 'Kuvây-ı Millîye Destanı', visualAction: 'İlk şiir kartı açılır.', animationId: 'gs-1', learningPurpose: 'Şiiri tanıtmak.' },
        { id: 'c42-2', phrase: 'Üç Şehitler Destanı', visualAction: 'İkinci şiir kartı açılır.', animationId: 'gs-2', learningPurpose: 'İkinci şiiri tanıtmak.' },
        { id: 'c42-3', phrase: 'Mermi Taşıyan Kadınlar', visualAction: 'Tablo/kadın emeği öne çıkar.', animationId: 'gs-3', learningPurpose: 'Resmi göstermek.' },
        { id: 'c42-4', phrase: 'anıt ve rölyeflerle', visualAction: 'Anıtkabir rölyefi açılır.', animationId: 'gs-4', learningPurpose: 'Heykel sanatını göstermek.' },
      ],
      typography: 'Sanatla Yaşayan Millî Mücadele',
      soundDesign: 'Hafif kültürel müzik.',
    },
  },
  // ── 43 ──
  {
    subtitle: 'Direniş → Zafer → Bağımsızlık',
    badgeLabel: 'Bütüncül Özet',
    phase: 'ozet',
    transition: 'zoom-through',
    plan: {
      sceneId: 'bati-43-kronoloji',
      title: 'Büyük Kronolojik Özet',
      learningObjective: 'Batı Cephesi’ndeki gelişmeleri kronolojik olarak ilişkilendirmek.',
      archetype: 'timeline-map',
      narrationScript:
        'Şimdi bütün süreci birlikte hatırlayalım. Önce düzenli ordu kuruldu ve I. İnönü Zaferi kazanıldı. Ardından II. İnönü Zaferi geldi. Kütahya-Eskişehir yenilgisinden sonra Türk ordusu Sakarya’nın doğusuna çekildi. Başkomutanlık Kanunu ve Tekalif-i Millîye Emirleri ile hazırlıklar tamamlandı. Sakarya Zaferi’nin ardından Büyük Taarruz başladı. Mudanya Ateşkesi ve Lozan Barış Antlaşması ile bağımsızlık mücadelesi diplomatik başarıyla sonuçlandı.',
      narrationSegments: [
        { id: 's43-1', text: 'Şimdi bütün süreci birlikte hatırlayalım.' },
        { id: 's43-2', text: 'Önce düzenli ordu kuruldu ve I. İnönü Zaferi kazanıldı.' },
        { id: 's43-3', text: 'Ardından II. İnönü Zaferi geldi.' },
        { id: 's43-4', text: 'Kütahya-Eskişehir yenilgisinden sonra Türk ordusu Sakarya’nın doğusuna çekildi.' },
        { id: 's43-5', text: 'Başkomutanlık Kanunu ve Tekalif-i Millîye Emirleri ile hazırlıklar tamamlandı.' },
        { id: 's43-6', text: 'Sakarya Zaferi’nin ardından Büyük Taarruz başladı.' },
        { id: 's43-7', text: 'Mudanya Ateşkesi ve Lozan Barış Antlaşması ile bağımsızlık mücadelesi diplomatik başarıyla sonuçlandı.' },
      ],
      visualTransformation: {
        initialState: 'Soldan sağa uzanan kronolojik ray.',
        action: 'Yedi tarihsel dönüm noktası sesle senkron olarak ray üzerinde açılır.',
        finalState: 'Tamamlanmış Batı Cephesi zaman çizelgesi.',
        physicalMovement: 'Zaman çizelgesi çizgisi ilerler ve noktalar yanar.',
        educationalMeaning: 'Neden-sonuç ve kronoloji bütünlüğünü kurmak.',
      },
      cueBeats: [
        { id: 'c43-1', phrase: 'düzenli ordu kuruldu', visualAction: '1. nokta açılır.', animationId: 'kr-1', learningPurpose: 'Başlangıç adımını göstermek.' },
        { id: 'c43-2', phrase: 'II. İnönü Zaferi', visualAction: '2. nokta açılır.', animationId: 'kr-2', learningPurpose: 'İkinci adımı göstermek.' },
        { id: 'c43-3', phrase: 'Kütahya-Eskişehir', visualAction: '3. nokta açılır.', animationId: 'kr-3', learningPurpose: 'Dönüm noktasını göstermek.' },
        { id: 'c43-4', phrase: 'Başkomutanlık Kanunu', visualAction: '4. nokta açılır.', animationId: 'kr-4', learningPurpose: 'Hazırlığı göstermek.' },
        { id: 'c43-5', phrase: 'Büyük Taarruz başladı', visualAction: '5. nokta açılır.', animationId: 'kr-5', learningPurpose: 'Büyük zaferi göstermek.' },
        { id: 'c43-6', phrase: 'Mudanya Ateşkesi ve Lozan', visualAction: '6. nokta açılır.', animationId: 'kr-6', learningPurpose: 'Diplomasi finalini göstermek.' },
      ],
      typography: 'Direniş → Zafer → Bağımsızlık',
      soundDesign: 'Müziğin yükselmesi.',
    },
  },
  // ── 44 ──
  {
    subtitle: 'Kontrol Sorusu 1',
    badgeLabel: 'Pekiştirme',
    phase: 'degerlendirme',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-44-soru-inonu',
      title: 'İlk Zafer Hangisiydi?',
      learningObjective: 'I. İnönü Zaferi’nin düzenli ordunun ilk başarısı olduğunu hatırlamak.',
      archetype: 'knowledge-challenge',
      narrationScript:
        'Şimdi öğrendiklerimizi kontrol edelim. Düzenli ordunun Batı Cephesi’nde kazandığı ilk askerî zafer hangisidir? A) II. İnönü, B) Sakarya, C) I. İnönü, D) Büyük Taarruz. Biraz düşün. Doğru cevap C şıkkı, yani I. İnönü Zaferi olmalı. Bu zafer, yeni kurulan ordunun ilk büyük başarısıydı.',
      narrationSegments: [
        { id: 's44-1', text: 'Şimdi öğrendiklerimizi kontrol edelim. Düzenli ordunun Batı Cephesi’nde kazandığı ilk askerî zafer hangisidir?' },
        { id: 's44-2', text: 'A) II. İnönü, B) Sakarya, C) I. İnönü, D) Büyük Taarruz. Biraz düşün.', pauseAfterSec: 3 },
        { id: 's44-3', text: 'Doğru cevap C şıkkı, yani I. İnönü Zaferi olmalı.' },
        { id: 's44-4', text: 'Bu zafer, yeni kurulan ordunun ilk büyük başarısıydı.' },
      ],
      visualTransformation: {
        initialState: 'Soru ve dört seçenek.',
        action: '3 saniyelik düşünme sayacı çalışır; süre bitince C seçeneği vurgulanır.',
        finalState: 'Doğru cevap ve kısa açıklama.',
        physicalMovement: 'Düşünme çubuğu ilerler, cevap kartı belirir.',
        educationalMeaning: 'İlk zafer bilgisini pekiştirmek.',
      },
      cueBeats: [
        { id: 'c44-1', phrase: 'ilk askerî zafer hangisidir', visualAction: 'Soru ve şıklar açılır.', animationId: 'q1-open', learningPurpose: 'Soruyu sunmak.' },
        { id: 'c44-2', phrase: 'Biraz düşün', visualAction: 'Düşünme sayacı başlar.', animationId: 'q1-think', learningPurpose: 'Düşünme süresi vermek.' },
        { id: 'c44-3', phrase: 'Doğru cevap C şıkkı', visualAction: 'Doğru seçenek vurgulanır.', animationId: 'q1-answer', learningPurpose: 'Cevabı açıklamak.' },
      ],
      typography: 'Düzenli Ordunun İlk Zaferi?',
      soundDesign: 'Düşünme ve doğru cevap vurgusu.',
    },
  },
  // ── 45 ──
  {
    subtitle: 'Kontrol Sorusu 2',
    badgeLabel: 'Pekiştirme',
    phase: 'degerlendirme',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-45-sakarya-soru',
      title: 'Sakarya’nın Önemi',
      learningObjective: 'Sakarya Zaferi’nin geri çekilmeyi sona erdirmesini hatırlamak.',
      archetype: 'knowledge-challenge',
      narrationScript:
        'Sakarya Meydan Savaşı’nın en önemli sonuçlarından biri neydi? Bir düşün. Doğru cevap: Bu zaferle 1683 II. Viyana Kuşatması’ndan beri devam eden Türk geri çekilişi sona erdi. Ayrıca Mustafa Kemal Paşa’ya Gazi unvanı ve Mareşal rütbesi verildi.',
      narrationSegments: [
        { id: 's45-1', text: 'Sakarya Meydan Savaşı’nın en önemli sonuçlarından biri neydi? Bir düşün.', pauseAfterSec: 3 },
        { id: 's45-2', text: 'Doğru cevap: Bu zaferle 1683 II. Viyana Kuşatması’ndan beri devam eden Türk geri çekilişi sona erdi.' },
        { id: 's45-3', text: 'Ayrıca Mustafa Kemal Paşa’ya Gazi unvanı ve Mareşal rütbesi verildi.' },
      ],
      visualTransformation: {
        initialState: 'Soru ve düşünme sayacı.',
        action: 'Süre bitince 1683 geri çekilişinin sonu ve Gazi/Mareşal sonucu açılır.',
        finalState: 'Sakarya’nın tarihî dönüm noktası özeti.',
        physicalMovement: 'Yön oku geri çekilmeden taarruza döner.',
        educationalMeaning: 'Sakarya’nın büyük tarihî anlamını pekiştirmek.',
      },
      cueBeats: [
        { id: 'c45-1', phrase: 'en önemli sonuçlarından biri', visualAction: 'Soru açılır.', animationId: 'q2-open', learningPurpose: 'Soruyu sunmak.' },
        { id: 'c45-2', phrase: 'Bir düşün', visualAction: 'Sayaç başlar.', animationId: 'q2-think', learningPurpose: 'Düşünme süresi vermek.' },
        { id: 'c45-3', phrase: 'Doğru cevap: Bu zaferle', visualAction: 'Cevap ve ok dönüşü açılır.', animationId: 'q2-answer', learningPurpose: 'Cevabı göstermek.' },
        { id: 'c45-4', phrase: 'Gazi unvanı ve Mareşal', visualAction: 'Unvan kartı belirir.', animationId: 'q2-titles', learningPurpose: 'İkinci sonucu hatırlatmak.' },
      ],
      typography: 'Sakarya’nın Tarihî Önemi',
      soundDesign: 'Düşünme ve cevap vurgusu.',
    },
  },
  // ── 46 ──
  {
    subtitle: 'Kontrol Sorusu 3',
    badgeLabel: 'Pekiştirme',
    phase: 'degerlendirme',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-46-tekalif-soru',
      title: 'Millî Dayanışma',
      learningObjective: 'Tekalif-i Millîye Emirleri’nin amacını hatırlamak.',
      archetype: 'knowledge-challenge',
      narrationScript:
        'Ordunun yiyecek, giyecek, taşıt ve silah ihtiyaçlarını karşılamak için yayımlanan emirlerin adı neydi? Biraz düşün. Doğru cevap Tekalif-i Millîye Emirleri. Bu emirler, milletin bütün imkânlarıyla ordusuna destek olmasını sağladı.',
      narrationSegments: [
        { id: 's46-1', text: 'Ordunun yiyecek, giyecek, taşıt ve silah ihtiyaçlarını karşılamak için yayımlanan emirlerin adı neydi? Biraz düşün.', pauseAfterSec: 3 },
        { id: 's46-2', text: 'Doğru cevap Tekalif-i Millîye Emirleri.' },
        { id: 's46-3', text: 'Bu emirler, milletin bütün imkânlarıyla ordusuna destek olmasını sağladı.' },
      ],
      visualTransformation: {
        initialState: 'İhtiyaç simgeleriyle soru ekranı.',
        action: 'Sayaç sonrası doğru cevap ve destek akışı belirir.',
        finalState: 'Tekalif-i Millîye Emirleri cevabı.',
        physicalMovement: 'Kaynak hatları merkeze ulaşır.',
        educationalMeaning: 'Topyekûn seferberlik kavramını pekiştirmek.',
      },
      cueBeats: [
        { id: 'c46-1', phrase: 'emirlerin adı neydi', visualAction: 'Soru açılır.', animationId: 'q3-open', learningPurpose: 'Soruyu sunmak.' },
        { id: 'c46-2', phrase: 'Biraz düşün', visualAction: 'Düşünme sayacı başlar.', animationId: 'q3-think', learningPurpose: 'Süre vermek.' },
        { id: 'c46-3', phrase: 'Doğru cevap Tekalif-i Millîye', visualAction: 'Cevap açılır.', animationId: 'q3-answer', learningPurpose: 'Cevabı göstermek.' },
      ],
      typography: 'Tekalif-i Millîye',
      soundDesign: 'Hafif soru ve cevap vurgusu.',
    },
  },
  // ── 47 ──
  {
    subtitle: 'Büyük Taarruz → Mudanya → Lozan',
    badgeLabel: 'Kronoloji Sorusu',
    phase: 'degerlendirme',
    transition: 'slide-left',
    plan: {
      sceneId: 'bati-47-kronoloji-soru',
      title: 'Olayları Sırala',
      learningObjective: 'Büyük Taarruz, Mudanya ve Lozan’ın tarihsel sırasını kavramak.',
      archetype: 'knowledge-challenge',
      narrationScript:
        'Şimdi üç önemli olayı düşünelim: Mudanya Ateşkes Antlaşması, Lozan Barış Antlaşması ve Büyük Taarruz. Bu olayların doğru sıralaması nasıl olmalıdır? Biraz düşün. Doğru sıra şöyledir: Önce Büyük Taarruz gerçekleşti. Ardından Mudanya Ateşkesi imzalandı. Son olarak Lozan Barış Antlaşması ile bağımsızlık uluslararası alanda kabul edildi.',
      narrationSegments: [
        { id: 's47-1', text: 'Şimdi üç önemli olayı düşünelim: Mudanya Ateşkes Antlaşması, Lozan Barış Antlaşması ve Büyük Taarruz.' },
        { id: 's47-2', text: 'Bu olayların doğru sıralaması nasıl olmalıdır? Biraz düşün.', pauseAfterSec: 3 },
        { id: 's47-3', text: 'Doğru sıra şöyledir: Önce Büyük Taarruz gerçekleşti.' },
        { id: 's47-4', text: 'Ardından Mudanya Ateşkesi imzalandı.' },
        { id: 's47-5', text: 'Son olarak Lozan Barış Antlaşması ile bağımsızlık uluslararası alanda kabul edildi.' },
      ],
      visualTransformation: {
        initialState: 'Üç karışık tarih kartı.',
        action: 'Düşünme süresi sonunda kartlar 1–2–3 kronolojik sırasına yerleşir.',
        finalState: 'Büyük Taarruz → Mudanya → Lozan.',
        physicalMovement: 'Kartlar yatayda doğru yerlerine kayar.',
        educationalMeaning: 'Kronolojik sıralama becerisini ölçmek.',
      },
      cueBeats: [
        { id: 'c47-1', phrase: 'üç önemli olayı düşünelim', visualAction: 'Karışık kartlar görünür.', animationId: 'q4-open', learningPurpose: 'Soruyu kurmak.' },
        { id: 'c47-2', phrase: 'Biraz düşün', visualAction: 'Sayaç başlar.', animationId: 'q4-think', learningPurpose: 'Düşünme süresi vermek.' },
        { id: 'c47-3', phrase: 'Önce Büyük Taarruz', visualAction: '1. kart yerleşir.', animationId: 'q4-1', learningPurpose: 'İlk sırayı göstermek.' },
        { id: 'c47-4', phrase: 'Ardından Mudanya', visualAction: '2. kart yerleşir.', animationId: 'q4-2', learningPurpose: 'İkinci sırayı göstermek.' },
        { id: 'c47-5', phrase: 'Son olarak Lozan', visualAction: '3. kart yerleşir.', animationId: 'q4-3', learningPurpose: 'Son sırayı göstermek.' },
      ],
      typography: 'Büyük Taarruz → Mudanya → Lozan',
      soundDesign: 'Kart hareketi vurgusu.',
    },
  },
  // ── 48 ──
  {
    subtitle: 'Bir Milletin Bağımsızlık Mücadelesi',
    badgeLabel: 'Kapanış',
    phase: 'kapanis',
    transition: 'fade',
    plan: {
      sceneId: 'bati-48-kapanis',
      title: 'Bağımsızlığa Giden Yol',
      learningObjective: 'Batı Cephesi’ndeki askerî, siyasi ve diplomatik mücadelenin bir bütün olduğunu kavramak.',
      archetype: 'timeline-map',
      narrationScript:
        'Batı Cephesi’nde verilen mücadele, yalnızca savaş meydanlarında kazanılan zaferlerden ibaret değildi. Düzenli ordu kuruldu, millet bütün imkânlarıyla ordusunu destekledi, Sakarya’da büyük bir savunma zaferi kazanıldı ve Büyük Taarruz ile işgal sona erdirildi. Mudanya ve Lozan ile bu askerî başarılar diplomatik zaferlere dönüştü. Unutma: Bağımsızlık, milletin ortak kararlılığı ve mücadelesiyle kazanıldı.',
      narrationSegments: [
        { id: 's48-1', text: 'Batı Cephesi’nde verilen mücadele, yalnızca savaş meydanlarında kazanılan zaferlerden ibaret değildi.' },
        { id: 's48-2', text: 'Düzenli ordu kuruldu, millet bütün imkânlarıyla ordusunu destekledi,' },
        { id: 's48-3', text: 'Sakarya’da büyük bir savunma zaferi kazanıldı ve Büyük Taarruz ile işgal sona erdirildi.' },
        { id: 's48-4', text: 'Mudanya ve Lozan ile bu askerî başarılar diplomatik zaferlere dönüştü.' },
        { id: 's48-5', text: 'Unutma: Bağımsızlık, milletin ortak kararlılığı ve mücadelesiyle kazanıldı.' },
      ],
      visualTransformation: {
        initialState: 'Açık renkli Türkiye haritası.',
        action: 'Düzenli ordu, Dayanışma, Sakarya, Büyük Taarruz ve Lozan simgeleri harita üzerinde birleşir.',
        finalState: 'Bağımsızlığı simgeleyen bütünleşmiş Türkiye haritası.',
        physicalMovement: 'Kamera yavaşça uzaklaşarak büyük resmi gösterir.',
        educationalMeaning: 'Askerî ve diplomatik süreci tek anlatıda birleştirmek.',
      },
      cueBeats: [
        { id: 'c48-1', phrase: 'Düzenli ordu kuruldu', visualAction: 'İlk simge açılır.', animationId: 'fin-1', learningPurpose: 'Düzenli orduyu hatırlatmak.' },
        { id: 'c48-2', phrase: 'Sakarya’da büyük bir savunma', visualAction: 'Sakarya simgesi açılır.', animationId: 'fin-2', learningPurpose: 'Savunma zaferini hatırlatmak.' },
        { id: 'c48-3', phrase: 'Büyük Taarruz', visualAction: 'Taarruz simgesi açılır.', animationId: 'fin-3', learningPurpose: 'Kesin zaferi hatırlatmak.' },
        { id: 'c48-4', phrase: 'Mudanya ve Lozan', visualAction: 'Diplomatik simge açılır.', animationId: 'fin-4', learningPurpose: 'Diplomasiyi hatırlatmak.' },
        { id: 'c48-5', phrase: 'Bağımsızlık, milletin', visualAction: 'Kapanış mesajı belirir.', animationId: 'fin-5', learningPurpose: 'Ana mesajı vermek.' },
      ],
      typography: 'Bir Milletin Bağımsızlık Mücadelesi',
      soundDesign: 'Duygusal, abartısız final müziği.',
    },
  },
];

export const BATI_CEPHESI_SCENES: PreviewSceneDefinition[] = SCENE_PLANS.map((item, idx) =>
  buildSceneDef(item.plan, idx + 1, item.subtitle, item.badgeLabel, item.phase, item.transition)
);

export const BATI_CEPHESI_CHAPTERS: PreviewChapterDefinition[] = [
  {
    id: 'ch-1-inonu',
    title: 'Düzenli Ordu ve İnönü Zaferleri',
    subtitle: 'Direnişten ilk diplomatik başarılara',
    sceneIds: [
      'bati-01-mondros', 'bati-02-kuvayi-milliye', 'bati-03-duzenli-ordu', 'bati-04-gediz',
      'bati-05-ayaklanmalar', 'bati-06-birinci-inonu', 'bati-07-ismet-pasa', 'bati-08-teskilat-esasiye',
      'bati-09-istiklal-marsi', 'bati-10-londra-konferansi', 'bati-11-afganistan', 'bati-12-moskova',
      'bati-13-ikinci-inonu', 'bati-14-makus-talih',
    ],
  },
  {
    id: 'ch-2-seferberlik',
    title: 'Kütahya-Eskişehir ve Topyekûn Seferberlik',
    subtitle: 'Stratejik çekilmeden millî dayanışmaya',
    sceneIds: [
      'bati-15-aslihanlar', 'bati-16-kutahya-eskisehir', 'bati-17-sakarya-cekilme', 'bati-18-istiklal-yolu',
      'bati-19-maarif-kongresi', 'bati-20-baskomutanlik', 'bati-21-tekalif', 'bati-22-milli-dayanisma',
    ],
  },
  {
    id: 'ch-3-sakarya',
    title: 'Sakarya Zaferi ve Diplomatik Başarılar',
    subtitle: 'Sathı müdafaa, Kars ve Ankara Antlaşmaları',
    sceneIds: [
      'bati-23-sakarya', 'bati-24-sathi-mudafaa', 'bati-25-22-gun', 'bati-26-gazi-maresal',
      'bati-27-kars', 'bati-28-ankara-antlasmasi',
    ],
  },
  {
    id: 'ch-4-taarruz',
    title: 'Büyük Taarruz ve Mudanya',
    subtitle: 'Kocatepe’den silahlı mücadelenin sonuna',
    sceneIds: [
      'bati-29-hazirlik', 'bati-30-kocatepe', 'bati-31-taarruz-haritasi', 'bati-32-dumlupinar',
      'bati-33-izmir', 'bati-34-mudanya',
    ],
  },
  {
    id: 'ch-5-lozan',
    title: 'Lozan Barış Antlaşması',
    subtitle: 'Bağımsızlığın uluslararası tescili',
    sceneIds: [
      'bati-35-lozan-yolu', 'bati-36-lozan-konferansi', 'bati-37-lozan-imza', 'bati-38-kapitülasyonlar',
      'bati-39-lozan-kararlar', 'bati-40-sevr-lozan',
    ],
  },
  {
    id: 'ch-6-sanat-pekistirme',
    title: 'Sanat, Kronoloji ve Pekiştirme',
    subtitle: 'Kültürel hafıza, sorular ve kapanış',
    sceneIds: [
      'bati-41-sanat', 'bati-42-gorsel-sanat', 'bati-43-kronoloji', 'bati-44-soru-inonu',
      'bati-45-sakarya-soru', 'bati-46-tekalif-soru', 'bati-47-kronoloji-soru', 'bati-48-kapanis',
    ],
  },
];

export const batiCephesiProject: PreviewLessonProject = {
  id: 'bati-cephesi-1141',
  slug: BATI_CEPHESI_SLUG,
  gradeLabel: '8. Sınıf',
  subjectLabel: 'T.C. İnkılap Tarihi ve Atatürkçülük',
  unitLabel: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
  topicTitle: 'Batı Cephesi',
  sourceRoute: BATI_CEPHESI_TOPIC_ROUTE,
  outcomes: [
    'İTA.8.3.2 – Millî Mücadele Dönemi’nde Batı Cephesi’nde meydana gelen gelişmeleri kavrar.',
  ],
  scenes: BATI_CEPHESI_SCENES,
  chapters: BATI_CEPHESI_CHAPTERS,
};
