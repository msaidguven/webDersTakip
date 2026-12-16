// Soru bankası sayfalarının sağ sütunundaki hiyerarşi gezinmesi (2026-10-03, kullanıcı isteği):
// sınıfın dersleri / dersin üniteleri / ünitenin konuları — TÜMÜ listelenir, bulunulan yer vurgulu
// ("buradasın"). Bulunulan sayfanın kendisi link değildir (aria-current="page"); üst seviyedeki
// vurgulu öğe (ör. konu sayfasındaki ünite) kendi sayfasına link olarak kalır.
// Sunucu bileşeni — tamamı ISR HTML'inde, iç linkleme (SEO) için.
import Link from "@/app/src/components/AppLink";
import { NeonSubjectIcon } from './robotic/NeonSubjectIcon';
import r from './robotic/robotic.module.css';

export interface SoruBankasiNavItem {
  key: string | number;
  href: string;
  label: string;
  /** Üst satır, ör. "2. ünite". */
  eyebrow?: string;
  meta: string;
  /** Görsel yoksa dersin ikonu (neon kutuda). */
  imageUrl?: string | null;
  /** Görsel/ikon yerine kısa metin rozeti (ör. sınıf numarası "6"). */
  badge?: string;
  /** Hangi dersin ikonu çizilecek (badge varsa kullanılmaz). */
  lessonName: string;
  current: boolean;
  /** current öğe bu sayfanın kendisi mi (link değil) yoksa üst seviye mi (link kalır). */
  isPage?: boolean;
}

function Visual({ item }: { item: SoruBankasiNavItem }) {
  if (item.badge) {
    return (
      <span className={`h-10 w-14 shrink-0 text-base ${r.chipBox}`} aria-hidden="true">
        {item.badge}
      </span>
    );
  }
  if (item.imageUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={item.imageUrl} alt="" loading="lazy" decoding="async" className="h-10 w-14 shrink-0 rounded-lg bg-surface-elevated object-cover" />;
  }
  return <NeonSubjectIcon lessonName={item.lessonName} className="h-10 w-14" iconClassName="h-[18px] w-[18px]" />;
}

export function SoruBankasiNavList({ id, title, items, footer }: { id: string; title: string; items: SoruBankasiNavItem[]; footer?: React.ReactNode }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={id} className={`p-4 ${r.panel}`}>
      <h2 id={id} className={r.label}>{title}</h2>
      <ol className="mt-3 flex flex-col gap-2">
        {items.map((item) => {
          const body = (
            <>
              <Visual item={item} />
              <span className="min-w-0 flex-1">
                {(item.eyebrow || item.current) && (
                  <span className={`block text-xs font-semibold ${item.current ? r.accent : 'text-muted-foreground'}`}>
                    {[item.eyebrow, item.current ? 'buradasın' : null].filter(Boolean).join(' · ')}
                  </span>
                )}
                <span
                  className={`block break-words text-sm font-semibold leading-snug ${
                    item.current ? 'text-default' : `text-default ${r.groupHoverAccent}`
                  }`}
                >
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground">{item.meta}</span>
              </span>
            </>
          );
          const base = `flex items-center gap-3 rounded-xl p-2 ${r.item}`;
          const currentCls = `${r.neonBorder} ${r.tint}`;
          return (
            <li key={item.key}>
              {item.current && item.isPage ? (
                <div aria-current="page" className={`${base} ${currentCls}`}>
                  {body}
                </div>
              ) : (
                <Link
                  href={item.href}
                  aria-current={item.current ? 'location' : undefined}
                  className={`group ${base} transition-colors ${item.current ? currentCls : r.itemHover}`}
                >
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      {footer && <div className={`mt-4 flex flex-col gap-1.5 border-t pt-3 text-sm ${r.divider}`}>{footer}</div>}
    </section>
  );
}
