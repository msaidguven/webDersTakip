'use client';

// Ana sayfa (GuestHomeV1) ve Soru Bankası merkezi (SoruBankasiHubClient) tarafından
// paylaşılan ortak UI parçaları (DRY UI): Sınıf sekmeleri ve konu/test satırları.
import type { ReactNode } from 'react';
import Link from "@/app/src/components/AppLink";
import { ArrowRight } from 'lucide-react';
import { SubjectIcon } from './SubjectIcon';
import r from '../robotic/robotic.module.css';

export interface GradeTabItem {
  id: string;
  level: number;
}

// Konu veya test satırı: gerçek konu görseli varsa o, yoksa ders ikonu. Bağlantısı varsa tıklanabilir.
export function TopicRow({
  title,
  subtitle,
  href,
  imageUrl,
  lessonName,
  trailing,
}: {
  title: string;
  subtitle: string;
  href: string | null;
  imageUrl: string | null;
  lessonName: string;
  trailing?: ReactNode;
}) {
  const body = (
    <>
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-12 w-16 shrink-0 rounded-lg bg-surface-elevated object-cover"
        />
      ) : (
        <span
          className={`flex h-12 w-16 shrink-0 items-center justify-center rounded-lg ${r.tint}`}
          aria-hidden="true"
        >
          <SubjectIcon lessonName={lessonName} variant="solid" size="sm" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold leading-snug text-default">
          {title}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          {subtitle}
        </span>
      </span>
      {trailing}
      {href && (
        <ArrowRight
          className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${r.accent}`}
          aria-hidden="true"
        />
      )}
    </>
  );
  const cls = `group flex items-center gap-3 rounded-xl p-2.5 ${r.item}`;
  if (!href) return <li className={cls}>{body}</li>;
  return (
    <li>
      <Link href={href} className={`${cls} hover:translate-x-0.5`}>
        {body}
      </Link>
    </li>
  );
}

// Sınıf sekmeleri (segment kontrol): yalnızca içeriği olan sınıflar.
// compact: dar yan sütunlarda (350px) 8 sınıfı 4x2 simetrik ızgarada 2 satıra sığdırır.
export function GradeTabs<T extends GradeTabItem>({
  grades,
  activeId,
  onSelect,
  label,
  compact = false,
}: {
  grades: T[];
  activeId: string;
  onSelect: (id: string) => void;
  label: string;
  compact?: boolean;
}) {
  if (grades.length < 2) return null;
  if (compact) {
    return (
      <div
        role="tablist"
        aria-label={label}
        className={`!grid w-full grid-cols-4 gap-1 ${r.tabs}`}
      >
        {grades.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={g.id === activeId}
            onClick={() => onSelect(g.id)}
            className={`${r.tab} !px-1.5 !py-1.5 text-center whitespace-nowrap ${g.id === activeId ? r.tabActive : ''}`}
          >
            {g.level}. Sınıf
          </button>
        ))}
      </div>
    );
  }
  return (
    <div
      role="tablist"
      aria-label={label}
      className={`w-fit max-w-full overflow-x-auto ${r.tabs}`}
    >
      {grades.map((g) => (
        <button
          key={g.id}
          type="button"
          role="tab"
          aria-selected={g.id === activeId}
          onClick={() => onSelect(g.id)}
          className={`${r.tab} ${g.id === activeId ? r.tabActive : ''}`}
        >
          {g.level}. Sınıf
        </button>
      ))}
    </div>
  );
}
