import { Hono } from 'hono';
import { getMangaList, getMangaById } from '../controllers/manga.controller';

export const mangaRoutes = new Hono();

mangaRoutes.get('/', getMangaList);
mangaRoutes.get('/:id', getMangaById);
