import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { StaticPageLayout } from '@/app/src/components/StaticPageLayout';

const canonicalPath = '/kullanim-sartlari';
const CONTACT_EMAIL = 'info@derstakip.net';
const LAST_UPDATED = '1 Aralık 2026';

export const metadata: Metadata = {
  title: 'Kullanım Şartları',
  description:
    'Ders Takip kullanım şartları: eğitim içeriklerinin kullanımı, üyelik kuralları, fikri mülkiyet ve sorumluluk sınırları.',
  alternates: { canonical: canonicalPath },
  openGraph: { title: 'Kullanım Şartları | Ders Takip', url: canonicalPath },
};

export default function TermsPage() {
  return (
    <StaticPageLayout title="Kullanım Şartları" updatedAt={LAST_UPDATED}>
      <p>
        Ders Takip (&quot;platform&quot;) web sitesini ziyaret ederek veya üye olarak aşağıdaki kullanım şartlarını
        kabul etmiş sayılırsınız. Platform, ortaokul ve lise öğrencilerinin ders çalışmalarını desteklemek amacıyla
        ücretsiz eğitim içerikleri sunan bağımsız bir platformdur.
      </p>

      <h2>1. Hizmetin kapsamı ve bağımsızlık</h2>
      <p>
        Ders Takip; konu anlatımları, cevap anahtarlı soru bankaları, yazılı hazırlık soruları, yıllık planlar ve
        çalışma takip araçları sunar. Platform, T.C. Millî Eğitim Bakanlığı (MEB) veya herhangi bir devlet kurumuyla
        bağlantılı değildir ve resmi bir devlet hizmeti sunmaz.
      </p>

      <h2>2. Üyelik ve hesap kullanımı</h2>
      <ul>
        <li>
          Konu anlatımları ve soru bankası içeriklerinin büyük bölümü üye olmadan incelenebilir; ilerleme takibi,
          çalışma defteri ve bazı etkileşimli özellikler için ücretsiz üyelik gerekir.
        </li>
        <li>
          Kullanıcılar hesap bilgilerini güncel ve doğru tutmakla, şifre güvenliğini korumakla sorumludur.
        </li>
        <li>
          Reşit olmayan öğrencilerin hesap oluşturma ve kullanım süreçlerinde veli/vasi gözetiminde olması önerilir.
        </li>
        <li>
          Platform düzenini bozan, spam/kötüye kullanım içeren veya başkasının haklarını ihlal eden hesaplar uyarı
          yapılmaksızın kısıtlanabilir veya sonlandırılabilir.
        </li>
      </ul>

      <h2>3. İçeriklerin kullanımı ve fikri mülkiyet</h2>
      <p>
        Platformda yer alan konu anlatımları, özgün soru metinleri, açıklamalar, görseller, yazılı kâğıtları ve
        arayüz tasarımları Ders Takip&apos;e aittir.
      </p>
      <ul>
        <li>
          Öğrenciler, veliler ve öğretmenler içerikleri bireysel çalışma ve sınıf içi eğitim amacıyla ücretsiz
          kullanabilir.
        </li>
        <li>
          İçeriklerin izinsiz biçimde ticari amaçla çoğaltılması, başka platformlarda topluca yeniden yayımlanması veya
          otomatik araçlarla (bot/scraping) toplu olarak kopyalanması yasaktır.
        </li>
      </ul>

      <h2>4. İçerik doğruluğu ve sorumluluk reddi</h2>
      <p>
        Konu anlatımları ve sorular güncel öğretim programları referans alınarak titizlikle hazırlanır ve hata
        bildirimleri doğrultusunda güncellenir. Buna rağmen platformdaki içerikler yardımcı çalışma kaynağı niteliğindedir;
        resmî sınav, müfredat değişikliği veya okul değerlendirmeleri için her zaman resmî kurum duyuruları ve ders
        öğretmeninin yönlendirmeleri esas alınmalıdır.
      </p>
      <p>
        Herhangi bir soru veya konu anlatımında hata fark ederseniz soru içi bildirim aracını veya{' '}
        <Link href="/iletisim">iletişim sayfamızı</Link> kullanarak bize iletebilirsiniz.
      </p>

      <h2>5. Reklamlar ve dış bağlantılar</h2>
      <p>
        Platformun ücretsiz sürdürülebilmesi için Google AdSense aracılığıyla reklam gösterilebilir. Ayrıca resmî
        müfredat kaynaklarına yönlendiren harici bağlantılar yer alabilir. Üçüncü taraf sitelerin içerik ve
        gizlilik uygulamalarından ilgili kurumlar sorumludur.
      </p>

      <h2>6. Gizlilik ve değişiklikler</h2>
      <p>
        Kişisel verilerinizin işlenmesine ilişkin ayrıntılar <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link>{' '}
        sayfasında yer alır. Ders Takip, hizmet kapsamında veya bu kullanım şartlarında önceden haber vermeksizin
        güncelleme yapma hakkını saklı tutar. Sorularınız için{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresinden bizimle iletişime geçebilirsiniz.
      </p>
    </StaticPageLayout>
  );
}
