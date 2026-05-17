export interface Manga {
  id: string;
  title: string;
  author: string;
  chapters: number;
  status: 'ongoing' | 'completed' | 'hiatus';
}
