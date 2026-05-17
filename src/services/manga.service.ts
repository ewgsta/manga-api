import { readdir, readFile } from 'fs/promises';
import { join } from 'path';
import {
  Manga,
  MangaListItem,
  MangaDetail,
  ChapterDetail,
} from '../types/manga.types';
import { buildImageUrl, buildCoverUrl } from '../utils/url.helper';

const MEDIA_PATH = join(process.cwd(), 'src/db/media');

class MangaService {
  async getAll(host?: string): Promise<MangaListItem[]> {
    const dirs = await readdir(MEDIA_PATH, { withFileTypes: true });
    const mangaList: MangaListItem[] = [];

    for (const dir of dirs) {
      if (dir.isDirectory()) {
        const indexPath = join(MEDIA_PATH, dir.name, 'index.json');
        try {
          const data = await readFile(indexPath, 'utf-8');
          const manga: Manga = JSON.parse(data);
          mangaList.push({
            id: manga.id,
            title: manga.title,
            coverUrl: buildCoverUrl(dir.name, host),
            chapterCount: manga.chapters.length,
          });
        } catch (error) {
          console.error(`Error reading ${dir.name}:`, error);
        }
      }
    }

    return mangaList;
  }

  async getById(id: string, host?: string): Promise<MangaDetail | null> {
    const dirs = await readdir(MEDIA_PATH, { withFileTypes: true });

    for (const dir of dirs) {
      if (dir.isDirectory()) {
        const indexPath = join(MEDIA_PATH, dir.name, 'index.json');
        try {
          const data = await readFile(indexPath, 'utf-8');
          const manga: Manga = JSON.parse(data);

          if (manga.id === id) {
            return {
              ...manga,
              coverUrl: buildCoverUrl(dir.name, host),
            };
          }
        } catch (error) {
          console.error(`Error reading ${dir.name}:`, error);
        }
      }
    }

    return null;
  }

  async getChapter(
    mangaId: string,
    chapterNumber: number,
    host?: string
  ): Promise<ChapterDetail | null> {
    const manga = await this.getById(mangaId, host);
    if (!manga) return null;

    const chapter = manga.chapters.find((ch) => ch.number === chapterNumber);
    if (!chapter) return null;

    const dirs = await readdir(MEDIA_PATH, { withFileTypes: true });
    let mangaFolderName = '';

    for (const dir of dirs) {
      if (dir.isDirectory()) {
        const indexPath = join(MEDIA_PATH, dir.name, 'index.json');
        try {
          const data = await readFile(indexPath, 'utf-8');
          const m: Manga = JSON.parse(data);
          if (m.id === mangaId) {
            mangaFolderName = dir.name;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }

    if (!mangaFolderName) return null;

    const imageUrls = chapter.images.map((img) =>
      buildImageUrl(mangaFolderName, chapterNumber, img.filename, host)
    );

    return {
      ...chapter,
      imageUrls,
    };
  }

  async search(query: string, host?: string): Promise<MangaListItem[]> {
    const allMangas = await this.getAll(host);
    const lowerQuery = query.toLowerCase();
    return allMangas.filter((manga) =>
      manga.title.toLowerCase().includes(lowerQuery)
    );
  }
}

export const mangaService = new MangaService();
