import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { StaticPageLayout } from '@/app/src/components/StaticPageLayout';

const canonicalPath = '/gizlilik-politikasi';
const CONTACT_EMAIL = 'info@derstakip.net';
const LAST_UPDATED = '1 Aralık 2026';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description:
    'Ders Takip gizlilik politikası: toplanan veriler, çerezler, Google Analytics ve Google AdSense reklam politikası ile veri haklarınız.',
  alternates: { canonical: canonicalPath },
  openGraph: { title: 'Gizlilik Politikası | Ders Takip', url: canonicalPath },
};

export default function PrivacyPolicyPage() {
  return (
    <StaticPageLayout title="Gizlilik Politikası" updatedAt={LAST_UPDATED}>
      <p>
        Bu sayfa, Ders Takip (&quot;biz&quot;, &quot;platform&quot;) olarak hangi kişisel verileri topladığımızı, bunları
        nasıl kullandığımızı, üçüncü taraf analiz/reklam hizmetlerini ve verileriniz üzerindeki haklarınızı açıklar.
      </p>

      <h2>Topladığımız veriler</h2>
      <ul>
        <li>
          <strong>Hesap bilgileri:</strong> Kayıt olurken verdiğiniz ad soyad, e-posta adresi, sınıf seçimi ve şifre
          (şifreniz tarafımızca okunamayacak şekilde şifrelenerek saklanır).
        </li>
        <li>
          <strong>Kullanım verileri:</strong> Çözdüğünüz testler, konu ilerleme durumunuz, kaydettiğiniz notlar ve
          platform içi aktiviteniz gibi eğitim hizmetini sunmak için gerekli veriler.
        </li>
        <li>
          <strong>Yazılı denemeleri:</strong> &ldquo;Yeni yazılı aç&rdquo; özelliğinde yazdığınız cevaplar, puanlarınız ve
          isterseniz yüklediğiniz kâğıt fotoğrafı. Fotoğraflar yalnızca size açık özel bir alanda tutulur ve
          90 gün sonra otomatik olarak silinir. Fotoğrafa kişisel bilgi (yüz, ad, adres) girmemenizi rica ederiz.
        </li>
        <li>
          <strong>Sayfa ziyaretleri:</strong> Giriş yaptığınızda platformda ziyaret ettiğiniz sayfaların
          adresi ve zamanı. Bu kayıt yalnızca platformu geliştirmek için kullanılır ve 90 gün sonra
          otomatik olarak silinir.
        </li>
        <li>
          <strong>Teknik ve tercih verileri:</strong> Oturumunuzu açık tutmak için zorunlu çerezler ve tema tercihiniz
          (açık/koyu mod) gibi tarayıcınızda tutulan ayarlar.
        </li>
      </ul>

      <h2>Verilerinizi nasıl kullanıyoruz</h2>
      <p>
        Verileriniz hesabınızı oluşturmak, oturumunuzu yönetmek, çalışma ilerlemenizi kaydetmek, içerik kalitesini
        iyileştirmek ve platformu ücretsiz sürdürebilmek amacıyla kullanılır. Kişisel verilerinizi üçüncü taraflara
        satmıyoruz.
      </p>

      <h2>Analiz ve reklam hizmetleri (Google Analytics ve Google AdSense)</h2>
      <p>
        Platformda ziyaretçi trafiğini toplu düzeyde anlamak ve kullanıcı deneyimini iyileştirmek için{' '}
        <strong>Google Analytics</strong>, eğitim içeriklerini ücretsiz sunabilmek için de{' '}
        <strong>Google AdSense</strong> reklam hizmeti kullanılmaktadır.
      </p>
      <ul>
        <li>
          Google da dâhil olmak üzere üçüncü taraf tedarikçiler, bu siteye veya internetteki diğer sitelere yaptığınız
          önceki ziyaretlere dayalı reklamlar sunmak için çerezler kullanabilir.
        </li>
        <li>
          Google&apos;ın reklam çerezlerini kullanması, Google ve iş ortaklarının site ziyaretlerinize göre size uygun
          reklamlar göstermesini sağlar.
        </li>
        <li>
          Kişiselleştirilmiş reklamcılığı{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Reklam Ayarları
          </a>{' '}
          sayfasından dilediğiniz zaman kapatabilirsiniz. Ayrıca üçüncü taraf tedarikçilerin kişiselleştirilmiş reklam
          çerezlerini{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info
          </a>{' '}
          üzerinden devre dışı bırakabilirsiniz.
        </li>
        <li>
          Google&apos;ın iş ortağı sitelerinden ve uygulamalarından toplanan bilgileri nasıl kullandığını{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            Google Gizlilik ve Şartlar
          </a>{' '}
          sayfasında inceleyebilirsiniz.
        </li>
      </ul>

      <h2>Veri barındırma ve alt yükleniciler</h2>
      <p>
        Hesap ve içerik verileriniz Supabase altyapısında saklanır; web uygulaması Google Cloud / Firebase App Hosting
        altyapısında barındırılır. Bu sağlayıcılar yalnızca teknik altyapı hizmeti sunar.
      </p>
      <p>
        Yazılı denemelerinizin cevapları (ve yüklediğiniz fotoğraf), puanlanması için Google&apos;ın yapay zekâ
        hizmetine (Gemini) gönderilir; bu içerik yalnızca puanlama amacıyla kullanılır. Bu özelliği kullanmak tamamen
        isteğe bağlıdır.
      </p>

      <h2>Çerezler ve yerel depolama</h2>
      <p>
        Platform; oturumunuzu açık tutmak için zorunlu oturum çerezleri, toplu kullanım analizi ve reklam gösterimi
        için ise yukarıda belirtilen Google hizmetlerine ait çerezleri kullanabilir. Tema tercihiniz gibi bazı arayüz
        ayarları tarayıcınızın yerel depolamasında (localStorage) tutulur. Tarayıcı ayarlarınızdan çerezleri
        engelleyebilir veya silebilirsiniz; ancak zorunlu oturum çerezlerinin kapatılması üye girişi gerektiren
        özelliklerin çalışmasını etkileyebilir.
      </p>

      <h2>Çocukların gizliliği</h2>
      <p>
        Platform ortaokul ve lise (5-12. sınıf) öğrencilerine yönelik eğitim içeriği sunar. Reşit olmayan kullanıcıların
        hesap oluştururken bir veli/vasi gözetiminde olması önerilir. Veliler, çocuklarına ait kişisel verilerin
        incelenmesi veya silinmesi için bizimle iletişime geçebilir; ayrıca tarayıcı veya Google hesap ayarları
        üzerinden kişiselleştirilmiş reklamları kapatabilirler.
      </p>

      <h2>Haklarınız</h2>
      <p>
        Verilerinize erişme, düzeltme veya silinmesini talep etme hakkına sahipsiniz. Bu tür talepleriniz
        için <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresinden veya{' '}
        <Link href="/iletisim">iletişim sayfamızdan</Link> bize ulaşabilirsiniz.
      </p>
      <p>
        Hesabınızı <Link href="/hesap-silme">Hesabımı sil</Link> sayfasından kendiniz silebilirsiniz. Silme isteğinden
        30 gün sonra hesabınız ve hesabınıza bağlı veriler kalıcı olarak silinir; bu süre içinde giriş yaparak
        isteğinizden vazgeçebilirsiniz.
      </p>

      <h2>İlgili sayfalar ve değişiklikler</h2>
      <p>
        Platformun kullanım kuralları için <Link href="/kullanim-sartlari">Kullanım Şartları</Link> sayfamızı da
        inceleyebilirsiniz. Bu politikada değişiklik yapıldığında bu sayfa güncellenir ve üst kısımdaki güncelleme
        tarihi yenilenir.
      </p>
    </StaticPageLayout>
  );
}
