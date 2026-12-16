import fs from 'node:fs';
import path from 'node:path';
import { generateScenePlanLocally } from '../app/studio/engine/sceneGenerator';
import { analyzeTopicNarrativeLocally } from '../app/studio/engine/narrativeAnalyzer';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';
import type { StudioProject } from '../app/studio/types/scenePlan';

if (!process.argv.includes('--allow-legacy-turkistan-pilot')) {
  throw new Error(
    'This is a fixed-content legacy pilot. Do not use it for URL-based video creation. ' +
      'Pass --allow-legacy-turkistan-pilot only to reproduce that archived pilot intentionally.'
  );
}

const sourceUrl = 'https://www.derstakip.net/6-sinif/sosyal-bilgiler/ortak-mirasimiz/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari';
const outcome1 = 'SB.6.3.1: Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme.';
const outcome2 = 'SB.6.3.2: VII–XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkılarını değerlendirebilme.';
const recaps = [
  'Türkistan’ın coğrafyası ilk Türk topluluklarının yaşamını etkiledi. Asya Hunları, Göktürkler ve Uygurlar devlet geleneğine katkı sağladı. Kut, kurultay ve töre yönetimi; onluk sistem ve Turan taktiği ise askerî düzeni şekillendirdi.',
  'Oguş ve boy toplumsal yapıyı; hayvancılık, demircilik ve ticaret ekonomik yaşamı anlatır. Orhun Kitabeleri, balballar ve Bezeklik minyatürleri ise ilk Türklerin yazı, anma ve sanat mirasını günümüze taşır.',
  'Suffe ve küttâb eğitim; Medine Vesikası ve kadılık hukuk; Beytülhikme ile İbn-i Sina bilim alanındaki katkıları gösterir. Kurtuba ve Samerra camileri, hüsn-ü hat ve tezhip de mimari ve sanat mirasının örnekleridir.',
];

const episodes = [
  {
    id: 'turkistan-ortak-miras-bolum-1',
    title: 'Türkistan’da İlk Türk Devletleri: Coğrafya, Yönetim ve Ordu',
    focus: 'Türkistan coğrafyası, ilk Türk devletleri, yönetim ve ordu',
    blocks: [
      `Bir haritayı gözünüzde canlandırın: doğuda Kingan Dağları, batıda Hazar Denizi. Bu iki uzak sınır arasında uzanan geniş ana yurda Türkistan denir. Bozkır iklimi ve geniş otlaklar, burada yaşayan toplulukların hareketli bir yaşam kurmasında etkili olmuştur. Bu coğrafyayı tanımak, ilk Türk devletlerinin neden belirli merkezlerde kurulduğunu ve geçim biçimlerinin nasıl şekillendiğini anlamamıza yardım eder.`,
      `Tarihte bilinen ilk Türk devleti Asya Hun Devleti’dir. Teoman, devleti MÖ 220’de Ötüken merkezli kurmuştur. Mete Han döneminde Türk boyları bir araya getirilmiş, Çin vergiye bağlanarak ekonomik üstünlük sağlanmıştır. Mete Han’ın MÖ 209’da kurduğu onluk sistem, orduyu on, yüz, bin ve tümen biçiminde düzenlemiştir. Böylece kalabalık topluluklar daha kolay yönetilen birliklere ayrılmıştır.`,
      `Bumin Kağan’ın kurduğu I. Göktürk Devleti, resmî adında Türk kelimesini kullanan ilk devlettir. Mukan Kağan döneminde İpek Yolu üzerinde etkili olmuş, ticaret bağlantıları güçlenmiştir. Daha sonra Kutluk Kağan II. Göktürk Devleti’ni kurmuş ve devleti yeniden toparlayan anlamındaki İlteriş unvanını almıştır. Orhun Kitabeleri de bu dönemde dikilmiş, Türk tarihinin ilk yazılı belgeleri arasında yerini almıştır.`,
      `Uygur Devleti, Kutluk Bilge Kül Kağan tarafından Karabalgasun merkezli kurulmuştur. Bögü Kağan döneminde Manihaizm benimsenmiştir. Bu inançta hayvansal gıdaların yasaklanması, Uygurların tarım yapmasına ve şehirlerde yerleşik yaşama geçmesine katkı sağlamıştır. Mabetler, evler ve kalıcı yapılar inşa etmeleri, bozkır yaşamına yeni bir şehir kültürünün eklenmesini sağlamıştır.`,
      `İlk Türk devletlerinde hükümdarın yönetme yetkisini Gök Tanrı’dan aldığına inanılırdı; bu anlayışa kut denirdi. Hükümdarın görevi yalnızca ülkeyi yönetmek değil, halkı doyurup giydirmek ve boyları bir arada tutmaktı. Devletin önemli meseleleri kurultayda ya da toyda görüşülürdü. Hükümdarın eşi hatun da meclise katılır, oy kullanır ve yabancı elçileri kabul edebilirdi.`,
      `Töre, toplumda adaleti sağlayan yazısız hukuk kurallarıydı ve hükümdarın yetkilerini de sınırlandırırdı. Kut yönetme sorumluluğunu açıklarken, töre gücün kurallara bağlı kalmasını sağlıyordu. Göktürklerde yüksek devlet mahkemesine yargu denirdi. Ordu-millet anlayışında toplumun her üyesi gerektiğinde savaşa hazırlanırdı; ücretli askerlik yaygın değildi. Turan taktiğinde sahte geri çekilme ve pusu birlikte kullanılırdı. Bu örnekler, yönetim ve askerlikte düzenin önemini gösterir.`,
      `Şimdi bağlantıları toparlayalım: Türkistan’ın coğrafyası yaşam biçimini; yaşam biçimi de devletlerin ekonomisini ve askerî düzenini etkiledi. Asya Hunları, Göktürkler ve Uygurlar farklı dönemlerde siyasi birlik kurdu. Kut, kurultay ve töre yönetimi; onluk sistem ve Turan taktiği ise askerî düzeni biçimlendirdi. Bir düşünme sorusu: Hükümdarın yetkisini sınırlayan töre, toplumdaki adalet duygusunu nasıl korumuş olabilir?`,
    ],
  },
  {
    id: 'turkistan-ortak-miras-bolum-2',
    title: 'İlk Türklerde Toplum, Kültür ve Sanat Mirası',
    focus: 'İlk Türk devletlerinde sosyal hayat, ekonomi, kültür ve sanat',
    blocks: [
      `Bir toplumun mirasını yalnızca savaşlar ve hükümdarlar anlatmaz. Aile düzeni, üretim biçimi, günlük araçlar ve sanat eserleri de geçmişten bugüne taşınan izlerdir. İlk Türk toplumlarında sosyal hayatın temeli aileydi. Aileye oguş denirdi. Ailelerin birleşmesiyle sülale, sülalelerin birleşmesiyle boy, boyların birleşmesiyle millet ve milletin örgütlenmesiyle devlet oluşurdu.`,
      `Bozkırın iklimi ve coğrafi koşulları, geçim kaynaklarını belirlemiştir. At ve koyun yetiştiriciliğine dayalı hayvancılık önemli bir ekonomik faaliyetti. Konargöçer yaşam, sürülerle birlikte hareket etmeyi gerektiriyordu; bu yüzden taşınabilir eşyalar ve çadırlar günlük hayatın parçasıydı. Türkler aynı zamanda demircilik ve madencilikte gelişti. Kılıç, mızrak ve ok ucu ürettiler; ok ucuna temren adı verilirdi.`,
      `Üretim yalnızca ihtiyaçları karşılamakla kalmadı, farklı topluluklarla alışverişi de destekledi. Türkler canlı hayvan gibi ürünleri verip ihtiyaç duydukları ipek ve başka malları alabiliyordu. Bu alışveriş, topluluklar arasında ekonomik bağ kuruyordu. Demir işçiliği ise savaş araçlarının yanında günlük yaşamda kullanılan eşyaların da yapılmasını sağladı. Böylece doğayla uyumlu yaşam, uzmanlaşmış üretim ve ticaret birbirini tamamladı.`,
      `Göktürk döneminden kalan Orhun Kitabeleri, Türk tarihinin ilk yazılı belgeleri olarak kabul edilir. Taşlara yazılan bu metinler, geçmişteki siyasi ve toplumsal yaşamdan izler taşır. Balbal adı verilen taşlar ise ölen savaşçıların anısına mezar alanlarına dikilirdi. Anlatıma göre savaşçının sağlığında öldürdüğü düşman sayısı kadar balbal dikilirdi. Bu taşlar, Türk heykel sanatının erken örnekleri arasında değerlendirilir.`,
      `Uygurların yerleşik yaşama geçmesi, sanat ve mimaride yeni imkânlar oluşturdu. Kalıcı tapınaklar ve şehirler inşa edildi. Mabet duvarlarını süslemek ve el yazması kitapları resimlemek için minyatür sanatı gelişti. Bezeklik Mağarası’nda bulunan minyatürler, Türk resim sanatının önemli örnekleri arasındadır. Hareketli bozkır yaşamından kalıcı yapılara geçiş, sanatçıların kullandığı malzemeyi ve eserlerin görüldüğü mekânları da değiştirdi.`,
      `Bu örnekleri birlikte düşünelim: Oguş ve boy, toplumsal örgütlenmeyi; hayvancılık, demircilik ve ticaret, ekonomik yaşamı; Orhun Kitabeleri, balballar ve Bezeklik resimleri ise kültürel üretimi gösterir. Her biri ortak mirasın farklı bir parçasıdır. Yazılı bir kitabe geçmişi anlatabilir, bir balbal anma geleneğini gösterebilir, bir duvar resmi ise dönemin sanat anlayışını yansıtabilir.`,
      `Kısa bir karşılaştırma yapalım. Konargöçer yaşayan topluluklar çadır ve taşınabilir eşyalardan yararlanıyordu. Yerleşik yaşama geçen Uygurlar ise kalıcı evler, tapınaklar ve resimli kitaplar üretebildi. Bu değişim, önceki yaşam biçiminin bütünüyle yok olduğu anlamına gelmez; yeni ihtiyaçların yeni üretim biçimleri oluşturduğunu gösterir. Peki sizce yazılı belgeler ile sanat eserleri geçmişi öğrenmemize hangi farklı yollarla yardımcı olur?`,
    ],
  },
  {
    id: 'turkistan-ortak-miras-bolum-3',
    title: 'İslam Medeniyetinin Ortak Mirasa Katkıları',
    focus: 'Hz. Muhammed dönemi, Dört Halife, Emevîler ve Abbâsîlerde eğitim, bilim, hukuk ve sanat',
    blocks: [
      `İslam medeniyetinin ortak mirasa katkılarını incelerken eğitim, hukuk, bilim, sanat ve mimari alanlarına bakacağız. Hz. Muhammed döneminde Mescid-i Nebevî’nin arkasındaki Suffe, İslam medeniyetinin ilk eğitim kurumu kabul edilir. Çocuklara dinî bilgilerin ve okuma yazmanın öğretildiği kurumlara küttâb denirdi. Bu iki örnek, eğitimin farklı yaş grupları için düzenlendiğini gösterir.`,
      `Medine’de farklı toplumsal ve dinî gruplar arasındaki ilişkileri düzenlemek amacıyla Medine Vesikası hazırlandı. Bu belge, insanlık tarihinin ilk yazılı anayasası olarak kabul edilir ve toplumsal barış ile adaleti esas alır. Hz. Muhammed’in sağlık ve korunmaya yönelik tavsiyelerine Tıbb-ı Nebevî adı verilmiştir. Hendek Savaşı sırasında Mescid-i Nebevî bahçesinde kurulan hastane çadırı da sağlık alanındaki ilk kurumsal uygulamalardan biri olarak anlatılır.`,
      `Dört Halife döneminde devlet işleri genişleyen toplumun ihtiyaçlarına göre düzenlendi. Kur’an-ı Kerim, Hz. Ebu Bekir döneminde kitap hâline getirildi; Hz. Osman döneminde çoğaltıldı. Hz. Ömer döneminde adalet işlerini yürütmek için kadılık makamı, devlet hazinesi için Beytülmal kuruldu. Hicretin gerçekleştiği 622 yılı başlangıç alınarak Hicri takvim uygulanmaya başlandı. Bu örnekler, yazılı kaynakların korunması ve kamu hizmetlerinin düzenlenmesi açısından önem taşır.`,
      `Emevîler döneminde Abdülmelik ilk müstakil İslam parasını bastırdı ve Arapçayı resmî dil yaptı. İspanya’da kurulan Endülüs Emevî Devleti, zengin kütüphaneleri ve Kurtuba Ulu Camii ile Avrupa’yı etkiledi. Emevîlerde Arap olmayan Müslümanlara ikinci sınıf vatandaş muamelesi yapılmasına mevali politikası denirdi. Bu bilgiyi değerlendirirken dönemin uygulamalarını ve sonraki değişimleri birbirinden ayırmak gerekir.`,
      `Abbâsîler döneminde Bağdat’ta kurulan Beytülhikme, farklı medeniyetlerde üretilmiş eserlerin Arapçaya çevrildiği bir ilim merkeziydi. Çeviriler, daha önce oluşmuş bilgi birikiminin korunmasına ve farklı toplumların bu eserlerden yararlanmasına katkıda bulundu. Abbâsîler mevali politikasını terk ederek Müslümanlara daha eşit yaklaşan bir yönetim anlayışını benimsedi. Bilginin aktarılması, yeni çalışmalar için ortak bir zemin hazırladı.`,
      `Tıp alanında İbn-i Sina, el-Kânûn fi’t-Tıbb adlı eseriyle tanındı. Abbâsî döneminde inşa edilen Samerra Ulu Camii, sarmal minaresiyle mimarinin önemli örneklerindendir. Güzel yazı sanatına hüsn-ü hat, kitapları altınla süsleme sanatına tezhip denirdi. Başkadı anlamına gelen kâdı’l-kudâtlık da adalet teşkilatında oluşturulan kurumlardandı. Bilimsel eserler, mimari yapılar ve kitap sanatları farklı alanlarda ortak mirası zenginleştirdi.`,
      `Üç bölümde gördüğümüz örnekleri bir araya getirelim. Türkistan’daki devlet geleneği, toplumsal örgütlenme ve sanat eserleri; İslam medeniyetindeki eğitim kurumları, hukuk düzenlemeleri, çeviri çalışmaları, tıp ve mimari katkılar ortak mirasın parçalarıdır. Bir bilgi farklı toplumlar arasında korunup paylaşıldığında daha geniş kitlelere ulaşabilir. Pekiştirme sorusu: Beytülhikme’de yürütülen çeviri faaliyetleri, geçmişten gelen bilginin insanlığın ortak mirasına dönüşmesine nasıl katkı sağlamıştır?`,
    ],
  },
];

async function main() {
  const outDir = path.join(process.cwd(), 'app', 'studio', 'data', 'generated', 'turkistan-ortak-miras');
  fs.mkdirSync(outDir, { recursive: true });
  const outputs: Array<{ id: string; path: string; words: number; estimatedSeconds: number }> = [];

  for (let index = 0; index < episodes.length; index += 1) {
    const episode = episodes[index];
    const sourceText = episode.blocks.join('\n\n');
    const outcomes = index < 2 ? [outcome1] : [outcome2];
    const narrativeInput = {
      grade: 6,
      subject: 'Sosyal Bilgiler',
      unit: 'Ortak Mirasımız',
      topic: episode.title,
      subtopicFocus: episode.focus,
      outcomes,
      sourceText,
    };
    const narrativePlan = analyzeTopicNarrativeLocally(narrativeInput);
    const project = generateScenePlanLocally({
      title: episode.title,
      grade: 6,
      subject: 'Sosyal Bilgiler',
      unit: 'Ortak Mirasımız',
      topic: episode.title,
      subtopicFocus: episode.focus,
      mode: 'historical-doc',
      narrativePlan,
      outcomes,
      sourceText,
      targetDurationSec: 240,
    });

    project.project.id = episode.id;
    project.project.title = `Bölüm ${index + 1}: ${episode.title}`;
    project.project.topic = episode.title;
    project.project.topicId = 726;
    project.project.sourceUrl = sourceUrl;
    project.project.episodeIndex = index + 1;
    project.project.totalEpisodes = episodes.length;
    project.project.status = 'draft';
    project.project.schemaVersion = 2;

    project.scenes = project.scenes.map((scene, sceneIndex) => {
      scene.id = `${episode.id}-scene-${sceneIndex + 1}`;
      scene.bookmarkId = scene.id;
      scene.componentId = undefined;
      scene.componentConfig = undefined;
      scene.subjectDomain = 'history';
      scene.pedagogicalRole = sceneIndex === 0 ? 'hook_intro' : sceneIndex === project.scenes.length - 1 ? 'quick_recap' : 'core_concept';
      if (sceneIndex === 0) scene.animationType = 'doc-history-intro';
      else if (sceneIndex === project.scenes.length - 1) scene.animationType = 'doc-history-timeline';
      else if (index === 0) scene.animationType = sceneIndex === 1 ? 'doc-history-map' : 'doc-history-states';
      else if (index === 1) scene.animationType = 'doc-history-artifacts';
      else scene.animationType = 'doc-history-islam';

      if (sceneIndex === project.scenes.length - 2) {
        scene.visualType = 'quiz_check';
        scene.reinforcementQuestion = index === 0
          ? { question: 'Töre ilk Türk devletlerinde hangi işlevi görürdü?', options: ['Hükümdarın yetkilerini sınırlandırırdı', 'Ticaret yollarını belirlerdi', 'Şehirlerde tapınak kurardı'], correctIndex: 0, explanation: 'Töre, adaleti sağlayan ve hükümdar dâhil toplum üyelerinin yetkilerini sınırlayan yazısız hukuk kurallarıydı.' }
          : index === 1
            ? { question: 'Orhun Kitabeleri ve Bezeklik minyatürleri ortak mirasa nasıl katkı sağlar?', options: ['Geçmişin yazı ve sanat anlayışını gösterir', 'Yalnızca ticaret vergilerini açıklar', 'Konargöçer yaşamı tamamen sona erdirir'], correctIndex: 0, explanation: 'Yazılı belgeler ve sanat eserleri geçmiş toplumların düşünce ve üretim biçimlerini tanımamıza yardım eder.' }
            : { question: 'Beytülhikme’deki çeviri çalışmaları ortak mirası nasıl zenginleştirdi?', options: ['Farklı medeniyetlerin bilgisini koruyup aktardı', 'Tüm eğitim kurumlarını kapattı', 'Yalnızca askerî kararları kaydetti'], correctIndex: 0, explanation: 'Çeviriler, önceki medeniyetlerde oluşan bilginin korunup daha geniş kitlelere ulaşmasını sağladı.' };
      }
      if (sceneIndex === project.scenes.length - 1) {
        scene.narrationText = recaps[index];
        scene.keyInfo = recaps[index];
        scene.overlays.explanationText = recaps[index];
        scene.onScreenTexts = recaps[index].split('. ').slice(0, 3).map((text) => text.replace(/[.]$/, ''));
        scene.highlights = index === 0 ? ['Türkistan', 'Töre', 'Onluk sistem'] : index === 1 ? ['Oguş', 'Orhun Kitabeleri', 'Bezeklik'] : ['Suffe', 'Beytülhikme', 'Ortak miras'];
      }
      return scene;
    });
    project.audio.bookmarks = project.scenes.map((scene) => ({
      id: scene.id,
      timeSec: scene.startTime,
      sceneId: scene.id,
      label: scene.title,
    }));

    const validated = validateScenePlan(project);
    if (!validated.success) {
      throw new Error(`${episode.id}: ${validated.error.issues.slice(0, 5).map((issue) => `${issue.path.join('.')}: ${issue.message}`).join(' | ')}`);
    }
    const cleanProject: StudioProject = validated.data;
    const targetFile = path.join(outDir, `${episode.id}.json`);
    fs.writeFileSync(targetFile, `${JSON.stringify(cleanProject, null, 2)}\n`, 'utf8');
    const words = episode.blocks.join(' ').trim().split(/\s+/).length;
    const estimatedSeconds = cleanProject.scenes.reduce((sum, scene) => sum + scene.duration, 0);
    outputs.push({ id: episode.id, path: targetFile, words, estimatedSeconds });
  }

  console.log(JSON.stringify(outputs, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
