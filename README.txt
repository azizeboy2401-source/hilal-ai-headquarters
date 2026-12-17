HİLAL AI — DIGITAL HEADQUARTERS v0.1

İÇERİK
- index.html: uygulama arayüzü
- style.css: responsive görsel kimlik
- app.js: gezinme, görev panosu, yerel taslak kaydı
- manifest.webmanifest ve sw.js: PWA kurulumu / çevrimdışı önbellek

ÖNEMLİ SINIRLAR
Bu sürüm çalışan bir ön yüz prototipidir. Claude API'ye bağlı değildir.
Görevler ve komut taslakları yalnızca aynı tarayıcı/cihazın localStorage alanında saklanır.
Gerçek çoklu cihaz hafızası, kullanıcı girişi, bulut veritabanı, Claude API, dosya depolama,
otomatik görev yürütme ve dış platformlarda yayınlama henüz eklenmemiştir.
Claude API anahtarını hiçbir zaman HTML/JavaScript içine koymayın. API bağlantısı,
sunucu tarafında güvenli bir backend üzerinden yapılmalıdır.

IPHONE'DA KULLANIM
1. ZIP'i bir bilgisayarda veya desteklenen bir barındırma hizmetinde açın.
2. İçindeki dosyaları HTTPS destekleyen statik hosting alanına yükleyin.
3. Yayınlanan HTTPS adresini iPhone Safari'de açın.
4. Paylaş > Ana Ekrana Ekle seçeneğini kullanın.

Not: Dosyaları yalnızca iPhone'dan açmak PWA kurulumu için yeterli değildir; PWA'nın HTTPS üzerinden yayınlanması gerekir.
Bu paket kaynak prototipidir, App Store uygulaması değildir.
