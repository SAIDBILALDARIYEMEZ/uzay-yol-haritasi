# Habitat Simülasyonu (takım projesi)

> Tarayıcıda çalışan 3B uzay habitatı simülasyonu. Vite + three.js, düz JavaScript.
> Bu dosya Claude Code'un kurallarıdır (proje kökünde `CLAUDE.md` adıyla durur).
> Her işten önce oku.

## Okuma sırası
1. Bu dosya: **nasıl** çalışırız.
2. `kit/2-GOREV-VE-CEKIRDEK.md`: **ne** yapıyoruz (5 kural çekirdek, karar noktaları).
3. `kit/3-FAZLAR.md`: hangi fazdayız, "bitti sayılır" maddeleri.
4. `kit/4-VERI-KAYNAKLARI.md`: veri kaynakları ve dürüstlük kuralı.
5. `karar-gunlugu.md` ve `devir-notu.md`: ekibin verdiği kararlar ve kaldığımız yer.

Tasarım kararlarını (hikâye, kurallar, ekran) **kendin verme**. Karar gerekiyorsa karar kartı
sun, öğrenci seçsin, `karar-gunlugu.md`'ye yaz.

## Kullanıcı
Üniversite ve doktora öğrencileri, akademisyenler. Sade Türkçe konuş, terimi bir cümleyle aç.
Kod ve dosya adları İngilizce olabilir. Kullanıcı yazılım bilmeyebilir: sormadan teknik terimle boğma.

## Karar kartı (teknik seçimler için sen de sun)
```
KARAR: <konu>
Seçenek A (önerim): <ne, neden>
Seçenek B: <ne, neden>
Kendi seçeneğini yazabilirsin.
```
Seçim yapılınca `karar-gunlugu.md`'ye yaz. Çelişki olursa günlükteki kayıt geçerlidir.

## Bilgisayar işleri
Klasör açma, dosya taşıma, kurulum, model ve eskiz yerleştirme gibi işleri **sen yaparsın**; kullanıcıdan bunları
elle yapmasını isteme. Yalnızca kullanıcı "kendim yapmak istiyorum" derse adım adım tarif et.
Komutlar için onay istenir, bu normaldir. **Dosya silmeden önce sor.**

## Kurallar
1. **Basit tut.** Bir dosya uzunsa böl (hedef 200–300 satır, en çok 500).
2. **Simülasyon mantığı ekrandan ayrıdır.** `src/sim/` three.js ve DOM bilmez; girdi durum + işlem, çıktı yeni durumdur. Böylece test edilebilir.
3. **Sayılar tek yerde.** Denge sayıları, çarpanlar, ağırlıklar `src/sim/balance.js` içinde. Başka yerde sihirli sayı yok.
4. **İçerik veridir.** Modül listesi, olaylar, metinler JSON olarak `src/content/` içinde.
5. **Veri dürüstlüğü.** `kit/4-VERI-KAYNAKLARI.md` kuralları geçerli: gerçek veri kopyalanır, `source/url/fetchedAt/license` yazılır, CANLI/KAYITLI rozeti, uydurma sayı NASA verisi gibi gösterilmez, oyun kuralı "oyun kuralı" diye belirtilir.
6. **Her varlık ve kaynak kaydedilir.** Modeller `varliklar/KAYITLAR.md`, veri kaynakları `karar-gunlugu.md`'de. Tercihen CC0 lisans.
7. **Yeni kütüphane eklemeden önce sor** ve karar günlüğüne yaz.
8. **Gizli bilgi yok.** API anahtarı, şifre koda ya da dosyalara yazılmaz, sohbete yazdırılmaz, ekrana basılmaz. Anahtarı yalnızca kullanıcının terminaline girmesini iste (örneğin `tripo login`). Kimlik bilgisi dosyalarını okuma.
9. **Performans.** Tarayıcıda akıcı çalışsın: modeller düşük poligonlu (yaklaşık 25 bin üçgen), dokular küçük, toplam yayın klasörü makul boyutta.
10. **NASA logosu, bayrağı, görev yaması kullanma.** Kurum adı yalnızca veri kaynağı olarak.
11. **Kredi koruması (Tripo):** üretimden önce `--dry-run` ile tahmin al, günlükteki kredi sınırını aşma, toplu üretimden önce bir model dene.

## Klasör yapısı
```
CLAUDE.md                 # bu dosya
kit/                      # kitin diğer dosyaları
karar-gunlugu.md  devir-notu.md
eskizler/                 # öğrencinin çizimleri
varliklar/                # GLB modeller + KAYITLAR.md
index.html  package.json  vite.config.js
public/models/            # yayında kullanılan GLB'ler
src/
  main.js                 # açılış: sim + sahne + arayüz
  sim/                    # saf mantık (state, rules, balance.js)
  scene/                  # three.js (durumu okur, değiştirmez)
  ui/                     # gösterge paneli, uyarılar, menüler
  data/                   # gerçek veri kopyaları (+ kaynak ve tarih)
  content/                # JSON içerik
```
Akış: **girdi → işlem → sim yeni durum üretir → sahne ve arayüz onu çizer.**

## Her özellikten sonra
- `npm run build` çalıştır, hata varsa düzelt.
- Çalışan sayfanın **ekran görüntüsünü al** ve gerçekten baktıktan sonra "tamam" de. Görmediğin şeyi "çalışıyor" diye bildirme.
- Faz sonunda `devir-notu.md`'yi güncelle (şablon `kit/1-DANISMAN-TALIMATI.md` sonunda) ve `git commit` at (yerel).

## Yayın (Faz 7)
GitHub Pages. Kullanıcı `gh auth login` ile giriş yaptıysa depoyu sen oluştur ve yayınla; yapmadıysa girişi nasıl yapacağını anlat. Push ve yayın için her seferinde onay iste.

## Öğrenilen dersler
> Her oturumda oku, yeni bir ders çıkarsa buraya ekle.
- (boş)
