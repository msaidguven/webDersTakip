export interface PresetAvatar {
  id: string;
  url: string;
  label: string;
}

export const PRESET_AVATARS: readonly PresetAvatar[] = [
  { id: 'avatar-01', url: '/avatars/avatar-01.webp', label: 'Mor bereli ve gözlüklü öğrenci' },
  { id: 'avatar-02', url: '/avatars/avatar-02.webp', label: 'Kulaklıklı kıvırcık saçlı öğrenci' },
  { id: 'avatar-03', url: '/avatars/avatar-03.webp', label: 'Örgülü saçlı göz kırpan öğrenci' },
  { id: 'avatar-04', url: '/avatars/avatar-04.webp', label: 'Roket rozetli sarışın öğrenci' },
  { id: 'avatar-05', url: '/avatars/avatar-05.webp', label: 'Bandanalı ve gözlüklü öğrenci' },
  { id: 'avatar-06', url: '/avatars/avatar-06.webp', label: 'Ters şapkalı çizgili tişörtlü öğrenci' },
  { id: 'avatar-07', url: '/avatars/avatar-07.webp', label: 'Çift topuzlu ve gözlüklü öğrenci' },
  { id: 'avatar-08', url: '/avatars/avatar-08.webp', label: 'Hardal bereli sırt çantalı öğrenci' },
  { id: 'avatar-09', url: '/avatars/avatar-09.webp', label: 'Lila başörtülü ve gözlüklü öğrenci' },
  { id: 'avatar-10', url: '/avatars/avatar-10.webp', label: 'Mikrofonlu kulaklıklı öğrenci' },
  { id: 'avatar-11', url: '/avatars/avatar-11.webp', label: 'Kırmızı bereli ressam öğrenci' },
  { id: 'avatar-12', url: '/avatars/avatar-12.webp', label: 'Gözlüklü bordo kapüşonlu öğrenci' },
];

export const TEACHER_PRESET_AVATARS: readonly PresetAvatar[] = [
  { id: 'teacher-01', url: '/avatars/teacher-01.webp', label: 'Sarı hırkalı gözlüklü kadın öğretmen' },
  { id: 'teacher-02', url: '/avatars/teacher-02.webp', label: 'Sakallı ceketli erkek öğretmen' },
  { id: 'teacher-03', url: '/avatars/teacher-03.webp', label: 'Yeşil şallı gözlüklü kadın öğretmen' },
  { id: 'teacher-04', url: '/avatars/teacher-04.webp', label: 'Kır saçlı gözlüklü erkek öğretmen' },
  { id: 'teacher-05', url: '/avatars/teacher-05.webp', label: 'Fırçalı topuzlu sanat öğretmeni' },
  { id: 'teacher-06', url: '/avatars/teacher-06.webp', label: 'Yeşil kazaklı gözlüklü erkek öğretmen' },
  { id: 'teacher-07', url: '/avatars/teacher-07.webp', label: 'Açık mavi başörtülü gözlüklü kadın öğretmen' },
  { id: 'teacher-08', url: '/avatars/teacher-08.webp', label: 'Kırmızı ceketli sarışın kadın öğretmen' },
  { id: 'teacher-09', url: '/avatars/teacher-09.webp', label: 'Bordo kazaklı gözlüklü erkek öğretmen' },
  { id: 'teacher-10', url: '/avatars/teacher-10.webp', label: 'Mavi kazaklı kır saçlı kadın öğretmen' },
  { id: 'teacher-11', url: '/avatars/teacher-11.webp', label: 'Elma rozetli sarı ceketli kadın öğretmen' },
  { id: 'teacher-12', url: '/avatars/teacher-12.webp', label: 'Ekose gömlekli sakallı erkek öğretmen' },
];

export const DEFAULT_STUDENT_AVATAR_URL = '/avatars/avatar-08.webp';
export const DEFAULT_TEACHER_AVATAR_URL = '/avatars/teacher-01.webp';

const PRESET_AVATAR_URL_SET = new Set([
  ...PRESET_AVATARS.map((a) => a.url),
  ...TEACHER_PRESET_AVATARS.map((a) => a.url),
]);

export function isPresetAvatarUrl(url: string): boolean {
  return PRESET_AVATAR_URL_SET.has(url);
}
