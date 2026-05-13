# Taş Kağıt Makas

Bu proje Expo ve React Native kullanılarak hazırlanmış mobil Taş Kağıt Makas oyunudur. Expo Router yapısı kullanır ve oyun ekranı ayrı route olarak düzenlenmiştir.

## Kullanılan Teknolojiler

- Expo
- React Native
- TypeScript
- Expo Router

## Temel Özellikler

- Mobil uyumlu oyun arayüzü
- Taş, kağıt ve makas seçimi
- Oyun ekranı ve başlangıç ekranı ayrımı
- Görsel varlık kullanımı
- Expo Go veya emülatör ile test edebilme

## Dosya Yapısı

- `app/index.tsx`: Ana giriş ekranı.
- `app/game.tsx`: Oyun ekranı.
- `app/_layout.tsx`: Expo Router layout dosyası.
- `assets/images/`: Uygulama ikonları ve oyun görselleri.
- `package.json`: Script ve bağımlılıklar.
- `tsconfig.json`: TypeScript ayarları.

## Kurulum

```bash
npm install
```

## Çalıştırma

```bash
npm start
```

veya:

```bash
npm run android
npm run web
```

## Notlar

- Mobil cihazda test etmek için Expo Go kullanılabilir.
- `.expo` klasörü yerel geliştirme çıktısıdır; paylaşılması zorunlu değildir.
