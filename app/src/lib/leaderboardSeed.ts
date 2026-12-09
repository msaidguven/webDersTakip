// GEÇİCİ DOLGU VERİSİ — kullanıcı talebi (2026-09-04): henüz yeterli gerçek
// öğrenci olmadığı için "Haftalık Sıralama" boş görünüyordu. Yeterli sayıda
// gerçek öğrenciye ulaşınca bu dosya silinsin ve leaderboard.ts'teki
// "GEÇİCİ SEED" bloğu kaldırılsın (bkz. leaderboard.ts).
//
// Buradaki isimler belirli/gerçek bir kişiye karşılık gelmiyor, rastgele
// üretilmiş rumuzlar. Sayılar haftanın başından (Pazartesi) o günkü tarihe
// kadar, isim+hafta+gün'e göre SABİT (deterministik) üretiliyor — yani
// sayfa her yenilendiğinde zıplamıyor, ama hafta ilerledikçe doğal biçimde
// artıyor ve her yeni haftada sıfırdan yeniden hesaplanıyor.

// 2026-09-26 kalibrasyonu: eskiden 45 kayıt × günde 9-33 soru (haftada ~125+) vardı —
// gerçek veride haftanın en aktif öğrencisi ~116 soruda kalırken listenin DİBİNE düşüyordu
// (116 soru ile 33. sıra), yani teşvik yerine caydırıyordu. Artık 12 kayıt, her gün 5-25 soru
// (kullanıcı kararı, 2026-09-26).
// 2026-10-02: gerçek öğrenciler artık tam adla göründüğü için sahte kayıtlar da tam ad; liste
// 12 → 20 (kullanıcı isteği, soyadları kullanıcının verdiği listeden).
const SEED_NAMES: Record<string, string> = {
  ahmet_demir23: 'Ahmet Demir', zeynep_kara56: 'Zeynep Kaya', elif_su19: 'Elif Yıldız', yusuf_aydin: 'Yusuf Aslan',
  ayse_nur34: 'Ayşe Yılmaz', emre_kaya07: 'Emre Doğan', irem_dogan: 'İrem Pamuk', kerem_ozturk15: 'Kerem Toprak',
  defne_avci: 'Defne Ay', kaan_sahin: 'Kaan Güneş', cinar_gunes14: 'Çınar Deniz', yagmur_ceylan: 'Yağmur Bayram',
  mert_ok: 'Mert Ok', ecrin_demir: 'Ecrin Demir', ali_yilmaz: 'Ali Yılmaz', nehir_kaya: 'Nehir Kaya',
  berk_aslan: 'Berk Aslan', asel_gunes: 'Asel Güneş', omer_dogan: 'Ömer Doğan', duru_toprak: 'Duru Toprak',
};

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return h;
}

// mulberry32 — küçük, hızlı, deterministik PRNG (aynı seed → aynı dizi).
function mulberry32(seed: number) {
  let s = seed;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weekStartMsIstanbul(weekStart: string): number {
  return new Date(`${weekStart}T00:00:00+03:00`).getTime();
}

// Her sahte öğrenciye anahtarından türetilen kalıcı bir çalışma temposu (0..1) verir;
// böylece kimi öğrenciler haftada ~25-45 soruda kalırken kimi ~80-120 soruya ulaşır,
// orta sıralarda aynı sayıda yığılma olmaz.
function getBotPace(key: string): { minDaily: number; maxDaily: number; activeChance: number } {
  const r = mulberry32(hashString(`pace:${key}`))();
  if (r < 0.30) {
    // Seyrek/düşük tempo (~20-45 soru/hafta)
    return { minDaily: 3, maxDaily: 8, activeChance: 0.72 };
  }
  if (r < 0.75) {
    // Orta tempo (~45-80 soru/hafta)
    return { minDaily: 6, maxDaily: 13, activeChance: 0.85 };
  }
  // Aktif/üst tempo (~75-120 soru/hafta)
  return { minDaily: 10, maxDaily: 19, activeChance: 0.94 };
}

// Seed anahtarı (ör. "ahmet_demir23") sayıların eski haftalarla tutarlı hash'ten türemesi için
// korunuyor; dışarıya sadece görünen isim çıkar.
//
// 2026-12-09 iyileştirmesi:
// - Gece 00:00'da toplu artış yerine her gün 08:00–22:45 (TR saati) arasına dağılmış
//   2-4 mikro oturum halinde kademeli artış (öğrenci saat ilerledikçe artar, gece durur).
// - Kişiye göre farklılaşan ve biraz daha düşük artış hızları (gerçek öğrencileri
//   rekabete teşvik eder, orta sıralardaki aynı sayı yığılmasını azaltır).
export function getSeedLeaderboardEntries(weekStart: string): { displayName: string; totalQuestions: number }[] {
  const startMs = weekStartMsIstanbul(weekStart);
  const nowMs = Date.now();
  const elapsedMs = Math.max(0, Math.min(7 * 86_400_000, nowMs - startMs));

  return Object.entries(SEED_NAMES).map(([key, displayName]) => {
    const rand = mulberry32(hashString(`${weekStart}:${key}`));
    const pace = getBotPace(key);
    let totalQuestions = 0;

    for (let day = 0; day < 7; day++) {
      const dayStartMs = day * 86_400_000;
      if (dayStartMs >= elapsedMs) break;

      // Bazı günler hiç soru çözmemiş gibi davran (daha doğal görünüm)
      const isActiveDay = rand() < pace.activeChance;
      const dailyTotal = isActiveDay
        ? pace.minDaily + Math.floor(rand() * (pace.maxDaily - pace.minDaily + 1))
        : 0;

      if (dailyTotal === 0) continue;

      // Günü 2 ile 4 arası gerçekçi çalışma oturumuna böl (08:00 – 22:45 TR saati)
      const sessionCount = dailyTotal <= 5 ? 2 : 2 + Math.floor(rand() * 3); // 2..4 oturum
      const sessionOffsetsMs: number[] = [];
      for (let s = 0; s < sessionCount; s++) {
        // 08:00 (480 dk) ile 22:45 (1365 dk) arasında rastgele dakika
        const minuteOfDay = 480 + Math.floor(rand() * 885);
        sessionOffsetsMs.push(dayStartMs + minuteOfDay * 60_000);
      }
      sessionOffsetsMs.sort((a, b) => a - b);

      // Günlük soruları oturumlara dağıt
      let remaining = dailyTotal;
      for (let s = 0; s < sessionCount; s++) {
        const isLast = s === sessionCount - 1;
        const maxForSlice = Math.max(1, remaining - (sessionCount - 1 - s));
        const chunk = isLast ? remaining : 1 + Math.floor(rand() * maxForSlice);
        remaining -= chunk;

        if (sessionOffsetsMs[s] <= elapsedMs) {
          totalQuestions += chunk;
        }
      }
    }

    return { displayName, totalQuestions };
  });
}

export function getSeedMonthlyLeaderboardEntries(monthStart: string): { displayName: string; totalQuestions: number }[] {
  const start = new Date(`${monthStart}T00:00:00+03:00`);
  const daysInMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  const monthStartMs = start.getTime();
  const nowMs = Date.now();

  return Object.entries(SEED_NAMES).map(([key, displayName]) => {
    const rand = mulberry32(hashString(`month:${monthStart}:${key}`));
    const pace = getBotPace(key);
    let totalQuestions = 0;
    for (let day = 0; day < daysInMonth; day++) {
      const dayMidMs = monthStartMs + day * 86_400_000 + 18 * 3_600_000;
      if (dayMidMs > nowMs && monthStartMs + day * 86_400_000 > nowMs) break;
      if (rand() < pace.activeChance) {
        totalQuestions += pace.minDaily + Math.floor(rand() * (pace.maxDaily - pace.minDaily + 1));
      }
    }
    return { displayName, totalQuestions };
  });
}
