# Manga API

A simple manga API project built with Hono.

## Setup
```bash
yarn install
```

## Development
```bash
yarn dev
```

## Build
```bash
yarn build
yarn start
```

## Endpoints

- `GET /health` - Health check
- `GET /api/manga` - List all manga
- `GET /api/manga/search?q=query` - Search for manga
- `GET /api/manga/stats` - Statistics
- `GET /api/manga/:id` - Manga details
- `GET /api/manga/:id/chapters/:chapter` - Chapter details
- `GET /media/:mangaFolder/:chapter/:filename` - Image file
