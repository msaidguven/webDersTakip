import type { PreviewLessonProject } from '../types';

export const namazinInsanaKazandirdiklariProject: PreviewLessonProject = {
  id: 'preview-namazin-insana-kazandirdiklari',
  slug: 'namazin-insana-kazandirdiklari',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Namaz',
  topicTitle: 'Namazın İnsana Kazandırdıkları',
  sourceRoute:
    'https://www.derstakip.net/5-sinif/din-kulturu-ve-ahlak-bilgisi/namaz/namazin-insana-kazandirdiklari',
  outcomes: [
    'DKAB.5.2.3 — Namazın insan hayatına etkileri hakkında düşünebilme (a: araştırır, b: sonuç çıkarır, c: çıkarımları davranışlarına yansıtır).',
  ],
  scenes: [
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Namazın İnsana Kazandırdıkları',
      subtitle: 'Neler öğreneceğiz ve nereden başlıyoruz?',
      learningObjective:
        'Dersin başlığını, üç temel öğrenme hedefini ve günlük yaşamdan başlayacak öğrenme yolculuğunu görmek.',
      curriculumOutcome: 'DKAB.5.2.3',
      phase: 'giris',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: 'Giriş • Ders Başlangıcı',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Ders başlığı kartı, üç öğrenme hedefi kartı ve başlangıç adımını gösteren yol haritası şeridi.',
      visualElements: [
        { id: 'lesson-title', label: 'Ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Öğrenme hedefleri', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Ders başlığı belirir.' },
        { id: 'a2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Üç öğrenme hedefi görünür.' },
        { id: 'a3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı vurgulanır.' },
      ],
      onScreenTexts: [
        'Namazın İnsana Kazandırdıkları',
        'Bu Derste Neler Öğreneceğiz?',
        'Nereden Başlıyoruz?',
      ],
      narrationScript:
        'Merhaba! Bu dersimizin konusu: Namazın İnsana Kazandırdıkları. Bu derste namazın insanın bireysel hayatına, güzel ahlakına ve toplumsal birlikteliğe sağladığı katkıları öğreneceğiz. Hazırsan günlük hayattan tanıdık bir soruyla başlayalım.',
    },
    {
      id: 'scene-01-gunluk-hayattan-sorun',
      order: 1,
      title: 'Namaz hayatımıza neler kazandırır?',
      subtitle: 'Günlük hayattan bir başlangıç',
      learningObjective:
        'Öğrencinin günlük yaşamındaki temizlik ve zaman yönetimi sorunlarıyla konu arasında bağlantı kurmasını sağlamak.',
      curriculumOutcome: 'DKAB.5.2.3.a',
      phase: 'merak-uyandirma',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: '01 • Merak Uyandırma',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Dağınık çalışma masasında saatine bakan öğrenci sahnesinden düzenli planlı ve temiz bir çalışma sahnesine animasyonlu geçiş.',
      visualElements: [
        { id: 'messy-desk', label: 'Dağınık masa ve öğrenci', role: 'hero' },
        { id: 'clock', label: 'Hareket eden saat', role: 'supporting' },
        { id: 'tidy-desk', label: 'Düzenli günlük plan', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'messy-desk', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Dağınık masa ve kararsız öğrenci belirir.' },
        { id: 'a2', target: 'clock', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Saat ibreleri gerçek zamanlı döner.' },
        { id: 'a3', target: 'tidy-desk', type: 'transform', startRatio: 0.45, endRatio: 0.9, description: 'Sahne düzenli plan ve temizlik görüntüsüne dönüşür.' },
      ],
      onScreenTexts: ['Namaz hayatımıza neler kazandırır?'],
      narrationScript:
        'Hiç gün içinde yapman gereken işleri yetiştirmekte zorlandığın oldu mu? Peki temizlik alışkanlıklarımızı ve zamanımızı daha düzenli hâle getirmek için neler yapabiliriz? Namazın insan hayatına nasıl katkı sağladığını hiç düşündün mü?',
    },
    {
      id: 'scene-02-konunun-tanitilmasi',
      order: 2,
      title: 'Namazın İnsana Kazandırdıkları',
      subtitle: 'İki temel katkı alanı',
      learningObjective: 'Namazın hem bireysel hem toplumsal katkıları olduğunu kavramak.',
      curriculumOutcome: 'DKAB.5.2.3.a',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: '02 • Konuya Giriş',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Sade ve estetik cami silüetinin önünde Bireysel Hayat ve Toplumsal Hayat alanlarını birbirine bağlayan animasyonlu köprü çizgisi.',
      visualElements: [
        { id: 'mosque-silhouette', label: 'Sade cami silüeti', role: 'background' },
        { id: 'individual-area', label: 'Bireysel hayat', role: 'concept' },
        { id: 'social-area', label: 'Toplumsal hayat', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'mosque-silhouette', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Cami silüeti yumuşakça yükselir.' },
        { id: 'a2', target: 'individual-area', type: 'slide-in', startRatio: 0.2, endRatio: 0.6, description: 'Bireysel hayat alanı öne çıkar.' },
        { id: 'a3', target: 'social-area', type: 'slide-in', startRatio: 0.45, endRatio: 0.85, description: 'Toplumsal hayat alanı bağlanır.' },
      ],
      onScreenTexts: ['Namazın İnsana Kazandırdıkları', 'Bireysel hayat', 'Toplumsal hayat'],
      narrationScript:
        'Namaz, insanın hem kendi hayatına hem de toplumla ilişkilerine önemli katkılar sağlar. Şimdi bu katkıları birlikte keşfedelim.',
    },
    {
      id: 'scene-03-kulluk-bilinci',
      order: 3,
      title: 'Kulluk Bilinci',
      subtitle: 'Yaratılış amacı ve manevi yöneliş',
      learningObjective:
        'Namazın insanı yaratılış amacı üzerinde düşünmeye yönelttiğini ve kulluk bilincini canlı tuttuğunu öğretmek.',
      curriculumOutcome: 'DKAB.5.2.3.a',
      phase: 'kavram-ogretimi',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: '03 • Bireysel Kazanım',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Sade ve huzurlu bir ibadet ortamında seccade üzerinde namaz kılan temsili ve saygılı bir figürün kıyamdan secdeye yumuşak hareketi; üç kavram sırayla belirir.',
      visualElements: [
        { id: 'prayer-room', label: 'Huzurlu ibadet ortamı', role: 'background' },
        { id: 'worshipper', label: 'Temsili secde animasyonu', role: 'hero' },
        { id: 'concept-labels', label: 'Kulluk, amaç ve dua', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'worshipper', type: 'transform', startRatio: 0.25, endRatio: 0.72, description: 'Temsili figür secdeye yönelir.' },
        { id: 'a2', target: 'prayer-room', type: 'camera-zoom', startRatio: 0.2, endRatio: 0.85, description: 'Sahneye yumuşak yaklaşma uygulanır.' },
        { id: 'a3', target: 'concept-labels', type: 'reveal', startRatio: 0.1, endRatio: 0.95, description: 'Kavramlar seslendirmeyle sırayla belirir.' },
      ],
      onScreenTexts: ['Kulluk bilinci', 'Yaratılış amacını hatırlama', 'Dua ve yöneliş'],
      narrationScript:
        'Namaz, insana neden yaratıldığını ve hayatının amacını hatırlatır. İnsan namaz kılarak Yüce Allah’a kulluk bilincini canlı tutar. Namazda yapılan secde, kulun Allah’a manevi olarak en yakın olduğu andır. İnsan namaz sırasında Rabbine dua eder, dileklerini ve isteklerini iletir.',
    },
    {
      id: 'scene-04-kotuluklerden-koruma',
      order: 4,
      title: 'İyi davranışlara yönelmek',
      subtitle: 'Ankebût suresi, 45. ayet',
      learningObjective:
        'Namazın insanı yanlış ve kötü davranışlardan uzaklaştırmaya yardımcı olduğunu kavramak.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'kavram-ogretimi',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: '04 • Bireysel Kazanım',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'İki günlük yaşam durumu: Arkadaşının kalem kutusunu izinsiz almak üzere olan öğrenci ile durup düşünerek izin isteyen öğrenci.',
      visualElements: [
        { id: 'wrong-choice', label: 'İzinsiz alma durumu', role: 'warning' },
        { id: 'right-choice', label: 'Durup düşünerek izin isteme', role: 'example' },
        { id: 'verse-badge', label: 'Ankebût suresi 45. ayet', role: 'source' },
      ],
      animations: [
        { id: 'a1', target: 'wrong-choice', type: 'slide-in', startRatio: 0, endRatio: 0.35, description: 'İlk durum gösterilir.' },
        { id: 'a2', target: 'verse-badge', type: 'reveal', startRatio: 0.35, endRatio: 0.6, description: 'Ayet hatırlatması belirir.' },
        { id: 'a3', target: 'right-choice', type: 'transform', startRatio: 0.6, endRatio: 0.95, description: 'Doğru davranış vurgulanır.' },
      ],
      onScreenTexts: ['İyi davranışlara yönelmek', 'Ankebût suresi, 45. ayet'],
      narrationScript:
        'Namazın önemli faydalarından biri de insanı kötülüklerden ve yanlış davranışlardan uzaklaştırmaya yardımcı olmasıdır. Kur’an-ı Kerim’de Ankebût suresinin 45. ayetinde namazın hayâsızlıktan ve kötülükten alıkoyduğu bildirilir. Namaz kılan kişi, bu bilinci günlük hayatındaki davranışlarına da yansıtmaya çalışır.',
    },
    {
      id: 'scene-05-manevi-arinma',
      order: 5,
      title: 'Manevi arınma',
      subtitle: 'Beş vakit namaz ve ırmak benzetmesi',
      learningObjective:
        'Hadis-i şerifteki ırmak benzetmesiyle beş vakit namazın manevi arındırıcı etkisini kavramak.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: '05 • Bireysel Kazanım',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Bir evin önünden akan temiz ırmağın sürekli dalga hareketleri ve günde beş kez temizlenmeyi temsil eden beş vakit göstergesi.',
      visualElements: [
        { id: 'river-house', label: 'Ev ve akan ırmak', role: 'hero' },
        { id: 'five-waves', label: 'Beş vakit temsili', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'river-house', type: 'move', startRatio: 0, endRatio: 1, description: 'Irmak suyu sürekli akar.' },
        { id: 'a2', target: 'five-waves', type: 'reveal', startRatio: 0.25, endRatio: 0.85, description: 'Beş vakit noktası sırayla aydınlanır.' },
      ],
      onScreenTexts: ['Manevi arınma', 'Hadis-i şerifteki ırmak benzetmesi'],
      narrationScript:
        'Hadis-i şerifte beş vakit namazın manevi arındırıcı etkisi, kapısının önünden akan bir ırmakta günde beş kez yıkanan insanın temizlenmesine benzetilir. Nasıl ki su insanı kirlerden arındırırsa namaz da insanın manevi arınmasına vesile olur.',
    },
    {
      id: 'scene-06-abdest-ve-temizlik',
      order: 6,
      title: 'Abdest ve Temizlik Alışkanlığı',
      subtitle: 'Düzenli kişisel temizlik',
      learningObjective: 'Abdestin düzenli temizlik alışkanlığı kazandırmasına katkısını açıklamak.',
      curriculumOutcome: 'DKAB.5.2.3.a',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: '06 • Bireysel Kazanım',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Musluktan akan su damlaları eşliğinde sırasıyla eller, yüz ve ayakların yıkanmasını gösteren sade animasyonlu yakın plan adımları.',
      visualElements: [
        { id: 'flowing-water', label: 'Akan su ve damlalar', role: 'effect' },
        { id: 'wudu-steps', label: 'Eller, yüz ve ayaklar', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'flowing-water', type: 'move', startRatio: 0, endRatio: 1, description: 'Su akışı ve damlalar hareket eder.' },
        { id: 'a2', target: 'wudu-steps', type: 'reveal', startRatio: 0.15, endRatio: 0.85, description: 'Eller, yüz ve ayaklar seslendirmeyle sırayla gösterilir.' },
      ],
      onScreenTexts: ['Abdest', 'Kişisel temizlik', 'Temizliğe özen'],
      narrationScript:
        'Namazdan önce abdest alınır. Abdest sırasında eller, yüz ve ayaklar gibi belirli bölgeler yıkanır. Böylece insan düzenli olarak temizliğine dikkat etmeyi öğrenir. Abdest, kişisel temizlik alışkanlığının gelişmesine katkı sağlar.',
    },
    {
      id: 'scene-07-zaman-disiplini',
      order: 7,
      title: 'Zamanı planlamak',
      subtitle: 'Namaz vakitleri ve günlük düzen',
      learningObjective: 'Namaz vakitlerinin planlı yaşamaya katkısını göstermek.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: '07 • Bireysel Kazanım',
      accentColor: '#D97706',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Günün beş vaktinde dönen saat ibreleri ile ders çalışma, ödev yapma, dinlenme ve aileyle vakit geçirme bloklarını eşleştiren dinamik zaman çizgisi.',
      visualElements: [
        { id: 'timeline-bar', label: 'Günün zaman çizgisi', role: 'diagram' },
        { id: 'clock-dial', label: 'Hareketli saat', role: 'hero' },
        { id: 'daily-tasks', label: 'Günlük plan blokları', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'clock-dial', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Saat ibreleri vakitler boyunca ilerler.' },
        { id: 'a2', target: 'timeline-bar', type: 'draw', startRatio: 0.1, endRatio: 0.9, description: 'Beş vakit işaretçisi çizgide belirir.' },
        { id: 'a3', target: 'daily-tasks', type: 'slide-in', startRatio: 0.45, endRatio: 0.95, description: 'Günlük görevler plana yerleşir.' },
      ],
      onScreenTexts: ['Zamanı planlamak', 'Sabah • Öğle • İkindi • Akşam • Yatsı'],
      narrationScript:
        'Namaz, günün belirli vakitlerinde yerine getirilir. Bu durum insana zamanı takip etmeyi ve planlı yaşamayı öğretir. Namaz vakitlerini gözeten bir kişi, derslerini, ödevlerini ve dinlenme zamanlarını da daha düzenli planlayabilir.',
    },
    {
      id: 'scene-08-sabir-ve-direnc',
      order: 8,
      title: 'Sabır ve dayanma gücü',
      subtitle: 'Zorluklar karşısında sakin kalabilmek',
      learningObjective: 'Düzenli ibadetin insanın sabır ve dayanma gücüne katkısını açıklamak.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: '08 • Bireysel Kazanım',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Zorlandığı bir ödev başında önce duraklayan, ardından derin nefes alıp sakinleşerek tekrar çalışmaya koyulan öğrencinin yüz ve çalışma masası animasyonu.',
      visualElements: [
        { id: 'student-study', label: 'Çalışan öğrenci', role: 'hero' },
        { id: 'notebook', label: 'Ödev defteri', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'student-study', type: 'transform', startRatio: 0, endRatio: 0.6, description: 'Öğrenci üzüntüden sakinleşmeye geçer.' },
        { id: 'a2', target: 'notebook', type: 'camera-zoom', startRatio: 0.45, endRatio: 0.95, description: 'Defterde ilerleyen satırlar vurgulanır.' },
      ],
      onScreenTexts: ['Sabır ve dayanma gücü'],
      narrationScript:
        'Hayatta bazen zorluklarla karşılaşırız. Düzenli ibadet etmek, insanın manevi gücünü destekleyerek sabırlı olmasına ve zorluklar karşısında dayanma gücü bulmasına katkı sağlayabilir.',
    },
    {
      id: 'scene-09-toplumsal-gecis',
      order: 9,
      title: 'Namazın toplumsal faydaları',
      subtitle: 'Bireyden topluma genişleyen bakış',
      learningObjective: 'Namazın yalnızca bireysel değil, toplumsal katkıları da olduğunu görmek.',
      curriculumOutcome: 'DKAB.5.2.3.a',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: '09 • Toplumsal Katkılar',
      accentColor: '#1E3A5F',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Tek bir kişinin görüntüsünden kameranın geri çekilmesiyle farklı yaşlardan insanların bir araya geldiği cami ortamının ortaya çıkışı.',
      visualElements: [
        { id: 'single-person', label: 'Tekil figür', role: 'hero' },
        { id: 'community-group', label: 'Cemaat', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'single-person', type: 'camera-zoom', startRatio: 0, endRatio: 0.8, description: 'Kamera geri çekilerek topluluğu ortaya çıkarır.' },
        { id: 'a2', target: 'community-group', type: 'reveal', startRatio: 0.25, endRatio: 0.9, description: 'Farklı yaşlardan insanlar yan yana belirir.' },
      ],
      onScreenTexts: ['Namazın toplumsal faydaları'],
      narrationScript:
        'Namazın faydaları yalnızca bireyin kendisiyle sınırlı değildir. Özellikle cemaatle kılınan namazlar, toplumda birlik ve beraberliğin güçlenmesine katkı sağlar.',
    },
    {
      id: 'scene-10-birlik-ve-esitlik',
      order: 10,
      title: 'Birlik, Beraberlik ve Eşitlik',
      subtitle: 'Aynı safta yan yana',
      learningObjective:
        'Cemaatle namazın eşitlik, kardeşlik ve birlik duygusunu güçlendirmesini öğretmek.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: '10 • Toplumsal Kazanım',
      accentColor: '#1E3A5F',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Cami içinde farklı yaş ve kıyafetlerden insanların aynı hizada eşit biçimde saf tuttuğu, kameranın yatay kaydığı sahne.',
      visualElements: [
        { id: 'saf-line', label: 'Eşit saf çizgisi', role: 'diagram' },
        { id: 'congregation', label: 'Cemaat figürleri', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'congregation', type: 'camera-pan', startRatio: 0, endRatio: 0.85, description: 'Kamera saf boyunca yatay ilerler.' },
        { id: 'a2', target: 'saf-line', type: 'draw', startRatio: 0.1, endRatio: 0.7, description: 'Aynı hizayı gösteren çizgi belirir.' },
      ],
      onScreenTexts: ['Birlik', 'Beraberlik', 'Eşitlik', 'Kardeşlik'],
      narrationScript:
        'Cemaatle namaz kılarken insanlar aynı safta yan yana durur. Zengin, fakir, genç veya yaşlı olmak bu beraberliği değiştirmez. İnsanlar aynı amaç için bir araya gelir. Bu durum eşitlik, kardeşlik, sevgi ve birlik duygularını güçlendirir.',
    },
    {
      id: 'scene-11-yardimlasma-ve-dayanisma',
      order: 11,
      title: 'Yardımlaşma ve dayanışma',
      subtitle: 'Cami çıkışında birlikte hareket etmek',
      learningObjective: 'Camilerin toplumsal yardımlaşma ve dayanışmaya katkısını açıklamak.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'kavram-ogretimi',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: '11 • Toplumsal Kazanım',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Cami avlusundan yola çıkarak yardım kolilerinin hazırlanıp elden ele taşındığı ve onurlu biçimde ulaştırıldığı hareketli sahne.',
      visualElements: [
        { id: 'courtyard', label: 'Cami avlusu', role: 'background' },
        { id: 'aid-boxes', label: 'Taşınan yardım kolileri', role: 'hero' },
        { id: 'volunteers', label: 'Birlikte çalışan insanlar', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'aid-boxes', type: 'travel', startRatio: 0.25, endRatio: 0.92, description: 'Yardım kolileri elden ele taşınır.' },
        { id: 'a2', target: 'volunteers', type: 'move', startRatio: 0, endRatio: 1, description: 'İnsanlar iş birliği içinde hareket eder.' },
      ],
      onScreenTexts: ['Yardımlaşma ve dayanışma'],
      narrationScript:
        'Camiler, insanların yalnızca ibadet ettiği yerler değildir. İnsanlar burada tanışır, sevinçlerini ve üzüntülerini paylaşır. Zor durumda olan kişilerden haberdar olur ve onlara yardım etmek için birlikte hareket ederler. Böylece yardımlaşma ve dayanışma duygusu güçlenir.',
    },
    {
      id: 'scene-12-camilerde-egitim',
      order: 12,
      title: 'Camilerde Eğitim ve Bilgilenme',
      subtitle: 'Dinî ve ahlaki eğitim ortamı',
      learningObjective: 'Camilerin dinî ve ahlaki eğitim açısından önemini açıklamak.',
      curriculumOutcome: 'DKAB.5.2.3.a',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: '12 • Toplumsal Kazanım',
      accentColor: '#1E3A5F',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Önce minberde hutbe dinleyen cemaat, ardından rahle başında bir öğreticiyle Kur’an-ı Kerim öğrenen çocukların yumuşak geçişli animasyonu.',
      visualElements: [
        { id: 'sermon-view', label: 'Hutbe dinleyen cemaat', role: 'hero' },
        { id: 'children-learning', label: 'Kur’an ve değer eğitimi', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'sermon-view', type: 'reveal', startRatio: 0, endRatio: 0.5, description: 'Hutbe ortamı gösterilir.' },
        { id: 'a2', target: 'children-learning', type: 'crossfade', startRatio: 0.45, endRatio: 0.95, description: 'Öğrenme ortamına yumuşak geçiş yapılır.' },
      ],
      onScreenTexts: ['Bilgilenme', 'Dinî ve ahlaki eğitim'],
      narrationScript:
        'Camiler aynı zamanda önemli eğitim ortamlarıdır. Hutbeler ve vaazlar sayesinde insanlar dinî ve ahlaki konularda bilgi edinir. Çocuklar da camilerde Kur’an-ı Kerim okumayı ve temel dinî değerleri öğrenebilir.',
    },
    {
      id: 'scene-13-gunluk-hayatla-iliskilendirme',
      order: 13,
      title: 'Öğrendiklerimizi hayatımıza yansıtalım.',
      subtitle: 'Bireysel ve toplumsal davranış örnekleri',
      learningObjective:
        'Namazın bireysel ve toplumsal kazanımlarını günlük yaşam davranışlarıyla ilişkilendirmek.',
      curriculumOutcome: 'DKAB.5.2.3.c',
      phase: 'uygulama',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: '13 • Hayata Yansıtma',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'İki ana alanda temizlik, planlama, dürüstlük ve yardımlaşma, eşit saf, birlikte öğrenme örneklerini bağlayan animasyonlu akış.',
      visualElements: [
        { id: 'personal-examples', label: 'Bireysel davranışlar', role: 'comparison' },
        { id: 'social-examples', label: 'Toplumsal davranışlar', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'personal-examples', type: 'slide-in', startRatio: 0.1, endRatio: 0.65, description: 'Bireysel örnekler sırayla vurgulanır.' },
        { id: 'a2', target: 'social-examples', type: 'slide-in', startRatio: 0.45, endRatio: 0.95, description: 'Toplumsal örnekler belirir.' },
      ],
      onScreenTexts: ['Öğrendiklerimizi hayatımıza yansıtalım.', 'Bireysel', 'Toplumsal'],
      narrationScript:
        'Gördüğümüz gibi namaz insana hem bireysel hem de toplumsal pek çok değer kazandırır. Temizliğe dikkat etmek, zamanı planlamak, güzel davranışlar sergilemek ve ihtiyaç sahiplerine yardım etmek bu kazanımları günlük hayatımıza yansıtmanın örnekleridir.',
    },
    {
      id: 'scene-14-dusunme-etkinligi',
      order: 14,
      title: 'Düşün ve yorumla!',
      subtitle: 'Kendi hayatından çıkarım yap',
      learningObjective: 'Öğrencinin namazın temizlik ve planlama etkisini kendi hayatıyla ilişkilendirmesi.',
      curriculumOutcome: 'DKAB.5.2.3.c',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: '14 • Düşünme Etkinliği',
      accentColor: '#D97706',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Sade çalışma masası ortamında soru kartı, 5 saniyelik düşünme sayacı animasyonu ve ardından açılan örnek cevap kartı.',
      visualElements: [
        { id: 'question-card', label: 'Düşünme sorusu', role: 'hero' },
        { id: 'timer-ring', label: 'Düşünme sayacı', role: 'effect' },
        { id: 'answer-card', label: 'Örnek çıkarım', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'question-card', type: 'reveal', startRatio: 0, endRatio: 0.2, description: 'Soru ekrana gelir.' },
        { id: 'a2', target: 'timer-ring', type: 'draw', startRatio: 0.2, endRatio: 0.58, description: '5 saniyelik düşünme halkası dolar.' },
        { id: 'a3', target: 'answer-card', type: 'reveal', startRatio: 0.58, endRatio: 0.9, description: 'Örnek cevap açılır.' },
      ],
      onScreenTexts: ['Düşün ve yorumla!', 'Örnek çıkarım'],
      narrationScript:
        'Biraz düşünelim. Günde beş vakit namaz için abdest almak ve namaz vakitlerini takip etmek, günlük hayatımızdaki temizlik ve planlama alışkanlıklarımıza nasıl katkı sağlar? Namaz vakitlerini takip etmek günlük işlerimizi planlamamıza yardımcı olabilir. Abdest almak da kişisel temizliğimize düzenli olarak özen göstermemizi sağlar.',
      narrationSegments: [
        {
          text: 'Biraz düşünelim. Günde beş vakit namaz için abdest almak ve namaz vakitlerini takip etmek, günlük hayatımızdaki temizlik ve planlama alışkanlıklarımıza nasıl katkı sağlar?',
          pauseAfterSec: 5,
        },
        {
          text: 'Namaz vakitlerini takip etmek günlük işlerimizi planlamamıza yardımcı olabilir. Abdest almak da kişisel temizliğimize düzenli olarak özen göstermemizi sağlar.',
        },
      ],
    },
    {
      id: 'scene-15-kisa-ozet',
      order: 15,
      title: 'Kısa Özet',
      subtitle: 'Zihin haritasıyla pekiştirelim',
      learningObjective: 'Namazın bireysel ve toplumsal kazanımlarını bütüncül bir şemada toplamak.',
      curriculumOutcome: 'DKAB.5.2.3.b',
      phase: 'konu-ozeti',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: '15 • Kısa Özet',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Merkezde Namaz düğümü; sol tarafta Bireysel kazanımlar, sağ tarafta Toplumsal kazanımlar dallarının sırayla çizildiği zihin haritası.',
      visualElements: [
        { id: 'center-node', label: 'Namaz merkez düğümü', role: 'hero' },
        { id: 'left-branch', label: 'Bireysel kazanımlar', role: 'concept' },
        { id: 'right-branch', label: 'Toplumsal kazanımlar', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'left-branch', type: 'draw', startRatio: 0.15, endRatio: 0.6, description: 'Bireysel dallar çizilir.' },
        { id: 'a2', target: 'right-branch', type: 'draw', startRatio: 0.55, endRatio: 0.95, description: 'Toplumsal dallar çizilir.' },
      ],
      onScreenTexts: ['Bireysel kazanımlar', 'Toplumsal kazanımlar'],
      narrationScript:
        'Haydi öğrendiklerimizi hatırlayalım. Namaz insana kulluk bilinci, güzel ahlak, temizlik alışkanlığı, zaman disiplini ve sabır kazandırır. Cemaatle namaz ise toplumda birlik, beraberlik, eşitlik ve yardımlaşma duygularını güçlendirir.',
    },
    {
      id: 'scene-16-kontrol-sorulari-ve-kapanis',
      order: 16,
      title: 'Öğrendiklerini hayatına yansıt!',
      subtitle: 'Kontrol soruları ve kapanış',
      learningObjective: 'Üç çoktan seçmeli kontrol sorusuyla öğrenmeyi doğrulamak ve kapanış mesajını almak.',
      curriculumOutcome: 'DKAB.5.2.3.c',
      phase: 'kapanis',
      durationSec: 54,
      transition: 'crossfade',
      badgeLabel: '16 • Değerlendirme ve Kapanış',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Üç kontrol sorusunun sırayla ve kısa düşünme süresinin ardından doğru cevabıyla açıldığı temiz soru kartı, ardından kapanış mesajı.',
      visualElements: [
        { id: 'quiz-card', label: 'Kontrol soru kartı', role: 'hero' },
        { id: 'closing-banner', label: 'Kapanış mesajı', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.8, description: 'Sorular ve cevaplar sırayla ilerler.' },
        { id: 'a2', target: 'closing-banner', type: 'reveal', startRatio: 0.8, endRatio: 1, description: 'Kapanış ekranı belirir.' },
      ],
      onScreenTexts: ['Kontrol Soruları', 'Öğrendiklerini hayatına yansıt!'],
      narrationScript:
        'Şimdi kısa sorularla öğrendiklerimizi kontrol edelim. Birinci soru: Namazın insana zaman disiplini kazandırmasının temel nedeni nedir? Doğru cevap A şıkkı, çünkü namaz günün belirli vakitlerinde yerine getirilir. İkinci soru: Cemaatle namazın toplumsal faydalarından biri hangisidir? Doğru cevap B şıkkı, çünkü birlik ve beraberliği güçlendirir. Üçüncü soru: Camilerin toplumsal dayanışmaya katkısına hangisi örnektir? Doğru cevap A şıkkı, ihtiyaç sahipleri için yardım toplanması. Unutma, öğrendiğimiz güzel değerleri günlük hayatımıza yansıtmak çok önemlidir. Temizliğe dikkat etmek, zamanımızı iyi kullanmak, güzel davranışlar sergilemek ve ihtiyaç sahiplerine yardım etmek bu değerlerin hayatımızdaki örnekleridir.',
      narrationSegments: [
        {
          text: 'Şimdi kısa sorularla öğrendiklerimizi kontrol edelim. Birinci soru: Namazın insana zaman disiplini kazandırmasının temel nedeni nedir?',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap A şıkkı, çünkü namaz günün belirli vakitlerinde yerine getirilir.',
          pauseAfterSec: 1,
        },
        {
          text: 'İkinci soru: Cemaatle namazın toplumsal faydalarından biri hangisidir?',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap B şıkkı, çünkü birlik ve beraberliği güçlendirir.',
          pauseAfterSec: 1,
        },
        {
          text: 'Üçüncü soru: Camilerin toplumsal dayanışmaya katkısına hangisi örnektir?',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap A şıkkı, ihtiyaç sahipleri için yardım toplanması.',
          pauseAfterSec: 1,
        },
        {
          text: 'Unutma, öğrendiğimiz güzel değerleri günlük hayatımıza yansıtmak çok önemlidir. Temizliğe dikkat etmek, zamanımızı iyi kullanmak, güzel davranışlar sergilemek ve ihtiyaç sahiplerine yardım etmek bu değerlerin hayatımızdaki örnekleridir.',
        },
      ],
    },
  ],
};
