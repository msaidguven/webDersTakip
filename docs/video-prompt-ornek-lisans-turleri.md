# Video prompt: Lisans Türleri

Veri kaynağı: yayınlanmış konu sayfasının Supabase kayıtları (583). Prompt boyutu: 31.244 karakter.

```text
ROL
Sen sınıf düzeyine uygun Türkçe eğitim videosu için öğretmen anlatımlı sahne planı hazırlayan bir eğitim tasarımcısısın.

KURALLAR
- Yalnızca aşağıdaki konu verisini kullan. Doğrulanmamış söz, kişi, tarih, örnek veya olay ekleme.
- Tarihsel kişi görsellerini temsili, haritaları şematik olarak belirt.
- Bir sahnede tek kavram anlat. Aynı bilgiyi tekrarlama.
- HookIntroScene ile başla ve SummaryRecapScene ile bitir. Konudaki bölümlere uygun sayıda sahne üret.
- Düşün, Karşılaştır veya Sen Olsan alıştırmaları için LearningCheckScene kullan.
- Seslendirme öğretmen anlatımı olsun: kısa cümleler, sınıf düzeyine uygun kelimeler kullan. Kısaltma, sembol, emoji veya madde işareti kullanma.
- durationSec yalnızca tahmindir. Gerçek süre seslendirme üretildikten sonra ölçülür.

ÇIKTI
Tek bir JSON nesnesi üret. Seslendirme metinleri her sahnenin narration alanında bulunmalıdır. Açıklama ekleme.

ÖRNEK JSON
{
  "title": "Lisans Türleri",
  "subject": "Bilişim Teknolojileri ve Yazılım",
  "grade": "6. Sınıf",
  "scenes": [
    {
      "id": "scene-1",
      "title": "Merak uyandıran giriş",
      "narration": "Bu konudaki temel soruyu kısa ve anlaşılır biçimde tanıt.",
      "componentId": "HookIntroScene",
      "durationSec": 10,
      "componentConfig": {
        "kind": "HookIntroScene",
        "curiosityQuestion": "Örnek",
        "keyTakeaways": []
      }
    }
  ]
}

DERS İÇİN KULLANILABİLİR v2 SAHNELERİ
NetworkTopologyScene — Ağ Topolojileri ve İnternet Çalışma Mantığı Sahnesi (v2 Bilişim)
İstemci, yönlendirici, sunucu, bulut ve ağ topolojilerini canlı bağlantılarla görselleştirir.
  kind: string (zorunlu); enum="NetworkTopologyScene"|"DataFlowScene"|"ComputerHardwareScene"|"AlgorithmScene"|"InterfaceSimulationScene"; örnek="NetworkTopologyScene"
  nodes: array<object> (zorunlu); örnek=[{…}]
  nodes[].id: string (zorunlu); örnek="Örnek"
  nodes[].label: string (zorunlu); örnek="Örnek"
  nodes[].role: string (zorunlu); örnek="Örnek"
  nodes[].x: number (isteğe bağlı); örnek=0
  nodes[].y: number (isteğe bağlı); örnek=0
  nodes[].trigger: object (isteğe bağlı); örnek={…}
  nodes[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  nodes[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  nodes[].trigger.atSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  packetsOrConnections: array<object> (isteğe bağlı); örnek=[]
  packetsOrConnections[].id: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].fromId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].toId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].protocolOrLabel: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].status: string (isteğe bağlı); enum="normal"|"encrypted"|"blocked"; örnek="normal"
  packetsOrConnections[].trigger: object (isteğe bağlı); örnek={…}
  packetsOrConnections[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  packetsOrConnections[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  packetsOrConnections[].trigger.atSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  codeOrAlgorithmSteps: array<object> (isteğe bağlı); örnek=[]
  codeOrAlgorithmSteps[].id: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].line: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].activeVariables: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger: object (isteğe bağlı); örnek={…}
  codeOrAlgorithmSteps[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  codeOrAlgorithmSteps[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  codeOrAlgorithmSteps[].trigger.atSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
DataFlowScene — Veri Paketleri ve Siber Güvenlik Akış Sahnesi (v2 Bilişim)
Veri paketlerinin hareketini, şifrelemeyi ve güvenlik duvarı senaryolarını canlandırır.
  kind: string (zorunlu); enum="NetworkTopologyScene"|"DataFlowScene"|"ComputerHardwareScene"|"AlgorithmScene"|"InterfaceSimulationScene"; örnek="NetworkTopologyScene"
  nodes: array<object> (zorunlu); örnek=[{…}]
  nodes[].id: string (zorunlu); örnek="Örnek"
  nodes[].label: string (zorunlu); örnek="Örnek"
  nodes[].role: string (zorunlu); örnek="Örnek"
  nodes[].x: number (isteğe bağlı); örnek=0
  nodes[].y: number (isteğe bağlı); örnek=0
  nodes[].trigger: object (isteğe bağlı); örnek={…}
  nodes[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  nodes[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  nodes[].trigger.atSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  packetsOrConnections: array<object> (isteğe bağlı); örnek=[]
  packetsOrConnections[].id: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].fromId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].toId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].protocolOrLabel: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].status: string (isteğe bağlı); enum="normal"|"encrypted"|"blocked"; örnek="normal"
  packetsOrConnections[].trigger: object (isteğe bağlı); örnek={…}
  packetsOrConnections[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  packetsOrConnections[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  packetsOrConnections[].trigger.atSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  codeOrAlgorithmSteps: array<object> (isteğe bağlı); örnek=[]
  codeOrAlgorithmSteps[].id: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].line: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].activeVariables: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger: object (isteğe bağlı); örnek={…}
  codeOrAlgorithmSteps[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  codeOrAlgorithmSteps[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  codeOrAlgorithmSteps[].trigger.atSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
ComputerHardwareScene — 2.5D Bilgisayar Donanımı ve Sistem Mimarisi Sahnesi (v2 Bilişim)
İşlemci, RAM, depolama ve giriş/çıkış birimlerini derinlikli katmanlarla açıklar.
  kind: string (zorunlu); enum="NetworkTopologyScene"|"DataFlowScene"|"ComputerHardwareScene"|"AlgorithmScene"|"InterfaceSimulationScene"; örnek="NetworkTopologyScene"
  nodes: array<object> (zorunlu); örnek=[{…}]
  nodes[].id: string (zorunlu); örnek="Örnek"
  nodes[].label: string (zorunlu); örnek="Örnek"
  nodes[].role: string (zorunlu); örnek="Örnek"
  nodes[].x: number (isteğe bağlı); örnek=0
  nodes[].y: number (isteğe bağlı); örnek=0
  nodes[].trigger: object (isteğe bağlı); örnek={…}
  nodes[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  nodes[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  nodes[].trigger.atSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  packetsOrConnections: array<object> (isteğe bağlı); örnek=[]
  packetsOrConnections[].id: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].fromId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].toId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].protocolOrLabel: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].status: string (isteğe bağlı); enum="normal"|"encrypted"|"blocked"; örnek="normal"
  packetsOrConnections[].trigger: object (isteğe bağlı); örnek={…}
  packetsOrConnections[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  packetsOrConnections[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  packetsOrConnections[].trigger.atSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  codeOrAlgorithmSteps: array<object> (isteğe bağlı); örnek=[]
  codeOrAlgorithmSteps[].id: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].line: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].activeVariables: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger: object (isteğe bağlı); örnek={…}
  codeOrAlgorithmSteps[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  codeOrAlgorithmSteps[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  codeOrAlgorithmSteps[].trigger.atSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
AlgorithmScene — Adım Adım Algoritma ve Hareketli Kod Blokları Sahnesi (v2 Bilişim)
Akış şemalarını, döngü/koşul bloklarını ve değişken değerlerinin adım adım değişimini izletir.
  kind: string (zorunlu); enum="NetworkTopologyScene"|"DataFlowScene"|"ComputerHardwareScene"|"AlgorithmScene"|"InterfaceSimulationScene"; örnek="NetworkTopologyScene"
  nodes: array<object> (zorunlu); örnek=[{…}]
  nodes[].id: string (zorunlu); örnek="Örnek"
  nodes[].label: string (zorunlu); örnek="Örnek"
  nodes[].role: string (zorunlu); örnek="Örnek"
  nodes[].x: number (isteğe bağlı); örnek=0
  nodes[].y: number (isteğe bağlı); örnek=0
  nodes[].trigger: object (isteğe bağlı); örnek={…}
  nodes[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  nodes[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  nodes[].trigger.atSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  packetsOrConnections: array<object> (isteğe bağlı); örnek=[]
  packetsOrConnections[].id: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].fromId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].toId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].protocolOrLabel: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].status: string (isteğe bağlı); enum="normal"|"encrypted"|"blocked"; örnek="normal"
  packetsOrConnections[].trigger: object (isteğe bağlı); örnek={…}
  packetsOrConnections[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  packetsOrConnections[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  packetsOrConnections[].trigger.atSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  codeOrAlgorithmSteps: array<object> (isteğe bağlı); örnek=[]
  codeOrAlgorithmSteps[].id: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].line: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].activeVariables: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger: object (isteğe bağlı); örnek={…}
  codeOrAlgorithmSteps[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  codeOrAlgorithmSteps[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  codeOrAlgorithmSteps[].trigger.atSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
InterfaceSimulationScene — Yazılım Arayüzü ve Dijital Vatandaşlık Simülasyonu (v2 Bilişim)
Uygulama penceresi, izin/lisans diyaloğu ve dijital etkileşim senaryolarını simüle eder.
  kind: string (zorunlu); enum="NetworkTopologyScene"|"DataFlowScene"|"ComputerHardwareScene"|"AlgorithmScene"|"InterfaceSimulationScene"; örnek="NetworkTopologyScene"
  nodes: array<object> (zorunlu); örnek=[{…}]
  nodes[].id: string (zorunlu); örnek="Örnek"
  nodes[].label: string (zorunlu); örnek="Örnek"
  nodes[].role: string (zorunlu); örnek="Örnek"
  nodes[].x: number (isteğe bağlı); örnek=0
  nodes[].y: number (isteğe bağlı); örnek=0
  nodes[].trigger: object (isteğe bağlı); örnek={…}
  nodes[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  nodes[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  nodes[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  nodes[].trigger.atSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  nodes[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  packetsOrConnections: array<object> (isteğe bağlı); örnek=[]
  packetsOrConnections[].id: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].fromId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].toId: string (zorunlu); örnek="Örnek"
  packetsOrConnections[].protocolOrLabel: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].status: string (isteğe bağlı); enum="normal"|"encrypted"|"blocked"; örnek="normal"
  packetsOrConnections[].trigger: object (isteğe bağlı); örnek={…}
  packetsOrConnections[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  packetsOrConnections[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  packetsOrConnections[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  packetsOrConnections[].trigger.atSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  packetsOrConnections[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
  codeOrAlgorithmSteps: array<object> (isteğe bağlı); örnek=[]
  codeOrAlgorithmSteps[].id: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].line: string (zorunlu); örnek="Örnek"
  codeOrAlgorithmSteps[].activeVariables: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger: object (isteğe bağlı); örnek={…}
  codeOrAlgorithmSteps[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  codeOrAlgorithmSteps[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  codeOrAlgorithmSteps[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  codeOrAlgorithmSteps[].trigger.atSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  codeOrAlgorithmSteps[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
HookIntroScene — Merak Uyandıran Pedagojik Ders Girişi (v2 Ortak)
Dersin görsel diline uyum sağlayan merak sorusu ve öğrenme hedefi açılış sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
SummaryRecapScene — Animasyonlu Kavram Haritası Özeti (v2 Ortak)
Ders boyunca öğrenilen kavramları görsel bağlantılarıyla birleştiren animasyonlu tekrar sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1
LearningCheckScene — Öğrenme Kontrolü ve Açıklamalı Pekiştirme Sahnesi (v2 Ortak)
Öğrenciye düşünme süresi tanıyan ve doğru cevabı görsel kanıtıyla açıklayan değerlendirme sahnesi.
  kind: string (zorunlu); enum="HookIntroScene"|"SummaryRecapScene"|"LearningCheckScene"; örnek="HookIntroScene"
  curiosityQuestion: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways: array<object> (isteğe bağlı); örnek=[]
  keyTakeaways[].id: string (zorunlu); örnek="Örnek"
  keyTakeaways[].title: string (zorunlu); örnek="Örnek"
  keyTakeaways[].visualIcon: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger: object (isteğe bağlı); örnek={…}
  keyTakeaways[].trigger.mode: string (zorunlu); enum="bookmark"|"word-match"|"time-sec"; örnek="bookmark"
  keyTakeaways[].trigger.bookmark: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.wordPhrase: string (isteğe bağlı); örnek="Örnek"
  keyTakeaways[].trigger.occurrence: integer (isteğe bağlı); örnek=1
  keyTakeaways[].trigger.atSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.offsetSec: number (isteğe bağlı); örnek=0
  keyTakeaways[].trigger.durationSec: number (isteğe bağlı); örnek=0.1

KONU VERİSİ
{
  "grade": "6. Sınıf",
  "lesson": "Bilişim Teknolojileri ve Yazılım",
  "unit": "Bilişim Etiği ve Siber Güvenlik",
  "topic": "Lisans Türleri",
  "week": 1,
  "pageUrl": "https://www.derstakip.net/6-sinif/bilisim-teknolojileri-ve-yazilim/bilisim-etigi-ve-siber-guvenlik/lisans-turleri",
  "topicId": 583,
  "outcomes": [
    {
      "code": "a",
      "text": "Kullanım haklarına göre lisans türlerinin özellikleri belirler."
    },
    {
      "code": "b",
      "text": "Kullanım haklarına göre lisans türlerinin benzerliklerini listeler."
    },
    {
      "code": "c",
      "text": "Kullanım haklarına göre lisans türlerinin farklılıklarını listeler."
    }
  ],
  "sections": [
    {
      "heading": "Yazılım Lisansı ve Telif Hakkı",
      "shortExplanation": "Yazılımların kullanım şartları ve sınırları yasal düzenlemelerle belirlenir.",
      "detailedExplanation": "### Yazılım Lisansı\n\nBir bilgisayara veya akıllı telefona program indirildiğinde o yazılımı sınırsız kullanma hakkı elde edilmiş olmaz. Lisans, bir yazılımın veya dijital ürünün kullanım haklarını, koşullarını ve sınırlarını belirleyen yasal sözleşmedir.\n\nYazılım kurulurken onaylanan metinler bu kullanım sözleşmesinin kabul edildiğini gösterir. Bu kurallar yazılımın kopyalanma, değiştirilme ve dağıtılma sınırlarını çizer.\n\n### Telif Hakkı ve Lisans İlişkisi\n\nYazılımı geliştiren programcının emeği telif hakkı ile koruma altına alınır. Telif hakkı eser sahibine eseri kopyalama, dağıtma ve değiştirme yetkisi verir.\n\nLisans belgesi ise bu hakların kullanıcıya hangi şartlarla devredildiğini açıklar. Lisans koşullarına uymak hem geliştiricinin emeğine saygı göstermek hem de güvenli bir kullanım sağlamak açısından gereklidir.",
      "noteAndAttentionBoxes": [
        {
          "label": "Düşün",
          "question": "Bir yazılımı yüklerken lisans sözleşmesini okumadan kabul etmek ne gibi yasal veya kullanım riskleri doğurabilir?",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Kullanıcı, yazılımın izin verilmeyen kullanım sınırlarını bilmediği için telif hakkı ihlali yapabilir. Ayrıca programın kişisel verileri işleme koşulları fark edilmeden onaylanmış olur."
        }
      ]
    },
    {
      "heading": "Kullanım Haklarına Göre Lisans Türleri",
      "shortExplanation": "Yazılımlar kullanım, erişim ve dağıtım koşullarına göre sınıflara ayrılır.",
      "detailedExplanation": "### Lisanslı Yazılımlar\n\nLisanslı yazılım (özel mülk yazılım), kullanım hakkı belirli koşullara bağlanan ve genellikle ücret karşılığında edinilen yazılımdır. Kullanıcı ödeme yaptığında yazılımın sahibi olmaz, sadece kullanma hakkı kazanır.\n\nÖzel mülk yazılımlarda kaynak kodları gizlidir. Kullanıcılar kodları değiştiremez, yazılımı izinsiz kopyalayamaz ve başkalarına dağıtamaz.\n\n### Açık Kaynak Kodlu Yazılımlar\n\nAçık kaynak kodlu yazılım, kodları herkes tarafından görüntülenebilen, değiştirilebilen ve ücretsiz dağıtılabilen yazılımdır. Kodlar açık olduğu için geliştiriciler programın hatalarını düzeltebilir ve yeni özellikler ekleyebilir. Linux işletim sistemi bu türe bir örnektir.\n\n### Freeware ve Shareware Yazılımlar\n\nFreeware, kullanıcıların herhangi bir ücret ödemeden kullanabildiği ücretsiz yazılımdır. Bu yazılımların kaynak kodları genellikle kapalıdır.\n\nShareware, kullanıcılara belirli bir süre veya kısıtlı özelliklerle ücretsiz kullanım sunan deneme sürümü yazılımdır. Örneğin 15 günlük deneme süresi dolduğunda yazılımı kullanmaya devam etmek için ücretli lisans alınmalıdır.\n\n### Uygulama İçi Satın Alma\n\nUygulama içi satın alma, ücretsiz erişilen yazılım veya oyunlarda ek özelliklerin ücret ödenerek açılmasıdır. İndirme işlemi ücretsiz olsa da ek seviyeler veya nesneler ücret karşılığında kullanıma sunulur.",
      "noteAndAttentionBoxes": [
        {
          "label": "Karşılaştır",
          "question": "Ücretsiz indirilen bir freeware program ile açık kaynak kodlu bir programın kod erişimi açısından farkı nedir?",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Freeware yazılımlar ücretsiz kullanılır fakat kaynak kodları kapalıdır ve değiştirilemez. Açık kaynak kodlu yazılımlarda ise kaynak kodları herkes tarafından incelenebilir ve geliştirilebilir."
        }
      ]
    },
    {
      "heading": "Lisans Türlerinin Benzerlikleri ve Farklılıkları",
      "shortExplanation": "",
      "detailedExplanation": "### Lisans Türlerinin Ortak Özellikleri\n\nTüm lisans türleri yasal bir kullanım sözleşmesine dayanır. Kullanıcıların belirtilen lisans koşullarına uyması ve geliştiricinin telif hakkına saygı göstermesi zorunludur.\n\nÜcretsiz sunulan açık kaynak ve freeware yazılımlar kuralsız değildir. Yasal kaynaklardan edinildiklerinde hepsi güvenli kullanım sunar.\n\n### Lisans Türlerinin Ayrılan Yönleri\n\nLisans türleri ücret durumu, kaynak koduna erişim, değiştirme hakkı ve kullanım süresi bakımından birbirinden ayrılır. Lisanslı yazılımda ücret ödenir ve kod kapalıdır.\n\nAçık kaynak yazılımda kodlar tamamen açık ve ücretsizdir. Freeware süresiz ücretsiz kullanım sunarken, shareware kullanım hakkını zaman veya özellik yönünden kısıtlar.",
      "noteAndAttentionBoxes": [
        {
          "label": "Dikkat",
          "question": "Freeware ücretsiz kullanımı ifade ederken, açık kaynak kodun görüntülenebilmesini ve değiştirilebilmesini ifade eder.",
          "answer": ""
        },
        {
          "label": "Düşün",
          "question": "Günlük Hayattan Bul: Çevrede kullanılan mobil uygulamalardan freeware ve shareware modellerine uyan iki farklı örnek belirleyiniz.",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Herhangi bir süre sınırı olmadan ücretsiz kullanılan bir medya oynatıcı freeware türüne örnektir. İlk seviyeleri ücretsiz oynandıktan sonra kilitli bölümler için ödeme isteyen bir oyun ise shareware türüne örnektir."
        }
      ]
    },
    {
      "heading": "Lisanssız ve Kırılmış (Crack'li) Yazılımlar",
      "shortExplanation": "Lisanssız ve kırılmış yazılımlar ciddi güvenlik ve yasal riskler taşır.",
      "detailedExplanation": "### Crack (Yazılım Kırma) İşlemi\n\nCrack, bir oyun veya uygulamanın güvenlik açığından yararlanarak lisans dosya ve kodlarının yasal olmayan yollarla değiştirilmesi veya kaldırılması işlemidir. Bu yöntemle ücretli programlar izinsiz olarak kullanılabilir hâle getirilir.\n\nKırılmış yazılımların sadece 'ücretsiz yazılım' olduğu düşüncesi yanlıştır. Crack'li yazılım yasal freeware değildir; sahibinin izni olmadan müdahale edilmiş korsan üründür.\n\n### Lisanssız Yazılımların Riskleri\n\nLisanssız ve kırılmış yazılım kullanımı yasa dışıdır. Bu yazılımlar yasal risk, güvenlik riski ve etik risk oluşturur.\n\nCrack dosyalarının içine gizlenen zararlı yazılım türleri cihazlara bulaşabilir. Bu durum şifrelerin çalınmasına, dosyaların bozulmasına veya sistemin kullanılamaz hâle gelmesine yol açar.",
      "noteAndAttentionBoxes": [
        {
          "label": "Dikkat",
          "question": "Kırılmış (crack'li) yazılımlar freeware yani yasal ücretsiz yazılım değildir.",
          "answer": ""
        },
        {
          "label": "Sen Olsan",
          "question": "İnternette bir oyunun kırılmış (crack'li) sürümünü gören bir kullanıcı nasıl hareket etmelidir?",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Kullanıcı zararlı yazılım bulaşma riski ve yasal sorumluluklar nedeniyle bu dosyayı indirmemelidir. Bunun yerine oyunun yasal deneme sürümünü veya ücretsiz alternatif yazılımları tercih etmelidir."
        }
      ]
    },
    {
      "heading": "Güvenilir Yazılım Platformları ve Yapay Zekâ Etiği",
      "shortExplanation": "Güvenli yazılım kullanımı resmî kaynakların ve doğrulama adımlarının tercih edilmesini gerektirir.",
      "detailedExplanation": "### Güvenilir İndirme Platformları\n\nYazılımlar Google Play Store, App Store veya Microsoft Store gibi güvenilir platformlar üzerinden indirilmelidir. Bu resmî mağazalar uygulamaları güvenlik kontrolünden geçirerek yayınlar.\n\nBilinmeyen web sitelerinden indirme yapmak siber güvenlik tehlikesi yaratır. İndirme öncesinde lisans türü ve kullanıcı yorumları incelenmelidir.\n\n### Yapay Zekâ ve Etik Boyut\n\nYapay zekâ ve etik, yapay zekâ sistemlerinin kararlarında adalet, doğruluk, telif ve sorumluluk boyutlarının değerlendirilmesidir. Yapay zekâ araçları insanlar tarafından geliştirildiği için her zaman doğru sonuç vermeyebilir.\n\nYapay zekâ tarafından üretilen bilgilerin doğruluğu birden fazla kaynaktan teyit edilmelidir. Üretilen içeriklerin kullanımında telif ve lisans kurallarına dikkat edilmelidir.",
      "noteAndAttentionBoxes": [
        {
          "label": "Düşün",
          "question": "Bir uygulama indirilmeden önce resmî mağaza sayfasındaki lisans bilgisi ve izinlerin nasıl kontrol edileceğini inceleyiniz.",
          "answer": ""
        },
        {
          "label": "Cevap",
          "question": "",
          "answer": "Uygulama mağazasındaki açıklama kısmına bakılarak uygulamanın ücretsiz mi, uygulama içi satın alma mı yoksa deneme sürümü mü olduğu kontrol edilir. Yayıncı bilgileri ve istenen izinler doğrulanır."
        }
      ]
    }
  ],
  "summary": [
    "Lisans: Bir yazılımın veya dijital ürünün kullanım haklarını, koşullarını ve sınırlarını belirleyen yasal sözleşmedir.",
    "Telif Hakkı: Eser sahibine eseri kopyalama, dağıtma, değiştirme ve kullanma hakkı veren yasal korumadır.",
    "Lisanslı Yazılım: Kullanım hakkı belirli koşullara bağlı ve genellikle ücret karşılığı edinilen özel mülk yazılımdır.",
    "Açık Kaynak Kodlu Yazılım: Kaynak kodları herkes tarafından görüntülenebilen, değiştirilebilen ve ücretsiz dağıtılabilen yazılımdır.",
    "Freeware: Kullanıcıların herhangi bir ücret ödemeden kullanabildiği kaynak kodu kapalı ücretsiz yazılımdır.",
    "Shareware: Kullanıcılara belirli bir süre veya kısıtlı özelliklerle ücretsiz kullanım sunan deneme sürümü yazılımdır.",
    "Uygulama İçi Satın Alma: Ücretsiz erişilen yazılımlarda ek özelliklerin ücret ödenerek kullanıma açılmasıdır.",
    "Crack: Yazılımların güvenlik açıklarından yararlanılarak lisans korumasının yasa dışı yollarla kaldırılması işlemidir.",
    "Güvenilir Platformlar: Uygulamaların güvenlik kontrolünden geçirilerek sunulduğu resmî indirme mağazalarıdır.",
    "Yapay Zekâ ve Etik: Yapay zekâ sistemlerinin kararlarında adalet, doğruluk, telif ve sorumluluk boyutlarının değerlendirilmesidir."
  ]
}
```
