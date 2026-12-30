'use client';

// Global site arama butonu + Command Palette modalı (2026-12-12).
// - İlk açılışta CDN önbellekli /api/public/search-index verisini bir kez çeker.
// - Yazarken 0 ms Türkçe-duyarlı anlık filtreleme yapar.
// - Boşken DB'deki en çok aranan gerçek eşleşmeleri ("En çok arananlar") gösterir.
// - Yalnızca sonuca tıklandığında veya yazma durduktan 3 sn sonra /api/public/search-log'a kayıt atar.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { usePathname } from 'next/navigation';
import { BookOpen, FileText, Flame, HelpCircle, Loader2, Search, TrendingUp, X } from 'lucide-react';
import { normalizeSearchText } from '@/app/src/lib/searchNormalize';
import type { PopularSearchItem, SearchIndexItem } from '@/app/api/public/search-index/route';
import r from './robotic/robotic.module.css';

interface SearchPayload {
  items: SearchIndexItem[];
  popular: PopularSearchItem[];
}

// Oturum boyunca tek seferlik bellek önbelleği (sayfa geçişlerinde tekrar indirilmez).
let cachedPayload: SearchPayload | null = null;
let inflightFetch: Promise<SearchPayload> | null = null;

async function loadSearchIndex(): Promise<SearchPayload> {
  if (cachedPayload) return cachedPayload;
  if (!inflightFetch) {
    inflightFetch = fetch('/api/public/search-index')
      .then((res) => (res.ok ? (res.json() as Promise<SearchPayload>) : { items: [], popular: [] }))
      .then((data) => {
        cachedPayload = data;
        return data;
      })
      .catch(() => ({ items: [], popular: [] }))
      .finally(() => {
        inflightFetch = null;
      });
  }
  return inflightFetch;
}

function logSearchEvent(term: string, matchedCount: number, targetHref?: string | null) {
  const clean = term.trim();
  if (clean.length < 2) return;
  try {
    void fetch('/api/public/search-log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ term: clean, matchedCount, targetHref: targetHref ?? null }),
      keepalive: true,
    });
  } catch {
    // sessiz geç
  }
}

const QUICK_LINKS = [
  { href: '/soru-bankasi', label: 'Soru Bankası' },
  { href: '/yazili-sorulari', label: 'Yazılı Soruları' },
  { href: '/yillik-plan', label: 'Haftalık Yıllık Plan' },
  { href: '/simulasyonlar', label: 'Simülasyonlar' },
];

export function GlobalSearch({
  gradeSlug,
  triggerClassName = '',
  open: controlledOpen,
  onOpenChange,
}: {
  gradeSlug: string | null;
  triggerClassName?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : openOnPath === pathname;

  const [query, setQuery] = useState('');
  const [payload, setPayload] = useState<SearchPayload | null>(() => cachedPayload);
  const loading = open && !payload;

  const inputRef = useRef<HTMLInputElement>(null);
  const lastLoggedRef = useRef<string>('');

  const openModal = useCallback(() => {
    if (isControlled) onOpenChange?.(true);
    else setOpenOnPath(pathname);
    setQuery('');
  }, [isControlled, onOpenChange, pathname]);

  const closeModal = useCallback(() => {
    if (isControlled) onOpenChange?.(false);
    else setOpenOnPath(null);
  }, [isControlled, onOpenChange]);

  // Ctrl+K / Cmd+K ve "/" kısayolu + Escape ile kapatma
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) closeModal();
        else openModal();
        return;
      }
      if (e.key === 'Escape' && open) {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === '/' && !open) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        const isEditable = (e.target as HTMLElement | null)?.isContentEditable;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || isEditable) return;
        e.preventDefault();
        openModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, openModal, closeModal]);

  // Modal açılınca input'a odaklan ve henüz yüklenmediyse arama indeksini çek
  useEffect(() => {
    if (!open) return;
    let active = true;
    if (!payload) {
      void loadSearchIndex().then((data) => {
        if (active) setPayload(data);
      });
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      active = false;
      window.clearTimeout(t);
    };
  }, [open, payload]);

  // İndekslenmiş arama (normalize edilmiş token eşleşmesi + sınıf önceliği)
  const indexedItems = useMemo(() => {
    if (!payload?.items.length) return [];
    return payload.items.map((item) => ({
      item,
      normTitle: normalizeSearchText(item.title),
      normSub: normalizeSearchText(item.subtitle),
    }));
  }, [payload]);

  const results = useMemo(() => {
    const normQ = normalizeSearchText(query);
    if (normQ.length < 2) return [];
    const tokens = normQ.split(' ').filter(Boolean);
    const scored: Array<{ item: SearchIndexItem; score: number }> = [];

    for (const entry of indexedItems) {
      const { item, normTitle, normSub } = entry;
      const combined = `${normTitle} ${normSub}`;
      if (!tokens.every((tok) => combined.includes(tok))) continue;

      let score = 0;
      if (normTitle.startsWith(normQ)) score += 100;
      else if (normTitle.includes(normQ)) score += 60;
      else score += 25;

      if (item.kind === 'lesson') score += 20;
      else if (item.kind === 'topic') score += 10;

      if (gradeSlug && item.gradeSlug === gradeSlug) score += 30;
      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'tr'));
    return scored.slice(0, 14).map((s) => s.item);
  }, [indexedItems, query, gradeSlug]);

  // Kullanıcı yazmayı bırakıp 3 sn beklediğinde anlamlı aramayı logla (özellikle 0 sonuçlu boşlukları yakalamak için)
  useEffect(() => {
    if (!open || loading) return;
    const norm = normalizeSearchText(query);
    if (norm.length < 3 || lastLoggedRef.current === norm) return;
    const timer = window.setTimeout(() => {
      lastLoggedRef.current = norm;
      logSearchEvent(query, results.length, null);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [open, loading, query, results.length]);

  const handleSelectResult = (term: string, href: string, matchedCount: number) => {
    lastLoggedRef.current = normalizeSearchText(term);
    logSearchEvent(term, matchedCount, href);
    closeModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-label="Sitede ara"
        title="Ara (Ctrl+K)"
        className={`w-9 h-9 sm:w-10 sm:h-10 active:scale-95 ${r.iconBtn} ${triggerClassName}`}
      >
        <Search className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      {open && (
        <>
          {/* Sayfanın geri kalanını hafif karartan kapatma alanı (header altında) */}
          <div
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-black/25 backdrop-blur-[2px] sm:top-[4.5rem]"
            aria-hidden="true"
            onClick={closeModal}
          />

          {/* Header'ın hemen altından açılan arama satırı ve sonuç çekmecesi */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site içi arama"
            className={`fixed inset-x-0 top-14 z-50 border-b shadow-xl sm:top-[4.5rem] ${r.siteBar}`}
          >
            <div className="mx-auto max-w-7xl px-3.5 py-3 sm:px-6 lg:px-5 xl:px-8">
              {/* Arama girişi satırı */}
              <div className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 ${r.panel}`}>
                <Search className={`h-4 w-4 shrink-0 sm:h-5 sm:w-5 ${r.accent}`} aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Konu, ders, ünite veya yazılı ara… (örn: kesirler, çarpanlar)"
                  className="min-w-0 flex-1 bg-transparent text-sm font-medium text-default placeholder:text-muted-foreground focus:outline-none sm:text-base"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Aramayı temizle"
                    className="rounded-lg p-1 text-muted-foreground hover:text-default"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Aramayı kapat"
                  className="rounded-lg border px-2 py-1 text-[11px] font-semibold text-muted-foreground hover:text-default"
                >
                  Kapat
                </button>
              </div>

              {/* Sonuçlar veya popüler / hızlı erişim */}
              <div className="mt-2.5 max-h-[60vh] overflow-y-auto pr-0.5">
                {loading ? (
                  <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Konular ve dersler yükleniyor…</span>
                  </div>
                ) : normalizeSearchText(query).length < 2 ? (
                  <div className="flex flex-col gap-3 py-1">
                    {payload?.popular && payload.popular.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                          <TrendingUp className={`h-3.5 w-3.5 ${r.accent}`} aria-hidden="true" />
                          En çok arananlar:
                        </span>
                        {payload.popular.map((p) => (
                          <Link
                            key={`${p.term}:${p.href}`}
                            href={p.href}
                            onClick={() => handleSelectResult(p.term, p.href, 1)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-transform hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                          >
                            <Flame className="h-3 w-3 text-orange-500" aria-hidden="true" />
                            <span className="text-default">{p.term}</span>
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Hızlı erişim:
                      </span>
                      {QUICK_LINKS.map((q) => (
                        <Link
                          key={q.href}
                          href={q.href}
                          onClick={closeModal}
                          className={`rounded-full px-3 py-1 text-xs font-semibold text-default transition-transform hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                        >
                          {q.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  <div className="py-6 text-center">
                    <p className="text-sm font-semibold text-default">
                      &ldquo;{query.trim()}&rdquo; için sonuç bulunamadı.
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Farklı bir anahtar kelime deneyin veya{' '}
                      <Link href="/soru-bankasi" onClick={closeModal} className={`underline ${r.accent}`}>
                        Soru Bankası
                      </Link>
                      ndan sınıf seçin.
                    </p>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-2 pb-1">
                    {results.map((item) => {
                      const primaryHref = item.topicHref ?? item.soruHref ?? '/soru-bankasi';
                      const KindIcon = item.kind === 'yazili' ? FileText : item.kind === 'lesson' ? BookOpen : HelpCircle;
                      return (
                        <li
                          key={item.id}
                          className={`flex flex-col gap-2.5 rounded-xl p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${r.item}`}
                        >
                          <Link
                            href={primaryHref}
                            onClick={() => handleSelectResult(item.title, primaryHref, results.length)}
                            className="group flex min-w-0 w-full items-center gap-3 sm:w-auto sm:flex-1"
                          >
                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${r.tint}`}>
                              <KindIcon className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className={`block line-clamp-2 text-sm font-bold leading-snug text-default sm:truncate ${r.groupHoverAccent}`}>
                                {item.title}
                              </span>
                              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                                {item.subtitle}
                              </span>
                            </span>
                          </Link>

                          <div className="flex w-full items-center gap-2 sm:w-auto sm:shrink-0">
                            {item.topicHref && item.kind !== 'yazili' && (
                              <Link
                                href={item.topicHref}
                                onClick={() => handleSelectResult(item.title, item.topicHref!, results.length)}
                                className={`inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-center text-xs font-bold sm:flex-initial sm:py-1.5 ${r.btnGhost} ${r.btnText}`}
                              >
                                Konu Anlatımı
                              </Link>
                            )}
                            {item.soruHref && (
                              <Link
                                href={item.soruHref}
                                onClick={() => handleSelectResult(item.title, item.soruHref!, results.length)}
                                className={`inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-center text-xs font-bold text-white sm:flex-initial sm:py-1.5 ${r.btnNeon} ${r.btnText}`}
                              >
                                {item.questionCount > 0 ? `Soru Bankası (${item.questionCount})` : 'Soru Bankası'}
                              </Link>
                            )}
                            {item.kind === 'yazili' && item.topicHref && (
                              <Link
                                href={item.topicHref}
                                onClick={() => handleSelectResult(item.title, item.topicHref!, results.length)}
                                className={`inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-center text-xs font-bold text-white sm:flex-initial sm:py-1.5 ${r.btnNeon} ${r.btnText}`}
                              >
                                Yazılıyı Gör
                              </Link>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
