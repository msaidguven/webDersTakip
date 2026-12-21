import type { buildTopicPromptData } from './topicPromptData';

type TopicPromptData = ReturnType<typeof buildTopicPromptData>;

function formatOutcomes(outcomes: TopicPromptData['outcomes']): string {
  if (!outcomes.length) {
    return '(Bu konu için kayıtlı kazanım bulunamadı.)';
  }
  return outcomes
    .map((outcome, index) => {
      const code = outcome.code ? `${outcome.code} — ` : '';
      return `${index + 1}. ${code}${outcome.text}`;
    })
    .join('\n');
}

function formatSourceContent(data: TopicPromptData): string {
  const parts: string[] = [];

  for (const section of data.sections) {
    const block: string[] = [`### ${section.heading}`];

    if (section.shortExplanation) {
      block.push(section.shortExplanation);
    }

    if (section.detailedExplanation) {
      block.push(section.detailedExplanation);
    }

    if (section.noteAndAttentionBoxes.length) {
      for (const box of section.noteAndAttentionBoxes) {
        if (box.question && box.answer) {
          block.push(`**${box.label}:** ${box.question}\n**Cevap:** ${box.answer}`);
        } else if (box.question) {
          block.push(`**${box.label}:** ${box.question}`);
        } else if (box.answer) {
          block.push(`**${box.label}:** ${box.answer}`);
        }
      }
    }

    parts.push(block.join('\n\n'));
  }

  if (data.summary.length) {
    parts.push(`### Konu Özeti\n\n${data.summary.map((item) => `- ${item}`).join('\n')}`);
  }

  return parts.length ? parts.join('\n\n') : '(Bu konu için kayıtlı kaynak içerik bulunamadı.)';
}

export function buildNewVideoSessionPrompt(data: TopicPromptData): string {
  const outcomesText = formatOutcomes(data.outcomes);
  const sourceContentText = formatSourceContent(data);

  return `# DERS TAKİP – YENİ VİDEO OTURUMU

Ana Ders Takip video sistemi talimatlarını esas al.

Bu görev, Ders Takip'in yeni nesil animasyonlu ve Azure seslendirmeli eğitim video sistemi için **Aşama 1 (senaryo ve sahne planı)** çıktısını üretmektir.
Doğrudan aşağıdaki konu bilgilerini, kazanımları ve kaynak içeriği esas alarak çalış.

## KONU BİLGİLERİ

- Sınıf: ${data.grade || '(Belirtilmemiş)'}
- Ders: ${data.lesson || '(Belirtilmemiş)'}
- Ünite: ${data.unit || '(Belirtilmemiş)'}
- Konu: ${data.topic || '(Belirtilmemiş)'}
- Konu URL'si: ${data.pageUrl || '(Belirtilmemiş)'}
- Konu ID'si: ${String(data.topicId ?? '') || '(Belirtilmemiş)'}

## KAZANIMLAR

${outcomesText}

## KAYNAK İÇERİK

${sourceContentText}

## ÇIKTI FORMATI (AŞAMA 1 — SENARYO VE SAHNE PLANI)

Bu prompt iki aşamalı hibrit üretim içindir:
1. Sen (senarist ve öğretim tasarımcısı) aşağıdaki kurallara göre **yalnızca geçerli bir JSON** çıktısı üret.
2. Kullanıcı bu JSON çıktısını Ders Takip geliştirme asistanına verecek; asistan bu planı \`app/src/video-preview/\` altında özgün 16:9 SVG/2.5D animasyonlu sahnelere, Azure Türkçe seslendirmeye ve canlı önizlemeye dönüştürecek.

### Kurallar
- Video süresini önceden belirleme; süreyi öğrenilmesi gereken bilgilerin kapsamı belirlesin.
- Her sahnede tek bir ana öğrenme hedefi bulunsun.
- Kaynak içerikteki tüm başlıkları, örnekleri, uyarıları ve önemli bilgileri kapsa; özetleyip kırpma.
- \`narrationScript\` alanı doğal Türkçe öğretmen anlatımı olsun; ekrandaki kısa yazıları birebir tekrarlama.
- \`visualDescription\` ve \`animations\` alanları, bir animatörün doğrudan çizebileceği kadar somut ve çeşitli olsun.
- JSON dışında açıklama metni yazma; çıktıyı tek bir \`\`\`json ... \`\`\` bloğu içinde ver.

### Beklenen JSON Yapısı

\`\`\`json
{
  "id": "preview-<konu-slug>",
  "slug": "<konu-slug>",
  "gradeLabel": "${data.grade || ''}",
  "subjectLabel": "${data.lesson || ''}",
  "unitLabel": "${data.unit || ''}",
  "topicTitle": "${data.topic || ''}",
  "sourceRoute": "${data.pageUrl || ''}",
  "outcomes": [
    "Kazanım metni"
  ],
  "scenes": [
    {
      "id": "scene-01-giris",
      "order": 1,
      "title": "Sahne başlığı",
      "subtitle": "Kısa alt başlık",
      "learningObjective": "Bu sahnenin tek ana öğrenme hedefi",
      "curriculumOutcome": "İlgili kazanım",
      "phase": "merak-uyandirma",
      "durationSec": 18,
      "transition": "crossfade",
      "badgeLabel": "01 • Merak Uyandırma",
      "accentColor": "#38bdf8",
      "backgroundGradient": "linear-gradient(135deg, #0b1120 0%, #0f172a 50%, #172554 100%)",
      "visualDescription": "Çizilecek 16:9 özgün görsel kompozisyonun ayrıntılı tarifi",
      "visualElements": [
        { "id": "hero-1", "label": "Ana görsel nesne", "role": "hero" }
      ],
      "animations": [
        { "id": "a1", "target": "hero-1", "type": "reveal", "startRatio": 0, "endRatio": 0.35, "description": "Animasyonun nasıl hareket edeceği" }
      ],
      "onScreenTexts": [
        "Ekranda görünecek kısa vurgu"
      ],
      "narrationScript": "Doğal, akıcı, öğretmen üslubunda Türkçe seslendirme metni."
    }
  ]
}
\`\`\`

## ÖNEMLİ SINIRLAR

- MP4, WebM veya video render kodu yazma.
- Kaynakta olmayan kişi, tarih veya bilimsel bilgi uydurma.
- Tüm kazanımları ve alt başlıkları eksiksiz kapsa.`;
}
