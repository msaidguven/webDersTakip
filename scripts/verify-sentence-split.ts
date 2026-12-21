import assert from 'node:assert/strict';
import { splitIntoSentences } from '../app/studio/remotion/library/shared/NarrationBand';

const mondrosScene3 =
  '30 Ekim 1918\'de imzalanan Mondros Ateşkes Antlaşması\'nın 7. maddesi, İtilaf Devletleri\'ne güvenliklerini tehdit eden her stratejik noktayı işgal etme hakkı tanıyordu. Osmanlı ordusu iç güvenlik ve sınırların korunması dışında terhis edildi. Haberleşme ve ulaşım araçları İtilaf Devletleri\'nin denetimine bırakıldı.';

const mondrosScene10 =
  '1919\'da Paris Barış Konferansı toplandı. Yunan ordusu İzmir\'e çıkarken Mustafa Kemal İstanbul boğazındaki düşman gemilerine bakarak "Geldikleri gibi giderler!" dedi. Halk ise işgallere karşı Müdafaa-i Hukuk cemiyetlerini kurdu. Ordu terhis edildiği için halk kendi savunmasını örgütledi.';

const cases = [
  { name: 'Mondros 3. Sahne', text: mondrosScene3 },
  { name: 'Mondros 10. Sahne', text: mondrosScene10 },
];

const startsWithUpperTr = /^[A-ZÇĞİÖŞÜ0-9"]/;
const endsWithPunctuation = /[.?!]$/;

for (const c of cases) {
  const sentences = splitIntoSentences(c.text);
  assert.ok(sentences.length >= 3, `${c.name}: en az 3 cümle bekleniyor`);

  for (const s of sentences) {
    assert.match(s, startsWithUpperTr, `${c.name}: büyük harfle başlamalı -> "${s}"`);
    assert.match(s, endsWithPunctuation, `${c.name}: noktalamayla bitmeli -> "${s}"`);
  }
}

console.log('verify-sentence-split: ALL PASSED');
