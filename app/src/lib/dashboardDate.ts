// user_time_based_stats.period_date bir "date" kolonu (saat/timezone taşımıyor); bu yüzden
// tarihi ISO string'in gün kısmıyla değil, yerel takvim gününe göre üretiyoruz — aksi halde
// UTC'ye çeviren toISOString() gece yarısına yakın saatlerde bir gün kayabilir.
export function toDateString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function todayDateString(): string {
  return toDateString(new Date());
}

// user_time_based_stats'ın haftalık satırlarındaki period_date, o haftanın Pazartesi'si
// (Türkiye/Avrupa haftası) — lider tablosu sorgusu bu tarihle eşleşmeli.
export function currentWeekStartDateString(): string {
  const now = new Date();
  const day = now.getDay(); // 0=Pazar, 1=Pazartesi, ... 6=Cumartesi
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);
  return toDateString(monday);
}

/** Verilen haftanın (YYYY-MM-DD) `weeksAgo` hafta önceki Pazartesi tarihini döndürür. */
export function shiftWeekStartDateString(weekStart: string, weeksDelta: number): string {
  const d = new Date(`${weekStart}T00:00:00`);
  d.setDate(d.getDate() + weeksDelta * 7);
  return toDateString(d);
}

export function previousWeekStartDateString(): string {
  return shiftWeekStartDateString(currentWeekStartDateString(), -1);
}

const SHORT_MONTHS_TR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const FULL_MONTHS_TR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

/** Geçen takvim ayının 1. gününü (YYYY-MM-01) döndürür. */
export function previousMonthStartDateString(): string {
  const now = new Date();
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return toDateString(prev);
}

/** Ay başlangıcı (YYYY-MM-01) tarihinden Türkçe ay etiketi üretir ("Kasım", farklı yıldaysa "Kasım 2025"). */
export function formatMonthLabel(monthStart: string): string {
  const d = new Date(`${monthStart}T00:00:00`);
  const name = FULL_MONTHS_TR[d.getMonth()];
  return d.getFullYear() === new Date().getFullYear() ? name : `${name} ${d.getFullYear()}`;
}

/** Haftanın Pazartesi tarihinden kompakt Türkçe aralık etiketi üretir ("30 Kas – 6 Ara" veya "7 – 13 Ara"). */
export function formatWeekRangeLabel(weekStart: string): string {
  const start = new Date(`${weekStart}T00:00:00`);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const sDay = start.getDate();
  const eDay = end.getDate();
  const sMonth = SHORT_MONTHS_TR[start.getMonth()];
  const eMonth = SHORT_MONTHS_TR[end.getMonth()];
  if (start.getMonth() === end.getMonth()) {
    return `${sDay} – ${eDay} ${eMonth}`;
  }
  return `${sDay} ${sMonth} – ${eDay} ${eMonth}`;
}
