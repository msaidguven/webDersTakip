# 2026-12-22 — Video Ön İzleme Teması (Soft Steel Slate) ve Taşma Standardı

- **Karar:** Gündüz ışığında ve sınıf ortamında ekran yansımasını önlemek, gece ise gözü yormamak için tüm canlı video önizleme projelerinde saf beyaz olmayan orta-açık **Soft Steel Slate** arka plan standardına geçildi (`linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)`).
- **Uygulanan Projeler:**
  - `/video-onizleme/yapay-zekada-verinin-rolu` (`yapayZekadaVerininRoluV4Project.ts` + `scenes/yapay-zekada-verinin-rolu-v4/`)
  - `/video-onizleme/isigin-yansimasi` (`isiginYansimasiProject.ts` + `scenes/isigin-yansimasi/`)
  - (`mondros-ateskes-antlasmasi-ve-isgaller`, `yapay-zeka-araclari`, `yapay-zeka-araclari-v2` zaten açık/gündüz tema kullanmaktadır.)
- **Görsel Taşma Düzeltmeleri:**
  - `yapay-zekada-verinin-rolu-v4`: Sayısal veri çubukları kutu içinde ferah kalacak şekilde kısaltıldı; uzun soru ve grafik açıklama kutuları genişletildi / iki satıra bölündü.
- **Kalıcı Kural:** `docs/VIDEO_SYSTEM_RULES.md` Bölüm 6'ya eklendi; bundan sonra üretilecek tüm videolarda promptta koyu renk istense dahi varsayılan olarak Soft Steel Slate zemin + yüksek kontrastlı mat açık kartlar + taşma kontrolü uygulanacaktır.
