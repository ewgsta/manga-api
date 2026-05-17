import { Context } from 'hono';
import { mangaService } from '../services/manga.service';
import { formatResponse, formatError } from '../middleware/response.middleware';

export const getMangaList = async (c: Context) => {
  const startTime = c.get('startTime');
  const host = c.req.header('host');
  const mangas = await mangaService.getAll(host);
  return c.json(formatResponse(mangas, startTime, mangas.length));
};

export const getMangaById = async (c: Context) => {
  const startTime = c.get('startTime');
  const id = c.req.param('id');
  const host = c.req.header('host');
  const manga = await mangaService.getById(id, host);

  if (!manga) {
    return c.json(
      formatError('Manga not found', 'MANGA_NOT_FOUND', startTime),
      404
    );
  }

  return c.json(formatResponse(manga, startTime));
};

export const getChapter = async (c: Context) => {
  const startTime = c.get('startTime');
  const mangaId = c.req.param('id');
  const chapterNumber = parseInt(c.req.param('chapter'));
  const host = c.req.header('host');

  if (isNaN(chapterNumber)) {
    return c.json(
      formatError('Invalid chapter number', 'INVALID_CHAPTER', startTime),
      400
    );
  }

  const chapter = await mangaService.getChapter(mangaId, chapterNumber, host);

  if (!chapter) {
    return c.json(
      formatError('Chapter not found', 'CHAPTER_NOT_FOUND', startTime),
      404
    );
  }

  return c.json(formatResponse(chapter, startTime));
};

export const searchManga = async (c: Context) => {
  const startTime = c.get('startTime');
  const query = c.req.query('q');
  const host = c.req.header('host');

  if (!query) {
    return c.json(
      formatError(
        'Query parameter "q" is required',
        'MISSING_QUERY',
        startTime
      ),
      400
    );
  }

  const results = await mangaService.search(query, host);
  return c.json(formatResponse(results, startTime, results.length));
};

export const getStats = async (c: Context) => {
  const startTime = c.get('startTime');
  const stats = await mangaService.getStats();
  return c.json(formatResponse(stats, startTime));
};
