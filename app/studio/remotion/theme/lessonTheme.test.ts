import assert from 'node:assert/strict';
import test from 'node:test';
import { formatProjectBadge, getLessonTheme, resolveLessonTheme } from './lessonTheme';

test('tarih ve inkılap dersleri aydınlık belgesel temasını seçer', () => {
  assert.equal(resolveLessonTheme('T.C. İnkılap Tarihi ve Atatürkçülük'), 'documentary');
  assert.equal(resolveLessonTheme('Sosyal Bilgiler'), 'documentary');
});

test('tema seçimi genel derslerde koyu eski temaya geri döner', () => {
  assert.equal(resolveLessonTheme('Fen Bilimleri'), 'legacy-dark');
  assert.equal(getLessonTheme('legacy-dark').background, '#040A18');
});

test('rozet metni proje sınıf ve ders alanlarından üretilir', () => {
  assert.equal(formatProjectBadge(8, 'T.C. İnkılap Tarihi ve Atatürkçülük'), '8. Sınıf · İnkılap Tarihi ve Atatürkçülük');
});
