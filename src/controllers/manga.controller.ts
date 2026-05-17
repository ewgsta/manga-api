import { Context } from 'hono';
import { mangaService } from '../services/manga.service';

export const getMangaList = async (c: Context) => {
  const host = c.req.header('host');
  const mangas = await mangaService.getAll(host);
  return c.json(mangas);
};

export const getMangaById = async (c: Context) => {
  const id = c.req.param('id');
  const host = c.req.header('host');
  const manga = await mangaService.getById(id, host);

  if (!manga) {
    return c.json({ error: 'Manga not found' }, 404);
  }

  return c.json(manga);
};

export const getChapter = async (c: Context) => {
  const mangaId = c.req.param('id');
  const chapterNumber = parseInt(c.req.param('chapter'));
  const host = c.req.header('host');

  if (isNaN(chapterNumber)) {
    return c.json({ error: 'Invalid chapter number' }, 400);
  }

  const chapter = await mangaService.getChapter(mangaId, chapterNumber, host);

  if (!chapter) {
    return c.json({ error: 'Chapter not found' }, 404);
  }

  return c.json(chapter);
};

export const searchManga = async (c: Context) => {
  const query = c.req.query('q');
  const host = c.req.header('host');

  if (!query) {
    return c.json({ error: 'Query parameter "q" is required' }, 400);
  }

  const results = await mangaService.search(query, host);
  return c.json(results);
};
