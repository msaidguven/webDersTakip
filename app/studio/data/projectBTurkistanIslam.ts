import { StudioProject } from '../types/scenePlan';

const baseParams = {
  incidenceAngleDeg: 35,
  rayCount: 3,
  raySpeed: 1,
  surfaceType: 'mirror' as const,
  showNormal: false,
  showAngles: false,
  showLabels: true,
  showComparison: false,
  showMoonExample: false,
  incidentColor: '#FEF08A',
  reflectedColor: '#22D3EE',
  primaryColor: '#FBBF24',
  fontSize: 26,
  objectScale: 1,
  offsetX: 0,
  offsetY: 0,
  direction: 'down-right' as const,
};

export const PROJECT_B_TURKISTAN_ISLAM: StudioProject = {
  project: {
    id: 'sosyal-turkistan-islam',
    title: 'Türkistan ve İslam Medeniyeti — Tarihî Belgesel',
    grade: 6,
    subject: 'Sosyal Bilgiler',
    unit: 'Ortak Mirasımız',
    topic: 'Türkistan ve İslam Medeniyetinin Ortak Mirasına Katkıları',
    narrativeMode: 'historical-doc',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: [
      'SB.6.3.1: Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme.',
      'SB.6.3.2: VII-XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkılarına dair akıl yürütebilme.',
    ],
    sourceUrl:
      'https://www.derstakip.net/6-sinif/sosyal-bilgiler/ortak-mirasimiz/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari',
  },
  audio: {
    mode: 'none',
    volume: 0.9,
    ssmlText: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="tr-TR">
  <voice name="tr-TR-AhmetNeural">
    <bookmark mark="scene_b1"/> Doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan Türkistan coğrafyası, ilk Türk devletlerinin kurulduğu ana yurttur.
    <bookmark mark="scene_b2"/> Asya Hun Devleti milattan önce 220'de Teoman tarafından Ötüken'de kuruldu. Bumin Kağan I. Göktürk Devleti'ni, Kutluk Kağan II. Göktürk Devleti'ni kurdu. Uygurlar ise Karabalgasun merkezli kurularak Manihaizm ile yerleşik hayata geçti.
    <bookmark mark="scene_b3"/> İlk Türk devletlerinde kut anlayışı ve töre geçerliydi; devlet işleri kurultayda görüşülür, hatun da meclise katılırdı. Mete Han'ın onluk sistemi ve Turan taktiği ordu yapısının temelini oluşturdu.
    <bookmark mark="scene_b4"/> Sosyal hayatın temeli oguş yani aileydi. Bozkırda hayvancılık ve demircilik gelişti. II. Göktürk dönemindeki Orhun Kitabeleri ilk yazılı belgelerdir; Uygurlarda Bezeklik Mağarası minyatürleri öne çıkar.
    <bookmark mark="scene_b5"/> Hz. Muhammed döneminde Suffe, Küttâb ve Medine Vesikası gibi kurumlar ortaya çıktı. Dört Halife döneminde Kur'an-ı Kerim kitap hâline getirilip çoğaltıldı; Hz. Ömer kadılık, Beytülmal ve Hicri takvimi başlattı.
    <bookmark mark="scene_b6"/> Emevîler döneminde Abdülmelik ilk İslam parasını bastırdı ve Endülüs'te Kurtuba Ulu Camii inşa edildi. Abbâsîler mevali politikasını terk etti.
    <bookmark mark="scene_b7"/> Abbâsîler döneminde Bağdat'taki Beytülhikme büyük bir tercüme ve ilim merkezi oldu. İbn-i Sina tıp alanında el-Kânûn fi't-Tıbb'ı yazdı; sarmal minareli Samerra Ulu Camii, hüsn-ü hat ve tezhip sanatları gelişti.
  </voice>
</speak>`,
    bookmarks: [
      { id: 'scene_b1', timeSec: 0, sceneId: 'scene_b1', label: 'Türkistan Coğrafyası' },
      { id: 'scene_b2', timeSec: 6, sceneId: 'scene_b2', label: 'Hunlar, Göktürkler ve Uygurlar' },
      { id: 'scene_b3', timeSec: 13, sceneId: 'scene_b3', label: 'Devlet Yönetimi ve Ordu' },
      { id: 'scene_b4', timeSec: 20, sceneId: 'scene_b4', label: 'Sosyal Hayat, Kültür ve Sanat' },
      { id: 'scene_b5', timeSec: 27, sceneId: 'scene_b5', label: 'Hz. Muhammed ve Dört Halife' },
      { id: 'scene_b6', timeSec: 34, sceneId: 'scene_b6', label: 'Emevîler ve Abbâsîler' },
      { id: 'scene_b7', timeSec: 40, sceneId: 'scene_b7', label: 'Bilim, Eğitim, Sanat ve Mimari' },
    ],
  },
  scenes: [
    {
      id: 'scene_b1',
      title: '1. Türkistan Coğrafyası',
      section: 'Türkistan Coğrafyası ve İlk Türk Devletleri',
      mode: 'historical-doc',
      animationType: 'history-map-turkistan',
      startTime: 0,
      duration: 6,
      bookmarkId: 'scene_b1',
      params: { ...baseParams, historicalEra: 'turkistan-states' },
      overlays: {
        titleText: 'Türkistan Coğrafyası: Türklerin Ana Yurdu',
        explanationText:
          "Doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan Türkistan coğrafyası, tarihte bilinen ilk Türk devletlerinin kurulduğu bölgedir.",
        badgeText: 'Bölüm 1 · SB.6.3.1',
        highlightFormula: 'Hazar Denizi (Batı) ↔ Kingan Dağları (Doğu)',
      },
      elements: [],
    },
    {
      id: 'scene_b2',
      title: '2. Asya Hunları, Göktürkler ve Uygurlar',
      section: 'Türkistan Coğrafyası ve İlk Türk Devletleri',
      mode: 'historical-doc',
      animationType: 'history-map-turkistan',
      startTime: 6,
      duration: 7,
      bookmarkId: 'scene_b2',
      params: { ...baseParams, historicalEra: 'turkistan-states', raySpeed: 1.2 },
      overlays: {
        titleText: 'Asya Hunları, Göktürkler ve Uygurlar',
        explanationText:
          'Asya Hun Devleti (MÖ 220, Teoman, Mete Han), I. ve II. Göktürk Devletleri (Bumin Kağan, Kutluk Kağan) ile Karabalgasun merkezli Uygurlar yerleşik hayata geçişi başlatmıştır.',
        badgeText: 'Bölüm 1 · İlk Türk Devletleri',
        highlightFormula: 'Asya Hun → I. & II. Göktürk → Uygurlar (Manihaizm)',
      },
      elements: [],
    },
    {
      id: 'scene_b3',
      title: '3. Devlet Yönetimi ve Ordu Yapısı',
      section: 'İlk Türk Devletlerinde Devlet Yönetimi ve Ordu Yapısı',
      mode: 'historical-doc',
      animationType: 'history-state-timeline',
      startTime: 13,
      duration: 7,
      bookmarkId: 'scene_b3',
      params: { ...baseParams },
      overlays: {
        titleText: 'Devlet Yönetimi ve Ordu Yapısı',
        explanationText:
          'Kut anlayışı, Kurultay (Toy), Hatun ve töre yönetimi şekillendirdi. Mete Han’ın MÖ 209’da kurduğu onluk sistem, ordu-millet anlayışı ve Turan taktiği askerî mirastır.',
        badgeText: 'Bölüm 2 · Yönetim & Ordu',
        highlightFormula: 'Kut + Töre + Kurultay  |  Onluk Sistem & Turan Taktiği',
      },
      elements: [],
    },
    {
      id: 'scene_b4',
      title: '4. Sosyal Hayat, Kültür ve Sanat',
      section: 'İlk Türk Devletlerinde Sosyal Hayat, Kültür ve Sanat',
      mode: 'historical-doc',
      animationType: 'history-culture-artifacts',
      startTime: 20,
      duration: 7,
      bookmarkId: 'scene_b4',
      params: { ...baseParams },
      overlays: {
        titleText: 'Sosyal Hayat, Kültür ve Sanat',
        explanationText:
          "Oguş (aile) ve boy yapısı, bozkır hayvancılığı, demircilik (temren), balbal taşları, II. Göktürk Orhun Kitabeleri ve Uygur Bezeklik Mağarası minyatürleri ortak kültür mirasıdır.",
        badgeText: 'Bölüm 3 · Eserler & Kültür',
        highlightFormula: 'Orhun Kitabeleri · Balbal · Bezeklik Mağarası',
      },
      elements: [],
    },
    {
      id: 'scene_b5',
      title: '5. Hz. Muhammed ve Dört Halife Dönemi Kurumları',
      section: 'Hz. Muhammed ve Dört Halife Döneminde İlim, Hukuk ve Toplumsal Yapı',
      mode: 'historical-doc',
      animationType: 'history-islam-institutions',
      startTime: 27,
      duration: 7,
      bookmarkId: 'scene_b5',
      params: { ...baseParams, historicalEra: 'early-islam' },
      overlays: {
        titleText: 'Hz. Muhammed ve Dört Halife Dönemi Kurumları',
        explanationText:
          "Suffe, Küttâb ve Medine Vesikası ilk kurumlardır. Kur'an-ı Kerim Hz. Ebu Bekir döneminde kitap hâline getirilip Hz. Osman döneminde çoğaltılmış; Hz. Ömer kadılık, Beytülmal ve 622 Hicri takvimi başlatmıştır.",
        badgeText: 'Bölüm 4 · SB.6.3.2',
        highlightFormula: 'Suffe · Medine Vesikası · Beytülmal · Hicri Takvim (622)',
      },
      elements: [],
    },
    {
      id: 'scene_b6',
      title: '6. Emevîler ve Abbâsîler Dönemi',
      section: 'Emevîler ve Abbâsîler Döneminde Bilim, Sanat ve Mimari',
      mode: 'historical-doc',
      animationType: 'history-emeviler-abbasiler',
      startTime: 34,
      duration: 6,
      bookmarkId: 'scene_b6',
      params: { ...baseParams, historicalEra: 'abbasid-umayyad' },
      overlays: {
        titleText: 'Emevîler, Endülüs ve Abbâsîler',
        explanationText:
          "Abdülmelik döneminde ilk müstakil İslam parası bastırıldı ve Arapça resmî dil oldu. Endülüs'te Kurtuba Ulu Camii Avrupa'yı etkiledi; Abbâsîler ise mevali politikasını terk etti.",
        badgeText: 'Bölüm 5 · Siyasi & Mimari Miras',
        highlightFormula: 'Kurtuba Ulu Camii · Eşitlikçi Yönetim',
      },
      elements: [],
    },
    {
      id: 'scene_b7',
      title: '7. Bilim, Eğitim, Sanat ve Mimari',
      section: 'Emevîler ve Abbâsîler Döneminde Bilim, Sanat ve Mimari',
      mode: 'historical-doc',
      animationType: 'history-emeviler-abbasiler',
      startTime: 40,
      duration: 7,
      bookmarkId: 'scene_b7',
      params: { ...baseParams, historicalEra: 'abbasid-umayyad', raySpeed: 1.1 },
      overlays: {
        titleText: 'Bilim, Eğitim, Sanat ve Mimari Zirvesi',
        explanationText:
          "Bağdat'taki Beytülhikme tercüme ve ilim merkezi oldu. İbn-i Sina el-Kânûn fi't-Tıbb'ı yazdı. Sarmal minareli Samerra Ulu Camii, hüsn-ü hat, tezhip ve kâdı'l-kudâtlık bu dönemin mirasıdır.",
        badgeText: 'Bölüm 5 · Ortak Bilim Mirası',
        highlightFormula: "Beytülhikme · İbn-i Sina · Samerra Ulu Camii · Hüsn-ü Hat",
      },
      elements: [],
    },
  ],
};
