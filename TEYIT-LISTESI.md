# TEYİT LİSTESİ

Sitede "TEYİT BEKLİYOR" olarak işaretli bilgiler. Teyit edilince ilgili JSON alanını (ve gerekiyorsa kit dosyasını) güncelle; işaret kendiliğinden kalkar.

| # | Dosya | Nerede görünür | Ne eksik |
|---|-------|----------------|----------|
| 1 | `data/site.json` → `tarihler[2]` | Ana sayfa, önemli tarihler şeridi | Ocak 2027 final jürisinin günü |
| 2 | `data/site.json` → `gorev` / `arka-plan` | Görev › Arka plan | "Build a Junior Astronaut Mission Trainer" zorluğunun resmî sayfa bağlantısı (kit/2-GOREV-VE-CEKIRDEK.md "bağlantı sitede" diyor; sitede henüz yok) |
| 3 | `data/site.json` → `gorev` / `teslim` | Görev › Ne teslim edilir? | Resmî teslim formatı (kit/2 §7 de teyit bekliyor diyor) |
| 4 | `data/site.json` → `gorev` / `degerlendirme` | Görev › Değerlendirme | Değerlendirme ağırlıkları ve nihai ölçütler (kit/2 §8) |
| 5 | `data/site.json` → `gorev` / `takvim` | Görev › Takvim | Final jürinin günü (Ocak 2027) |
| 6 | `data/site.json` → `gorev` / `takvim` | Görev › Takvim | Ödül ayrıntısı (katılım sertifikası dışında; kitte geçmiyor) |
| 7 | `data/kaynaklar.json` → RadLab kartı (`url`) ve `kit/4-VERI-KAYNAKLARI.md` | Kaynaklar › NASA verileri › RadLab | RadLab bağlantısı (kit: "OSDR içinde aranabilir") |

## İşaretsiz ama dikkat

- Tripo komutları (`npm i -g tripo-cli`, `tripo login/doctor/balance`, `--dry-run`) sürüme göre değişebilir. Kit kuralı: `tripo --help` çıktısıyla çelişirse yardım çıktısı geçerlidir.
- Fazların `video` alanları boş; pop-up'ta "Video yakında" görünür.
- Başlangıç kiti yalnızca Faz 0'da indirilir (`kit/baslangic-kiti.zip`). Kit dosyaları değişirse `sh tools/kit-zip.sh` çalıştırılmalı; yoksa zip eski kalır.
