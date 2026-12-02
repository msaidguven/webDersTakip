// Tüm TTS normalizasyon kurallarının regresyon testi:
//   npx tsx --test scripts/test-speech.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { toSpeech } from '../app/src/lib/narration/speech';

test('Romen rakamları — yüzyıl, padişah, savaş ve aralıklar', () => {
  assert.equal(
    toSpeech('XIII. yüzyılda gerçekleşen hangi savaş sonrasında Türkiye Selçuklu Devleti zayıflamıştır?'),
    'on üçüncü yüzyılda gerçekleşen hangi savaş sonrasında Türkiye Selçuklu Devleti zayıflamıştır?',
  );
  assert.equal(
    toSpeech('XI-XIII. yüzyıllar arasında gerçekleşen Haçlı Seferleri'),
    'on birinci ile on üçüncü yüzyıllar arasında gerçekleşen Haçlı Seferleri',
  );
  assert.equal(toSpeech('I. Haçlı Seferi ve II. Kılıç Arslan'), 'birinci Haçlı Seferi ve ikinci Kılıç Arslan');
  assert.equal(toSpeech('III. Selim ve II. Mahmud dönemi'), 'üçüncü Selim ve ikinci Mahmud dönemi');
  assert.equal(toSpeech('IV. Murat, VIII. yüzyıl, XIX. yy. ve XXI. yüzyıl'), 'dördüncü Murat, sekizinci yüzyıl, on dokuzuncu yüzyıl ve yirmi birinci yüzyıl');
  assert.equal(toSpeech('M.Ö. IV. yüzyıl ile M.S. XIII. yüzyıl'), 'milattan önce dördüncü yüzyıl ile milattan sonra on üçüncü yüzyıl');
  assert.equal(toSpeech('I. Dünya Savaşı'), 'birinci Dünya Savaşı');
  assert.equal(toSpeech('V. yüzyılda ve X. yüzyılda'), 'beşinci yüzyılda ve onuncu yüzyılda');
});

test('Romen rakamları — öncüller, parantezler ve kimya/fen sembolü koruması', () => {
  assert.equal(toSpeech('Yalnız I'), 'Yalnız bir');
  assert.equal(toSpeech('I ve II'), 'bir ve iki');
  assert.equal(toSpeech('I, II ve III'), 'bir, iki ve üç');
  assert.equal(toSpeech('(I) Sabah erkenden kalktı. (II) Okula gitti. (III) Derse girdi.'), 'bir, Sabah erkenden kalktı. iki, Okula gitti. üç, Derse girdi.');
  // Tek harfli fen sembolleri bozulmamalı
  assert.equal(toSpeech('İyot (I) elementi'), 'İyot (I) elementi');
  assert.equal(toSpeech('Gerilim (V) ile akım (I) ölçülür.'), 'Gerilim (V) ile akım (I) ölçülür.');
  // Büyük harfli Türkçe kelimelerin sonundaki I harfi Romen rakamı sanılmamalı
  assert.equal(toSpeech('KURTULUŞ SAVAŞI.'), 'Kurtuluş Savaşı.');
});

test('Matematik — LaTeX kesir, devirli ondalık, kök, derece, operatörler', () => {
  assert.equal(toSpeech('$\\frac{2}{3} \\times \\frac{4}{5}$ işlemi'), '2 bölü 3 çarpı 4 bölü 5 işlemi');
  assert.equal(toSpeech('\\(\\frac{1}{5}\\) ile \\(\\frac{2}{5}\\) ardışık'), '1 bölü 5 ile 2 bölü 5 ardışık');
  assert.equal(toSpeech('$0,\\bar{9}$ sayısı 1 tam sayısına eşittir.'), '0 virgül devreden 9 sayısı 1 tam sayısına eşittir.');
  assert.equal(toSpeech('$0,1\\bar{7}$ sayısı'), '0 virgül 1 devreden 7 sayısı');
  assert.equal(toSpeech('$90^\\circ$ dik açıdır.'), '90 derece dik açıdır.');
  assert.equal(toSpeech('$\\sqrt{16} = 4$ ve $\\sqrt[3]{8} = 2$'), 'karekök 16 eşittir 4 ve küpkök 8 eşittir 2');
  assert.equal(toSpeech('$2^{3} + 5^{2}$'), '2 küp artı 5 kare');
  assert.equal(toSpeech('$x \\leq 5$ ve $y \\neq 0$'), 'x küçük eşittir 5 ve y eşit değildir 0');
  assert.equal(toSpeech('AB \\perp CD ve \\pi \\approx 3,14'), 'AB diktir CD ve pi yaklaşık 3 virgül 14');
});

test('Matematik — yüzde, Unicode semboller, üsler, ondalık, büyük sayılar', () => {
  assert.equal(toSpeech('%25 indirim veya %12,5 artış'), 'yüzde 25 indirim veya yüzde 12 virgül 5 artış');
  assert.equal(toSpeech('12 ÷ 3 = 4 ve 5 × 6 = 30'), '12 bölü 3 eşittir 4 ve 5 çarpı 6 eşittir 30');
  assert.equal(toSpeech('x² + y³ = 10'), 'x kare artı y küp eşittir 10');
  assert.equal(toSpeech('300.000 km/s hız ve 300.000 km mesafe'), 'üç yüz bin kilometre bölü saniye hız ve üç yüz bin kilometre mesafe');
  assert.equal(toSpeech('7 806 015 239'), 'yedi milyar sekiz yüz altı milyon on beş bin iki yüz otuz dokuz');
  assert.equal(toSpeech('Sıcaklık -26 °C oldu.'), 'Sıcaklık eksi 26 santigrat derece oldu.');
});

test('Fen & Kimya — birimler ve kimyasal formüller', () => {
  assert.equal(toSpeech('Alanı 25 cm², hacmi 100 cm³ ve yoğunluğu 2 g/cm³.'), 'Alanı 25 santimetrekare, hacmi 100 santimetreküp ve yoğunluğu 2 gram bölü santimetreküp.');
  assert.equal(toSpeech('Hızı 10 m/s, ivmesi 5 m/s², kuvvet 20 N, iş 40 J.'), 'Hızı 10 metre bölü saniye, ivmesi 5 metre bölü saniyekare, kuvvet 20 nivtın, iş 40 jul.');
  assert.equal(toSpeech('12 m uzunluğunda, 5 kg kütleli, 2 L su, 50 g tuz'), '12 metre uzunluğunda, 5 kilogram kütleli, 2 litre su, 50 gram tuz');
  assert.equal(toSpeech('CO2 ve H2O birleşerek C6H12O6 ve O2 oluşturur.'), 'ce o iki ve haş iki o birleşerek ce altı haş on iki o altı ve o iki oluşturur.');
  assert.equal(toSpeech('H₂SO₄ asit, NaOH baz, NaCl tuzdur.'), 'haş iki se o dört asit, na o haş baz, na ce le tuzdur.');
  assert.equal(toSpeech('mRNA, tRNA ve rRNA protein sentezinde görev alır.'), 'me R N A, te R N A ve re R N A protein sentezinde görev alır.');
});

test('Din Kültürü & Tarih — kısaltmalar ve şapkalı Arapça/Türkçe kelimeler', () => {
  assert.equal(toSpeech('Hz. Muhammed (s.a.v.) ve Hz. İbrahim (a.s.)'), 'Hazreti Muhammed sallallahu aleyhi ve sellem ve Hazreti İbrahim aleyhisselam');
  assert.equal(toSpeech('Allah (c.c.) ve Hz. Ömer (r.a.)'), 'Allah celle celalühü ve Hazreti Ömer radıyallahu anh');
  assert.equal(toSpeech('Kâbe, mekân, millî, tarihî, zekâ, rükû, rekât'), 'Kabe, mekan, milli, tarihi, zeka, rüku, rekat');
  assert.equal(toSpeech('T.C. Anayasası vb. metinler'), 'Türkiye Cumhuriyeti Anayasası ve benzeri metinler');
});

test('İngilizce / Latince / Bilişim telaffuzları ve kısaltmalar', () => {
  assert.equal(toSpeech('Newton yasaları ve Greenwich meridyeni'), 'Nivtın yasaları ve Griniç meridyeni');
  assert.equal(toSpeech('Schwann, Virchow ve Leeuwenhoek hücre teorisine katkı sağladı.'), 'Şvan, Virkov ve Lövenhuk hücre teorisine katkı sağladı.');
  assert.equal(toSpeech('James Webb Uzay Teleskobu'), 'Ceyms Veb Uzay Teleskobu');
  assert.equal(toSpeech('Wi-Fi, Bluetooth, JPEG, MP3 ve .docx dosyaları'), 'Vay Fay, Blutut, jeypeg, em pe üç ve nokta dok iks dosyaları');
  assert.equal(toSpeech('Chrome, Firefox ve Microsoft Edge tarayıcıları'), 'Krom, Fayırfoks ve Maykrosoft Edge tarayıcıları');
  assert.equal(toSpeech('Web 2.0 ve intitle: komutu'), 'Veb iki sıfır ve in taytıl iki nokta komutu');
  assert.equal(toSpeech('TÜRKSAT 3A ve TÜRKSAT 4B uyduları'), 'Türksat 3 A ve Türksat 4 Be uyduları');
  assert.equal(toSpeech('UNESCO ve TÜBİTAK projeleri'), 'Unesco ve Tübitak projeleri');
});

test('Türkçe dil bilgisi ve Excel formülleri', () => {
  assert.equal(toSpeech('=TOPLA(A1:A5)'), 'eşittir Topla, parantez aç, A1 iki nokta üst üste A5, parantez kapat');
  assert.equal(toSpeech('-da/-de eki ve sev- kökü'), 'da ya da de eki ve sev kökü');
});
