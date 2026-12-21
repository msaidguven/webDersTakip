/** Removes Markdown presentation markers from lesson text before it reaches the video. */
export function cleanLessonText(value: string): string {
  return value
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s*/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    // A numbered list marker must be followed by whitespace; keep headings such as "7. madde".
    .replace(/^\s{0,3}(?:[-+*]|\d+[.)](?!\s*madde\b))\s+/gim, '')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/`{1,3}/g, '')
    .replace(/(^|[^\w])\*([^*\n]+)\*(?!\w)/g, '$1$2')
    .replace(/(^|[^\w])_([^_\n]+)_(?!\w)/g, '$1$2')
    .replace(/\\([\\`*_{}\[\]()#+.!>_-])/g, '$1')
    .replace(/[ \t\r\n]+/g, ' ')
    .trim();
}

export function cleanNestedLessonText<T>(value: T): T {
  if (typeof value === 'string') return cleanLessonText(value) as T;
  if (Array.isArray(value)) return value.map((item) => cleanNestedLessonText(item)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, cleanNestedLessonText(item)])
    ) as T;
  }
  return value;
}
