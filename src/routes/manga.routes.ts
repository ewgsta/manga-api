import { Hono } from 'hono';
import {
  getMangaList,
  getMangaById,
  getChapter,
  searchManga,
} from '../controllers/manga.controller';

export const mangaRoutes = new Hono();

mangaRoutes.get('/', getMangaList);
mangaRoutes.get('/search', searchManga);
mangaRoutes.get('/:id', getMangaById);
mangaRoutes.get('/:id/chapters/:chapter', getChapter);
