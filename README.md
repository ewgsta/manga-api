# Manga API

Hono ile oluşturulmuş manga API projesi.

## Kurulum

```bash
yarn install
```

## Geliştirme

```bash
yarn dev
```

## Build

```bash
yarn build
yarn start
```

## Endpoints

- `GET /health` - Sağlık kontrolü
- `GET /api/manga` - Tüm mangaları listele
- `GET /api/manga/search?q=query` - Manga ara
- `GET /api/manga/stats` - İstatistikler
- `GET /api/manga/:id` - Manga detayı
- `GET /api/manga/:id/chapters/:chapter` - Bölüm detayı
- `GET /media/:mangaFolder/:chapter/:filename` - Görsel dosyası
