import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { StaticPageLayout } from '@/app/src/components/StaticPageLayout';

const canonicalPath = '/hakkimizda';
const CONTACT_EMAIL = 'info@derstakip.net';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description:
    'Ders Takip nedir, içerikler nasıl hazırlanır ve doğrulanır? MEB müfredatına uygun konu anlatımı, soru bankası ve yazılı hazırlık platformu hakkında bilgi alın.',
  alternates: { canonical: canonicalPath },
  openGraph: { title: 'Hakkımızda | Ders Takip', url: canonicalPath },
};

export default function AboutPage() {
  return (
    <StaticPageLayout title="Hakkımızda">
      <p>
        Ders Takip, ortaokul ve lise öğrencileri için hazırlanan, güncel MEB ve Türkiye Yüzyılı Maarif Modeli (TYMM)
        müfredatına uygun, ücretsiz ve bağımsız bir online konu anlatımı, soru bankası ve yazılı hazırlık platformudur.
        Şu anda 5. sınıftan 12. sınıfa kadar ortaokul ve lise düzeylerinde aktif olarak yayın yapılmakta olup
        içeriklerimiz müfredat güncellemelerine göre sürekli genişletilmektedir.
      </p>
      <p>
        Amacımız; öğrencilerin &ldquo;Bu hafta okulda hangi konudayız, nereden çalışmalıyım?&rdquo; karmaşasını
        ortadan kaldırarak haftalık müfredat akışını, anlaşılır ders notlarını ve açıklamalı pekiştirme sorularını tek
        bir sade ortamda buluşturmaktır.
      </p>

      <h2>Platformda neler sunuyoruz?</h2>
      <ul>
        <li>
          <strong>Haftalık müfredat ve yıllık plan takibi:</strong> Sınıf ve derse göre hangi hafta hangi ünite ve
          kazanımın işlendiğini gösteren güncel <Link href="/yillik-plan">yıllık plan</Link> ve ünite akışı.
        </li>
        <li>
          <strong>Kazanım odaklı konu anlatımları:</strong> Uzun ve yorucu metinler yerine alt başlıklara ayrılmış,
          temel kavramları öne çıkaran, örnekli ve özetli konu anlatımları.
        </li>
        <li>
          <strong>Cevap anahtarlı ve açıklamalı soru bankası:</strong> Her konu için çözümlü ve açıklamalı çoktan
          seçmeli, boşluk doldurma, eşleştirme ve doğru/yanlış soruları.
        </li>
        <li>
          <strong>Yazılıya hazırlık ve çalışma araçları:</strong> MEB yazılı konu-soru dağılım senaryolarına uyumlu
          örnek <Link href="/yazili-sorulari">yazılı soruları</Link>,{' '}
          <Link href="/takdir-tesekkur-hesaplama">takdir/teşekkür hesaplama</Link> ve{' '}
          <Link href="/ders-takip-cizelgesi">ders takip çizelgesi</Link>.
        </li>
        <li>
          <strong>Kişisel ilerleme takibi:</strong> Ücretsiz üyelikle çözülen soruları, konu başarı durumunu ve
          eksik kalınan kazanımları tek ekrandan takip etme imkânı.
        </li>
      </ul>

      <h2>İçerik hazırlama ve doğrulama sürecimiz</h2>
      <p>
        Ders Takip&apos;te yayımlanan her ünite, konu ve soru seti doğrudan resmî öğretim programlarındaki kazanım ve
        öğrenme çıktıları temel alınarak planlanır. İçerikler öğrencinin yaş düzeyine uygun sade bir dil, kavram
        tutarlılığı ve pedagojik sıralama gözetilerek düzenlenir.
      </p>
      <p>
        Yayın sonrasında da içeriklerimiz statik bırakılmaz: öğrenciler, veliler ve öğretmenler herhangi bir sorudaki
        veya konu anlatımındaki yazım, bilgi ya da cevap anahtarı hatasını doğrudan sayfa üzerinden veya{' '}
        <Link href="/iletisim">iletişim formu</Link> aracılığıyla bildirebilir. Gelen tüm bildirimler incelenerek
        ilgili içerikler güncellenir.
      </p>

      <h2>Kimler için?</h2>
      <ul>
        <li>
          <strong>Öğrenciler:</strong> Okulda işlenen konuyu aynı hafta tekrar etmek, konu eksiğini kapatmak ve
          yazılılara hazırlanmak isteyen ortaokul/lise öğrencileri.
        </li>
        <li>
          <strong>Veliler:</strong> Çocuğunun hangi hafta hangi kazanımda olduğunu görmek ve düzenli çalışma alışkanlığı
          kazandırmak isteyen aileler.
        </li>
        <li>
          <strong>Öğretmenler:</strong> Sınıf içi tekrar, akıllı tahta kullanımı ve kazanım bazlı örnek soru/yazılı
          hazırlığı için ek kaynak arayan branş öğretmenleri.
        </li>
      </ul>

      <h2>Resmi Kaynaklar ve Sorumluluk Reddi</h2>
      <p>
        Ders Takip bağımsız bir eğitim platformudur. T.C. Millî Eğitim Bakanlığı (MEB) veya herhangi bir devlet
        kurumuyla bağlantılı değildir, hiçbir devlet kuruluşunu temsil etmez ve resmi devlet hizmeti sunmaz.
      </p>
      <p>
        Platformdaki müfredat uyumlu konu sıralamaları, haftalık yıllık planlar, yazılı konu-soru dağılımları ve
        belge hesaplama kuralları aşağıdaki resmi kaynaklar referans alınarak hazırlanmıştır:
      </p>
      <ul>
        <li>
          <a href="https://tymm.meb.gov.tr" target="_blank" rel="noopener noreferrer">
            tymm.meb.gov.tr
          </a>{' '}
          — Türkiye Yüzyılı Maarif Modeli Öğretim Programları
        </li>
        <li>
          <a href="https://mufredat.meb.gov.tr" target="_blank" rel="noopener noreferrer">
            mufredat.meb.gov.tr
          </a>{' '}
          — MEB Öğretim Programları
        </li>
        <li>
          <a href="https://odsgm.meb.gov.tr" target="_blank" rel="noopener noreferrer">
            odsgm.meb.gov.tr
          </a>{' '}
          — MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü
        </li>
        <li>
          <a href="https://mevzuat.meb.gov.tr" target="_blank" rel="noopener noreferrer">
            mevzuat.meb.gov.tr
          </a>{' '}
          — MEB Mevzuat Bankası
        </li>
      </ul>

      <h2>İletişim ve Yasal Bilgiler</h2>
      <p>
        Sorularınız, içerik önerileriniz veya hata bildirimleriniz için{' '}
        <Link href="/iletisim">iletişim sayfamızdan</Link> ya da doğrudan{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> e-posta adresinden bize ulaşabilirsiniz. Veri işleme
        ve kullanım esaslarımızı <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link> ve{' '}
        <Link href="/kullanim-sartlari">Kullanım Şartları</Link> sayfalarında inceleyebilirsiniz.
      </p>
    </StaticPageLayout>
  );
}
