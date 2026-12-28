// Authentication Types
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  error: string | null;
}

export interface User {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  role: 'student' | 'teacher' | 'admin';
  gradeId?: number;
  schoolName?: string;
  createdAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  fullName: string;
  username: string;
  confirmPassword: string;
  // Öğrenci/öğretmen ayrımı artık AYNI formda (kullanıcı isteği, 2026-09-12) — role'e göre
  // ya gradeId (öğrenci) ya lessonIds (öğretmen, "hangi branş(lar)da ders veriyorsun") gelir.
  role: 'student' | 'teacher';
  gradeId?: number;
  highSchoolType?: 'anadolu' | 'fen' | 'sosyal_bilimler' | 'imam_hatip' | 'meslek';
  avatarUrl?: string;
  lessonIds?: number[];
  // Öğretmende zorunlu okul (2026-10-28, bkz. lib/teacherSchool.ts)
  school?: { cityId: number | null; districtId: number | null; schoolId: number | null; schoolName: string };
  // Bot koruması — sunucuda (app/api/auth/register) yeniden doğrulanır, bkz. authSecurity.ts
  honeypot: string;
  formRenderedAt: number;
  mathA: number;
  mathB: number;
  mathAnswer: string;
  // Gizlilik Politikası onayı (KVKK) — sunucuda da zorunlu, onay zamanı profiles.privacy_accepted_at'e yazılır.
  acceptedPrivacy: boolean;
}

export interface AuthViewModel {
  // State
  state: AuthState;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}
