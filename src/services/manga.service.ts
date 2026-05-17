import { Manga } from '../types/manga.types';

const mockData: Manga[] = [
  {
    id: '1',
    title: 'One Piece',
    author: 'Eiichiro Oda',
    chapters: 1100,
    status: 'ongoing',
  },
  {
    id: '2',
    title: 'Naruto',
    author: 'Masashi Kishimoto',
    chapters: 700,
    status: 'completed',
  },
];

class MangaService {
  async getAll(): Promise<Manga[]> {
    return mockData;
  }

  async getById(id: string): Promise<Manga | undefined> {
    return mockData.find((manga) => manga.id === id);
  }
}

export const mangaService = new MangaService();
