import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const TOOLS = [
  {
    name: 'Resmî Kurum Web Siteleri',
    desc: 'Doğrulanıp onaylanmış, en güvenilir birincil verileri sunar.',
    badge: 'Çok Güvenilir',
    color: '#059669',
    bg: '#ecfdf5',
  },
  {
    name: 'Akademik Yayınlar & Üniversite Tezleri',
    desc: 'Bilimsel araştırmalara ve kanıtlara dayalı bilgiler içerir.',
    badge: 'Bilimsel',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    name: 'Kütüphane Kitapları & İstatistik Ekranları',
    desc: 'Sorgulanabilir, düzenli ve kalıcı referans kaynaklarıdır.',
    badge: 'Referans',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    name: 'Arama Motorları & Yapay Zekâ Araçları',
    desc: 'Hızlı ön bilgi sunar ancak doğruluğu garanti etmez; mutlaka teyit edilmelidir.',
    badge: 'Ön Bilgi · Doğrula!',
    color: '#d97706',
    bg: '#fffbeb',
  },
];

export default function Slide06Tools(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="4. Bölüm · Bilgiye Ulaşma Araçları">
      <div className="grid h-full grid-cols-12 gap-4">
        {/* Sol kolon: Bilgi Toplama Araçları */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TOOLS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border-2 p-3"
                style={{ borderColor: t.color, backgroundColor: t.bg }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">{t.name}</h3>
                  <span
                    className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-black text-white"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-slate-800 leading-snug">{t.desc}</p>
              </div>
            ))}
          </div>

          {/* Kendi Verimiz & Düzenleme Araçları */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border-2 border-slate-200 bg-white p-3">
              <span className="inline-block rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-black text-white">
                Anket Formları
              </span>
              <p className="mt-1.5 text-xs font-semibold text-slate-700 leading-snug">
                Kendi gözlem ve kullanıcı verilerimizi doğrudan toplamak için kullanılır.
              </p>
            </div>
            <div className="rounded-xl border-2 border-slate-200 bg-white p-3">
              <span className="inline-block rounded-md bg-indigo-700 px-2 py-0.5 text-[10px] font-black text-white">
                Tablolama Programları
              </span>
              <p className="mt-1.5 text-xs font-semibold text-slate-700 leading-snug">
                Toplanan verileri düzenli kaydetmeye, sıralamaya ve kategorize etmeye yarar.
              </p>
            </div>
          </div>

          <div className="rounded-xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-950">
            İpucu: Tek bir kaynakla yetinmeyip farklı kaynaklardan arama yapmak veri güvenilirliğini destekler.
          </div>
        </div>

        {/* Sağ kolon: Anahtar Sözcük Seçimi SVG Karşılaştırması */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="flex-1 min-h-0 rounded-2xl border-2 border-slate-200 bg-white p-3.5 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-md bg-amber-600 px-2 py-0.5 text-[10px] font-black uppercase text-white">
                Düşün · Anahtar Sözcük Seçimi
              </span>
              <h3 className="mt-1 text-sm font-black text-slate-900">
                Doğru Anahtar Sözcük Sonucu Nasıl Değiştirir?
              </h3>
            </div>

            <svg
              viewBox="0 0 400 220"
              className="my-1 w-full flex-1 min-h-0"
              role="img"
              aria-label="Genel arama ile net anahtar sözcük aramasının sonuç karşılaştırması"
            >
              {/* Üst kutu: Genel Arama */}
              <rect x="10" y="10" width="380" height="86" rx="14" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
              <rect x="24" y="22" width="160" height="28" rx="8" fill="#ffffff" stroke="#fda4af" strokeWidth="1.5" />
              <text x="34" y="40" fill="#be123c" fontSize="12" fontWeight="800">🔍 girdi</text>
              <text x="196" y="40" fill="#9f1239" fontSize="11" fontWeight="800">Çok Genel Arama</text>
              <text x="24" y="70" fill="#881337" fontSize="11" fontWeight="600">
                ✗ Muhasebe, yemek, donanım gibi konu dışı sonuçlar gelir.
              </text>
              <text x="24" y="86" fill="#be123c" fontSize="10" fontWeight="700">
                Doğru veriye ulaşmak zaman kaybettirir.
              </text>

              {/* Alt kutu: Net Anahtar Sözcük */}
              <rect x="10" y="114" width="380" height="96" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2.5" />
              <rect x="24" y="126" width="214" height="28" rx="8" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
              <text x="34" y="144" fill="#047857" fontSize="12" fontWeight="800">🔍 yapay zekâ girdi türleri</text>
              <text x="250" y="144" fill="#065f46" fontSize="11" fontWeight="800">Net Anahtar Sözcük</text>
              <text x="24" y="174" fill="#064e3b" fontSize="11" fontWeight="700">
                ✓ Doğrudan aranan konuya ve akademik kaynaklara ulaştırır.
              </text>
              <text x="24" y="192" fill="#047857" fontSize="10" fontWeight="700">
                Birden fazla güvenilir kaynakla teyit edilerek kaydedilir.
              </text>
            </svg>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
