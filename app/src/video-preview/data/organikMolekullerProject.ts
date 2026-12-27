import type { PreviewLessonProject } from '../types';

export const organikMolekullerProject: PreviewLessonProject = {
  id: 'preview-organik-molekuller',
  slug: 'organik-molekuller',
  gradeLabel: '9. Sınıf',
  subjectLabel: 'Biyoloji',
  unitLabel: 'Yaşam',
  topicTitle: 'Organik Moleküller',
  sourceRoute: 'https://www.derstakip.net/9-sinif/biyoloji/yasam/organik-molekuller',
  outcomes: [
    'BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme',
    'BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme',
    'BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme',
  ],
  chapters: [
  {
    "id": "ch-01",
    "title": "1. ORGANİK MOLEKÜLLERE GİRİŞ",
    "sceneIds": [
      "organic-intro-cell",
      "organic-six-groups",
      "organic-atom-structure",
      "organic-monomer",
      "organic-polymer",
      "organic-lipid-exception",
      "organic-dehydration",
      "organic-hydrolysis",
      "organic-reactions-compare",
      "organic-digestion-hydrolysis"
    ]
  },
  {
    "id": "ch-02",
    "title": "2. KARBOHİDRATLAR",
    "sceneIds": [
      "carbohydrate-intro",
      "carbohydrate-elements",
      "carbohydrate-monosaccharide",
      "carbohydrate-ribose",
      "carbohydrate-deoxyribose",
      "carbohydrate-hexoses",
      "carbohydrate-glucose",
      "carbohydrate-fructose",
      "carbohydrate-galactose",
      "carbohydrate-disaccharide",
      "carbohydrate-maltose",
      "carbohydrate-sucrose",
      "carbohydrate-lactose",
      "carbohydrate-disaccharide-compare",
      "carbohydrate-polysaccharide",
      "carbohydrate-starch",
      "carbohydrate-glycogen",
      "carbohydrate-storage-compare",
      "carbohydrate-cellulose",
      "carbohydrate-cellulose-digestion",
      "carbohydrate-cellulose-herbivores",
      "carbohydrate-chitin",
      "carbohydrate-chitin-application",
      "carbohydrate-summary"
    ]
  },
  {
    "id": "ch-03",
    "title": "3. LİPİTLER",
    "sceneIds": [
      "lipid-intro",
      "lipid-not-polymer",
      "lipid-fatty-acid",
      "lipid-saturated",
      "lipid-unsaturated",
      "lipid-fatty-acid-compare",
      "lipid-hydrogenation",
      "lipid-essential-fatty-acids",
      "lipid-triglyceride",
      "lipid-energy-storage",
      "lipid-phospholipid",
      "lipid-hydrophilic-hydrophobic",
      "lipid-membrane-bilayer",
      "lipid-membrane-thought",
      "lipid-steroids",
      "lipid-cholesterol",
      "lipid-summary"
    ]
  },
  {
    "id": "ch-04",
    "title": "4. PROTEİNLER",
    "sceneIds": [
      "protein-intro",
      "protein-amino-acid",
      "protein-r-group",
      "protein-peptide-bond",
      "protein-polypeptide",
      "protein-ribosome",
      "protein-folding",
      "protein-denaturation",
      "protein-primary-structure",
      "protein-renaturation",
      "protein-milk-renaturation",
      "protein-egg-denaturation",
      "protein-summary"
    ]
  },
  {
    "id": "ch-05",
    "title": "5. ENZİMLER",
    "sceneIds": [
      "enzyme-intro",
      "enzyme-activation-energy",
      "enzyme-does-not-start",
      "enzyme-substrate",
      "enzyme-lock-key",
      "enzyme-induced-fit",
      "enzyme-simple",
      "enzyme-complex",
      "enzyme-cofactor-coenzyme",
      "enzyme-feedback",
      "enzyme-water",
      "enzyme-activator-inhibitor",
      "enzyme-temperature",
      "enzyme-low-temperature",
      "enzyme-ph",
      "enzyme-surface-area",
      "enzyme-catalase",
      "enzyme-catalase-reaction",
      "enzyme-catalase-temperature-experiment",
      "enzyme-yeast-temperature",
      "enzyme-summary"
    ]
  },
  {
    "id": "ch-06",
    "title": "6. NÜKLEİK ASİTLER",
    "sceneIds": [
      "nucleic-intro",
      "nucleic-nucleotide",
      "nucleic-bases",
      "nucleic-dna",
      "nucleic-dna-pairing",
      "nucleic-dna-ratio",
      "nucleic-rna",
      "nucleic-dna-rna-compare"
    ]
  },
  {
    "id": "ch-07",
    "title": "7. VİTAMİNLER",
    "sceneIds": [
      "vitamin-intro",
      "vitamin-solubility",
      "vitamin-a",
      "vitamin-d",
      "vitamin-e-k",
      "vitamin-b-c",
      "vitamin-storage"
    ]
  },
  {
    "id": "ch-08",
    "title": "8. BESİN ANALİZİ VE AYIRAÇLAR",
    "sceneIds": [
      "food-analysis-intro",
      "food-lugol-starch",
      "food-lugol-glycogen",
      "food-cellulose-test",
      "food-benedict-glucose",
      "food-fehling",
      "food-barfoed",
      "food-biuret",
      "food-nitric-acid",
      "food-ninhydrin",
      "food-protein-indicators",
      "food-sudan",
      "food-osmic-acid",
      "food-indicators-summary"
    ]
  },
  {
    "id": "ch-09",
    "title": "9. DENEYSEL DÜŞÜNME VE KAZANIMLAR",
    "sceneIds": [
      "food-experiment-design",
      "food-result-validation",
      "enzyme-experiment-design",
      "enzyme-experiment-measurement"
    ]
  },
  {
    "id": "ch-10",
    "title": "10. GENEL SENTEZ VE KAPANIŞ",
    "sceneIds": [
      "organic-final-summary",
      "organic-final-starvation"
    ]
  }
],
  scenes: [
  {
    "id": "organic-intro-cell",
    "order": 1,
    "title": "Hücrenin İçindeki Yaşam",
    "subtitle": "Hücrenin İçindeki Yaşam",
    "learningObjective": "Hücrenin yaşamsal faaliyetlerinde organik moleküllerin rolünü fark etmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "merak-uyandirma",
    "durationSec": 23,
    "transition": "crossfade",
    "visualDescription": "Mikroskobik ölçekte tek bir hücre. → Kamera hücreye yaklaşır, hücre zarı yarı saydamlaşır ve sitoplazma görünür. → Hücre içindeki organik moleküller farklı bölgelerde hareket eder.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Hücrenin İçindeki Yaşam",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Kamera yakınlaşması, zarın saydamlaşması ve moleküllerin hareketi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Kamera hücreye yaklaşır, hücre zarı yarı saydamlaşır ve sitoplazma görünür."
      }
    ],
    "onScreenTexts": [
      "Hücre",
      "Yaşamın moleküler temeli"
    ],
    "narrationScript": "Bir hücreyi canlı tutan şey yalnızca bir zar ve sitoplazmadan ibaret değildir. Hücrenin içinde sürekli çalışan, birbirleriyle etkileşen milyonlarca molekül vardır. Peki bu moleküller hücreye nasıl yapı kazandırır, enerji sağlar ve yaşam faaliyetlerini yönetir?",
    "narrationSegments": [
      {
        "text": "Bir hücreyi canlı tutan şey yalnızca bir zar ve sitoplazmadan ibaret değildir."
      },
      {
        "text": "Hücrenin içinde sürekli çalışan, birbirleriyle etkileşen milyonlarca molekül vardır."
      },
      {
        "text": "Peki bu moleküller hücreye nasıl yapı kazandırır, enerji sağlar ve yaşam faaliyetlerini yönetir?",
        "pauseAfterSec": 2
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-six-groups",
    "order": 2,
    "title": "Altı Temel Molekül",
    "subtitle": "Altı Temel Organik Molekül",
    "learningObjective": "Organik molekül gruplarını tanımak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Hücre içerisinde tek bir molekül silueti. → Altı farklı moleküler model sırayla oluşur. → Altı molekül farklı biçimlerde, ayrı ayrı konumlanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Altı Temel Molekül",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Her model kendi geometrisine göre oluşur ve döner.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Altı farklı moleküler model sırayla oluşur."
      }
    ],
    "onScreenTexts": [
      "Karbohidrat",
      "Lipit",
      "Protein",
      "Enzim",
      "Nükleik asit",
      "Vitamin"
    ],
    "narrationScript": "Canlılarda görev yapan temel organik molekülleri altı grupta inceleyeceğiz. Bunlar karbohidratlar, lipitler, proteinler, enzimler, nükleik asitler ve vitaminlerdir. Her birinin hücrede farklı bir görevi vardır.",
    "narrationSegments": [
      {
        "text": "Canlılarda görev yapan temel organik molekülleri altı grupta inceleyeceğiz."
      },
      {
        "text": "Bunlar karbohidratlar, lipitler, proteinler, enzimler, nükleik asitler ve vitaminlerdir."
      },
      {
        "text": "Her birinin hücrede farklı bir görevi vardır."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-atom-structure",
    "order": 3,
    "title": "Karbon Temelli Yapı",
    "subtitle": "Organik Moleküllerin Yapısı",
    "learningObjective": "Organik moleküllerin element yapısını anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 19,
    "transition": "crossfade",
    "visualDescription": "Tek karbon atomunun bilimsel modeli. → Hidrojen, oksijen, azot ve kükürt atomları sırayla bağlanır. → Farklı geometrilerde organik molekül modelleri ortaya çıkar.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Karbon Temelli Yapı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Atomlar üç boyutlu uzayda hareket ederek bağ oluşturur.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Hidrojen, oksijen, azot ve kükürt atomları sırayla bağlanır."
      }
    ],
    "onScreenTexts": [
      "C",
      "H",
      "O",
      "N",
      "S"
    ],
    "narrationScript": "Organik moleküllerin temelinde karbon atomu bulunur. Karbona hidrojen, oksijen, azot ve bazı moleküllerde kükürt gibi elementler bağlanabilir. Bu atomlar belirli düzenlerde birleşerek farklı özelliklere sahip molekülleri oluşturur.",
    "narrationSegments": [
      {
        "text": "Organik moleküllerin temelinde karbon atomu bulunur."
      },
      {
        "text": "Karbona hidrojen, oksijen, azot ve bazı moleküllerde kükürt gibi elementler bağlanabilir."
      },
      {
        "text": "Bu atomlar belirli düzenlerde birleşerek farklı özelliklere sahip molekülleri oluşturur."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-monomer",
    "order": 4,
    "title": "Monomer",
    "subtitle": "Monomer Nedir?",
    "learningObjective": "Monomer kavramını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Tek bir küçük molekül. → Molekül büyütülür ve yapı birimi vurgulanır. → Aynı yapı biriminden birkaç kopya yan yana gelir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Monomer",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Molekülün büyütülmesi ve çoğaltılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Molekül büyütülür ve yapı birimi vurgulanır."
      }
    ],
    "onScreenTexts": [
      "Monomer",
      "Küçük yapı birimi"
    ],
    "narrationScript": "Monomer, daha büyük moleküllerin oluşturulmasında kullanılan küçük yapı birimidir. Bir zincirin halkaları gibi düşünülebilir. Bazı organik moleküller bu küçük birimlerin birbirine bağlanmasıyla meydana gelir.",
    "narrationSegments": [
      {
        "text": "Monomer, daha büyük moleküllerin oluşturulmasında kullanılan küçük yapı birimidir."
      },
      {
        "text": "Bir zincirin halkaları gibi düşünülebilir."
      },
      {
        "text": "Bazı organik moleküller bu küçük birimlerin birbirine bağlanmasıyla meydana gelir."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-polymer",
    "order": 5,
    "title": "Polimer",
    "subtitle": "Polimer Nedir?",
    "learningObjective": "Polimer kavramını anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Ayrı monomerler. → Monomerler sırayla bağlanır. → Uzun polimer zinciri oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Polimer",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Monomerlerin birbirine yaklaşması ve kovalent bağların oluşması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Monomerler sırayla bağlanır."
      }
    ],
    "onScreenTexts": [
      "Monomer → Polimer"
    ],
    "narrationScript": "Çok sayıda monomerin kovalent bağlarla birleşmesiyle büyük bir molekül zinciri oluşabilir. Bu büyük yapıya polimer denir. Karbohidratların polisakkaritleri, proteinler ve nükleik asitler polimer yapılı moleküllere örnektir.",
    "narrationSegments": [
      {
        "text": "Çok sayıda monomerin kovalent bağlarla birleşmesiyle büyük bir molekül zinciri oluşabilir."
      },
      {
        "text": "Bu büyük yapıya polimer denir."
      },
      {
        "text": "Karbohidratların polisakkaritleri, proteinler ve nükleik asitler polimer yapılı moleküllere örnektir."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-lipid-exception",
    "order": 6,
    "title": "Lipitlerin Farkı",
    "subtitle": "Lipitler Neden Polimer Değildir?",
    "learningObjective": "Lipitlerin polimer yapılı olmadığını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Tekrarlanan birimlerden oluşan bir polimer zinciri. → Yanında trigliserit modeli oluşur ve iki yapı karşılaştırılır. → Polimer zinciri ile trigliserit yapısı ayrı biçimde görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Lipitlerin Farkı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Polimer zincirindeki tekrarlar vurgulanır, trigliserit modelinde gliserol ve yağ asitleri ayrıştırılır.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Yanında trigliserit modeli oluşur ve iki yapı karşılaştırılır."
      }
    ],
    "onScreenTexts": [
      "Lipitler polimer değildir."
    ],
    "narrationScript": "Her büyük organik molekül polimer değildir. Lipitler de büyük moleküller olabilir ancak düzenli olarak tekrarlanan monomer birimlerinden oluşmaz. Bu nedenle polimer olarak sınıflandırılmazlar.",
    "narrationSegments": [
      {
        "text": "Her büyük organik molekül polimer değildir."
      },
      {
        "text": "Lipitler de büyük moleküller olabilir ancak düzenli olarak tekrarlanan monomer birimlerinden oluşmaz."
      },
      {
        "text": "Bu nedenle polimer olarak sınıflandırılmazlar."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-dehydration",
    "order": 7,
    "title": "Dehidrasyon Sentezi",
    "subtitle": "Dehidrasyon Tepkimesi",
    "learningObjective": "Dehidrasyon tepkimesinin özelliklerini anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 19,
    "transition": "crossfade",
    "visualDescription": "Birbirinden ayrı iki monomer. → Monomerler yaklaşır, bağ oluşurken bir su molekülü ayrılır. → İki monomer tek molekül hâline gelir, su dışarıda görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Dehidrasyon Sentezi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin yaklaşması, bağ kurulması ve H₂O molekülünün ayrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Monomerler yaklaşır, bağ oluşurken bir su molekülü ayrılır."
      }
    ],
    "onScreenTexts": [
      "Monomer + Monomer",
      "Polimer + H₂O"
    ],
    "narrationScript": "İki küçük molekülün birleşerek daha büyük bir molekül oluşturduğunu düşün. Bu birleşme sırasında kovalent bağ kurulur ve su açığa çıkar. Bu yapım tepkimesine dehidrasyon denir. Tepkime enerji gerektirir ve enzimlerin kontrolünde gerçekleşir.",
    "narrationSegments": [
      {
        "text": "İki küçük molekülün birleşerek daha büyük bir molekül oluşturduğunu düşün."
      },
      {
        "text": "Bu birleşme sırasında kovalent bağ kurulur ve su açığa çıkar."
      },
      {
        "text": "Bu yapım tepkimesine dehidrasyon denir."
      },
      {
        "text": "Tepkime enerji gerektirir ve enzimlerin kontrolünde gerçekleşir."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-hydrolysis",
    "order": 8,
    "title": "Hidroliz",
    "subtitle": "Hidroliz Tepkimesi",
    "learningObjective": "Hidrolizin yıkım tepkimesi olduğunu anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Birbirine bağlı monomerlerden oluşan zincir. → Su molekülü bağ bölgesine yaklaşır ve bağ kopar. → Ayrı monomerler oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Hidroliz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Su molekülünün bağa katılması, bağın kopması ve monomerlerin uzaklaşması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Su molekülü bağ bölgesine yaklaşır ve bağ kopar."
      }
    ],
    "onScreenTexts": [
      "Polimer + H₂O",
      "Monomerler"
    ],
    "narrationScript": "Bu kez büyük molekülün parçalandığını düşün. Su molekülü tepkimeye katılır ve büyük yapı daha küçük birimlerine ayrılır. Bu olaya hidroliz denir. Canlılardaki kimyasal sindirim olayları hidroliz temeline dayanır.",
    "narrationSegments": [
      {
        "text": "Bu kez büyük molekülün parçalandığını düşün."
      },
      {
        "text": "Su molekülü tepkimeye katılır ve büyük yapı daha küçük birimlerine ayrılır."
      },
      {
        "text": "Bu olaya hidroliz denir."
      },
      {
        "text": "Canlılardaki kimyasal sindirim olayları hidroliz temeline dayanır."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-reactions-compare",
    "order": 9,
    "title": "Yapım ve Yıkım",
    "subtitle": "Dehidrasyon ve Hidroliz Karşılaştırması",
    "learningObjective": "Dehidrasyon ve hidrolizi karşılaştırmak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Ekranın ortasında iki ayrı reaksiyon alanı. → Sol tarafta dehidrasyon, sağ tarafta hidroliz sırayla çalışır. → İki reaksiyonun yönü ve su hareketi karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Yapım ve Yıkım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Sol tarafta birleşme, sağ tarafta ayrılma.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sol tarafta dehidrasyon, sağ tarafta hidroliz sırayla çalışır."
      }
    ],
    "onScreenTexts": [
      "Dehidrasyon: Yapım",
      "Hidroliz: Yıkım"
    ],
    "narrationScript": "Dehidrasyonda küçük moleküller birleşir, su açığa çıkar ve enerji harcanır. Hidrolizde ise su kullanılarak büyük moleküller parçalanır. Bu süreçte ATP harcanmaz. Birinde yapı kurulur, diğerinde yapı çözülür.",
    "narrationSegments": [
      {
        "text": "Dehidrasyonda küçük moleküller birleşir, su açığa çıkar ve enerji harcanır."
      },
      {
        "text": "Hidrolizde ise su kullanılarak büyük moleküller parçalanır."
      },
      {
        "text": "Bu süreçte ATP harcanmaz."
      },
      {
        "text": "Birinde yapı kurulur, diğerinde yapı çözülür."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "organic-digestion-hydrolysis",
    "order": 10,
    "title": "Sindirim ve Hidroliz",
    "subtitle": "Sindirimde Hidroliz",
    "learningObjective": "Sindirim olaylarının hidroliz temeline dayandığını kavramak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 19,
    "transition": "crossfade",
    "visualDescription": "Büyük bir besin molekülü. → Sindirim ortamına su ve uygun enzimler girer. → Küçük moleküller oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sindirim ve Hidroliz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Besin molekülünün enzim yardımıyla parçalanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sindirim ortamına su ve uygun enzimler girer."
      }
    ],
    "onScreenTexts": [
      "Sindirim = Hidroliz"
    ],
    "narrationScript": "Yediğimiz büyük besin molekülleri, hücreler tarafından doğrudan kullanılamayacak kadar büyük olabilir. Sindirim sırasında su kullanılarak bu moleküller daha küçük yapı birimlerine ayrılır. Bu nedenle kimyasal sindirim bir hidroliz sürecidir.",
    "narrationSegments": [
      {
        "text": "Yediğimiz büyük besin molekülleri, hücreler tarafından doğrudan kullanılamayacak kadar büyük olabilir."
      },
      {
        "text": "Sindirim sırasında su kullanılarak bu moleküller daha küçük yapı birimlerine ayrılır."
      },
      {
        "text": "Bu nedenle kimyasal sindirim bir hidroliz sürecidir."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ORGANİK MOLEKÜLLERE GİRİŞ"
  },
  {
    "id": "carbohydrate-intro",
    "order": 11,
    "title": "Karbohidratlar",
    "subtitle": "Karbohidratların Görevi",
    "learningObjective": "Karbohidratların temel görevlerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Glikoz molekülü. → Glikoz hücreye girer ve enerji üretim sürecine bağlanır. → Enerji simülasyonu ve hücresel yapısal karbohidrat örneği.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Karbohidratlar",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Glikozun hücreye taşınması ve moleküler dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Glikoz hücreye girer ve enerji üretim sürecine bağlanır."
      }
    ],
    "onScreenTexts": [
      "Enerji",
      "Yapı"
    ],
    "narrationScript": "Karbohidratlar hücrelerin öncelikli enerji kaynaklarıdır. Ayrıca bazı karbohidratlar canlıların yapısına da katılır. Yani bu moleküller hem enerji sağlamada hem de yapısal destek oluşturmada görev yapar.",
    "narrationSegments": [
      {
        "text": "Karbohidratlar hücrelerin öncelikli enerji kaynaklarıdır."
      },
      {
        "text": "Ayrıca bazı karbohidratlar canlıların yapısına da katılır."
      },
      {
        "text": "Yani bu moleküller hem enerji sağlamada hem de yapısal destek oluşturmada görev yapar."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-elements",
    "order": 12,
    "title": "Karbohidratların Yapısı",
    "subtitle": "Karbohidratların Elementleri",
    "learningObjective": "Karbohidratların element yapısını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "C, H ve O atomları ayrı. → Atomlar birleşerek moleküler model oluşturur. → Karbohidrat molekülü belirir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Karbohidratların Yapısı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Atomların kimyasal bağlarla birleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Atomlar birleşerek moleküler model oluşturur."
      }
    ],
    "onScreenTexts": [
      "C",
      "H",
      "O",
      "N"
    ],
    "narrationScript": "Karbohidratların temel yapısında karbon, hidrojen ve oksijen bulunur. Bazı karbohidrat türevlerinde azot da yer alabilir. Bu elementlerin birleşimi karbohidratların kimyasal yapısını oluşturur.",
    "narrationSegments": [
      {
        "text": "Karbohidratların temel yapısında karbon, hidrojen ve oksijen bulunur."
      },
      {
        "text": "Bazı karbohidrat türevlerinde azot da yer alabilir."
      },
      {
        "text": "Bu elementlerin birleşimi karbohidratların kimyasal yapısını oluşturur."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-monosaccharide",
    "order": 13,
    "title": "Monosakkaritler",
    "subtitle": "Monosakkaritler",
    "learningObjective": "Monosakkaritleri tanımak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Tek şeker molekülü. → Beş ve altı karbonlu moleküller ayrı ayrı oluşturulur. → Pentoz ve heksoz modelleri görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Monosakkaritler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Karbon atomlarının sayılarak vurgulanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Beş ve altı karbonlu moleküller ayrı ayrı oluşturulur."
      }
    ],
    "onScreenTexts": [
      "Monosakkarit",
      "Pentoz: 5 C",
      "Heksoz: 6 C"
    ],
    "narrationScript": "Monosakkaritler karbohidratların en küçük yapı birimleridir. Daha küçük karbohidratlara hidrolizle parçalanamazlar. Beş karbonlu olanlara pentoz, altı karbonlu olanlara heksoz denir.",
    "narrationSegments": [
      {
        "text": "Monosakkaritler karbohidratların en küçük yapı birimleridir."
      },
      {
        "text": "Daha küçük karbohidratlara hidrolizle parçalanamazlar."
      },
      {
        "text": "Beş karbonlu olanlara pentoz, altı karbonlu olanlara heksoz denir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-ribose",
    "order": 14,
    "title": "Riboz",
    "subtitle": "Riboz",
    "learningObjective": "Ribozun görevlerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Ribozun beş karbonlu moleküler modeli. → Riboz RNA zincirine ve ATP modeline bağlanır. → RNA ve ATP üzerinde riboz vurgulanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Riboz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Ribozun iki farklı moleküldeki konumuna yaklaşma.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Riboz RNA zincirine ve ATP modeline bağlanır."
      }
    ],
    "onScreenTexts": [
      "Riboz",
      "RNA",
      "ATP"
    ],
    "narrationScript": "Riboz, beş karbonlu bir şekerdir. RNA'nın yapısında bulunur. Ayrıca hücrede enerji aktarımında önemli rolü olan ATP molekülünün yapısına da katılır.",
    "narrationSegments": [
      {
        "text": "Riboz, beş karbonlu bir şekerdir."
      },
      {
        "text": "RNA'nın yapısında bulunur."
      },
      {
        "text": "Ayrıca hücrede enerji aktarımında önemli rolü olan ATP molekülünün yapısına da katılır."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-deoxyribose",
    "order": 15,
    "title": "Deoksiriboz",
    "subtitle": "Deoksiriboz",
    "learningObjective": "Deoksiribozun DNA'daki görevini ve ribozdan farkını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Riboz ve deoksiriboz molekül modelleri. → İki model karşılaştırılır, eksik oksijen konumu vurgulanır. → Deoksiriboz DNA zincirinde gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Deoksiriboz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin üst üste hizalanması ve oksijen farkının vurgulanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "İki model karşılaştırılır, eksik oksijen konumu vurgulanır."
      }
    ],
    "onScreenTexts": [
      "Riboz",
      "Deoksiriboz",
      "1 O eksik"
    ],
    "narrationScript": "Deoksiriboz da beş karbonlu bir şekerdir ancak ribozdan bir oksijen atomu eksiktir. DNA'nın yapısında bulunur. Bu küçük kimyasal fark, iki şekerin farklı moleküllerde görev almasını sağlar.",
    "narrationSegments": [
      {
        "text": "Deoksiriboz da beş karbonlu bir şekerdir ancak ribozdan bir oksijen atomu eksiktir."
      },
      {
        "text": "DNA'nın yapısında bulunur."
      },
      {
        "text": "Bu küçük kimyasal fark, iki şekerin farklı moleküllerde görev almasını sağlar."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-hexoses",
    "order": 16,
    "title": "Üç Önemli Heksoz",
    "subtitle": "Heksozlar",
    "learningObjective": "Glikoz, fruktoz ve galaktozu tanımak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Altı karbonlu tek bir heksoz modeli. → Model üç farklı yapısal izomere dönüşür. → Glikoz, fruktoz ve galaktoz ayrı modeller olarak görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Üç Önemli Heksoz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Atomların konumları değişerek üç farklı molekül düzeni oluşturur.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Model üç farklı yapısal izomere dönüşür."
      }
    ],
    "onScreenTexts": [
      "Glikoz",
      "Fruktoz",
      "Galaktoz",
      "C₆H₁₂O₆"
    ],
    "narrationScript": "Glikoz, fruktoz ve galaktoz altı karbonlu monosakkaritlerdir. Üçünün de kapalı formülü C6H12O6 şeklindedir. Atom sayıları aynı olmasına rağmen atomların dizilişleri farklıdır.",
    "narrationSegments": [
      {
        "text": "Glikoz, fruktoz ve galaktoz altı karbonlu monosakkaritlerdir."
      },
      {
        "text": "Üçünün de kapalı formülü C6H12O6 şeklindedir."
      },
      {
        "text": "Atom sayıları aynı olmasına rağmen atomların dizilişleri farklıdır."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-glucose",
    "order": 17,
    "title": "Glikoz",
    "subtitle": "Glikoz",
    "learningObjective": "Glikozun önemini kavramak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Glikoz molekülü. → Üzüm görseli ile kan dolaşımı temsili arasında geçiş yapılır. → Glikoz hücreye ulaşır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Glikoz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Molekülün dolaşım simülasyonu üzerinden hücreye taşınması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Üzüm görseli ile kan dolaşımı temsili arasında geçiş yapılır."
      }
    ],
    "onScreenTexts": [
      "Glikoz",
      "Kan şekeri",
      "Üzüm şekeri"
    ],
    "narrationScript": "Glikoz kan şekeri olarak da bilinir. Üzümde bol bulunduğu için üzüm şekeri adıyla da anılır. Hücreler glikozu enerji elde etmek için kullanabilir.",
    "narrationSegments": [
      {
        "text": "Glikoz kan şekeri olarak da bilinir."
      },
      {
        "text": "Üzümde bol bulunduğu için üzüm şekeri adıyla da anılır."
      },
      {
        "text": "Hücreler glikozu enerji elde etmek için kullanabilir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-fructose",
    "order": 18,
    "title": "Fruktoz",
    "subtitle": "Fruktoz",
    "learningObjective": "Fruktozun meyve şekeri olduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Fruktoz modeli. → Meyve görselleriyle molekül arasında geçiş. → Glikoz ve fruktoz modelleri kısa karşılaştırmayla görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Fruktoz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküler yapı dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Meyve görselleriyle molekül arasında geçiş."
      }
    ],
    "onScreenTexts": [
      "Fruktoz",
      "Meyve şekeri"
    ],
    "narrationScript": "Fruktoz meyve şekeri olarak bilinir. Özellikle meyvelerde bulunur. Glikozla aynı kapalı formüle sahip olmasına rağmen molekül yapısı farklıdır.",
    "narrationSegments": [
      {
        "text": "Fruktoz meyve şekeri olarak bilinir."
      },
      {
        "text": "Özellikle meyvelerde bulunur."
      },
      {
        "text": "Glikozla aynı kapalı formüle sahip olmasına rağmen molekül yapısı farklıdır."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-galactose",
    "order": 19,
    "title": "Galaktoz",
    "subtitle": "Galaktoz",
    "learningObjective": "Galaktozun süt şekeriyle ilişkisini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Galaktoz molekülü. → Glikozla birleşerek laktoz oluşturur. → Laktoz molekülü ve süt görseli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Galaktoz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "İki monosakkaritin bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Glikozla birleşerek laktoz oluşturur."
      }
    ],
    "onScreenTexts": [
      "Galaktoz",
      "Laktoz"
    ],
    "narrationScript": "Galaktoz, glikozla birlikte süt şekeri olan laktozun oluşumuna katılır. Bu nedenle süt ve süt ürünlerinin karbohidrat yapısını incelerken galaktozla karşılaşırız.",
    "narrationSegments": [
      {
        "text": "Galaktoz, glikozla birlikte süt şekeri olan laktozun oluşumuna katılır."
      },
      {
        "text": "Bu nedenle süt ve süt ürünlerinin karbohidrat yapısını incelerken galaktozla karşılaşırız."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-disaccharide",
    "order": 20,
    "title": "Disakkaritler",
    "subtitle": "Disakkaritler",
    "learningObjective": "Disakkarit oluşumunu anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "İki ayrı monosakkarit. → Aralarında glikozit bağı oluşur. → Disakkarit ve su molekülü görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Disakkaritler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin yaklaşması ve bağ oluşumu.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Aralarında glikozit bağı oluşur."
      }
    ],
    "onScreenTexts": [
      "2 Monosakkarit",
      "Glikozit bağı",
      "Disakkarit"
    ],
    "narrationScript": "İki monosakkarit glikozit bağıyla birleştiğinde disakkarit oluşur. Birleşme sırasında dehidrasyon gerçekleşir ve su açığa çıkar. Maltoz, sükroz ve laktoz bu grupta yer alır.",
    "narrationSegments": [
      {
        "text": "İki monosakkarit glikozit bağıyla birleştiğinde disakkarit oluşur."
      },
      {
        "text": "Birleşme sırasında dehidrasyon gerçekleşir ve su açığa çıkar."
      },
      {
        "text": "Maltoz, sükroz ve laktoz bu grupta yer alır."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-maltose",
    "order": 21,
    "title": "Maltoz",
    "subtitle": "Maltoz",
    "learningObjective": "Maltozun bileşimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 13,
    "transition": "crossfade",
    "visualDescription": "İki glikoz molekülü. → Birleşme. → Maltoz ve su.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Maltoz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "İki glikozun birleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Birleşme."
      }
    ],
    "onScreenTexts": [
      "Glikoz + Glikoz",
      "Maltoz"
    ],
    "narrationScript": "Maltoz, iki glikoz molekülünün birleşmesiyle oluşur. Arpa şekeri olarak da bilinir. Bu birleşme sırasında glikozit bağı kurulur ve bir su molekülü açığa çıkar.",
    "narrationSegments": [
      {
        "text": "Maltoz, iki glikoz molekülünün birleşmesiyle oluşur."
      },
      {
        "text": "Arpa şekeri olarak da bilinir."
      },
      {
        "text": "Bu birleşme sırasında glikozit bağı kurulur ve bir su molekülü açığa çıkar."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-sucrose",
    "order": 22,
    "title": "Sükroz",
    "subtitle": "Sükroz",
    "learningObjective": "Sükrozun bileşimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Glikoz ve fruktoz. → İki molekül birleşir. → Sükroz.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sükroz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin birleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "İki molekül birleşir."
      }
    ],
    "onScreenTexts": [
      "Glikoz + Fruktoz",
      "Sükroz"
    ],
    "narrationScript": "Sükroz ya da sakkaroz, glikoz ve fruktozun birleşmesiyle oluşur. Günlük yaşamda çay şekeri olarak tanıdığımız molekül sükrozdur.",
    "narrationSegments": [
      {
        "text": "Sükroz ya da sakkaroz, glikoz ve fruktozun birleşmesiyle oluşur."
      },
      {
        "text": "Günlük yaşamda çay şekeri olarak tanıdığımız molekül sükrozdur."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-lactose",
    "order": 23,
    "title": "Laktoz",
    "subtitle": "Laktoz",
    "learningObjective": "Laktozun bileşimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 13,
    "transition": "crossfade",
    "visualDescription": "Glikoz ve galaktoz. → İki molekül birleşir. → Laktoz ve süt fotoğrafı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Laktoz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "İki molekül birleşir."
      }
    ],
    "onScreenTexts": [
      "Glikoz + Galaktoz",
      "Laktoz"
    ],
    "narrationScript": "Laktoz, bir glikoz ve bir galaktoz molekülünün birleşmesiyle oluşur. Süt şekeri olarak bilinir. Süt ve süt ürünlerinde bulunan temel karbohidratlardan biridir.",
    "narrationSegments": [
      {
        "text": "Laktoz, bir glikoz ve bir galaktoz molekülünün birleşmesiyle oluşur."
      },
      {
        "text": "Süt şekeri olarak bilinir."
      },
      {
        "text": "Süt ve süt ürünlerinde bulunan temel karbohidratlardan biridir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-disaccharide-compare",
    "order": 24,
    "title": "Disakkaritleri Tanıyalım",
    "subtitle": "Üç Disakkaritin Karşılaştırılması",
    "learningObjective": "Maltoz, sükroz ve laktozun bileşimlerini ayırt etmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Boş karşılaştırma alanı. → Her disakkarit seslendirmede anlatıldıkça sırayla oluşur. → Üç molekülün bileşimleri karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Disakkaritleri Tanıyalım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Her iki yapı birimi birbirine yaklaşarak bağlanır.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Her disakkarit seslendirmede anlatıldıkça sırayla oluşur."
      }
    ],
    "onScreenTexts": [
      "Maltoz: G + G",
      "Sükroz: G + F",
      "Laktoz: G + Gal"
    ],
    "narrationScript": "Maltoz iki glikozdan oluşur. Sükroz glikoz ve fruktozdan oluşur. Laktoz ise glikoz ve galaktozun birleşmesiyle meydana gelir. Üçünde de iki monosakkarit arasında glikozit bağı bulunur.",
    "narrationSegments": [
      {
        "text": "Maltoz iki glikozdan oluşur."
      },
      {
        "text": "Sükroz glikoz ve fruktozdan oluşur."
      },
      {
        "text": "Laktoz ise glikoz ve galaktozun birleşmesiyle meydana gelir."
      },
      {
        "text": "Üçünde de iki monosakkarit arasında glikozit bağı bulunur."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-polysaccharide",
    "order": 25,
    "title": "Polisakkaritler",
    "subtitle": "Polisakkaritler",
    "learningObjective": "Polisakkarit kavramını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Tek glikoz molekülü. → Çok sayıda glikoz birleşerek uzun zincir oluşturur. → Zincir iki farklı biçime dönüşür: depo ve yapısal.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Polisakkaritler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Glikoz birimlerinin birleşmesi, zincirin dallanması ve düzenlenmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Çok sayıda glikoz birleşerek uzun zincir oluşturur."
      }
    ],
    "onScreenTexts": [
      "Polisakkarit",
      "Depo",
      "Yapısal"
    ],
    "narrationScript": "Çok sayıda glikoz molekülü birleştiğinde polisakkaritler oluşur. Bu büyük moleküller enerji depolayabilir veya canlıların yapısına katılabilir. Bu nedenle depo ve yapısal polisakkaritler olarak iki grupta incelenir.",
    "narrationSegments": [
      {
        "text": "Çok sayıda glikoz molekülü birleştiğinde polisakkaritler oluşur."
      },
      {
        "text": "Bu büyük moleküller enerji depolayabilir veya canlıların yapısına katılabilir."
      },
      {
        "text": "Bu nedenle depo ve yapısal polisakkaritler olarak iki grupta incelenir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-starch",
    "order": 26,
    "title": "Nişasta",
    "subtitle": "Nişasta",
    "learningObjective": "Nişastanın bitkilerde depo polisakkariti olduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Bitki hücresi. → Glikoz molekülleri birleşerek nişasta zincirine dönüşür. → Amiloplast içinde nişasta granülleri gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Nişasta",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Glikozların birleşmesi ve depo yapısına taşınması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Glikoz molekülleri birleşerek nişasta zincirine dönüşür."
      }
    ],
    "onScreenTexts": [
      "Nişasta",
      "Bitkisel depo"
    ],
    "narrationScript": "Nişasta, bitkilerin glikozu depolamak için kullandığı polisakkarittir. Patates ve tahıllar nişasta bakımından zengin besinlerdir. Bitki hücrelerinde nişasta depo yapılarında bulunur.",
    "narrationSegments": [
      {
        "text": "Nişasta, bitkilerin glikozu depolamak için kullandığı polisakkarittir."
      },
      {
        "text": "Patates ve tahıllar nişasta bakımından zengin besinlerdir."
      },
      {
        "text": "Bitki hücrelerinde nişasta depo yapılarında bulunur."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-glycogen",
    "order": 27,
    "title": "Glikojen",
    "subtitle": "Glikojen",
    "learningObjective": "Glikojenin hayvan ve mantarlardaki depo görevi.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Dallanmış glikojen zinciri. → Zincir karaciğer ve kas hücresi temsillerine taşınır. → Depo glikojen ve serbestleşen glikoz gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Glikojen",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Dallanmış zincirin parçalanarak glikoz birimleri vermesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Zincir karaciğer ve kas hücresi temsillerine taşınır."
      }
    ],
    "onScreenTexts": [
      "Glikojen",
      "Karaciğer",
      "Kas"
    ],
    "narrationScript": "Glikojen, hayvanlarda ve mantarlarda depo edilen polisakkarittir. İnsanlarda özellikle karaciğer ve kas hücrelerinde bulunur. İhtiyaç duyulduğunda glikoz elde etmek için parçalanabilir.",
    "narrationSegments": [
      {
        "text": "Glikojen, hayvanlarda ve mantarlarda depo edilen polisakkarittir."
      },
      {
        "text": "İnsanlarda özellikle karaciğer ve kas hücrelerinde bulunur."
      },
      {
        "text": "İhtiyaç duyulduğunda glikoz elde etmek için parçalanabilir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-storage-compare",
    "order": 28,
    "title": "Bitkisel ve Hayvansal Depo",
    "subtitle": "Nişasta ve Glikojen Karşılaştırması",
    "learningObjective": "Nişasta ile glikojeni ayırt etmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Bitki ve hayvan hücresi. → Nişasta ve glikojen modelleri ayrı ayrı belirir. → İki depo molekülü karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Bitkisel ve Hayvansal Depo",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Modellerin hücrelere taşınması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Nişasta ve glikojen modelleri ayrı ayrı belirir."
      }
    ],
    "onScreenTexts": [
      "Bitki: Nişasta",
      "Hayvan / Mantar: Glikojen"
    ],
    "narrationScript": "Bitkiler glikozu nişasta olarak depolar. Hayvanlar ve mantarlar ise glikojen kullanır. İkisi de glikoz birimlerinden oluşur ancak canlı gruplarındaki depo görevleri farklıdır.",
    "narrationSegments": [
      {
        "text": "Bitkiler glikozu nişasta olarak depolar."
      },
      {
        "text": "Hayvanlar ve mantarlar ise glikojen kullanır."
      },
      {
        "text": "İkisi de glikoz birimlerinden oluşur ancak canlı gruplarındaki depo görevleri farklıdır."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-cellulose",
    "order": 29,
    "title": "Selüloz",
    "subtitle": "Selüloz",
    "learningObjective": "Selülozun yapısal polisakkarit olduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Bitki hücresi. → Hücre duvarına yakınlaşılır, selüloz lifleri gösterilir. → Selüloz lifleri ve sindirim kanalındaki lif hareketi gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Selüloz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Hücre duvarında liflerin paralel dizilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Hücre duvarına yakınlaşılır, selüloz lifleri gösterilir."
      }
    ],
    "onScreenTexts": [
      "Selüloz",
      "Bitki hücre duvarı",
      "Lif"
    ],
    "narrationScript": "Selüloz, bitki hücre duvarının temel yapısal bileşenidir. Lifli yapısı bitki hücrelerine dayanıklılık kazandırır. İnsan sindirim enzimleri selülozu parçalayamaz ancak lifler bağırsak hareketlerinin düzenlenmesine yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Selüloz, bitki hücre duvarının temel yapısal bileşenidir."
      },
      {
        "text": "Lifli yapısı bitki hücrelerine dayanıklılık kazandırır."
      },
      {
        "text": "İnsan sindirim enzimleri selülozu parçalayamaz ancak lifler bağırsak hareketlerinin düzenlenmesine yardımcı olur."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-cellulose-digestion",
    "order": 30,
    "title": "Sindirilemeyen Lif",
    "subtitle": "Selülozun Sindirimdeki Önemi",
    "learningObjective": "Selülozun insan sindirimindeki görevini anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Lifli besinlerin sindirim kanalına girişi. → Sindirilemeyen lifler bağırsak boyunca ilerler. → Bağırsak hareketi düzenli biçimde gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sindirilemeyen Lif",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Liflerin bağırsak içeriğiyle birlikte ilerlemesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sindirilemeyen lifler bağırsak boyunca ilerler."
      }
    ],
    "onScreenTexts": [
      "Sindirilemez",
      "Ancak lif sağlar"
    ],
    "narrationScript": "İnsanlar selülozu glikoza parçalayamaz. Buna rağmen selüloz içeren lifli besinler sindirim için önemlidir. Bu lifler bağırsak içeriğinin ilerlemesine yardımcı olur ve kabızlığın önlenmesini destekler.",
    "narrationSegments": [
      {
        "text": "İnsanlar selülozu glikoza parçalayamaz."
      },
      {
        "text": "Buna rağmen selüloz içeren lifli besinler sindirim için önemlidir."
      },
      {
        "text": "Bu lifler bağırsak içeriğinin ilerlemesine yardımcı olur ve kabızlığın önlenmesini destekler."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-cellulose-herbivores",
    "order": 31,
    "title": "Otçullarda Selüloz",
    "subtitle": "Otçul Memelilerde Selüloz",
    "learningObjective": "Otçul memelilerde selüloz sindirimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Bitki lifleri. → Otçul sindirim sistemi temsili açılır ve mikroorganizmalar belirir. → Selüloz zincirinin parçalanması gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Otçullarda Selüloz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Mikroorganizmaların selüloz liflerine yaklaşması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Otçul sindirim sistemi temsili açılır ve mikroorganizmalar belirir."
      }
    ],
    "onScreenTexts": [
      "Otçullar",
      "Mikroorganizmalar"
    ],
    "narrationScript": "İnsanlardan farklı olarak bazı otçul memeliler selülozdan yararlanabilir. Bunun nedeni sindirim sistemlerinde yaşayan mikroorganizmalardır. Bu mikroorganizmalar selülozun parçalanmasına yardımcı olur.",
    "narrationSegments": [
      {
        "text": "İnsanlardan farklı olarak bazı otçul memeliler selülozdan yararlanabilir."
      },
      {
        "text": "Bunun nedeni sindirim sistemlerinde yaşayan mikroorganizmalardır."
      },
      {
        "text": "Bu mikroorganizmalar selülozun parçalanmasına yardımcı olur."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-chitin",
    "order": 32,
    "title": "Kitin",
    "subtitle": "Kitin",
    "learningObjective": "Kitinin yapısal görevini ve azot içermesini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Kitin molekül modeli. → Eklem bacaklı dış iskeleti ve mantar hücre duvarına geçiş yapılır. → Kitinin iki farklı canlı grubundaki konumu gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Kitin",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküler zincirin dış iskelet ve hücre duvarı temsiline dönüşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Eklem bacaklı dış iskeleti ve mantar hücre duvarına geçiş yapılır."
      }
    ],
    "onScreenTexts": [
      "Kitin",
      "Azot içerir",
      "Yapısal"
    ],
    "narrationScript": "Kitin, azot içeren yapısal bir polisakkarittir. Eklem bacaklıların dış iskeletinde ve mantarların hücre duvarında bulunur. Diğer birçok karbohidrattan farklı olarak yapısında azot da yer alır.",
    "narrationSegments": [
      {
        "text": "Kitin, azot içeren yapısal bir polisakkarittir."
      },
      {
        "text": "Eklem bacaklıların dış iskeletinde ve mantarların hücre duvarında bulunur."
      },
      {
        "text": "Diğer birçok karbohidrattan farklı olarak yapısında azot da yer alır."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-chitin-application",
    "order": 33,
    "title": "Kitin ve Cerrahi İplik",
    "subtitle": "Kitinin Kullanım Alanı",
    "learningObjective": "Kitinin biyoteknolojik kullanımını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Kitin zinciri. → Zincir kontrollü biçimde biyomalzeme lifine dönüşür. → Cerrahi iplik fotoğrafı veya gerçekçi ürün görseli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Kitin ve Cerrahi İplik",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküler zincirin lifli yapıya dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Zincir kontrollü biçimde biyomalzeme lifine dönüşür."
      }
    ],
    "onScreenTexts": [
      "Kitin",
      "Biyomalzeme"
    ],
    "narrationScript": "Kitin ve türevleri biyoteknolojide farklı amaçlarla kullanılabilir. Bunlardan biri cerrahi ameliyat ipliklerinin üretimidir. Böylece canlıların yapısında bulunan bir molekül, sağlık alanında da değerlendirilebilir.",
    "narrationSegments": [
      {
        "text": "Kitin ve türevleri biyoteknolojide farklı amaçlarla kullanılabilir."
      },
      {
        "text": "Bunlardan biri cerrahi ameliyat ipliklerinin üretimidir."
      },
      {
        "text": "Böylece canlıların yapısında bulunan bir molekül, sağlık alanında da değerlendirilebilir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "carbohydrate-summary",
    "order": 34,
    "title": "Karbohidratları Hatırlayalım",
    "subtitle": "Karbohidratlar Genel Özet",
    "learningObjective": "Karbohidrat sınıflandırmasını sentezlemek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-ozeti",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Tek glikoz molekülü. → Molekül önce iki birimli, sonra çok birimli yapıya dönüşür. → Üç yapı yan yana görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Karbohidratları Hatırlayalım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Molekül zincirinin aşamalı uzaması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Molekül önce iki birimli, sonra çok birimli yapıya dönüşür."
      }
    ],
    "onScreenTexts": [
      "Mono: 1",
      "Di: 2",
      "Poli: Çok"
    ],
    "narrationScript": "Karbohidratları üç temel yapısal grupta inceliyoruz. Monosakkaritler tek şeker birimleridir. Disakkaritler iki monosakkaritin birleşmesiyle oluşur. Polisakkaritler ise çok sayıda şeker biriminden meydana gelir.",
    "narrationSegments": [
      {
        "text": "Karbohidratları üç temel yapısal grupta inceliyoruz."
      },
      {
        "text": "Monosakkaritler tek şeker birimleridir."
      },
      {
        "text": "Disakkaritler iki monosakkaritin birleşmesiyle oluşur."
      },
      {
        "text": "Polisakkaritler ise çok sayıda şeker biriminden meydana gelir."
      }
    ],
    "accentColor": "#D97706",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · KARBOHİDRATLAR"
  },
  {
    "id": "lipid-intro",
    "order": 35,
    "title": "Lipitler",
    "subtitle": "Lipitlerin Genel Özellikleri",
    "learningObjective": "Lipitlerin genel özelliklerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Su dolu saydam kap. → Yağ damlası suya bırakılır. → Yağ damlası suyla karışmadan ayrı bir faz oluşturur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Lipitler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Yağ damlasının su içinde birleşerek ayrı tabaka oluşturması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Yağ damlası suya bırakılır."
      }
    ],
    "onScreenTexts": [
      "Lipit",
      "Hidrofobik",
      "Enerji deposu"
    ],
    "narrationScript": "Lipitler, suda çözünmeyen veya çok az çözünen organik moleküllerdir. Hidrofobik özellik gösterirler. Canlılarda yüksek miktarda enerji depolayabilir ve hücre zarının yapısına katılabilirler.",
    "narrationSegments": [
      {
        "text": "Lipitler, suda çözünmeyen veya çok az çözünen organik moleküllerdir."
      },
      {
        "text": "Hidrofobik özellik gösterirler."
      },
      {
        "text": "Canlılarda yüksek miktarda enerji depolayabilir ve hücre zarının yapısına katılabilirler."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-not-polymer",
    "order": 36,
    "title": "Lipitler ve Polimer Yapı",
    "subtitle": "Lipitlerin Polimer Olmaması",
    "learningObjective": "Lipitlerin polimer olmadığını pekiştirmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Polimer zinciri. → Trigliserit modeli yanında belirir. → İki yapının farklı düzenleri karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Lipitler ve Polimer Yapı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Tekrarlanan zincir birimleri ile trigliseritin farklı yapısı vurgulanır.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Trigliserit modeli yanında belirir."
      }
    ],
    "onScreenTexts": [
      "Büyük molekül ≠ Polimer"
    ],
    "narrationScript": "Lipitler büyük moleküller olabilir ancak polimer olarak sınıflandırılmaz. Çünkü proteinlerdeki amino asitler veya polisakkaritlerdeki glikoz gibi düzenli biçimde tekrarlanan monomer birimlerinden oluşmazlar.",
    "narrationSegments": [
      {
        "text": "Lipitler büyük moleküller olabilir ancak polimer olarak sınıflandırılmaz."
      },
      {
        "text": "Çünkü proteinlerdeki amino asitler veya polisakkaritlerdeki glikoz gibi düzenli biçimde tekrarlanan monomer birimlerinden oluşmazlar."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-fatty-acid",
    "order": 37,
    "title": "Yağ Asitleri",
    "subtitle": "Yağ Asitleri",
    "learningObjective": "Yağ asitlerinin lipitlerin temel yapı taşları olduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Karbon zinciri. → Zincire oksijen içeren karboksil grubu eklenir. → Yağ asidi modeli tamamlanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Yağ Asitleri",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Karbon zincirinin uzaması ve uç grubun bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Zincire oksijen içeren karboksil grubu eklenir."
      }
    ],
    "onScreenTexts": [
      "Yağ asidi",
      "Karbon zinciri"
    ],
    "narrationScript": "Yağ asitleri, trigliseritlerin ve fosfolipitlerin yapısında bulunan temel bileşenlerdir. Uzun karbon zincirlerinden oluşurlar. Karbon atomları arasında çift bağ bulunup bulunmaması yağ asitlerinin sınıflandırılmasını sağlar.",
    "narrationSegments": [
      {
        "text": "Yağ asitleri, trigliseritlerin ve fosfolipitlerin yapısında bulunan temel bileşenlerdir."
      },
      {
        "text": "Uzun karbon zincirlerinden oluşurlar."
      },
      {
        "text": "Karbon atomları arasında çift bağ bulunup bulunmaması yağ asitlerinin sınıflandırılmasını sağlar."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-saturated",
    "order": 38,
    "title": "Doymuş Yağlar",
    "subtitle": "Doymuş Yağ Asitleri",
    "learningObjective": "Doymuş yağ asitlerinin özelliklerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Düz karbon zinciri. → Zincirdeki bağlar yakınlaştırılır. → Çift bağ içermeyen yağ asidi ve katı yağ örneği görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Doymuş Yağlar",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Karbon zincirinin düz konumda hareket etmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Zincirdeki bağlar yakınlaştırılır."
      }
    ],
    "onScreenTexts": [
      "Doymuş",
      "Çift bağ yok",
      "Genellikle katı"
    ],
    "narrationScript": "Doymuş yağ asitlerinde karbon atomları arasında çift bağ bulunmaz. Karbon zinciri hidrojenle doymuş durumdadır. Bu yağlar genellikle hayvansal kaynaklıdır ve oda sıcaklığında katı hâlde bulunur.",
    "narrationSegments": [
      {
        "text": "Doymuş yağ asitlerinde karbon atomları arasında çift bağ bulunmaz."
      },
      {
        "text": "Karbon zinciri hidrojenle doymuş durumdadır."
      },
      {
        "text": "Bu yağlar genellikle hayvansal kaynaklıdır ve oda sıcaklığında katı hâlde bulunur."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-unsaturated",
    "order": 39,
    "title": "Doymamış Yağlar",
    "subtitle": "Doymamış Yağ Asitleri",
    "learningObjective": "Doymamış yağ asitlerinin özelliklerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Karbon zinciri. → Zincirde çift bağ oluşur ve zincir bükülür. → Sıvı yağ damlası.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Doymamış Yağlar",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Çift bağın zinciri bükmesi ve yağ moleküllerinin hareketi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Zincirde çift bağ oluşur ve zincir bükülür."
      }
    ],
    "onScreenTexts": [
      "Doymamış",
      "Çift bağ var",
      "Genellikle sıvı"
    ],
    "narrationScript": "Doymamış yağ asitlerinde bir veya daha fazla çift bağ bulunur. Bu bağlar karbon zincirinde kıvrılmalara neden olabilir. Genellikle bitkisel kaynaklıdır ve oda sıcaklığında sıvı hâlde bulunurlar.",
    "narrationSegments": [
      {
        "text": "Doymamış yağ asitlerinde bir veya daha fazla çift bağ bulunur."
      },
      {
        "text": "Bu bağlar karbon zincirinde kıvrılmalara neden olabilir."
      },
      {
        "text": "Genellikle bitkisel kaynaklıdır ve oda sıcaklığında sıvı hâlde bulunurlar."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-fatty-acid-compare",
    "order": 40,
    "title": "Yağ Asitlerini Karşılaştıralım",
    "subtitle": "Doymuş ve Doymamış Yağların Karşılaştırılması",
    "learningObjective": "Doymuş ve doymamış yağları ayırt etmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "İki yağ asidi zinciri. → Doymuş zincir düz, doymamış zincir kıvrımlı gösterilir. → Katı ve sıvı yağ örnekleriyle karşılaştırma tamamlanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Yağ Asitlerini Karşılaştıralım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Zincirlerin şekil değiştirmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Doymuş zincir düz, doymamış zincir kıvrımlı gösterilir."
      }
    ],
    "onScreenTexts": [
      "Doymuş: Katı",
      "Doymamış: Sıvı"
    ],
    "narrationScript": "Doymuş yağ asitleri çift bağ içermez ve genellikle katıdır. Doymamış yağ asitleri ise çift bağ içerir ve genellikle sıvıdır. Bu fark, karbon zincirlerinin biçimini ve moleküllerin fiziksel özelliklerini etkiler.",
    "narrationSegments": [
      {
        "text": "Doymuş yağ asitleri çift bağ içermez ve genellikle katıdır."
      },
      {
        "text": "Doymamış yağ asitleri ise çift bağ içerir ve genellikle sıvıdır."
      },
      {
        "text": "Bu fark, karbon zincirlerinin biçimini ve moleküllerin fiziksel özelliklerini etkiler."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-hydrogenation",
    "order": 41,
    "title": "Hidrojenle Doyurma",
    "subtitle": "Margarin Oluşumu",
    "learningObjective": "Hidrojenasyon sürecini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Çift bağ içeren yağ asidi. → Hidrojen atomları çift bağ bölgelerine eklenir. → Zincirin yapısı değişir ve daha doymuş hâle gelir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Hidrojenle Doyurma",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "H atomlarının çift bağlara bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Hidrojen atomları çift bağ bölgelerine eklenir."
      }
    ],
    "onScreenTexts": [
      "Hidrojenasyon",
      "H₂ eklenmesi"
    ],
    "narrationScript": "Doymamış yağlar laboratuvar ortamında hidrojenle doyurulabilir. Bu işlemde çift bağlara hidrojen eklenir. Endüstriyel işlemler sonucunda margarin gibi daha katı yağ ürünleri elde edilebilir.",
    "narrationSegments": [
      {
        "text": "Doymamış yağlar laboratuvar ortamında hidrojenle doyurulabilir."
      },
      {
        "text": "Bu işlemde çift bağlara hidrojen eklenir."
      },
      {
        "text": "Endüstriyel işlemler sonucunda margarin gibi daha katı yağ ürünleri elde edilebilir."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-essential-fatty-acids",
    "order": 42,
    "title": "Esansiyel Yağ Asitleri",
    "subtitle": "Esansiyel Yağ Asitleri",
    "learningObjective": "Esansiyel yağ asitlerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Vücut hücresi. → Yağ asidi üretim mekanizması gösterilir, gerekli molekül dışarıdan besin yoluyla gelir. → Hücreye ulaşan esansiyel yağ asidi.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Esansiyel Yağ Asitleri",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Molekülün besinden dolaşıma ve hücreye taşınması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Yağ asidi üretim mekanizması gösterilir, gerekli molekül dışarıdan besin yoluyla gelir."
      }
    ],
    "onScreenTexts": [
      "Esansiyel",
      "Dışarıdan alınır"
    ],
    "narrationScript": "Bazı yağ asitleri insan vücudunda yeterli miktarda üretilemez. Bu nedenle besinlerle dışarıdan alınmaları gerekir. Vücudun dışarıdan almak zorunda olduğu bu yağ asitlerine esansiyel yağ asitleri denir.",
    "narrationSegments": [
      {
        "text": "Bazı yağ asitleri insan vücudunda yeterli miktarda üretilemez."
      },
      {
        "text": "Bu nedenle besinlerle dışarıdan alınmaları gerekir."
      },
      {
        "text": "Vücudun dışarıdan almak zorunda olduğu bu yağ asitlerine esansiyel yağ asitleri denir."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-triglyceride",
    "order": 43,
    "title": "Trigliserit",
    "subtitle": "Trigliseritlerin Yapısı",
    "learningObjective": "Trigliseritin bileşimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Bir gliserol ve üç yağ asidi ayrı durur. → Üç yağ asidi gliserole sırayla bağlanır. → Trigliserit ve üç su molekülü gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Trigliserit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Üç ayrı ester bağının sırayla oluşması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Üç yağ asidi gliserole sırayla bağlanır."
      }
    ],
    "onScreenTexts": [
      "1 Gliserol",
      "3 Yağ asidi",
      "1 Trigliserit + 3 H₂O"
    ],
    "narrationScript": "Trigliseritler bir gliserol ve üç yağ asidinin birleşmesiyle oluşur. Bu birleşmede ester bağları kurulur ve üç su molekülü açığa çıkar. Trigliseritler insan vücudunda en çok depolanan lipit türüdür.",
    "narrationSegments": [
      {
        "text": "Trigliseritler bir gliserol ve üç yağ asidinin birleşmesiyle oluşur."
      },
      {
        "text": "Bu birleşmede ester bağları kurulur ve üç su molekülü açığa çıkar."
      },
      {
        "text": "Trigliseritler insan vücudunda en çok depolanan lipit türüdür."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-energy-storage",
    "order": 44,
    "title": "Enerji Deposu",
    "subtitle": "Trigliseritlerin Enerji Depolaması",
    "learningObjective": "Trigliseritlerin enerji depolama görevini kavramak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Yağ hücresi. → Trigliserit damlacıkları hücre içinde birikir. → Enerji ihtiyacında yağ asitleri serbestleşir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Enerji Deposu",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Damlacıkların büyümesi ve ardından parçalanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Trigliserit damlacıkları hücre içinde birikir."
      }
    ],
    "onScreenTexts": [
      "Trigliserit",
      "Uzun süreli enerji deposu"
    ],
    "narrationScript": "Trigliseritler yüksek miktarda enerji depolayabilir. İnsan vücudunda özellikle yağ dokusunda biriktirilir. Uzun süreli enerji ihtiyacında bu depolar parçalanarak enerji elde edilmesinde kullanılabilir.",
    "narrationSegments": [
      {
        "text": "Trigliseritler yüksek miktarda enerji depolayabilir."
      },
      {
        "text": "İnsan vücudunda özellikle yağ dokusunda biriktirilir."
      },
      {
        "text": "Uzun süreli enerji ihtiyacında bu depolar parçalanarak enerji elde edilmesinde kullanılabilir."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-phospholipid",
    "order": 45,
    "title": "Fosfolipit",
    "subtitle": "Fosfolipitler",
    "learningObjective": "Fosfolipitlerin yapısını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Gliserol, iki yağ asidi ve fosfat grubu. → Bileşenler birleşir. → Hidrofilik baş ve iki hidrofobik kuyruktan oluşan fosfolipit modeli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Fosfolipit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin bağlanması ve baş-kuyruk yapısının oluşması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Bileşenler birleşir."
      }
    ],
    "onScreenTexts": [
      "Hidrofilik baş",
      "2 hidrofobik kuyruk"
    ],
    "narrationScript": "Fosfolipitler hücre zarının temel yapı taşlarıdır. Bir gliserole bağlı iki yağ asidi ve bir fosfat grubundan oluşurlar. Fosfat içeren baş kısım suyu severken yağ asidi kuyrukları sudan uzak durur.",
    "narrationSegments": [
      {
        "text": "Fosfolipitler hücre zarının temel yapı taşlarıdır."
      },
      {
        "text": "Bir gliserole bağlı iki yağ asidi ve bir fosfat grubundan oluşurlar."
      },
      {
        "text": "Fosfat içeren baş kısım suyu severken yağ asidi kuyrukları sudan uzak durur."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-hydrophilic-hydrophobic",
    "order": 46,
    "title": "Su ile Etkileşim",
    "subtitle": "Hidrofilik ve Hidrofobik Bölgeler",
    "learningObjective": "Fosfolipitlerin suyla etkileşimini anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Su molekülleri ve tek fosfolipit. → Su molekülleri fosfat başına yaklaşır, kuyruklardan uzaklaşır. → Başın suya yöneldiği, kuyrukların sudan kaçındığı yapı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Su ile Etkileşim",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Su moleküllerinin baş çevresinde dizilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Su molekülleri fosfat başına yaklaşır, kuyruklardan uzaklaşır."
      }
    ],
    "onScreenTexts": [
      "Hidrofilik",
      "Hidrofobik"
    ],
    "narrationScript": "Fosfolipidin fosfatlı başı suyla etkileşebilir. Bu nedenle hidrofilik olarak adlandırılır. Yağ asidi kuyrukları ise suyla etkileşmekten kaçınır ve hidrofobik özellik gösterir.",
    "narrationSegments": [
      {
        "text": "Fosfolipidin fosfatlı başı suyla etkileşebilir."
      },
      {
        "text": "Bu nedenle hidrofilik olarak adlandırılır."
      },
      {
        "text": "Yağ asidi kuyrukları ise suyla etkileşmekten kaçınır ve hidrofobik özellik gösterir."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-membrane-bilayer",
    "order": 47,
    "title": "Hücre Zarının Yapısı",
    "subtitle": "Hücre Zarı Çift Tabakası",
    "learningObjective": "Fosfolipit çift tabakasının oluşumunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 19,
    "transition": "crossfade",
    "visualDescription": "Sulu ortamda dağınık fosfolipitler. → Moleküller kendilerini uygun yönlerde düzenler. → İki tabakalı hücre zarı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Hücre Zarının Yapısı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Başların dışa ve içe, kuyrukların orta bölgeye yönelmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Moleküller kendilerini uygun yönlerde düzenler."
      }
    ],
    "onScreenTexts": [
      "Fosfolipit çift tabakası"
    ],
    "narrationScript": "Fosfolipitler sulu ortamda kendiliğinden düzenlenerek çift tabaka oluşturabilir. Hidrofilik başlar suya yönelir, hidrofobik kuyruklar ise tabakanın iç kısmında karşı karşıya gelir. Bu düzen hücre zarının temel yapısını meydana getirir.",
    "narrationSegments": [
      {
        "text": "Fosfolipitler sulu ortamda kendiliğinden düzenlenerek çift tabaka oluşturabilir."
      },
      {
        "text": "Hidrofilik başlar suya yönelir, hidrofobik kuyruklar ise tabakanın iç kısmında karşı karşıya gelir."
      },
      {
        "text": "Bu düzen hücre zarının temel yapısını meydana getirir."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-membrane-thought",
    "order": 48,
    "title": "Zarın Düzeni Bozulursa",
    "subtitle": "Fosfolipitlerin Yer Değiştirmesi",
    "learningObjective": "Fosfolipitlerin yönlenmesinin önemini anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "dusunme-ve-degerlendirme",
    "durationSec": 21,
    "transition": "crossfade",
    "visualDescription": "Normal fosfolipit çift tabakası. → Bir fosfolipit grubunun yönü değiştirilir. → Sulu ortamda hidrofobik kuyrukların dışarı baktığı kararsız zar.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Zarın Düzeni Bozulursa",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Fosfolipitlerin dönmesi ve zar bütünlüğünün bozulması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Bir fosfolipit grubunun yönü değiştirilir."
      }
    ],
    "onScreenTexts": [
      "Düşün: Zar neden bozulur?"
    ],
    "narrationScript": "Şimdi bir düşünce deneyi yapalım. Fosfolipitlerin hidrofobik kuyruklarının dışarı, hidrofilik başlarının içeri döndüğünü hayal et. Hücre tamamen sulu bir ortamdayken bu düzen nasıl etkilenirdi? Kuyruklar suyla uyum sağlayamayacağı için zarın kararlı yapısı bozulurdu.",
    "narrationSegments": [
      {
        "text": "Şimdi bir düşünce deneyi yapalım."
      },
      {
        "text": "Fosfolipitlerin hidrofobik kuyruklarının dışarı, hidrofilik başlarının içeri döndüğünü hayal et."
      },
      {
        "text": "Hücre tamamen sulu bir ortamdayken bu düzen nasıl etkilenirdi?"
      },
      {
        "text": "Kuyruklar suyla uyum sağlayamayacağı için zarın kararlı yapısı bozulurdu."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-steroids",
    "order": 49,
    "title": "Steroitler",
    "subtitle": "Steroitler",
    "learningObjective": "Steroitlerin yapısını ve örneklerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 13,
    "transition": "crossfade",
    "visualDescription": "Dört ayrı karbon halkası. → Halkalar kaynaşarak steroit omurgası oluşturur. → Kolesterol molekülü görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Steroitler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Halkaların birleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Halkalar kaynaşarak steroit omurgası oluşturur."
      }
    ],
    "onScreenTexts": [
      "Steroit",
      "4 kaynaşmış halka"
    ],
    "narrationScript": "Steroitler, birbirine kaynaşmış dört karbon halkasından oluşan özel lipitlerdir. Kolesterol, bazı hormonlar, safra asitleri ve D vitamini bu grupta yer alır.",
    "narrationSegments": [
      {
        "text": "Steroitler, birbirine kaynaşmış dört karbon halkasından oluşan özel lipitlerdir."
      },
      {
        "text": "Kolesterol, bazı hormonlar, safra asitleri ve D vitamini bu grupta yer alır."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-cholesterol",
    "order": 50,
    "title": "Kolesterol",
    "subtitle": "Kolesterol",
    "learningObjective": "Kolesterolün hücre zarındaki görevini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Fosfolipit çift tabakası. → Kolesterol molekülleri fosfolipit kuyrukları arasına yerleşir. → Kolesterol içeren hücre zarı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Kolesterol",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Kolesterolün zarın içine yerleşmesi ve konumunun belirginleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Kolesterol molekülleri fosfolipit kuyrukları arasına yerleşir."
      }
    ],
    "onScreenTexts": [
      "Kolesterol",
      "Zarın dengesi"
    ],
    "narrationScript": "Kolesterol, hayvan hücre zarında bulunan bir steroittir. Hücre zarının akışkanlığının ve mekanik dayanıklılığının düzenlenmesine yardımcı olur. Yani kolesterol, zarın fiziksel özelliklerinin dengelenmesinde görev alır.",
    "narrationSegments": [
      {
        "text": "Kolesterol, hayvan hücre zarında bulunan bir steroittir."
      },
      {
        "text": "Hücre zarının akışkanlığının ve mekanik dayanıklılığının düzenlenmesine yardımcı olur."
      },
      {
        "text": "Yani kolesterol, zarın fiziksel özelliklerinin dengelenmesinde görev alır."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "lipid-summary",
    "order": 51,
    "title": "Lipitleri Hatırlayalım",
    "subtitle": "Lipitler Genel Özet",
    "learningObjective": "Lipit çeşitlerini ve görevlerini sentezlemek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-ozeti",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Üç ayrı molekül modeli. → Trigliserit, fosfolipit ve steroit sırayla vurgulanır. → Üç molekülün görevleri gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Lipitleri Hatırlayalım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Her molekülün kendi görev alanına hareket etmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Trigliserit, fosfolipit ve steroit sırayla vurgulanır."
      }
    ],
    "onScreenTexts": [
      "Trigliserit: Depo",
      "Fosfolipit: Zar",
      "Steroit: Düzenleme"
    ],
    "narrationScript": "Lipitler enerji depolayan, hücre zarını oluşturan ve düzenleyici görevler üstlenen moleküllerdir. Trigliseritler depo, fosfolipitler zar yapısı, steroitler ise farklı düzenleyici ve yapısal görevlerle öne çıkar.",
    "narrationSegments": [
      {
        "text": "Lipitler enerji depolayan, hücre zarını oluşturan ve düzenleyici görevler üstlenen moleküllerdir."
      },
      {
        "text": "Trigliseritler depo, fosfolipitler zar yapısı, steroitler ise farklı düzenleyici ve yapısal görevlerle öne çıkar."
      }
    ],
    "accentColor": "#EA580C",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · LİPİTLER"
  },
  {
    "id": "protein-intro",
    "order": 52,
    "title": "Proteinler",
    "subtitle": "Proteinlerin Önemi",
    "learningObjective": "Proteinlerin yapısal ve işlevsel önemini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Hücre içindeki protein molekülü. → Molekül katlanarak farklı işlevsel yapılara dönüşür. → Protein yapısı belirginleşir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Proteinler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Polipeptit zincirinin katlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Molekül katlanarak farklı işlevsel yapılara dönüşür."
      }
    ],
    "onScreenTexts": [
      "Protein",
      "Yapı ve işlev"
    ],
    "narrationScript": "Proteinler canlılarda çok sayıda yapısal ve işlevsel görev üstlenir. Hücrelerin ve dokuların yapısına katılır, birçok biyolojik faaliyetin gerçekleşmesinde görev alır. Proteinlerin temel yapı birimleri amino asitlerdir.",
    "narrationSegments": [
      {
        "text": "Proteinler canlılarda çok sayıda yapısal ve işlevsel görev üstlenir."
      },
      {
        "text": "Hücrelerin ve dokuların yapısına katılır, birçok biyolojik faaliyetin gerçekleşmesinde görev alır."
      },
      {
        "text": "Proteinlerin temel yapı birimleri amino asitlerdir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-amino-acid",
    "order": 53,
    "title": "Amino Asit",
    "subtitle": "Amino Asitlerin Yapısı",
    "learningObjective": "Amino asidin temel yapısını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Merkez karbon atomu. → Dört grup sırayla bağlanır. → Tam amino asit modeli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Amino Asit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Grupların merkez karbona bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Dört grup sırayla bağlanır."
      }
    ],
    "onScreenTexts": [
      "C",
      "H",
      "NH₂",
      "COOH",
      "R"
    ],
    "narrationScript": "Bir amino asidin merkezinde karbon atomu bulunur. Bu karbona bir hidrojen, bir amino grubu, bir karboksil grubu ve değişken bir R grubu bağlanır. Amino asitler arasındaki farklılığı R grubu belirler.",
    "narrationSegments": [
      {
        "text": "Bir amino asidin merkezinde karbon atomu bulunur."
      },
      {
        "text": "Bu karbona bir hidrojen, bir amino grubu, bir karboksil grubu ve değişken bir R grubu bağlanır."
      },
      {
        "text": "Amino asitler arasındaki farklılığı R grubu belirler."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-r-group",
    "order": 54,
    "title": "Amino Asit Çeşitliliği",
    "subtitle": "R Grubunun Önemi",
    "learningObjective": "R grubunun amino asit çeşitliliğini belirlediğini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Aynı temel amino asit modeli. → R grubu farklı biçimlerde değiştirilir. → Farklı amino asit modelleri oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Amino Asit Çeşitliliği",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "R gruplarının dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "R grubu farklı biçimlerde değiştirilir."
      }
    ],
    "onScreenTexts": [
      "Ortak yapı",
      "Değişken R grubu"
    ],
    "narrationScript": "Amino asitlerin temel yapısı benzerdir. Ancak R adı verilen radikal grupları farklı olabilir. Bu farklılık amino asitlerin kimyasal özelliklerini ve proteinlerin çeşitliliğini etkiler.",
    "narrationSegments": [
      {
        "text": "Amino asitlerin temel yapısı benzerdir."
      },
      {
        "text": "Ancak R adı verilen radikal grupları farklı olabilir."
      },
      {
        "text": "Bu farklılık amino asitlerin kimyasal özelliklerini ve proteinlerin çeşitliliğini etkiler."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-peptide-bond",
    "order": 55,
    "title": "Peptit Bağı",
    "subtitle": "Peptit Bağı",
    "learningObjective": "Amino asitlerin nasıl birleştiğini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "İki amino asit. → Karboksil ve amino grupları yaklaşır. → Peptit bağıyla birleşmiş iki amino asit ve su.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Peptit Bağı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Grupların yaklaşması, bağ kurulması ve H₂O ayrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Karboksil ve amino grupları yaklaşır."
      }
    ],
    "onScreenTexts": [
      "Amino asit + Amino asit",
      "Peptit bağı"
    ],
    "narrationScript": "İki amino asit birleşirken birinin karboksil grubu ile diğerinin amino grubu arasında peptit bağı kurulur. Bu sırada su açığa çıkar. Bu nedenle protein sentezindeki bağ oluşumu dehidrasyon tepkimesidir.",
    "narrationSegments": [
      {
        "text": "İki amino asit birleşirken birinin karboksil grubu ile diğerinin amino grubu arasında peptit bağı kurulur."
      },
      {
        "text": "Bu sırada su açığa çıkar."
      },
      {
        "text": "Bu nedenle protein sentezindeki bağ oluşumu dehidrasyon tepkimesidir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-polypeptide",
    "order": 56,
    "title": "Polipeptit",
    "subtitle": "Polipeptit Zinciri",
    "learningObjective": "Polipeptit zincirinin oluşumunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Ayrı amino asitler. → Amino asitler sırayla bağlanır. → Uzun zincir katlanmaya başlar.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Polipeptit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Zincirin uzaması ve kıvrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Amino asitler sırayla bağlanır."
      }
    ],
    "onScreenTexts": [
      "Amino asit",
      "Polipeptit",
      "Protein"
    ],
    "narrationScript": "Çok sayıda amino asit peptit bağlarıyla birbirine eklenir. Böylece uzun bir polipeptit zinciri oluşur. Bu zincir daha sonra belirli bir üç boyutlu biçimde katlanarak işlevsel protein yapısını kazanabilir.",
    "narrationSegments": [
      {
        "text": "Çok sayıda amino asit peptit bağlarıyla birbirine eklenir."
      },
      {
        "text": "Böylece uzun bir polipeptit zinciri oluşur."
      },
      {
        "text": "Bu zincir daha sonra belirli bir üç boyutlu biçimde katlanarak işlevsel protein yapısını kazanabilir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-ribosome",
    "order": 57,
    "title": "Ribozomda Protein Sentezi",
    "subtitle": "Protein Sentezinde Ribozom",
    "learningObjective": "Protein sentezinin ribozomda DNA şifresine göre gerçekleştiğini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "DNA molekülü. → Genetik bilginin RNA'ya aktarılması ve ribozoma ulaşması. → Ribozom üzerinde polipeptit zinciri oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Ribozomda Protein Sentezi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "RNA'nın ribozoma ilerlemesi, amino asitlerin sırayla eklenmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Genetik bilginin RNA'ya aktarılması ve ribozoma ulaşması."
      }
    ],
    "onScreenTexts": [
      "DNA → RNA → Protein"
    ],
    "narrationScript": "Protein sentezi ribozomlarda gerçekleşir. DNA'daki genetik bilgi önce RNA aracılığıyla ribozoma aktarılır. Ribozom bu bilgiye uygun amino asitleri birleştirerek polipeptit zincirini oluşturur.",
    "narrationSegments": [
      {
        "text": "Protein sentezi ribozomlarda gerçekleşir."
      },
      {
        "text": "DNA'daki genetik bilgi önce RNA aracılığıyla ribozoma aktarılır."
      },
      {
        "text": "Ribozom bu bilgiye uygun amino asitleri birleştirerek polipeptit zincirini oluşturur."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-folding",
    "order": 58,
    "title": "Protein Katlanması",
    "subtitle": "Proteinin Üç Boyutlu Yapısı",
    "learningObjective": "Proteinin üç boyutlu yapısının işlevini belirlediğini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Uzun polipeptit zinciri. → Zincir belirli bölgelerinden kıvrılarak katlanır. → Özgül üç boyutlu protein modeli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Protein Katlanması",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Zincirin kıvrılması ve kararlı konuma yerleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Zincir belirli bölgelerinden kıvrılarak katlanır."
      }
    ],
    "onScreenTexts": [
      "Yapı → İşlev"
    ],
    "narrationScript": "Ribozomda oluşan polipeptit zinciri kendi üzerine katlanır. Böylece proteinin kendine özgü üç boyutlu şekli ortaya çıkar. Proteinin yapısı, hangi biyolojik görevi yerine getireceğini belirler.",
    "narrationSegments": [
      {
        "text": "Ribozomda oluşan polipeptit zinciri kendi üzerine katlanır."
      },
      {
        "text": "Böylece proteinin kendine özgü üç boyutlu şekli ortaya çıkar."
      },
      {
        "text": "Proteinin yapısı, hangi biyolojik görevi yerine getireceğini belirler."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-denaturation",
    "order": 59,
    "title": "Denatürasyon",
    "subtitle": "Denatürasyon",
    "learningObjective": "Denatürasyonu anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Katlanmış aktif protein. → Sıcaklık artışıyla katlanmış yapı açılır ve düzensizleşir. → Denatüre olmuş protein.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Denatürasyon",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Protein zincirinin açılması ve üç boyutlu düzenin bozulması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sıcaklık artışıyla katlanmış yapı açılır ve düzensizleşir."
      }
    ],
    "onScreenTexts": [
      "Denatürasyon",
      "Yapı bozulur"
    ],
    "narrationScript": "Yüksek sıcaklık, pH değişimleri veya yüksek tuz derişimi proteinlerin üç boyutlu yapısını bozabilir. Bu olaya denatürasyon denir. Protein özgün şeklini kaybettiğinde görevini de yerine getiremeyebilir.",
    "narrationSegments": [
      {
        "text": "Yüksek sıcaklık, pH değişimleri veya yüksek tuz derişimi proteinlerin üç boyutlu yapısını bozabilir."
      },
      {
        "text": "Bu olaya denatürasyon denir."
      },
      {
        "text": "Protein özgün şeklini kaybettiğinde görevini de yerine getiremeyebilir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-primary-structure",
    "order": 60,
    "title": "Amino Asit Dizisi",
    "subtitle": "Birincil Yapının Korunması",
    "learningObjective": "Denatürasyonda birincil yapının korunduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Katlanmış protein ve amino asit dizisi. → Protein açılırken amino asit sıralaması sabit kalır. → Aynı amino asit dizisine sahip açılmış zincir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Amino Asit Dizisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Katlanmanın çözülmesi, zincir sırasının korunması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Protein açılırken amino asit sıralaması sabit kalır."
      }
    ],
    "onScreenTexts": [
      "Birincil yapı korunur"
    ],
    "narrationScript": "Denatürasyon sırasında proteinin amino asit dizisi genellikle korunur. Yani peptit bağları ve birincil yapı bozulmaz. Değişen esas olarak proteinin üç boyutlu katlanmış şeklidir.",
    "narrationSegments": [
      {
        "text": "Denatürasyon sırasında proteinin amino asit dizisi genellikle korunur."
      },
      {
        "text": "Yani peptit bağları ve birincil yapı bozulmaz."
      },
      {
        "text": "Değişen esas olarak proteinin üç boyutlu katlanmış şeklidir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-renaturation",
    "order": 61,
    "title": "Renatürasyon",
    "subtitle": "Renatürasyon",
    "learningObjective": "Renatürasyon kavramını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Açılmış protein zinciri. → Uygun koşullar sağlanır ve zincir yeniden katlanır. → Eski yapısına yaklaşan protein.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Renatürasyon",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Zincirin yeniden kıvrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Uygun koşullar sağlanır ve zincir yeniden katlanır."
      }
    ],
    "onScreenTexts": [
      "Renatürasyon",
      "Yeniden katlanma"
    ],
    "narrationScript": "Uygun koşullar yeniden sağlandığında bazı denatüre proteinler eski üç boyutlu yapılarına dönebilir. Bu olaya renatürasyon denir. Ancak her protein denatürasyonu geri dönüşümlü değildir.",
    "narrationSegments": [
      {
        "text": "Uygun koşullar yeniden sağlandığında bazı denatüre proteinler eski üç boyutlu yapılarına dönebilir."
      },
      {
        "text": "Bu olaya renatürasyon denir."
      },
      {
        "text": "Ancak her protein denatürasyonu geri dönüşümlü değildir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-milk-renaturation",
    "order": 62,
    "title": "Sütte Yapısal Değişim",
    "subtitle": "Isıtılan Sütün Soğuması",
    "learningObjective": "Renatürasyona verilen örneği değerlendirmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Süt kabı ve ısıtma. → Süt soğutulur, protein yapısı şematik olarak yeniden düzenlenir. → Sütün yapısı ve protein modeli birlikte görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sütte Yapısal Değişim",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Sıcaklık göstergesinin düşmesi ve molekülün yeniden düzenlenmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Süt soğutulur, protein yapısı şematik olarak yeniden düzenlenir."
      }
    ],
    "onScreenTexts": [
      "Sıcaklık değişimi",
      "Protein düzenlenmesi"
    ],
    "narrationScript": "Isıtılan sütün soğutulduğunda bazı protein yapılarında yeniden düzenlenme görülebilir. Bu örnek, uygun koşullarda bazı proteinlerin yapısal değişimlerinin geri dönebilmesine ilişkin bir örnek olarak değerlendirilir.",
    "narrationSegments": [
      {
        "text": "Isıtılan sütün soğutulduğunda bazı protein yapılarında yeniden düzenlenme görülebilir."
      },
      {
        "text": "Bu örnek, uygun koşullarda bazı proteinlerin yapısal değişimlerinin geri dönebilmesine ilişkin bir örnek olarak değerlendirilir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-egg-denaturation",
    "order": 63,
    "title": "Pişen Yumurta",
    "subtitle": "Yumurtada Denatürasyon",
    "learningObjective": "Geri dönüşümsüz denatürasyonu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Saydam çiğ yumurta akı. → Isı uygulanır, protein zincirleri açılıp birbirleriyle etkileşir. → Beyaz ve katı yumurta akı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Pişen Yumurta",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Proteinlerin açılması ve birbirleriyle ağ yapısı oluşturması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Isı uygulanır, protein zincirleri açılıp birbirleriyle etkileşir."
      }
    ],
    "onScreenTexts": [
      "Çiğ",
      "Denatürasyon",
      "Pişmiş"
    ],
    "narrationScript": "Çiğ yumurta akı saydam ve akışkandır. Isıtıldığında proteinleri denatüre olur ve yapı değiştirerek beyaz, katı bir hâl alır. Yumurta piştikten sonra soğutulsa bile eski saydam yapısına geri dönmez.",
    "narrationSegments": [
      {
        "text": "Çiğ yumurta akı saydam ve akışkandır."
      },
      {
        "text": "Isıtıldığında proteinleri denatüre olur ve yapı değiştirerek beyaz, katı bir hâl alır."
      },
      {
        "text": "Yumurta piştikten sonra soğutulsa bile eski saydam yapısına geri dönmez."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "protein-summary",
    "order": 64,
    "title": "Proteinleri Hatırlayalım",
    "subtitle": "Proteinler Genel Özet",
    "learningObjective": "Protein yapısını ve temel özelliklerini sentezlemek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-ozeti",
    "durationSec": 19,
    "transition": "crossfade",
    "visualDescription": "Amino asit. → Amino asitler birleşir, zincir oluşur ve katlanır. → İşlevsel protein ve denatürasyon karşılaştırması.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Proteinleri Hatırlayalım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Zincirin oluşması, katlanması ve açılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Amino asitler birleşir, zincir oluşur ve katlanır."
      }
    ],
    "onScreenTexts": [
      "Amino asit → Protein",
      "Yapı = İşlev"
    ],
    "narrationScript": "Proteinler amino asitlerden oluşur. Amino asitler peptit bağlarıyla birleşerek polipeptit zincirini meydana getirir. Bu zincirin üç boyutlu yapısı proteinin işlevini belirler. Sıcaklık ve pH gibi koşullar bu yapıyı değiştirebilir.",
    "narrationSegments": [
      {
        "text": "Proteinler amino asitlerden oluşur."
      },
      {
        "text": "Amino asitler peptit bağlarıyla birleşerek polipeptit zincirini meydana getirir."
      },
      {
        "text": "Bu zincirin üç boyutlu yapısı proteinin işlevini belirler."
      },
      {
        "text": "Sıcaklık ve pH gibi koşullar bu yapıyı değiştirebilir."
      }
    ],
    "accentColor": "#7C3AED",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · PROTEİNLER"
  },
  {
    "id": "enzyme-intro",
    "order": 65,
    "title": "Enzimler",
    "subtitle": "Enzimlerin Görevi",
    "learningObjective": "Enzimlerin biyolojik katalizör olduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Yavaş gerçekleşen kimyasal reaksiyon. → Enzim ortama girer ve reaksiyon hızlanır. → Ürün oluşumu hızlanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Enzimler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Enzimin substratla etkileşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Enzim ortama girer ve reaksiyon hızlanır."
      }
    ],
    "onScreenTexts": [
      "Enzim",
      "Biyolojik katalizör"
    ],
    "narrationScript": "Hücrelerde gerçekleşen kimyasal tepkimelerin büyük bölümü enzimler sayesinde yeterince hızlı gerçekleşir. Enzimler biyolojik katalizörlerdir. Tepkimelerin gerçekleşmesini kolaylaştırır ancak kendileri tepkime sonunda tüketilmez.",
    "narrationSegments": [
      {
        "text": "Hücrelerde gerçekleşen kimyasal tepkimelerin büyük bölümü enzimler sayesinde yeterince hızlı gerçekleşir."
      },
      {
        "text": "Enzimler biyolojik katalizörlerdir."
      },
      {
        "text": "Tepkimelerin gerçekleşmesini kolaylaştırır ancak kendileri tepkime sonunda tüketilmez."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-activation-energy",
    "order": 66,
    "title": "Aktivasyon Enerjisi",
    "subtitle": "Aktivasyon Enerjisi",
    "learningObjective": "Enzimlerin aktivasyon enerjisini düşürdüğünü öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "İki farklı enerji eğrisi. → Enzimsiz ve enzimli reaksiyon eğrileri çizilir. → Enzimli eğrinin daha düşük tepeye sahip olduğu grafik.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Aktivasyon Enerjisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Grafik eğrilerinin zaman içinde çizilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Enzimsiz ve enzimli reaksiyon eğrileri çizilir."
      }
    ],
    "onScreenTexts": [
      "Aktivasyon enerjisi",
      "Enzimli / Enzimsiz"
    ],
    "narrationScript": "Bir kimyasal tepkimenin başlayabilmesi için aşılması gereken enerji engeline aktivasyon enerjisi denir. Enzimler bu enerji engelini düşürür. Böylece tepkime daha kolay ve hızlı gerçekleşebilir.",
    "narrationSegments": [
      {
        "text": "Bir kimyasal tepkimenin başlayabilmesi için aşılması gereken enerji engeline aktivasyon enerjisi denir."
      },
      {
        "text": "Enzimler bu enerji engelini düşürür."
      },
      {
        "text": "Böylece tepkime daha kolay ve hızlı gerçekleşebilir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-does-not-start",
    "order": 67,
    "title": "Enzimlerin Etkisi",
    "subtitle": "Enzimler Reaksiyonu Başlatmaz",
    "learningObjective": "Enzimlerin reaksiyonu başlatmadığını, hızlandırdığını anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Enzimsiz reaksiyon yolu. → Enzimli yol eklenir. → İki yolun aynı başlangıç ve bitiş enerji seviyesine sahip olduğu grafik.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Enzimlerin Etkisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "İki farklı eğrinin çizilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Enzimli yol eklenir."
      }
    ],
    "onScreenTexts": [
      "Aktivasyon enerjisi azalır",
      "Net enerji değişmez"
    ],
    "narrationScript": "Enzimler kimyasal tepkimeleri sıfırdan başlatmaz. Tepkimenin gerçekleşebilmesi için gerekli enerji engelini azaltarak süreci hızlandırır. Ayrıca net reaksiyon serbest enerjisini değiştirmez.",
    "narrationSegments": [
      {
        "text": "Enzimler kimyasal tepkimeleri sıfırdan başlatmaz."
      },
      {
        "text": "Tepkimenin gerçekleşebilmesi için gerekli enerji engelini azaltarak süreci hızlandırır."
      },
      {
        "text": "Ayrıca net reaksiyon serbest enerjisini değiştirmez."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-substrate",
    "order": 68,
    "title": "Substrat ve Aktif Bölge",
    "subtitle": "Substrat ve Aktif Bölge",
    "learningObjective": "Enzim-substrat ilişkisini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Enzim ve substrat ayrı. → Substrat aktif bölgeye yaklaşır. → Enzim-substrat kompleksi.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Substrat ve Aktif Bölge",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Substratın aktif bölgeye yerleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Substrat aktif bölgeye yaklaşır."
      }
    ],
    "onScreenTexts": [
      "Enzim",
      "Substrat",
      "Aktif bölge"
    ],
    "narrationScript": "Enzimin etki ettiği maddeye substrat denir. Substratın enzime bağlandığı özel bölge ise aktif bölgedir. Enzim ile substratın uygun biçimde bir araya gelmesi reaksiyonun gerçekleşmesini sağlar.",
    "narrationSegments": [
      {
        "text": "Enzimin etki ettiği maddeye substrat denir."
      },
      {
        "text": "Substratın enzime bağlandığı özel bölge ise aktif bölgedir."
      },
      {
        "text": "Enzim ile substratın uygun biçimde bir araya gelmesi reaksiyonun gerçekleşmesini sağlar."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-lock-key",
    "order": 69,
    "title": "Anahtar-Kilit Modeli",
    "subtitle": "Anahtar-Kilit Modeli",
    "learningObjective": "Enzim özgüllüğünü öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Enzim aktif bölgesi ve iki farklı substrat. → Uygun substrat bağlanır, uygun olmayan substrat bağlanamaz. → Doğru eşleşme gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Anahtar-Kilit Modeli",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin aktif bölgeye yaklaşması ve uygun olanın yerleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Uygun substrat bağlanır, uygun olmayan substrat bağlanamaz."
      }
    ],
    "onScreenTexts": [
      "Anahtar – Kilit"
    ],
    "narrationScript": "Anahtar-kilit modelinde substratın şekli, enzimin aktif bölgesine uyum sağlar. Uygun substrat enzime bağlanabilir. Uygun olmayan bir molekül ise aktif bölgeye yerleşemez.",
    "narrationSegments": [
      {
        "text": "Anahtar-kilit modelinde substratın şekli, enzimin aktif bölgesine uyum sağlar."
      },
      {
        "text": "Uygun substrat enzime bağlanabilir."
      },
      {
        "text": "Uygun olmayan bir molekül ise aktif bölgeye yerleşemez."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-induced-fit",
    "order": 70,
    "title": "İndüklenmiş Uyum",
    "subtitle": "İndüklenmiş Uyum Modeli",
    "learningObjective": "İndüklenmiş uyum modelini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Esnek aktif bölgeye sahip enzim. → Substrat yaklaşınca aktif bölge şekil değiştirir. → Enzim-substrat kompleksi.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "İndüklenmiş Uyum",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Aktif bölgenin esneyerek substrata uyum sağlaması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Substrat yaklaşınca aktif bölge şekil değiştirir."
      }
    ],
    "onScreenTexts": [
      "İndüklenmiş uyum"
    ],
    "narrationScript": "İndüklenmiş uyum modelinde substrat enzime yaklaştığında enzimin aktif bölgesi hafifçe biçim değiştirir. Böylece substratla daha uygun bir etkileşim kurulur. Enzim ve substratın birbirine uyum sağlaması reaksiyonu kolaylaştırır.",
    "narrationSegments": [
      {
        "text": "İndüklenmiş uyum modelinde substrat enzime yaklaştığında enzimin aktif bölgesi hafifçe biçim değiştirir."
      },
      {
        "text": "Böylece substratla daha uygun bir etkileşim kurulur."
      },
      {
        "text": "Enzim ve substratın birbirine uyum sağlaması reaksiyonu kolaylaştırır."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-simple",
    "order": 71,
    "title": "Basit Enzim",
    "subtitle": "Basit Enzim",
    "learningObjective": "Basit enzim kavramını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Protein molekülü. → Molekülün yapısı vurgulanır. → Basit enzim modeli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Basit Enzim",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Protein zincirinin katlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Molekülün yapısı vurgulanır."
      }
    ],
    "onScreenTexts": [
      "Basit enzim",
      "Protein"
    ],
    "narrationScript": "Yalnızca protein yapısından oluşan enzimlere basit enzim denir. Bu enzimlerde protein dışında zorunlu bir yardımcı grup bulunmaz.",
    "narrationSegments": [
      {
        "text": "Yalnızca protein yapısından oluşan enzimlere basit enzim denir."
      },
      {
        "text": "Bu enzimlerde protein dışında zorunlu bir yardımcı grup bulunmaz."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-complex",
    "order": 72,
    "title": "Bileşik Enzim",
    "subtitle": "Bileşik Enzim",
    "learningObjective": "Bileşik enzim yapısını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Apoenzim ve yardımcı grup ayrı. → İki yapı birleşir. → Holoenzim oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Bileşik Enzim",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Yardımcı grubun protein kısmına bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "İki yapı birleşir."
      }
    ],
    "onScreenTexts": [
      "Apoenzim + Yardımcı grup",
      "Holoenzim"
    ],
    "narrationScript": "Bileşik enzimler protein kısmının yanında yardımcı bir grup da içerir. Protein kısmına apoenzim, yardımcı kısmıyla birlikte oluşan işlevsel yapıya holoenzim denir.",
    "narrationSegments": [
      {
        "text": "Bileşik enzimler protein kısmının yanında yardımcı bir grup da içerir."
      },
      {
        "text": "Protein kısmına apoenzim, yardımcı kısmıyla birlikte oluşan işlevsel yapıya holoenzim denir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-cofactor-coenzyme",
    "order": 73,
    "title": "Yardımcı Gruplar",
    "subtitle": "Kofaktör ve Koenzim",
    "learningObjective": "Kofaktör ve koenzim ayrımını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Apoenzim. → Önce metal iyonu, sonra organik yardımcı molekül bağlanır. → İki farklı holoenzim örneği.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Yardımcı Gruplar",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Yardımcı grupların sırayla bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Önce metal iyonu, sonra organik yardımcı molekül bağlanır."
      }
    ],
    "onScreenTexts": [
      "Metal iyonu: Kofaktör",
      "Organik: Koenzim"
    ],
    "narrationScript": "Yardımcı grup inorganik bir metal iyonuysa kofaktör adını alır. Vitamin veya benzeri organik bir molekülse koenzim olarak adlandırılır. İkisi de bazı enzimlerin çalışmasına yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Yardımcı grup inorganik bir metal iyonuysa kofaktör adını alır."
      },
      {
        "text": "Vitamin veya benzeri organik bir molekülse koenzim olarak adlandırılır."
      },
      {
        "text": "İkisi de bazı enzimlerin çalışmasına yardımcı olur."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-feedback",
    "order": 74,
    "title": "Negatif Geri Bildirim",
    "subtitle": "Negatif Geri Bildirim",
    "learningObjective": "Son ürünün ilk enzimi baskılamasını anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Birbirini takip eden üç enzimatik basamak. → Son ürün birikir ve ilk enzime geri bağlanır. → İlk basamak durur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Negatif Geri Bildirim",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Son ürünün geriye doğru ilerlemesi ve ilk enzimi baskılaması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Son ürün birikir ve ilk enzime geri bağlanır."
      }
    ],
    "onScreenTexts": [
      "Son ürün",
      "İlk enzimi baskılar"
    ],
    "narrationScript": "Bazı metabolik yollarda oluşan son ürün biriktiğinde yolun ilk enziminin çalışmasını engelleyebilir. Buna negatif geri bildirim baskılaması denir. Böylece hücre gereğinden fazla ürün üretmekten kaçınır.",
    "narrationSegments": [
      {
        "text": "Bazı metabolik yollarda oluşan son ürün biriktiğinde yolun ilk enziminin çalışmasını engelleyebilir."
      },
      {
        "text": "Buna negatif geri bildirim baskılaması denir."
      },
      {
        "text": "Böylece hücre gereğinden fazla ürün üretmekten kaçınır."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-water",
    "order": 75,
    "title": "Su ve Enzim Aktivitesi",
    "subtitle": "Enzimlerde Su Oranı",
    "learningObjective": "Enzim aktivitesi için su gereksinimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Su oranı yüksek reaksiyon ortamı. → Su miktarı kademeli olarak azaltılır. → Yüzde on beşin altında enzim aktivitesi durur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Su ve Enzim Aktivitesi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Su moleküllerinin azalması ve reaksiyon hareketinin yavaşlayıp durması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Su miktarı kademeli olarak azaltılır."
      }
    ],
    "onScreenTexts": [
      "Su oranı",
      "%15"
    ],
    "narrationScript": "Enzimlerin çalışabilmesi için ortamda yeterli miktarda su bulunmalıdır. Su oranı yüzde on beşin altına indiğinde enzimler inaktif hâle gelir. Su, hücresel kimyasal tepkimelerin gerçekleştiği ortamın oluşmasına yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Enzimlerin çalışabilmesi için ortamda yeterli miktarda su bulunmalıdır."
      },
      {
        "text": "Su oranı yüzde on beşin altına indiğinde enzimler inaktif hâle gelir."
      },
      {
        "text": "Su, hücresel kimyasal tepkimelerin gerçekleştiği ortamın oluşmasına yardımcı olur."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-activator-inhibitor",
    "order": 76,
    "title": "Aktiviteyi Etkileyen Maddeler",
    "subtitle": "Aktivatör ve İnhibitör",
    "learningObjective": "Aktivatör ve inhibitör kavramlarını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Enzim-substrat sistemi. → Önce aktivatör, ardından inhibitör eklenir. → İki farklı aktivite sonucu karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Aktiviteyi Etkileyen Maddeler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Reaksiyon hızının artması ve azalması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Önce aktivatör, ardından inhibitör eklenir."
      }
    ],
    "onScreenTexts": [
      "Aktivatör: Artırır",
      "İnhibitör: Azaltır"
    ],
    "narrationScript": "Enzimlerin çalışmasını artıran maddelere aktivatör denir. Enzim aktivitesini yavaşlatan veya durduran maddeler ise inhibitör olarak adlandırılır.",
    "narrationSegments": [
      {
        "text": "Enzimlerin çalışmasını artıran maddelere aktivatör denir."
      },
      {
        "text": "Enzim aktivitesini yavaşlatan veya durduran maddeler ise inhibitör olarak adlandırılır."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-temperature",
    "order": 77,
    "title": "Sıcaklığın Etkisi",
    "subtitle": "Sıcaklık ve Enzim Aktivitesi",
    "learningObjective": "Sıcaklığın enzim aktivitesine etkisini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Sıcaklık ve enzim aktivitesini gösteren boş grafik. → Sıcaklık yükseldikçe eğri artar, optimum noktadan sonra düşer. → Optimum sıcaklık ve yüksek sıcaklıkta denatürasyon gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sıcaklığın Etkisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Grafik eğrisinin çizilmesi ve protein yapısının bozulması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sıcaklık yükseldikçe eğri artar, optimum noktadan sonra düşer."
      }
    ],
    "onScreenTexts": [
      "Optimum: 35–40 °C",
      "Yüksek sıcaklık: Denatürasyon"
    ],
    "narrationScript": "Sıcaklık arttıkça enzim aktivitesi optimum değere kadar genellikle yükselir. İnsan enzimlerinin çoğunda optimum sıcaklık yaklaşık otuz beş ile kırk derece arasındadır. Bu değerin çok üzerine çıkıldığında enzim yapısı bozulabilir.",
    "narrationSegments": [
      {
        "text": "Sıcaklık arttıkça enzim aktivitesi optimum değere kadar genellikle yükselir."
      },
      {
        "text": "İnsan enzimlerinin çoğunda optimum sıcaklık yaklaşık otuz beş ile kırk derece arasındadır."
      },
      {
        "text": "Bu değerin çok üzerine çıkıldığında enzim yapısı bozulabilir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-low-temperature",
    "order": 78,
    "title": "Düşük Sıcaklıkta Enzimler",
    "subtitle": "Düşük Sıcaklık",
    "learningObjective": "Düşük sıcaklığın enzimleri denatüre etmediğini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "karsilastirma",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Normal sıcaklıkta çalışan enzim. → Ortam soğutulur ve moleküler hareket yavaşlar. → Ortam ısıtıldığında reaksiyon yeniden hızlanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Düşük Sıcaklıkta Enzimler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküler hareketin yavaşlaması ve tekrar hızlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Ortam soğutulur ve moleküler hareket yavaşlar."
      }
    ],
    "onScreenTexts": [
      "Düşük sıcaklık",
      "Aktivite yavaşlar",
      "Yapı korunur"
    ],
    "narrationScript": "Düşük sıcaklık enzimlerin çalışma hızını azaltır. Ancak enzimin üç boyutlu yapısını genellikle bozmaz. Ortam yeniden uygun sıcaklığa getirildiğinde enzim aktivitesi tekrar artabilir.",
    "narrationSegments": [
      {
        "text": "Düşük sıcaklık enzimlerin çalışma hızını azaltır."
      },
      {
        "text": "Ancak enzimin üç boyutlu yapısını genellikle bozmaz."
      },
      {
        "text": "Ortam yeniden uygun sıcaklığa getirildiğinde enzim aktivitesi tekrar artabilir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-ph",
    "order": 79,
    "title": "pH'ın Etkisi",
    "subtitle": "pH ve Enzim Aktivitesi",
    "learningObjective": "Enzimlerin optimum pH değerlerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "pH ölçeği. → Pepsin için pH 2, tripsin için pH 8 noktaları vurgulanır. → İki enzimin farklı optimum pH değerleri gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "pH'ın Etkisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "pH göstergesinin iki farklı noktaya hareket etmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Pepsin için pH 2, tripsin için pH 8 noktaları vurgulanır."
      }
    ],
    "onScreenTexts": [
      "Pepsin: pH 2",
      "Tripsin: pH 8"
    ],
    "narrationScript": "Her enzimin en iyi çalıştığı belirli bir pH aralığı vardır. Örneğin midede bulunan pepsin yaklaşık pH iki değerinde, ince bağırsakta görev yapan tripsin ise yaklaşık pH sekiz değerinde en verimli şekilde çalışır.",
    "narrationSegments": [
      {
        "text": "Her enzimin en iyi çalıştığı belirli bir pH aralığı vardır."
      },
      {
        "text": "Örneğin midede bulunan pepsin yaklaşık pH iki değerinde, ince bağırsakta görev yapan tripsin ise yaklaşık pH sekiz değerinde en verimli şekilde çalışır."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-surface-area",
    "order": 80,
    "title": "Yüzey Alanının Etkisi",
    "subtitle": "Substrat Yüzey Alanı",
    "learningObjective": "Substrat yüzey alanının reaksiyon hızına etkisini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "karsilastirma",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Bütün bir patates dokusu. → Patates bütün, dilimlenmiş ve rendelenmiş biçimlere dönüşür. → Daha geniş temas yüzeyleri gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Yüzey Alanının Etkisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Parçaların çoğalması ve enzim temas bölgelerinin artması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Patates bütün, dilimlenmiş ve rendelenmiş biçimlere dönüşür."
      }
    ],
    "onScreenTexts": [
      "Yüzey alanı ↑",
      "Reaksiyon hızı ↑"
    ],
    "narrationScript": "Bir besin maddesinin yüzey alanı arttığında enzimlerle temas edebilen bölge de artar. Bu nedenle aynı miktardaki bir besinin parçalanma hızı, yüzey alanı büyüdüğünde artabilir.",
    "narrationSegments": [
      {
        "text": "Bir besin maddesinin yüzey alanı arttığında enzimlerle temas edebilen bölge de artar."
      },
      {
        "text": "Bu nedenle aynı miktardaki bir besinin parçalanma hızı, yüzey alanı büyüdüğünde artabilir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-catalase",
    "order": 81,
    "title": "Katalaz",
    "subtitle": "Katalaz Enzimi",
    "learningObjective": "Katalazın görevini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "H₂O₂ molekülleri. → Katalaz enzimi substratları bağlar ve reaksiyon gerçekleşir. → Su molekülleri ve oksijen gazı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Katalaz",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Substratın aktif bölgeye bağlanması ve ürünlerin ayrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Katalaz enzimi substratları bağlar ve reaksiyon gerçekleşir."
      }
    ],
    "onScreenTexts": [
      "2 H₂O₂",
      "2 H₂O + O₂"
    ],
    "narrationScript": "Katalaz, hücrelerde oluşabilen hidrojen peroksiti parçalayarak etkisiz hâle getirmeye yardımcı olur. Hidrojen peroksit hücreler için zararlı olabilir. Katalaz bu molekülü su ve oksijene dönüştürür.",
    "narrationSegments": [
      {
        "text": "Katalaz, hücrelerde oluşabilen hidrojen peroksiti parçalayarak etkisiz hâle getirmeye yardımcı olur."
      },
      {
        "text": "Hidrojen peroksit hücreler için zararlı olabilir."
      },
      {
        "text": "Katalaz bu molekülü su ve oksijene dönüştürür."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-catalase-reaction",
    "order": 82,
    "title": "Katalazın Kimyasal Tepkimesi",
    "subtitle": "Katalaz Tepkimesi",
    "learningObjective": "Katalaz reaksiyonunu denklemle ifade etmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "İki H₂O₂ molekülü. → Enzim yardımıyla atomlar yeniden düzenlenir. → İki H₂O ve bir O₂ molekülü.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Katalazın Kimyasal Tepkimesi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Atomların yeni moleküllere dönüşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Enzim yardımıyla atomlar yeniden düzenlenir."
      }
    ],
    "onScreenTexts": [
      "2 H₂O₂ → 2 H₂O + O₂"
    ],
    "narrationScript": "Katalazın gerçekleştirdiği tepkimede iki hidrojen peroksit molekülü parçalanır. Sonuçta iki su molekülü ve bir oksijen molekülü oluşur. Bu reaksiyon şu denklemle gösterilir.",
    "narrationSegments": [
      {
        "text": "Katalazın gerçekleştirdiği tepkimede iki hidrojen peroksit molekülü parçalanır."
      },
      {
        "text": "Sonuçta iki su molekülü ve bir oksijen molekülü oluşur."
      },
      {
        "text": "Bu reaksiyon şu denklemle gösterilir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-catalase-temperature-experiment",
    "order": 83,
    "title": "Sıcaklık Deneyi",
    "subtitle": "Katalaz ve Sıcaklık Deneyi",
    "learningObjective": "Sıcaklığın katalaz aktivitesine etkisini anlamak.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 22,
    "transition": "crossfade",
    "visualDescription": "Üç deney tüpü. → Tüpler farklı sıcaklıklara ayarlanır. → Gaz çıkışları karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sıcaklık Deneyi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Sıcaklık ayarı, reaksiyon ve kabarcık hareketleri.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Tüpler farklı sıcaklıklara ayarlanır."
      }
    ],
    "onScreenTexts": [
      "Sıcaklık",
      "Katalaz aktivitesi",
      "Oksijen çıkışı"
    ],
    "narrationScript": "Şimdi katalazın sıcaklıktan nasıl etkilendiğini inceleyelim. Aynı miktarda enzim ve hidrojen peroksit içeren deney düzeneklerini farklı sıcaklıklarda karşılaştırıyoruz. Uygun sıcaklıkta oksijen çıkışı gerçekleşirken çok yüksek sıcaklıkta enzim denatüre olabilir ve gaz çıkışı azalır.",
    "narrationSegments": [
      {
        "text": "Şimdi katalazın sıcaklıktan nasıl etkilendiğini inceleyelim."
      },
      {
        "text": "Aynı miktarda enzim ve hidrojen peroksit içeren deney düzeneklerini farklı sıcaklıklarda karşılaştırıyoruz."
      },
      {
        "text": "Uygun sıcaklıkta oksijen çıkışı gerçekleşirken çok yüksek sıcaklıkta enzim denatüre olabilir ve gaz çıkışı azalır."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-yeast-temperature",
    "order": 84,
    "title": "Maya ve Sıcaklık",
    "subtitle": "Maya Enzimlerinde Optimum Sıcaklık",
    "learningObjective": "Maya enzimlerinin sıcaklığa bağlı çalışmasını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Maya hücreleri ve sıcaklık göstergesi. → Sıcaklık 30–35 derece aralığına getirilir. → Mayalanma hareketi görünür; aşırı sıcaklıkta faaliyet durur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Maya ve Sıcaklık",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Gaz oluşumu ve sıcaklık göstergesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sıcaklık 30–35 derece aralığına getirilir."
      }
    ],
    "onScreenTexts": [
      "30–35 °C",
      "Optimum çalışma"
    ],
    "narrationScript": "Mayalanma sırasında sıcaklığın yaklaşık otuz ile otuz beş derece arasında tutulması maya enzimlerinin uygun çalışmasına yardımcı olur. Çok yüksek sıcaklıklar enzimlerin yapısını bozarak biyolojik faaliyeti durdurabilir.",
    "narrationSegments": [
      {
        "text": "Mayalanma sırasında sıcaklığın yaklaşık otuz ile otuz beş derece arasında tutulması maya enzimlerinin uygun çalışmasına yardımcı olur."
      },
      {
        "text": "Çok yüksek sıcaklıklar enzimlerin yapısını bozarak biyolojik faaliyeti durdurabilir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "enzyme-summary",
    "order": 85,
    "title": "Enzimleri Hatırlayalım",
    "subtitle": "Enzimler Genel Özet",
    "learningObjective": "Enzim mekanizmasını ve etkileyen faktörleri özetlemek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-ozeti",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Enzim ve substrat. → Bağlanma, reaksiyon ve ürün oluşumu gösterilir. → Sıcaklık, pH ve su etkileri kısa sırayla vurgulanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Enzimleri Hatırlayalım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküler reaksiyon ve grafik göstergeleri.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Bağlanma, reaksiyon ve ürün oluşumu gösterilir."
      }
    ],
    "onScreenTexts": [
      "Enzim aktivitesi",
      "Sıcaklık",
      "pH",
      "Su",
      "Yüzey alanı"
    ],
    "narrationScript": "Enzimler aktivasyon enerjisini düşürür ve reaksiyonları hızlandırır. Substratları aktif bölgeye bağlanır. Enzimlerin çalışması sıcaklık, pH, su miktarı ve yüzey alanı gibi koşullardan etkilenir.",
    "narrationSegments": [
      {
        "text": "Enzimler aktivasyon enerjisini düşürür ve reaksiyonları hızlandırır."
      },
      {
        "text": "Substratları aktif bölgeye bağlanır."
      },
      {
        "text": "Enzimlerin çalışması sıcaklık, pH, su miktarı ve yüzey alanı gibi koşullardan etkilenir."
      }
    ],
    "accentColor": "#0284C7",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · ENZİMLER"
  },
  {
    "id": "nucleic-intro",
    "order": 86,
    "title": "Nükleik Asitler",
    "subtitle": "Nükleik Asitler",
    "learningObjective": "Nükleik asitlerin görevini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Hücre çekirdeği. → DNA ve RNA molekülleri belirir. → İki molekül ayrı yapılar olarak görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Nükleik Asitler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Çekirdekten moleküllere yakınlaşma.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "DNA ve RNA molekülleri belirir."
      }
    ],
    "onScreenTexts": [
      "DNA",
      "RNA"
    ],
    "narrationScript": "Nükleik asitler hücrede genetik bilginin depolanmasını ve aktarılmasını sağlar. DNA ve RNA olmak üzere iki temel çeşidi bulunur. Bu moleküller hücresel faaliyetlerin yönetilmesinde önemli rol oynar.",
    "narrationSegments": [
      {
        "text": "Nükleik asitler hücrede genetik bilginin depolanmasını ve aktarılmasını sağlar."
      },
      {
        "text": "DNA ve RNA olmak üzere iki temel çeşidi bulunur."
      },
      {
        "text": "Bu moleküller hücresel faaliyetlerin yönetilmesinde önemli rol oynar."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-nucleotide",
    "order": 87,
    "title": "Nükleotit",
    "subtitle": "Nükleotit",
    "learningObjective": "Nükleotidin üç bileşenini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Fosfat, pentoz ve azotlu baz ayrı. → Üç bileşen birleşir. → Tam nükleotit modeli.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Nükleotit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Üç yapının bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Üç bileşen birleşir."
      }
    ],
    "onScreenTexts": [
      "Fosfat + Şeker + Baz"
    ],
    "narrationScript": "Nükleik asitlerin yapı birimi nükleotittir. Her nükleotit bir fosfat grubu, beş karbonlu bir şeker ve azotlu organik bir bazdan oluşur. Bu üç bileşen bir araya gelerek nükleotidi meydana getirir.",
    "narrationSegments": [
      {
        "text": "Nükleik asitlerin yapı birimi nükleotittir."
      },
      {
        "text": "Her nükleotit bir fosfat grubu, beş karbonlu bir şeker ve azotlu organik bir bazdan oluşur."
      },
      {
        "text": "Bu üç bileşen bir araya gelerek nükleotidi meydana getirir."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-bases",
    "order": 88,
    "title": "Azotlu Bazlar",
    "subtitle": "Azotlu Organik Bazlar",
    "learningObjective": "Pürin ve pirimidin bazlarını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Beş azotlu baz modeli. → Adenin ve guanin çift halkalı, diğerleri tek halkalı olarak ayrılır. → Pürin ve pirimidin grupları.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Azotlu Bazlar",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin halka yapılarına yakınlaşma.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Adenin ve guanin çift halkalı, diğerleri tek halkalı olarak ayrılır."
      }
    ],
    "onScreenTexts": [
      "Pürin: A, G",
      "Pirimidin: C, T, U"
    ],
    "narrationScript": "Azotlu bazlar halka sayılarına göre iki gruba ayrılır. Adenin ve guanin çift halkalı pürin bazlarıdır. Sitozin, timin ve urasil ise tek halkalı pirimidin bazlarıdır.",
    "narrationSegments": [
      {
        "text": "Azotlu bazlar halka sayılarına göre iki gruba ayrılır."
      },
      {
        "text": "Adenin ve guanin çift halkalı pürin bazlarıdır."
      },
      {
        "text": "Sitozin, timin ve urasil ise tek halkalı pirimidin bazlarıdır."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-dna",
    "order": 89,
    "title": "DNA",
    "subtitle": "DNA'nın Yapısı",
    "learningObjective": "DNA'nın temel yapısını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "İki ayrı nükleotit zinciri. → Bazlar karşılıklı eşleşir ve çift sarmal oluşur. → DNA çift sarmalı.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "DNA",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Zincirlerin birbirine yaklaşması ve sarmal biçimde dönmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Bazlar karşılıklı eşleşir ve çift sarmal oluşur."
      }
    ],
    "onScreenTexts": [
      "DNA",
      "Çift sarmal",
      "A, T, G, C"
    ],
    "narrationScript": "DNA çift iplikli sarmal bir moleküldür. Yapısında deoksiriboz şekeri, fosfat grubu ve adenin, timin, guanin, sitozin bazları bulunur. DNA hücrenin genetik bilgisini depolar.",
    "narrationSegments": [
      {
        "text": "DNA çift iplikli sarmal bir moleküldür."
      },
      {
        "text": "Yapısında deoksiriboz şekeri, fosfat grubu ve adenin, timin, guanin, sitozin bazları bulunur."
      },
      {
        "text": "DNA hücrenin genetik bilgisini depolar."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-dna-pairing",
    "order": 90,
    "title": "DNA'da Baz Eşleşmesi",
    "subtitle": "DNA Baz Eşleşmesi",
    "learningObjective": "DNA'daki tamamlayıcı baz eşleşmesini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Ayrı A, T, G ve C bazları. → A-T ve G-C eşleşmeleri oluşturulur. → İki ve üç hidrojen bağı gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "DNA'da Baz Eşleşmesi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Bazların karşılıklı yaklaşması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "A-T ve G-C eşleşmeleri oluşturulur."
      }
    ],
    "onScreenTexts": [
      "A = T",
      "2 bağ",
      "G ≡ C",
      "3 bağ"
    ],
    "narrationScript": "DNA'da adenin timinle eşleşir ve aralarında iki hidrojen bağı bulunur. Guanin ise sitozinle eşleşir ve aralarında üç hidrojen bağı kurulur. Bu eşleşme DNA'nın iki ipliğinin tamamlayıcılığını sağlar.",
    "narrationSegments": [
      {
        "text": "DNA'da adenin timinle eşleşir ve aralarında iki hidrojen bağı bulunur."
      },
      {
        "text": "Guanin ise sitozinle eşleşir ve aralarında üç hidrojen bağı kurulur."
      },
      {
        "text": "Bu eşleşme DNA'nın iki ipliğinin tamamlayıcılığını sağlar."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-dna-ratio",
    "order": 91,
    "title": "DNA'da Baz Dengesi",
    "subtitle": "DNA'da Baz Oranları",
    "learningObjective": "DNA'da pürin ve pirimidin eşitliğini anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Baz çiftleri. → Bazlar sayılır ve gruplandırılır. → İki toplamın eşit olduğu grafik.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "DNA'da Baz Dengesi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Bazların sayılarak iki gruba ayrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Bazlar sayılır ve gruplandırılır."
      }
    ],
    "onScreenTexts": [
      "A + G = C + T"
    ],
    "narrationScript": "DNA'da her adenin bir timinle, her guanin bir sitozinle eşleşir. Bu nedenle toplam adenin ve guanin miktarı, toplam timin ve sitozin miktarına eşittir. Bu ilişki A artı G eşittir C artı T şeklinde ifade edilir.",
    "narrationSegments": [
      {
        "text": "DNA'da her adenin bir timinle, her guanin bir sitozinle eşleşir."
      },
      {
        "text": "Bu nedenle toplam adenin ve guanin miktarı, toplam timin ve sitozin miktarına eşittir."
      },
      {
        "text": "Bu ilişki A artı G eşittir C artı T şeklinde ifade edilir."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-rna",
    "order": 92,
    "title": "RNA",
    "subtitle": "RNA'nın Yapısı",
    "learningObjective": "RNA'nın temel özelliklerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "DNA çift sarmalı. → Tek iplikli RNA modeli oluşur. → RNA modeli ve riboz şekeri vurgulanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "RNA",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Tek zincirin uzaması ve kıvrılması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Tek iplikli RNA modeli oluşur."
      }
    ],
    "onScreenTexts": [
      "RNA",
      "Tek iplik",
      "A, U, G, C"
    ],
    "narrationScript": "RNA genellikle tek iplikli bir nükleik asittir. Yapısında riboz şekeri ve adenin, urasil, guanin, sitozin bazları bulunur. Protein sentezinde görev alarak genetik bilginin kullanılmasına yardımcı olur.",
    "narrationSegments": [
      {
        "text": "RNA genellikle tek iplikli bir nükleik asittir."
      },
      {
        "text": "Yapısında riboz şekeri ve adenin, urasil, guanin, sitozin bazları bulunur."
      },
      {
        "text": "Protein sentezinde görev alarak genetik bilginin kullanılmasına yardımcı olur."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "nucleic-dna-rna-compare",
    "order": 93,
    "title": "DNA ve RNA",
    "subtitle": "DNA ve RNA Karşılaştırması",
    "learningObjective": "DNA ve RNA arasındaki temel farkları öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "DNA ve RNA ayrı modeller. → Şeker, iplik ve baz özellikleri sırayla vurgulanır. → İki molekül karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "DNA ve RNA",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin yan yana dönmesi ve özelliklerinin vurgulanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Şeker, iplik ve baz özellikleri sırayla vurgulanır."
      }
    ],
    "onScreenTexts": [
      "DNA: Deoksiriboz / T",
      "RNA: Riboz / U"
    ],
    "narrationScript": "DNA çift iplikli yapıdadır ve deoksiriboz şekeri taşır. RNA ise genellikle tek ipliklidir ve riboz içerir. DNA'da timin bulunurken RNA'da onun yerine urasil yer alır.",
    "narrationSegments": [
      {
        "text": "DNA çift iplikli yapıdadır ve deoksiriboz şekeri taşır."
      },
      {
        "text": "RNA ise genellikle tek ipliklidir ve riboz içerir."
      },
      {
        "text": "DNA'da timin bulunurken RNA'da onun yerine urasil yer alır."
      }
    ],
    "accentColor": "#2563EB",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · NÜKLEİK ASİTLER"
  },
  {
    "id": "vitamin-intro",
    "order": 94,
    "title": "Vitaminler",
    "subtitle": "Vitaminlerin Genel Özellikleri",
    "learningObjective": "Vitaminlerin düzenleyici ve enerji vermeyen moleküller olduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Vitamin molekülleri. → Moleküller enzimlerin yanına yaklaşır. → Enzim aktivitesine yardımcı olan vitamin gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Vitaminler",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Vitaminin enzim kompleksine bağlanması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Moleküller enzimlerin yanına yaklaşır."
      }
    ],
    "onScreenTexts": [
      "Vitamin",
      "Düzenleyici",
      "Enerji vermez"
    ],
    "narrationScript": "Vitaminler hücrelerde düzenleyici görev yapan organik moleküllerdir. Enerji vermezler ve hücresel yapıya doğrudan temel yapı taşı olarak katılmazlar. Bazı vitaminler enzimlerin çalışmasına koenzim olarak yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Vitaminler hücrelerde düzenleyici görev yapan organik moleküllerdir."
      },
      {
        "text": "Enerji vermezler ve hücresel yapıya doğrudan temel yapı taşı olarak katılmazlar."
      },
      {
        "text": "Bazı vitaminler enzimlerin çalışmasına koenzim olarak yardımcı olur."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "vitamin-solubility",
    "order": 95,
    "title": "Vitaminlerin Çözünürlüğü",
    "subtitle": "Yağda ve Suda Çözünen Vitaminler",
    "learningObjective": "Vitamin gruplarını çözünürlüklerine göre ayırmak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "A, D, E, K, B ve C vitamin sembolleri. → Yağ ve su ortamları belirir; vitaminler gruplarına göre yerleşir. → İki ayrı çözünürlük grubu.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Vitaminlerin Çözünürlüğü",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Vitaminlerin uygun ortamlarına hareket etmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Yağ ve su ortamları belirir; vitaminler gruplarına göre yerleşir."
      }
    ],
    "onScreenTexts": [
      "Yağda: A, D, E, K",
      "Suda: B, C"
    ],
    "narrationScript": "Vitaminler çözünürlüklerine göre iki grupta incelenir. A, D, E ve K vitaminleri yağda çözünür ve vücutta depolanabilir. B grubu ve C vitamini ise suda çözünür; fazlası idrarla dışarı atılır.",
    "narrationSegments": [
      {
        "text": "Vitaminler çözünürlüklerine göre iki grupta incelenir."
      },
      {
        "text": "A, D, E ve K vitaminleri yağda çözünür ve vücutta depolanabilir."
      },
      {
        "text": "B grubu ve C vitamini ise suda çözünür; fazlası idrarla dışarı atılır."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "vitamin-a",
    "order": 96,
    "title": "A Vitamini",
    "subtitle": "A Vitamini",
    "learningObjective": "A vitamininin görme fonksiyonundaki görevini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "İnsan gözünün bilimsel modeli. → Retina ve görme süreci yakınlaştırılır. → A vitamini ve gece görüşü ilişkisi gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "A Vitamini",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Işık algılama simülasyonu.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Retina ve görme süreci yakınlaştırılır."
      }
    ],
    "onScreenTexts": [
      "A vitamini",
      "Görme"
    ],
    "narrationScript": "A vitamini görme fonksiyonlarında önemli rol oynar. Eksikliğinde özellikle düşük ışık koşullarında görme güçlüğü ve gece körlüğü ortaya çıkabilir.",
    "narrationSegments": [
      {
        "text": "A vitamini görme fonksiyonlarında önemli rol oynar."
      },
      {
        "text": "Eksikliğinde özellikle düşük ışık koşullarında görme güçlüğü ve gece körlüğü ortaya çıkabilir."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "vitamin-d",
    "order": 97,
    "title": "D Vitamini",
    "subtitle": "D Vitamini",
    "learningObjective": "D vitamininin kemik gelişimindeki rolünü öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Deri modeli ve güneş ışığı. → Işık deriye ulaşır, D vitamini sentezlenir. → Kalsiyum emilimi ve kemik yapısı gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "D Vitamini",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Işınların deriye ulaşması ve moleküler dönüşüm.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Işık deriye ulaşır, D vitamini sentezlenir."
      }
    ],
    "onScreenTexts": [
      "D vitamini",
      "Kalsiyum emilimi"
    ],
    "narrationScript": "D vitamini kemik gelişimi için gerekli kalsiyum emilimine yardımcı olur. Deride güneş ışığının etkisiyle öncül maddelerden sentezlenebilir. Ayrıca steroit yapılı bir vitamindir.",
    "narrationSegments": [
      {
        "text": "D vitamini kemik gelişimi için gerekli kalsiyum emilimine yardımcı olur."
      },
      {
        "text": "Deride güneş ışığının etkisiyle öncül maddelerden sentezlenebilir."
      },
      {
        "text": "Ayrıca steroit yapılı bir vitamindir."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "vitamin-e-k",
    "order": 98,
    "title": "E ve K Vitaminleri",
    "subtitle": "E ve K Vitaminleri",
    "learningObjective": "E ve K vitaminlerinin görevlerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Hücre zarı. → E vitamini zar çevresinde antioksidan koruma oluşturur. → K vitamini ile pıhtılaşma mekanizmasına geçilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "E ve K Vitaminleri",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "E vitamininin zar çevresinde konumlanması ve K vitamininin pıhtılaşma sürecinde gösterilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "E vitamini zar çevresinde antioksidan koruma oluşturur."
      }
    ],
    "onScreenTexts": [
      "E: Antioksidan",
      "K: Pıhtılaşma"
    ],
    "narrationScript": "E vitamini hücresel zarları koruyan antioksidan özellik gösterir. K vitamini ise kanın pıhtılaşmasında görev alır. İkisi de yağda çözünen vitaminler arasında yer alır.",
    "narrationSegments": [
      {
        "text": "E vitamini hücresel zarları koruyan antioksidan özellik gösterir."
      },
      {
        "text": "K vitamini ise kanın pıhtılaşmasında görev alır."
      },
      {
        "text": "İkisi de yağda çözünen vitaminler arasında yer alır."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "vitamin-b-c",
    "order": 99,
    "title": "B ve C Vitaminleri",
    "subtitle": "B ve C Vitaminleri",
    "learningObjective": "Suda çözünen vitaminlerin görevlerini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "B ve C vitaminleri. → B vitaminleri metabolik reaksiyonlarda, C vitamini bağ dokusu ve antioksidan süreçte gösterilir. → İki vitaminin görevleri ayrı ayrı vurgulanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "B ve C Vitaminleri",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin ilgili hücresel süreçlere hareketi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "B vitaminleri metabolik reaksiyonlarda, C vitamini bağ dokusu ve antioksidan süreçte gösterilir."
      }
    ],
    "onScreenTexts": [
      "B: Koenzim",
      "C: Bağışıklık / Kolajen"
    ],
    "narrationScript": "B grubu vitaminler hücresel enerji metabolizmasında koenzim olarak görev yapar. C vitamini ise bağışıklık sistemini destekler, kolajen sentezinde görev alır ve antioksidan özellik gösterir. Bu vitaminler suda çözünür.",
    "narrationSegments": [
      {
        "text": "B grubu vitaminler hücresel enerji metabolizmasında koenzim olarak görev yapar."
      },
      {
        "text": "C vitamini ise bağışıklık sistemini destekler, kolajen sentezinde görev alır ve antioksidan özellik gösterir."
      },
      {
        "text": "Bu vitaminler suda çözünür."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "vitamin-storage",
    "order": 100,
    "title": "Vitaminlerde Depolanma",
    "subtitle": "Vitaminler ve Depolanma",
    "learningObjective": "Yağda ve suda çözünen vitaminlerin depolanma farkını anlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "karsilastirma",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Yağ dokusu ve kan dolaşımı. → A, D, E ve K vitaminleri depolanır; B ve C vitaminlerinin fazlası atılım yoluna yönelir. → İki grubun depolanma farkı gösterilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Vitaminlerde Depolanma",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Vitaminlerin iki ayrı biyolojik yola hareketi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "A, D, E ve K vitaminleri depolanır; B ve C vitaminlerinin fazlası atılım yoluna yönelir."
      }
    ],
    "onScreenTexts": [
      "ADEK: Depolanır",
      "B, C: Fazlası atılır"
    ],
    "narrationScript": "Yağda çözünen vitaminlerin fazlası vücutta depolanabilir. Bu nedenle kontrolsüz takviye kullanımı birikmeye ve toksik etkilere neden olabilir. Suda çözünen B ve C vitaminlerinin fazlası ise çoğunlukla idrarla atılır.",
    "narrationSegments": [
      {
        "text": "Yağda çözünen vitaminlerin fazlası vücutta depolanabilir."
      },
      {
        "text": "Bu nedenle kontrolsüz takviye kullanımı birikmeye ve toksik etkilere neden olabilir."
      },
      {
        "text": "Suda çözünen B ve C vitaminlerinin fazlası ise çoğunlukla idrarla atılır."
      }
    ],
    "accentColor": "#16A34A",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · VİTAMİNLER"
  },
  {
    "id": "food-analysis-intro",
    "order": 101,
    "title": "Besinleri Nasıl Tanırız?",
    "subtitle": "Besinlerde Organik Molekül Analizi",
    "learningObjective": "Besin analizinde ayıraç kullanımını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "İçeriği bilinmeyen besin özütü bulunan deney tüpü. → Ayıraç damlatılır. → Renk değişimi oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Besinleri Nasıl Tanırız?",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Damlalığın hareketi, sıvının karışması ve renk değişimi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Ayıraç damlatılır."
      }
    ],
    "onScreenTexts": [
      "Besin",
      "Ayıraç",
      "Renk değişimi"
    ],
    "narrationScript": "Bir besinin içinde hangi organik moleküllerin bulunduğunu yalnızca görünüşüne bakarak anlayamayız. Bunun için özel kimyasal ayıraçlardan yararlanırız. Bu maddeler belirli moleküllerle etkileşerek renk değişimi oluşturur.",
    "narrationSegments": [
      {
        "text": "Bir besinin içinde hangi organik moleküllerin bulunduğunu yalnızca görünüşüne bakarak anlayamayız."
      },
      {
        "text": "Bunun için özel kimyasal ayıraçlardan yararlanırız."
      },
      {
        "text": "Bu maddeler belirli moleküllerle etkileşerek renk değişimi oluşturur."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-lugol-starch",
    "order": 102,
    "title": "Lugol ve Nişasta",
    "subtitle": "Lugol ile Nişasta Analizi",
    "learningObjective": "Lugol çözeltisinin nişasta varlığını göstermesini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Besin özütü bulunan deney tüpü. → Lugol damlatılır ve karışım mavi-mor renge dönüşür. → Pozitif nişasta sonucu.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Lugol ve Nişasta",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Damlaların sıvıya karışması ve renk değişimi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Lugol damlatılır ve karışım mavi-mor renge dönüşür."
      }
    ],
    "onScreenTexts": [
      "Lugol",
      "Nişasta: Mavi-mor"
    ],
    "narrationScript": "Lugol çözeltisi nişasta bulunan örneğe damlatıldığında mavi-mor renk oluşur. Bu renk değişimi, incelenen besinde nişasta bulunduğuna işaret eder.",
    "narrationSegments": [
      {
        "text": "Lugol çözeltisi nişasta bulunan örneğe damlatıldığında mavi-mor renk oluşur."
      },
      {
        "text": "Bu renk değişimi, incelenen besinde nişasta bulunduğuna işaret eder."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-lugol-glycogen",
    "order": 103,
    "title": "Glikojen ve Lugol",
    "subtitle": "Lugol ile Glikojen Analizi",
    "learningObjective": "Lugolün glikojenle oluşturduğu farklı renk değişimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "karsilastirma",
    "durationSec": 16,
    "transition": "crossfade",
    "visualDescription": "Glikojen içeren deney tüpü. → Lugol eklenir. → Kahverengi-kırmızı renk oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Glikojen ve Lugol",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Sıvının renk değiştirmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Lugol eklenir."
      }
    ],
    "onScreenTexts": [
      "Glikojen",
      "Kahverengi-kırmızı"
    ],
    "narrationScript": "Lugol çözeltisi glikojenle etkileştiğinde nişastadan farklı olarak kahverengi-kırmızı renk oluşturur. Bu nedenle oluşan renk tonu, hangi polisakkaritin bulunduğunu ayırt etmemize yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Lugol çözeltisi glikojenle etkileştiğinde nişastadan farklı olarak kahverengi-kırmızı renk oluşturur."
      },
      {
        "text": "Bu nedenle oluşan renk tonu, hangi polisakkaritin bulunduğunu ayırt etmemize yardımcı olur."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-cellulose-test",
    "order": 104,
    "title": "Selüloz Ayıracı",
    "subtitle": "Selüloz Analizi",
    "learningObjective": "Selülozun iyotlu çinko klorürle belirlenmesini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Selüloz içeren örnek. → İyotlu çinko klorür damlatılır. → Açık mavi-yeşil renk.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Selüloz Ayıracı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Reaktifin damlatılması ve renk dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "İyotlu çinko klorür damlatılır."
      }
    ],
    "onScreenTexts": [
      "Selüloz",
      "Açık mavi-yeşil"
    ],
    "narrationScript": "Selülozun belirlenmesinde iyotlu çinko klorür kullanılabilir. Selüloz içeren örnekte açık mavi veya yeşil renk oluşur. Bu reaksiyon selülozun tanınmasına yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Selülozun belirlenmesinde iyotlu çinko klorür kullanılabilir."
      },
      {
        "text": "Selüloz içeren örnekte açık mavi veya yeşil renk oluşur."
      },
      {
        "text": "Bu reaksiyon selülozun tanınmasına yardımcı olur."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-benedict-glucose",
    "order": 105,
    "title": "Benedict Testi",
    "subtitle": "Benedict ile Glikoz Analizi",
    "learningObjective": "Benedict çözeltisiyle indirgen şeker analizini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Benedict içeren deney tüpü. → Besin özütü eklenir ve tüp kontrollü biçimde ısıtılır. → Kiremit kırmızısı çökelti görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Benedict Testi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Isıtma, sıvı hareketi ve renk dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Besin özütü eklenir ve tüp kontrollü biçimde ısıtılır."
      }
    ],
    "onScreenTexts": [
      "Benedict",
      "Isıtma",
      "Kiremit kırmızısı"
    ],
    "narrationScript": "Benedict çözeltisi glikoz ve fruktoz gibi indirgen şekerlerin belirlenmesinde kullanılır. Deney tüpü ısıtıldığında pozitif sonuçta kiremit kırmızısı renk oluşabilir.",
    "narrationSegments": [
      {
        "text": "Benedict çözeltisi glikoz ve fruktoz gibi indirgen şekerlerin belirlenmesinde kullanılır."
      },
      {
        "text": "Deney tüpü ısıtıldığında pozitif sonuçta kiremit kırmızısı renk oluşabilir."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-fehling",
    "order": 106,
    "title": "Fehling Çözeltisi",
    "subtitle": "Fehling Testi",
    "learningObjective": "Fehling çözeltisinin şeker analizindeki kullanımını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Fehling çözeltisi bulunan tüp. → Besin özütü eklenir ve ısıtılır. → Kiremit kırmızısı sonuç.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Fehling Çözeltisi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Karışma ve çökelti oluşumu.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Besin özütü eklenir ve ısıtılır."
      }
    ],
    "onScreenTexts": [
      "Fehling",
      "Kiremit kırmızısı"
    ],
    "narrationScript": "Fehling çözeltisi de glikoz ve fruktoz gibi indirgen şekerlerin belirlenmesinde kullanılabilir. Uygun deney koşullarında ısıtma sonucunda kiremit kırmızısı renk ve çökelti oluşur.",
    "narrationSegments": [
      {
        "text": "Fehling çözeltisi de glikoz ve fruktoz gibi indirgen şekerlerin belirlenmesinde kullanılabilir."
      },
      {
        "text": "Uygun deney koşullarında ısıtma sonucunda kiremit kırmızısı renk ve çökelti oluşur."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-barfoed",
    "order": 107,
    "title": "Barfoed Reaktifi",
    "subtitle": "Barfoed Testi",
    "learningObjective": "Monosakkaritlerin Barfoed reaktifiyle analizini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 12,
    "transition": "crossfade",
    "visualDescription": "Monosakkarit özütü. → Barfoed reaktifi eklenir. → Kırmızı sonuç.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Barfoed Reaktifi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Sıvı karışımı ve renk dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Barfoed reaktifi eklenir."
      }
    ],
    "onScreenTexts": [
      "Barfoed",
      "Monosakkarit: Kırmızı"
    ],
    "narrationScript": "Barfoed reaktifi monosakkaritlerin belirlenmesinde kullanılabilir. Uygun deney koşullarında monosakkarit içeren örnekte kırmızı renkli sonuç oluşur.",
    "narrationSegments": [
      {
        "text": "Barfoed reaktifi monosakkaritlerin belirlenmesinde kullanılabilir."
      },
      {
        "text": "Uygun deney koşullarında monosakkarit içeren örnekte kırmızı renkli sonuç oluşur."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-biuret",
    "order": 108,
    "title": "Biüret ve Protein",
    "subtitle": "Biüret Testi",
    "learningObjective": "Biüret testinin protein analizindeki görevini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Protein özütü. → Biüret damlatılır. → Mor renk.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Biüret ve Protein",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Damlanın karışması ve renk değişimi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Biüret damlatılır."
      }
    ],
    "onScreenTexts": [
      "Biüret",
      "Protein: Mor"
    ],
    "narrationScript": "Biüret reaktifi proteinlerdeki peptit bağlarının varlığını belirlemek için kullanılır. Protein içeren örnekte mor renk oluşur. Böylece besin örneğinde protein bulunduğu anlaşılabilir.",
    "narrationSegments": [
      {
        "text": "Biüret reaktifi proteinlerdeki peptit bağlarının varlığını belirlemek için kullanılır."
      },
      {
        "text": "Protein içeren örnekte mor renk oluşur."
      },
      {
        "text": "Böylece besin örneğinde protein bulunduğu anlaşılabilir."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-nitric-acid",
    "order": 109,
    "title": "Nitrik Asit",
    "subtitle": "Nitrik Asit Testi",
    "learningObjective": "Nitrik asidin proteinlerle oluşturduğu renk değişimini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Protein örneği. → Nitrik asit eklenir. → Sarı renk oluşur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Nitrik Asit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Sıvı karışımı ve sarı renk dönüşümü.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Nitrik asit eklenir."
      }
    ],
    "onScreenTexts": [
      "Nitrik asit",
      "Sarı"
    ],
    "narrationScript": "Nitrik asit bazı proteinlerle etkileştiğinde sarı renk oluşturabilir. Bu renk değişimi proteinlerin yapısında bulunan belirli amino asit kalıntılarıyla ilişkilidir.",
    "narrationSegments": [
      {
        "text": "Nitrik asit bazı proteinlerle etkileştiğinde sarı renk oluşturabilir."
      },
      {
        "text": "Bu renk değişimi proteinlerin yapısında bulunan belirli amino asit kalıntılarıyla ilişkilidir."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-ninhydrin",
    "order": 110,
    "title": "Ninhidrin",
    "subtitle": "Ninhidrin Testi",
    "learningObjective": "Serbest amino asitlerin ninhidrinle belirlenmesini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Amino asit içeren örnek. → Ninhidrin eklenir. → Mor renk oluşumu.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Ninhidrin",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Reaktifin örneğe karışması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Ninhidrin eklenir."
      }
    ],
    "onScreenTexts": [
      "Ninhidrin",
      "Amino asit: Mor"
    ],
    "narrationScript": "Ninhidrin reaktifi serbest amino asitlerin belirlenmesinde kullanılır. Amino asitlerin çoğunda mor renk oluşabilir. Bazı amino asitlerde ise farklı renk sonuçları görülebilir.",
    "narrationSegments": [
      {
        "text": "Ninhidrin reaktifi serbest amino asitlerin belirlenmesinde kullanılır."
      },
      {
        "text": "Amino asitlerin çoğunda mor renk oluşabilir."
      },
      {
        "text": "Bazı amino asitlerde ise farklı renk sonuçları görülebilir."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-protein-indicators",
    "order": 111,
    "title": "Protein Analizinde Diğer Ayıraçlar",
    "subtitle": "Diğer Protein Ayıraçları",
    "learningObjective": "Protein analizinde farklı indikatörlerin bulunduğunu öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Protein örneği. → Boya eklenir. → Mavi renk oluşumu.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Protein Analizinde Diğer Ayıraçlar",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Boyanın proteinlere bağlanması ve renk değişimi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Boya eklenir."
      }
    ],
    "onScreenTexts": [
      "Coomassie G-250",
      "Mavi"
    ],
    "narrationScript": "Protein analizinde Coomassie mavisi G-250 gibi boyalar da kullanılabilir. Proteinlerle etkileşerek mavi renk oluşturabilir. Farklı analiz yöntemleri, protein varlığını farklı kimyasal tepkimeler üzerinden belirler.",
    "narrationSegments": [
      {
        "text": "Protein analizinde Coomassie mavisi G-250 gibi boyalar da kullanılabilir."
      },
      {
        "text": "Proteinlerle etkileşerek mavi renk oluşturabilir."
      },
      {
        "text": "Farklı analiz yöntemleri, protein varlığını farklı kimyasal tepkimeler üzerinden belirler."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-sudan",
    "order": 112,
    "title": "Sudan III ve Sudan IV",
    "subtitle": "Lipitlerin Sudan Testi",
    "learningObjective": "Sudan boyalarının lipit analizindeki görevini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 15,
    "transition": "crossfade",
    "visualDescription": "Yağ içeren besin özütü. → Sudan boyası damlatılır. → Yağ damlacıkları kırmızı-turuncu görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sudan III ve Sudan IV",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Boyanın yağ fazına geçmesi ve damlacıkların belirginleşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Sudan boyası damlatılır."
      }
    ],
    "onScreenTexts": [
      "Sudan III / IV",
      "Kırmızı-turuncu"
    ],
    "narrationScript": "Sudan III, Sudan IV ve Sudan kırmızısı yağlarla etkileşerek kırmızı veya turuncu renk oluşturabilir. Yağ damlacıkları bu boyalarla belirginleşir ve lipit varlığı gözlemlenebilir.",
    "narrationSegments": [
      {
        "text": "Sudan III, Sudan IV ve Sudan kırmızısı yağlarla etkileşerek kırmızı veya turuncu renk oluşturabilir."
      },
      {
        "text": "Yağ damlacıkları bu boyalarla belirginleşir ve lipit varlığı gözlemlenebilir."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-osmic-acid",
    "order": 113,
    "title": "Osmik Asit",
    "subtitle": "Osmik Asit",
    "learningObjective": "Doymamış yağ asitlerinin analizini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 14,
    "transition": "crossfade",
    "visualDescription": "Doymamış yağ içeren örnek. → Osmik asit eklenir. → Koyu renk oluşumu.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Osmik Asit",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Reaktifin örnekle etkileşmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Osmik asit eklenir."
      }
    ],
    "onScreenTexts": [
      "Osmik asit",
      "Siyah / Koyu kahverengi"
    ],
    "narrationScript": "Osmik asit, doymamış yağ asitleriyle etkileştiğinde siyah veya koyu kahverengi renk oluşturabilir. Bu renk değişimi doymamış yağların belirlenmesinde kullanılabilir.",
    "narrationSegments": [
      {
        "text": "Osmik asit, doymamış yağ asitleriyle etkileştiğinde siyah veya koyu kahverengi renk oluşturabilir."
      },
      {
        "text": "Bu renk değişimi doymamış yağların belirlenmesinde kullanılabilir."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-indicators-summary",
    "order": 114,
    "title": "Ayıraçların Özeti",
    "subtitle": "Ayıraçları Birlikte Tanıyalım",
    "learningObjective": "Temel ayıraçları ve pozitif sonuçlarını hatırlamak.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-ozeti",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Deney tüpleri sırayla açılır. → Her ayıraç seslendirmede belirtilirken kendi tüpü ve rengi görünür. → Ayıraçlar ve sonuçları düzenli biçimde karşılaştırılır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Ayıraçların Özeti",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Tüplerin sırayla öne gelmesi ve renk değişimleri.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Her ayıraç seslendirmede belirtilirken kendi tüpü ve rengi görünür."
      }
    ],
    "onScreenTexts": [
      "Lugol: Nişasta",
      "Benedict: Şeker",
      "Biüret: Protein",
      "Sudan: Lipit"
    ],
    "narrationScript": "Lugol nişastayı, Benedict ve Fehling indirgen şekerleri belirlemede kullanılır. Biüret protein varlığını, Sudan boyaları yağları gösterir. Her ayıraç, hedef molekülle etkileşerek kendine özgü bir sonuç oluşturur.",
    "narrationSegments": [
      {
        "text": "Lugol nişastayı, Benedict ve Fehling indirgen şekerleri belirlemede kullanılır."
      },
      {
        "text": "Biüret protein varlığını, Sudan boyaları yağları gösterir."
      },
      {
        "text": "Her ayıraç, hedef molekülle etkileşerek kendine özgü bir sonuç oluşturur."
      }
    ],
    "accentColor": "#0F766E",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · BESİN ANALİZİ VE AYIRAÇLAR"
  },
  {
    "id": "food-experiment-design",
    "order": 115,
    "title": "Deney Tasarlayalım",
    "subtitle": "Besin Analizi Deneyi Tasarlama",
    "learningObjective": "Besin analizi için deney tasarlama sürecini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "konu-anlatimi",
    "durationSec": 19,
    "transition": "crossfade",
    "visualDescription": "Besin örneği ve laboratuvar malzemeleri. → Deney tasarımı sıralı biçimde gerçekleşir. → Hazırlanmış deney düzeneği.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Deney Tasarlayalım",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Öğrenci araştırmacı elinin ayıraç seçmesi, tüp hazırlaması ve ölçüm yapması; yüz veya maskot kullanma.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Deney tasarımı sıralı biçimde gerçekleşir."
      }
    ],
    "onScreenTexts": [
      "Hedef",
      "Ayıraç",
      "Deney",
      "Gözlem"
    ],
    "narrationScript": "Bir besinin içeriğini araştırmak istiyorsak önce hangi molekülü aradığımıza karar veririz. Ardından uygun ayıracı seçer, besin örneğini hazırlar ve deney koşullarını belirleriz. Son olarak gözlemlediğimiz renk değişimini kaydederiz.",
    "narrationSegments": [
      {
        "text": "Bir besinin içeriğini araştırmak istiyorsak önce hangi molekülü aradığımıza karar veririz."
      },
      {
        "text": "Ardından uygun ayıracı seçer, besin örneğini hazırlar ve deney koşullarını belirleriz."
      },
      {
        "text": "Son olarak gözlemlediğimiz renk değişimini kaydederiz."
      }
    ],
    "accentColor": "#0369A1",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR"
  },
  {
    "id": "food-result-validation",
    "order": 116,
    "title": "Sonuçları Doğrulama",
    "subtitle": "Deney Sonuçlarını Doğrulama",
    "learningObjective": "Bilimsel sonuçların doğrulanmasını öğrenmek.",
    "curriculumOutcome": "BİY.9.1.7 — Besinlerde organik molekül varlığını belirleme",
    "phase": "dusunme-ve-degerlendirme",
    "durationSec": 20,
    "transition": "crossfade",
    "visualDescription": "Deney sonucu. → Kontrol örneği ve deney örneği karşılaştırılır. → Doğrulanmış sonuç kaydedilir.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Sonuçları Doğrulama",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Tüplerin karşılaştırılması ve sonuçların kontrol edilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Kontrol örneği ve deney örneği karşılaştırılır."
      }
    ],
    "onScreenTexts": [
      "Gözlem",
      "Kontrol",
      "Doğrulama"
    ],
    "narrationScript": "Bir deney sonucunu değerlendirirken yalnızca renk değişimine bakmak yeterli olmayabilir. Kullanılan ayıracın doğru seçildiğinden, deney koşullarının uygun olduğundan ve gözlemin güvenilir biçimde kaydedildiğinden emin olmalıyız.",
    "narrationSegments": [
      {
        "text": "Bir deney sonucunu değerlendirirken yalnızca renk değişimine bakmak yeterli olmayabilir.",
        "pauseAfterSec": 1.5
      },
      {
        "text": "Kullanılan ayıracın doğru seçildiğinden, deney koşullarının uygun olduğundan ve gözlemin güvenilir biçimde kaydedildiğinden emin olmalıyız."
      }
    ],
    "accentColor": "#0369A1",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR"
  },
  {
    "id": "enzyme-experiment-design",
    "order": 117,
    "title": "Enzim Deneyi",
    "subtitle": "Enzim Deneyi Tasarlama",
    "learningObjective": "pH ve sıcaklık etkisini inceleyen deney tasarlamak.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 18,
    "transition": "crossfade",
    "visualDescription": "Üç deney tüpü. → Tüplerde aynı enzim ve substrat miktarı hazırlanır. → Farklı sıcaklıklara ayarlanmış deney düzeneği.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Enzim Deneyi",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Pipetleme ve sıcaklık ayarı.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Tüplerde aynı enzim ve substrat miktarı hazırlanır."
      }
    ],
    "onScreenTexts": [
      "Kontrollü deney",
      "Değişken: Sıcaklık"
    ],
    "narrationScript": "Enzim aktivitesini incelemek için önce araştırma sorumuzu belirleriz. Örneğin sıcaklığın katalaz aktivitesine etkisini araştırabiliriz. Deney tüplerinde enzim ve substrat miktarını aynı tutup yalnızca sıcaklığı değiştirebiliriz.",
    "narrationSegments": [
      {
        "text": "Enzim aktivitesini incelemek için önce araştırma sorumuzu belirleriz."
      },
      {
        "text": "Örneğin sıcaklığın katalaz aktivitesine etkisini araştırabiliriz."
      },
      {
        "text": "Deney tüplerinde enzim ve substrat miktarını aynı tutup yalnızca sıcaklığı değiştirebiliriz."
      }
    ],
    "accentColor": "#0369A1",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR"
  },
  {
    "id": "enzyme-experiment-measurement",
    "order": 118,
    "title": "Aktiviteyi Ölçelim",
    "subtitle": "Enzim Aktivitesini Ölçme",
    "learningObjective": "Enzim aktivitesinin ölçümünü ve analizini öğrenmek.",
    "curriculumOutcome": "BİY.9.1.8 — Enzim aktivitesini etkileyen faktörleri deneyle inceleme",
    "phase": "konu-anlatimi",
    "durationSec": 17,
    "transition": "crossfade",
    "visualDescription": "Farklı deney tüpleri. → Kabarcıklar ve gaz hacimleri ölçülür. → Ölçüm grafiği oluşturulur.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Aktiviteyi Ölçelim",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Gaz kabarcıklarının yükselmesi, ölçüm göstergesinin ilerlemesi ve grafik çizilmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Kabarcıklar ve gaz hacimleri ölçülür."
      }
    ],
    "onScreenTexts": [
      "Oksijen",
      "Kabarcık hızı",
      "Aktivite"
    ],
    "narrationScript": "Katalaz aktivitesi, oluşan oksijen miktarı veya kabarcık çıkış hızı gibi ölçütlerle değerlendirilebilir. Deney sonuçlarını karşılaştırdığımızda hangi koşulda enzimin daha aktif çalıştığını belirleyebiliriz.",
    "narrationSegments": [
      {
        "text": "Katalaz aktivitesi, oluşan oksijen miktarı veya kabarcık çıkış hızı gibi ölçütlerle değerlendirilebilir."
      },
      {
        "text": "Deney sonuçlarını karşılaştırdığımızda hangi koşulda enzimin daha aktif çalıştığını belirleyebiliriz."
      }
    ],
    "accentColor": "#0369A1",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · DENEYSEL DÜŞÜNME VE KAZANIMLAR"
  },
  {
    "id": "organic-final-summary",
    "order": 119,
    "title": "Yaşamın Molekülleri",
    "subtitle": "Organik Moleküllerin Büyük Özeti",
    "learningObjective": "Organik moleküllerin görevlerini bütüncül biçimde değerlendirmek.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "konu-ozeti",
    "durationSec": 24,
    "transition": "crossfade",
    "visualDescription": "Hücre. → Molekül grupları görevlerine göre hücre içinde sırayla belirir. → Altı molekül grubunun hücreyle ilişkisi tamamlanır.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Yaşamın Molekülleri",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin ilgili hücresel alanlara hareket etmesi.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Molekül grupları görevlerine göre hücre içinde sırayla belirir."
      }
    ],
    "onScreenTexts": [
      "Enerji",
      "Depo",
      "Yapı",
      "Kataliz",
      "Genetik bilgi",
      "Düzenleme"
    ],
    "narrationScript": "Artık hücrenin temel organik moleküllerini tanıyoruz. Karbohidratlar öncelikli enerji kaynağıdır. Lipitler enerji depolar ve hücre zarına katılır. Proteinler yapı ve işlev üstlenir. Enzimler reaksiyonları hızlandırır. Nükleik asitler genetik bilgiyi taşır. Vitaminler metabolizmayı düzenlemeye yardımcı olur.",
    "narrationSegments": [
      {
        "text": "Artık hücrenin temel organik moleküllerini tanıyoruz."
      },
      {
        "text": "Karbohidratlar öncelikli enerji kaynağıdır."
      },
      {
        "text": "Lipitler enerji depolar ve hücre zarına katılır."
      },
      {
        "text": "Proteinler yapı ve işlev üstlenir."
      },
      {
        "text": "Enzimler reaksiyonları hızlandırır."
      },
      {
        "text": "Nükleik asitler genetik bilgiyi taşır."
      },
      {
        "text": "Vitaminler metabolizmayı düzenlemeye yardımcı olur."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · GENEL SENTEZ VE KAPANIŞ"
  },
  {
    "id": "organic-final-starvation",
    "order": 120,
    "title": "Enerji Kaynaklarının Kullanımı",
    "subtitle": "Uzun Süreli Açlıkta Enerji Kullanımı",
    "learningObjective": "Karbohidrat, lipit ve proteinlerin enerji kullanımındaki sırasını yorumlamak.",
    "curriculumOutcome": "BİY.9.1.6 — Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme",
    "phase": "dusunme-ve-degerlendirme",
    "durationSec": 40,
    "transition": "crossfade",
    "visualDescription": "Hücre ve üç organik molekül grubu. → Önce karbohidrat, ardından lipit, son olarak protein kullanımını gösteren sıralı metabolik akış. → Üç molekül grubunun farklı biyolojik öncelikleri görünür.",
    "visualElements": [
      {
        "id": "primary-model",
        "label": "Enerji Kaynaklarının Kullanımı",
        "role": "hero"
      },
      {
        "id": "process-visual",
        "label": "Moleküllerin sırayla enerji üretim yoluna yönelmesi; proteinlerin yapısal görevlerinin ayrıca korunması.",
        "role": "process"
      }
    ],
    "animations": [
      {
        "id": "anim-main",
        "target": "primary-model",
        "type": "transform",
        "startRatio": 0,
        "endRatio": 1,
        "description": "Önce karbohidrat, ardından lipit, son olarak protein kullanımını gösteren sıralı metabolik akış."
      }
    ],
    "onScreenTexts": [
      "Karbohidrat",
      "Lipit",
      "Protein",
      "Enerji ve yapı dengesi"
    ],
    "narrationScript": "Şimdi son bir düşünce sorusu. İnsan vücudu uzun süreli açlıkta enerji elde etmek için neden önce karbohidratları, ardından lipitleri ve en son proteinleri kullanma eğilimindedir? Karbohidratlar hızlı kullanılabilen enerji kaynağıdır. Lipitler uzun süreli enerji deposudur. Proteinler ise öncelikle hücresel yapı ve işlevlerde kullanılmak üzere korunur. Bu nedenle proteinlerin yoğun biçimde enerji için parçalanması vücudun yapısal ve işlevsel bütünlüğünü tehlikeye atabilir.",
    "narrationSegments": [
      {
        "text": "Şimdi son bir düşünce sorusu."
      },
      {
        "text": "İnsan vücudu uzun süreli açlıkta enerji elde etmek için neden önce karbohidratları, ardından lipitleri ve en son proteinleri kullanma eğilimindedir?",
        "pauseAfterSec": 3.5
      },
      {
        "text": "Karbohidratlar hızlı kullanılabilen enerji kaynağıdır."
      },
      {
        "text": "Lipitler uzun süreli enerji deposudur."
      },
      {
        "text": "Proteinler ise öncelikle hücresel yapı ve işlevlerde kullanılmak üzere korunur."
      },
      {
        "text": "Bu nedenle proteinlerin yoğun biçimde enerji için parçalanması vücudun yapısal ve işlevsel bütünlüğünü tehlikeye atabilir."
      }
    ],
    "accentColor": "#0D9488",
    "backgroundGradient": "linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)",
    "badgeLabel": "9. Sınıf · Biyoloji · GENEL SENTEZ VE KAPANIŞ"
  }
],
};
