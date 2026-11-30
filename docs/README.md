# docs/

Bu klasör ileride eklenecek ek belgeler (.md) içindir: faz rehberleri, örnek kural tabloları, sunum şablonu gibi.

Bir belgeyi bir faza bağlamak için `data/phases.json` içinde ilgili fazın `dosyalar` listesine ekle:

```json
"dosyalar": [{ "ad": "Kural tablosu örneği", "url": "./docs/kural-tablosu.md" }]
```

Bağlantılar her zaman göreli olmalı (`./docs/...`), `/` ile başlamamalı.
