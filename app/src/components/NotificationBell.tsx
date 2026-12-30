'use client';

import React from 'react';
import Link from "@/app/src/components/AppLink";
import { Icon } from './icons';
import { useAuth } from '../context/AuthContext';
import { useDismissOnBack } from '../hooks/useDismissOnBack';

type Notification = {
  id: number;
  title: string;
  body: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
};


function formatRelative(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return 'az önce';
  if (mins < 60) return `${mins} dk önce`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} sa önce`;
  return new Date(iso).toLocaleDateString('tr-TR');
}

// Header'daki bildirim zili. Projede henüz Supabase Realtime kullanılmıyor (ilk
// eklendiğinde bilinçli bir tercih — bkz. commit notu); cevaplar zaten dakikalar
// süren bir kuyruktan geldiği için (bkz. /api/rag/process-queue) sayfa açılışında/zile
// tıklanınca okumak kullanıcı için yeterli, realtime'ın karmaşıklığını haklı
// çıkarmıyor. Okuma/okundu-işaretleme doğrudan client'tan RLS ile yapılıyor
// (bkz. supabase/migrations/notifications.sql) — ayrı bir API route'una gerek yok,
// sadece kendi satırlarına dokunabiliyor.
// Sayfa geçişlerinde NotificationBell yeniden mount olunca aynı kullanıcının bildirimlerini
// her seferinde Supabase'den tekrar çekmemek için kısa bellek içi önbellek (60 sn). Zile
// tıklandığında `load(true)` ile her zaman canlı veri okunur.
const NOTIF_CACHE_TTL_MS = 60_000;
let notifCache: { userId: string; fetchedAt: number; items: Notification[] } | null = null;

export function NotificationBell() {
  const { isAuthenticated, user, supabase } = useAuth();
  const [items, setItems] = React.useState<Notification[]>(() => {
    if (user?.id && notifCache && notifCache.userId === user.id && Date.now() - notifCache.fetchedAt < NOTIF_CACHE_TTL_MS) {
      return notifCache.items;
    }
    return [];
  });
  const [isOpen, setIsOpen] = React.useState(false);
  useDismissOnBack(isOpen, () => setIsOpen(false));
  const [expandedId, setExpandedId] = React.useState<number | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((n) => !n.read_at).length;

  const load = React.useCallback(async (force = false) => {
    if (!user?.id) return;
    if (!force && notifCache && notifCache.userId === user.id && Date.now() - notifCache.fetchedAt < NOTIF_CACHE_TTL_MS) {
      return;
    }
    const { data } = await supabase
      .from('notifications')
      .select('id, title, body, link, read_at, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20);
    const nextItems = (data as Notification[] | null) || [];
    notifCache = { userId: user.id, fetchedAt: Date.now(), items: nextItems };
    setItems(nextItems);
  }, [supabase, user]);

  // Arkada sorgulama YOK (kullanıcı kararı, 2026-10-03): bildirimler veritabanında durduğu için sayfa
  // açılışında bir kez, bir de zile tıklanınca (liste açılırken) okunur. Önceden 30 sn'de bir koşulsuz
  // sorguluyordu — arka planda açık kalan tek sekmeyle günde ~2.900 istek, Supabase API isteklerinin
  // en büyük kalemiydi. Bekleyen @hocam cevabını sayfadaki tartışma bölümü zaten kendisi takip ediyor.
  React.useEffect(() => {
    if (!isAuthenticated || !user?.id) return;
    if (notifCache && notifCache.userId === user.id && Date.now() - notifCache.fetchedAt < NOTIF_CACHE_TTL_MS) {
      return;
    }
    let active = true;
    void supabase
      .from('notifications')
      .select('id, title, body, link, read_at, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (!active) return;
        const nextItems = (data as Notification[] | null) || [];
        notifCache = { userId: user.id, fetchedAt: Date.now(), items: nextItems };
        setItems(nextItems);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated, supabase, user?.id]);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  async function markRead(notification: Notification) {
    if (notification.read_at) return;
    const now = new Date().toISOString();
    setItems((prev) => {
      const next = prev.map((n) => (n.id === notification.id ? { ...n, read_at: now } : n));
      if (notifCache && user?.id && notifCache.userId === user.id) notifCache = { ...notifCache, items: next };
      return next;
    });
    await supabase.from('notifications').update({ read_at: now }).eq('id', notification.id);
  }

  async function markAllRead() {
    if (!user?.id || unreadCount === 0) return;
    const now = new Date().toISOString();
    setItems((prev) => {
      const next = prev.map((n) => (n.read_at ? n : { ...n, read_at: now }));
      if (notifCache && notifCache.userId === user.id) notifCache = { ...notifCache, items: next };
      return next;
    });
    await supabase.from('notifications').update({ read_at: now }).eq('user_id', user.id).is('read_at', null);
  }

  async function deleteNotification(id: number) {
    setItems((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (notifCache && user?.id && notifCache.userId === user.id) notifCache = { ...notifCache, items: next };
      return next;
    });
    await supabase.from('notifications').delete().eq('id', id);
  }

  // Misafirde zil gizli (2026-10-04, kullanıcı isteği): bildirimler yalnız üyelere gelir.
  if (!isAuthenticated) return null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => {
          if (!isOpen) load(true);
          setIsOpen((open) => !open);
        }}
        aria-label="Bildirimler"
        className="relative w-10 h-10 rounded-xl bg-surface border border-default flex items-center justify-center hover:bg-surface-elevated hover:border-default/20 active:scale-95 transition-all"
      >
        <Icon name="bell" className="text-muted-foreground" size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          // Zil header'ın en sağındaki eleman değil (ThemeToggle/profil ondan sonra
          // geliyor) — mobilde "right-0" bu yüzden panel'i buton hizasında bırakıp
          // ekranın kenarından taşırıyordu ("yanda açılıyor", kullanıcı bildirimi
          // 2026-09-03). Mobilde artık viewport'a göre sabitlenmiş, header'ın hemen
          // altında tam genişlikte bir sayfa; sm: ve üstünde eski buton-hizalı dropdown.
          className="fixed left-3 right-3 top-[64px] z-[60] rounded-xl border border-zinc-200 dark:border-default bg-white dark:bg-surface shadow-lg overflow-hidden
            sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80 sm:max-w-[90vw]"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-default">
            <span className="text-sm font-semibold text-default">Bildirimler</span>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs text-indigo-500 hover:text-indigo-400 font-medium">
                Tümünü okundu yap
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {items.length === 0 ? (
              <p className="px-4 py-6 text-sm text-muted-foreground text-center">Henüz bildirimin yok.</p>
            ) : (
              items.map((n) => {
                const isExpanded = expandedId === n.id;
                const content = (
                  <div className="flex items-start gap-2">
                    {!n.read_at && <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-default truncate">{n.title}</p>
                      {n.body && (
                        <p className={`text-xs text-muted-foreground mt-0.5 ${isExpanded ? 'whitespace-pre-line' : 'line-clamp-2'}`}>
                          {n.body}
                        </p>
                      )}
                      <p className="text-[11px] text-muted-foreground mt-1">{formatRelative(n.created_at)}</p>
                    </div>
                  </div>
                );
                return (
                  <div
                    key={n.id}
                    className={`flex items-start gap-1 pl-4 pr-2 py-3 border-b border-zinc-100 dark:border-default/50 last:border-0 hover:bg-zinc-50 dark:hover:bg-surface-elevated transition-colors ${
                      !n.read_at ? 'bg-indigo-50/60 dark:bg-indigo-500/5' : ''
                    }`}
                  >
                    {n.link ? (
                      <Link
                        href={n.link}
                        onClick={() => {
                          markRead(n);
                          setIsOpen(false);
                        }}
                        className="block min-w-0 flex-1"
                      >
                        {content}
                      </Link>
                    ) : (
                      <button
                        onClick={() => {
                          markRead(n);
                          setExpandedId((prev) => (prev === n.id ? null : n.id));
                        }}
                        className="block min-w-0 flex-1 text-left"
                      >
                        {content}
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(n.id)}
                      aria-label="Bildirimi sil"
                      className="shrink-0 mt-0.5 p-1 rounded text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    >
                      <Icon name="x" size={14} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
          <div className="border-t border-zinc-200 dark:border-default px-4 py-2.5 bg-zinc-50/70 dark:bg-surface-elevated/40">
            <Link
              href="/geri-bildirimlerim"
              onClick={() => setIsOpen(false)}
              className="block text-center text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Geri Bildirimlerim & Yeni Bildirim →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
