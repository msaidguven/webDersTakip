# DersTakip HTTPS Sertifika Sorunu (2026-12-19)

## Kesin Teşhis
- `www.derstakip.net:443` ve `derstakip.net:443` SNI ile doğrudan TLS ölçümünde sunucu aynı Google Trust Services `WR3` sertifikasını döndürüyor.
- Sertifika subject: `CN=firebaseapp.com`; SAN: `firebaseapp.com`, `*.firebaseapp.com`; geçerlilik: 2026-10-27 – 2027-01-25.
- Her iki özel alan adı SAN'da olmadığı için Node TLS doğrulaması `ERR_TLS_CERT_ALTNAME_INVALID` veriyor. Chrome'daki “Bağlantınız gizli değil” uyarısının kesin sebebi.
- Cloudflare authoritative DNS ve 1.1.1.1 / 8.8.8.8 sorgularında hem apex hem `www` için A kaydı `35.219.200.198`.
- Apex ve `www` için Firebase App Hosting `fah-claim` TXT kayıtları mevcut. `_acme-challenge.derstakip.net` ve `_acme-challenge.www.derstakip.net` CNAME kayıtları yok. Apex için CAA kaydı da yok.
- Firebase App Hosting özel alan adı dokümanına göre `_acme-challenge` CNAME sertifika doğrulaması/yenilemesi için kullanılır ve kaldırılmamalıdır: https://firebase.google.com/docs/app-hosting/custom-domain

## Düzeltme Gereksinimi / Erişim Durumu
- Firebase Console > App Hosting backend > Settings > Domains durumları kontrol edilmeli; `Needs setup` veya `Pending` ise kurulum sihirbazındaki özel `_acme-challenge` CNAME değerleri Cloudflare DNS'e eklenmeli/doğrulanmalı. Değerleri Firebase sihirbazından almak gerekir; tahmin edilmemeli.
- Bu oturumda Firebase CLI kayıtlı hesap için “credentials are no longer valid” hatası verdi. Yeniden giriş başlatma denemesi de kullanıcının `.config` klasörüne yazma izni olmadığı için başarısız oldu. `.env.local` içinde Cloudflare API tokenı yok ve kullanılabilir Cloudflare yönetim aracı/bağlantısı bulunmadı.
- Bu nedenle canlı DNS kaydı değiştirilmedi. Oturum açma/Cloudflare erişimi sağlanınca önce Firebase'in verdiği challenge hedefi doğrulanıp kayıt eklenmeli; sertifika SAN listesi özel alan adlarını kapsayana kadar TLS tekrar ölçülmeli.

## Firebase API ile Doğrulama (2026-12-19)
- Firebase CLI yeniden yetkilendirildi ve `derstakip-web` backend'i doğrulandı.
- Firebase App Hosting Domains API, `www.derstakip.net` ve `derstakip.net` için `hostState=HOST_ACTIVE`, `ownershipState=OWNERSHIP_ACTIVE`, `certState=CERT_EXPIRING_SOON` döndürüyor.
- API'nin eksik bildirdiği sertifika CNAME kayıtları (DNS adı → hedef):
  - `_acme-challenge_tko4xnq2rja5zoh7.www.derstakip.net.` CNAME `86c270c2-c7b3-47fa-964d-78fb974104d2.8.authorize.certificatemanager.goog.`
  - `_acme-challenge_tko4xnq2rja5zoh7.derstakip.net.` CNAME `74dc45ae-3d95-4c33-98e3-80f85c6602d4.6.authorize.certificatemanager.goog.`
- Bunlar Firebase'in API tarafından üretilmiş değerlerdir. Cloudflare'da DNS kayıtları henüz değiştirilmedi; `Zone:Read` + `DNS:Edit` yetkili, yalnız `derstakip.net` zone'una kısıtlı Cloudflare tokenı bekleniyor. Token sohbetten istenmemeli; `.env.local` içinde `CLOUDFLARE_API_TOKEN` olarak sağlanmalı.

## Cloudflare token kontrolü (2026-12-19)
- `.env.local` içindeki Cloudflare token aktif ve `derstakip.net` zone'unu görebiliyor; ancak DNS record list ve create API çağrıları HTTP 403 / code 10000 `Authentication error` ile reddedildi. Hiçbir DNS kaydı eklenmedi.
- Düzenleme için token policy'sinde aynı zone'a sınırlı şu izinler doğrulanmalı: `Zone / Zone / Read`, `Zone / DNS / Read`, `Zone / DNS / Edit`. Yeni tokenı sohbete yazmadan `.env.local` içine koyup tekrar dene.

## 2026-12-19 Devam Kontrolü
- Kullanıcı Chrome'da `www.derstakip.net` için tekrar gizlilik/sertifika uyarısı bildirdi. Web erişim aracı HTTPS üzerinden www ana sayfasını açabildi; bu, Chrome'un TLS zincirinin her istemcide geçerli olduğunu doğrulamaz.
- Güncel `.env.local` anahtar adları arasında `CLOUDFLARE_API_TOKEN` yok. Önceki Cloudflare API çağrıları 403 verdiğinden bu oturumda DNS değişikliği yapılamadı; kullanıcıdan tokenın sohbet içine yazılması istenmemeli.
- Firebase'in daha önce API'den alınan iki challenge CNAME hedefi yukarıda kayıtlı. Sertifikayı düzeltmek için bu kayıtlar Cloudflare DNS'e eklenip Firebase sertifika durumu ve TLS SAN'ları yeniden doğrulanmalı. Tarayıcı oturumuna erişim / token üretimi bu araçlarla yapılamıyor.
