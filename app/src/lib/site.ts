export const SITE_URL = 'https://www.derstakip.net';

const ALLOWED_PROD_HOSTS = new Set(['derstakip.net', 'www.derstakip.net']);
const DEV_LAN_HOST = /^(?:10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2})$/;
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

function firstHeaderValue(value: string | null): string | null {
  if (!value) return null;
  const first = value.split(',')[0]?.trim();
  return first || null;
}

// Cloud Run / Firebase App Hosting arkasında Next.js route handler ve proxy'lere gelen
// `request.url` konteynerin iç bind adresi (`https://0.0.0.0:8080/...`) olabilir.
// Bu yüzden `NextResponse.redirect()` hedeflerinde `new URL(..., request.url)` yerine
// bu yardımcı kullanılmalı: önce proxy başlıklarını (`x-forwarded-host` / `host`) izinli
// alan adlarına karşı doğrular (Host Header Injection ve `0.0.0.0` sızıntısını önler),
// eşleşmezse güvenli canonical `SITE_URL`'e döner.
export function getPublicOrigin(request: Pick<Request, 'headers' | 'url'>): string {
  const rawHost =
    firstHeaderValue(request.headers.get('x-forwarded-host')) ??
    firstHeaderValue(request.headers.get('host'));
  const rawProto = firstHeaderValue(request.headers.get('x-forwarded-proto'))?.toLowerCase();

  if (rawHost && !/[\s/\\@\u0000-\u001f\u007f]/.test(rawHost)) {
    try {
      const parsed = new URL(`https://${rawHost}`);
      const hostname = parsed.hostname.toLowerCase();
      if (parsed.username === '' && parsed.password === '' && parsed.pathname === '/' && parsed.search === '' && parsed.hash === '') {
        if (ALLOWED_PROD_HOSTS.has(hostname) || hostname.endsWith('.hosted.app')) {
          return `https://${hostname}`;
        }
        if (LOCAL_HOSTS.has(hostname) || (process.env.NODE_ENV !== 'production' && DEV_LAN_HOST.test(hostname))) {
          const proto = rawProto === 'https' ? 'https' : 'http';
          return `${proto}://${parsed.host}`;
        }
      }
    } catch {
      // Geçersiz host başlığı — aşağıdaki güvenli fallback'e düş.
    }
  }

  return SITE_URL;
}

export function publicUrl(path: string, request: Pick<Request, 'headers' | 'url'>): URL {
  return new URL(path, getPublicOrigin(request));
}

// Alt başlık (section) anchor'ları için Türkçe karakterleri de doğru çeviren basit slugify.
export function slugifyHeading(text: string): string {
  return text
    .trim()
    .replace(/ı/g, 'i').replace(/İ/g, 'i')
    .replace(/ş/g, 's').replace(/Ş/g, 's')
    .replace(/ğ/g, 'g').replace(/Ğ/g, 'g')
    .replace(/ü/g, 'u').replace(/Ü/g, 'u')
    .replace(/ö/g, 'o').replace(/Ö/g, 'o')
    .replace(/ç/g, 'c').replace(/Ç/g, 'c')
    .replace(/[âÂ]/g, 'a')
    .replace(/[îÎ]/g, 'i')
    .replace(/[ûÛ]/g, 'u')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function stripHtml(html: string, maxLength = 160): string {
  const text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}
