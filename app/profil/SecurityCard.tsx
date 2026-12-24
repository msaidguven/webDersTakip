'use client';

import { useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { useRouter } from 'next/navigation';
import { KeyRound, LogOut, ShieldCheck, Trash2, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { PasswordField } from '@/app/src/components/auth/PasswordField';
import { MIN_PASSWORD_LENGTH, translateSupabasePasswordError, validatePassword } from '@/app/src/lib/password';
import { offerToSaveCredential } from '@/app/src/lib/browserCredentials';
import r from '@/app/src/components/robotic/robotic.module.css';

export function SecurityCard({
  email,
  deletionRequestedAt,
}: {
  email: string | null | undefined;
  deletionRequestedAt?: string | null;
}) {
  const router = useRouter();
  const { user, supabase } = useAuth();
  const [editingPassword, setEditingPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  const provider = user?.app_metadata?.provider;
  const providerLabel = provider === 'google' ? 'Google hesabı ile giriş' : 'E-posta ve şifre';

  async function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setNotice(null);
    const pwdErr = validatePassword(password);
    if (pwdErr) {
      setNotice({ kind: 'error', text: pwdErr });
      return;
    }
    if (password !== confirm) {
      setNotice({ kind: 'error', text: 'Şifreler eşleşmiyor.' });
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) {
      setNotice({
        kind: 'error',
        text: translateSupabasePasswordError(error, 'Şifre güncellenemedi. Güvenlik için yeniden giriş yapıp tekrar deneyebilirsin.'),
      });
      return;
    }
    if (email) await offerToSaveCredential(email, password);
    setPassword('');
    setConfirm('');
    setEditingPassword(false);
    setNotice({ kind: 'success', text: 'Şifren güncellendi.' });
  }

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      router.push('/');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* OTURUM VE ŞİFRE */}
      <section className={`p-5 sm:p-6 ${r.panel}`}>
        <h2 className={`mb-5 text-lg font-bold uppercase text-default ${r.display}`}>Güvenlik ve oturum</h2>

        <div className="flex flex-col gap-5 [&>*+*]:border-t [&>*+*]:border-default [&>*+*]:pt-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-default">Giriş yöntemi</p>
              <p className="truncate text-sm text-muted-foreground">
                {email || 'E-posta yok'} · {providerLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <KeyRound className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-default">Şifre</p>
                  <p className="text-sm text-muted-foreground">
                    {provider === 'google'
                      ? 'İstersen e-posta ile de giriş yapabilmek için bir şifre belirleyebilirsin.'
                      : 'Hesabın için yeni bir şifre belirleyebilirsin.'}
                  </p>
                </div>
              </div>
              {!editingPassword && (
                <button
                  type="button"
                  onClick={() => { setNotice(null); setEditingPassword(true); }}
                  className={`inline-flex min-h-10 items-center rounded-xl px-4 text-sm font-semibold ${r.btnGhost}`}
                >
                  {provider === 'google' ? 'Şifre belirle' : 'Şifre değiştir'}
                </button>
              )}
            </div>

            {notice && (
              <p
                role={notice.kind === 'error' ? 'alert' : 'status'}
                className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
                  notice.kind === 'success'
                    ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500'
                    : 'border-red-500/20 bg-red-500/10 text-red-500'
                }`}
              >
                {notice.text}
              </p>
            )}

            {editingPassword && (
              <form onSubmit={handlePasswordSave} className="mt-1 space-y-4 rounded-xl border border-default bg-surface p-4">
                <input type="email" name="email" autoComplete="username" value={email ?? ''} readOnly hidden />
                <PasswordField
                  id="settings-new-password"
                  label="Yeni şifre"
                  value={password}
                  onChange={setPassword}
                  autoComplete="new-password"
                  placeholder={`En az ${MIN_PASSWORD_LENGTH} karakter`}
                  showStrength
                  onGenerate={(pwd) => { setPassword(pwd); setConfirm(pwd); }}
                />
                <PasswordField
                  id="settings-confirm-password"
                  label="Yeni şifre (tekrar)"
                  value={confirm}
                  onChange={setConfirm}
                  autoComplete="new-password"
                  placeholder="Aynısını yaz"
                  invalid={!!confirm && confirm !== password}
                />
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => { setEditingPassword(false); setPassword(''); setConfirm(''); setNotice(null); }}
                    className="min-h-11 rounded-xl border border-default bg-surface px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-elevated disabled:opacity-50"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="min-h-11 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {saving ? 'Kaydediliyor…' : 'Şifremi güncelle'}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-500/10 text-muted-foreground">
                <LogOut className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-default">Oturumu kapat</p>
                <p className="text-sm text-muted-foreground">Bu cihazdaki oturumundan güvenli şekilde çıkış yap.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-muted-foreground transition-colors hover:text-red-500 disabled:opacity-50 ${r.item}`}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" /> {signingOut ? 'Çıkılıyor…' : 'Çıkış yap'}
            </button>
          </div>
        </div>
      </section>

      {/* HESAP SİLME */}
      <section className={`flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6 ${r.panel}`}>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
            {deletionRequestedAt ? <AlertTriangle className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" /> : <Trash2 className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />}
          </span>
          <div>
            <p className="font-semibold text-default">
              {deletionRequestedAt ? 'Hesap silme talebi aktif' : 'Hesabımı sil'}
            </p>
            <p className="text-sm text-muted-foreground">
              {deletionRequestedAt
                ? 'Hesabın 30 günlük bekleme sürecinde. İstersen işlemi geri alabilirsin.'
                : 'Hesabını ve tüm verilerini 30 gün içinde kalıcı olarak silmek için talep oluştur.'}
            </p>
          </div>
        </div>
        <Link
          href="/hesap-silme"
          className="inline-flex min-h-10 items-center rounded-xl border border-red-500/30 bg-red-500/10 px-4 text-sm font-semibold text-red-500 transition-colors hover:bg-red-500/15"
        >
          {deletionRequestedAt ? 'Talebi yönet →' : 'Hesap silme sayfasına git →'}
        </Link>
      </section>
    </div>
  );
}
