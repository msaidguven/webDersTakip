'use client';

// Üye profil kartı göster/gizle (2026-10-20, kullanıcı kararı: varsayılan AÇIK, isteyen gizler; metin
// kısa ve korkutmayan — uzun izin açıklaması çocukları tedirgin ediyordu).
// Açıkken diğer üyeler sıralamada adına tıklayıp kartını görür: ad, fotoğraf, sınıf, seri, soru sayıları.
// Kullanıcı adı, e-posta, okul, il/ilçe hiçbir zaman görünmez (bkz. public_profile_card.sql).
// Profil sayfasında ve Ayarlar → Hesap'ta aynı bileşen kullanılır.
import Link from "@/app/src/components/AppLink";
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { clearMyProfileCache } from '@/app/src/lib/myProfileClient';
import r from '@/app/src/components/robotic/robotic.module.css';

export function PublicProfileToggle({
  slug,
  initialOn,
  onChange,
  variant = 'card',
}: {
  slug: string | null;
  initialOn: boolean;
  onChange?: (on: boolean) => void;
  variant?: 'card' | 'inline';
}) {
  const [on, setOn] = useState(initialOn);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = async () => {
    const next = !on;
    setSaving(true);
    setError(null);
    setOn(next); // iyimser; hata olursa geri alınır
    try {
      const res = await fetch('/api/profile/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patch: { public_profile: next } }),
      });
      if (!res.ok) throw new Error();
      clearMyProfileCache();
      onChange?.(next);
    } catch {
      setOn(!next);
      setError('Kaydedilemedi, tekrar dener misin?');
    } finally {
      setSaving(false);
    }
  };

  const switchEl = (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby="profil-gorunurluk"
      disabled={saving}
      onClick={() => void toggle()}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors disabled:opacity-60 ${on ? `${r.btnNeon} border-transparent` : 'border-[var(--edge)] bg-[var(--track)]'}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );

  if (variant === 'inline') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--edge)] pt-4">
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <span className={`inline-flex items-center gap-1.5 font-semibold ${on ? r.accent : 'text-muted-foreground'}`} aria-live="polite">
            {on ? <Eye className="h-4 w-4 shrink-0" aria-hidden="true" /> : <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span id="profil-gorunurluk">{on ? 'Profil kartım görünür' : 'Profil kartım gizli'}</span>
          </span>
          {slug && (
            <>
              <span className="text-muted-foreground/50" aria-hidden="true">·</span>
              <Link href={`/uye/${slug}`} className={`font-semibold hover:underline ${r.accent}`}>
                Başarı kartımı gör →
              </Link>
            </>
          )}
          {error && <span role="alert" className="text-xs font-semibold text-red-500">{error}</span>}
        </div>
        {switchEl}
      </div>
    );
  }

  return (
    <section aria-labelledby="profil-gorunurluk" className={`flex flex-col gap-4 p-5 sm:p-6 ${r.panel} ${on ? r.neonBorder : ''}`}>
      <div className="flex items-start gap-4">
        <span className={`h-11 w-11 shrink-0 ${r.chipBox}`} aria-hidden="true">
          {on ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="profil-gorunurluk" className={`text-base font-bold uppercase text-default ${r.display}`}>Profil kartım</h2>
          <p className={`mt-0.5 text-sm font-semibold ${on ? r.accent : 'text-muted-foreground'}`} aria-live="polite">
            {on ? 'Profilin görünür' : 'Profilin gizli'}
          </p>
        </div>
        {switchEl}
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-red-500">{error}</p>}
      {slug && (
        <Link href={`/uye/${slug}`} className={`w-fit text-sm font-semibold hover:underline ${r.accent}`}>
          Başarı kartımı gör ve paylaş →
        </Link>
      )}
    </section>
  );
}
