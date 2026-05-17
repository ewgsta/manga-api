import { Context } from 'hono';
import { mangaService } from '../services/manga.service';

export const getMangaList = async (c: Context) => {
  const mangas = await mangaService.getAll();
  return c.json(mangas);
};

export const getMangaById = async (c: Context) => {
  const id = c.req.param('id');
  const manga = await mangaService.getById(id);

  if (!manga) {
    return c.json({ error: 'Manga not found' }, 404);
  }

  return c.json(manga);
};
