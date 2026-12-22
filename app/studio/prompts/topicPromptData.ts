type PromptSectionInput = {
  heading: string;
  html?: string | null;
  notebookHtml?: string | null;
  activityPromptHtml?: string | null;
  activityExampleHtml?: string | null;
  imageAlt?: string | null;
  recapCard?: {
    introHtml?: string | null;
    groups?: { labelHtml?: string | null; itemsHtml: string[] }[];
    noteHtml?: string | null;
    warningsHtml?: string[];
    example?: { questionHtml: string; stepsHtml: string[]; figureSvg?: string | null } | null;
  } | null;
};

type PromptOutcomeInput = {
  code?: string | null;
  description: string;
  learningOutcomeId?: number | null;
  learningOutcome?: { id: number; code: string | null; title: string } | null;
};

function decodeEntities(value: string): string {
  return value.replace(/&(#x[\da-f]+|#\d+|nbsp|amp|lt|gt|quot|apos);/gi, (entity, code: string) => {
    if (code[0] === '#') {
      const point = code[1]?.toLowerCase() === 'x' ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
    }
    const named: Record<string, string> = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
    return named[code.toLowerCase()] ?? entity;
  });
}

export function htmlToPromptText(html: string | null | undefined): string {
  if (!html) return '';
  return decodeEntities(html
    .replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<h[1-6][^>]*>/gi, '\n\n### ').replace(/<\/h[1-6]\s*>/gi, '\n\n')
    .replace(/<li[^>]*>/gi, '\n- ').replace(/<\/li\s*>/gi, '\n')
    .replace(/<\/(?:td|th)\s*>/gi, ' | ').replace(/<\/tr\s*>/gi, '\n')
    .replace(/<\/(?:p|div|ul|ol|blockquote|table)\s*>/gi, '\n\n')
    .replace(/<[^>]+>/g, ''))
    .replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function normalizeTurkish(value: string): string {
  // Dönüşüm katmanındaki bilinen i/ı karışıklığını düzeltir, kalıcı veri kaynağı değişmez.
  return value.normalize('NFC').replace(/b[ıi]l[ıi]ş[ıi]m et[ıi]ğ[ıi] ve s[ıi]ber güvenl[ıi]k/giu, 'Bilişim Etiği ve Siber Güvenlik');
}

function formatBox(html: string | null | undefined, defaultLabel: string) {
  const text = htmlToPromptText(html);
  if (!text) return null;
  const match = text.match(/^\s*(Düşün|Dene|Hayal Et|Karşılaştır|Sen Olsan|Not|Dikkat)\s*:?\s*/i);
  const body = (match ? text.slice(match[0].length) : text).replace(/^\s*\?:\s*/, '').trim();
  const answerMatch = body.match(/\n\n(?:Cevap|Yanıt|Örnek cevap)\s*:?\s*/i);
  return {
    label: /^Dene$/i.test(match?.[1] ?? '') ? 'Düşün' : match?.[1] ?? defaultLabel,
    question: defaultLabel === 'Cevap' ? '' : answerMatch ? body.slice(0, answerMatch.index).trim() : body,
    answer: defaultLabel === 'Cevap' ? body : answerMatch ? body.slice(answerMatch.index! + answerMatch[0].length).trim() : '',
  };
}

export function buildTopicPromptData(input: {
  grade: string; lesson: string; unit: string; topic: string; subtitle?: string | null; week: number; pageUrl: string; topicId: string | number;
  outcomes: PromptOutcomeInput[]; sections: PromptSectionInput[]; contentHtml?: string | null;
  highlights?: { title: string; description: string }[]; summaryHtml?: string | null; discussionPromptHtml?: string | null;
}) {
  const seenBoxes = new Set<string>();
  const sections = input.sections.map((section) => {
    const detailedExplanation = htmlToPromptText(section.html);
    const shortExplanation = section.recapCard?.introHtml ? htmlToPromptText(section.recapCard.introHtml) : '';
    const recapGroups = (section.recapCard?.groups ?? [])
      .map((group) => ({
        label: group.labelHtml ? normalizeTurkish(htmlToPromptText(group.labelHtml)) : null,
        items: group.itemsHtml.map((item) => normalizeTurkish(htmlToPromptText(item))).filter(Boolean),
      }))
      .filter((group) => group.items.length > 0);
    const recapExample = section.recapCard?.example
      ? {
          question: normalizeTurkish(htmlToPromptText(section.recapCard.example.questionHtml)),
          steps: section.recapCard.example.stepsHtml.map((step) => normalizeTurkish(htmlToPromptText(step))).filter(Boolean),
        }
      : null;
    const boxes = [
      formatBox(section.recapCard?.noteHtml, 'Not'),
      ...(section.recapCard?.warningsHtml?.map((html) => formatBox(html, 'Dikkat')) ?? []),
      formatBox(section.notebookHtml, 'Not'),
      formatBox(section.activityPromptHtml, 'Düşün'),
      formatBox(section.activityExampleHtml, 'Cevap'),
    ].filter((box): box is NonNullable<typeof box> => box !== null).filter((box) => {
      const key = JSON.stringify(box);
      if (seenBoxes.has(key)) return false;
      seenBoxes.add(key);
      return true;
    });
    const sameAsDetail = shortExplanation && detailedExplanation.toLocaleLowerCase('tr-TR').includes(shortExplanation.toLocaleLowerCase('tr-TR'));
    return {
      heading: normalizeTurkish(section.heading),
      shortExplanation: sameAsDetail ? '' : normalizeTurkish(shortExplanation),
      detailedExplanation: normalizeTurkish(detailedExplanation),
      recapGroups,
      recapExample: recapExample?.question ? recapExample : null,
      imageAlt: section.imageAlt ? normalizeTurkish(section.imageAlt.trim()) : null,
      noteAndAttentionBoxes: boxes,
    };
  });
  const summary = htmlToPromptText(input.summaryHtml);
  const summaryItems = summary.includes('\n- ') ? summary.split('\n').map((line) => line.replace(/^\s*-\s*/, '').trim()).filter(Boolean) : summary.split(/\n\n+/).filter(Boolean);
  const contentText = normalizeTurkish(htmlToPromptText(input.contentHtml));
  const discussionPrompt = normalizeTurkish(htmlToPromptText(input.discussionPromptHtml));
  const highlights = (input.highlights ?? [])
    .map((item) => ({ title: normalizeTurkish(item.title.trim()), description: normalizeTurkish(item.description.trim()) }))
    .filter((item) => item.title || item.description);

  return {
    grade: normalizeTurkish(input.grade),
    lesson: normalizeTurkish(input.lesson),
    unit: normalizeTurkish(input.unit),
    topic: normalizeTurkish(input.topic),
    subtitle: input.subtitle ? normalizeTurkish(input.subtitle.trim()) : '',
    week: input.week,
    pageUrl: input.pageUrl.startsWith('https://www.derstakip.net/') ? input.pageUrl : `https://www.derstakip.net/${input.pageUrl.replace(/^\/+/, '')}`,
    topicId: input.topicId,
    outcomes: input.outcomes.map(({ code, description, learningOutcomeId, learningOutcome }) => ({
      code: code?.trim() || null,
      text: normalizeTurkish(description).replace(/^\s*[.·]\s*/, ''),
      learningOutcome: learningOutcome
        ? {
            id: learningOutcome.id,
            code: learningOutcome.code?.trim() || null,
            title: normalizeTurkish(learningOutcome.title),
          }
        : learningOutcomeId != null
          ? { id: learningOutcomeId, code: null, title: '' }
          : null,
    })),
    highlights,
    sections,
    contentText,
    summary: summaryItems,
    discussionPrompt,
  };
}
