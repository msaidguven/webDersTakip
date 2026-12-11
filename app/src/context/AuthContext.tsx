// app/src/context/AuthContext.tsx

'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { SupabaseClient, User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useViewAs, type ViewAsRole } from '../lib/viewAs';

interface AuthContextType {
  // Admin "misafir olarak gör" seçtiyse null (bkz. lib/viewAs.ts); gerçek oturum realUser'da.
  user: User | null;
  realUser: User | null;
  // Admin'in seçtiği görünüm rolü (yalnız görünüm; yetki değil). Gerçek rol useRealProfileRole'da.
  viewAs: ViewAsRole | null;
  loading: boolean;
  isAuthenticated: boolean;
  supabase: SupabaseClient;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  clearSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [supabase] = useState(() => createClient());
  const router = useRouter();

  const clearSession = async () => {
    // Local storage'daki token'ları temizle
    if (typeof window !== 'undefined') {
      localStorage.removeItem('supabase.auth.token');
      localStorage.removeItem('supabase.auth.refreshToken');
    }
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();

      // Refresh token hatası kontrolü
      if (error) {
        console.error('Session hatası:', error);

        // Refresh token hatası varsa oturumu temizle
        if (error.message?.includes('Refresh Token') ||
          error.message?.includes('Invalid Refresh Token')) {
          await clearSession();
          setLoading(false);
          return;
        }
      }

      setUser(session?.user || null);
    } catch (error) {
      console.error('Refresh user hatası:', error);
      // Beklenmeyen hata durumunda da temizle
      await clearSession();
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      await clearSession();
    } catch (error) {
      console.error('Sign out hatası:', error);
      // Hata olsa bile localStorage'ı temizle
      await clearSession();
    }
  };

  useEffect(() => {
    // İlk yüklemede session kontrolü
    refreshUser();

    // Auth state değişikliklerini dinle
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth event:', event);

        // Token yenileme başarısız olduysa
        if (event === 'TOKEN_REFRESHED') {
          console.log('Token başarıyla yenilendi');
          setUser(session?.user || null);
          setLoading(false);
          return;
        }

        // Oturum sonlandıysa veya refresh token hatası varsa. router.refresh() ile
        // App Router'ın istemci tarafı segment önbelleği temizlenmezse, çıkış
        // yapıldıktan sonra sayfayı yenilemeden gezinen kullanıcı hâlâ önceki
        // oturumdan kalan (önbelleklenmiş) ekranı görmeye devam edebiliyordu.
        if (event === 'SIGNED_OUT') {
          await clearSession();
          setLoading(false);
          router.refresh();
          return;
        }

        // Kullanıcı silinirse (manuel kontrol)
        if (session?.user === null && event !== 'INITIAL_SESSION') {
          await clearSession();
          setLoading(false);
          return;
        }

        // Normal durumlar
        setUser(session?.user || null);
        setLoading(false);
      }
    );

    // Sekmeler arası çıkış senkronizasyonu BroadcastChannel'a dayanıyor (supabase-js
    // GoTrueClient) — bu genelde çalışır ama pasif bir mekanizma: mesaj kaçırılırsa veya
    // sekme arka planda kısıtlanmışsa, bir sekmede çıkış yapılırken açık kalan DİĞER sekme
    // "giriş yapılmış" gibi görünmeye devam edip eski/kişisel veriyi göstermeye devam
    // edebiliyordu (bkz. kullanıcının 2026-09-02 tarihli gözlemi: iki sekme açıkken birinde
    // çıkış yapınca diğerinde üniteler/konular görünmeye devam ediyordu). Çerezler sekmeler
    // arasında paylaşılan gerçek depolama olduğu için, sekme tekrar öne gelince oturumu
    // zorla yeniden okumak (getSession) bunu BroadcastChannel'dan bağımsız olarak düzeltir.
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshUser();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      subscription.unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [supabase, router]);

  const viewAs = useViewAs(user?.id);
  const visibleUser = viewAs === 'guest' ? null : user;

  useEffect(() => {
    if (!loading) {
      delete document.documentElement.dataset.authPending;
    }
  }, [loading]);

  return (
    <AuthContext.Provider
      value={{
        user: visibleUser,
        realUser: user,
        viewAs,
        loading,
        isAuthenticated: !!visibleUser,
        supabase,
        signOut,
        refreshUser,
        clearSession
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}