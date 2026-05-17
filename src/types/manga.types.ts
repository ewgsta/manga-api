export interface MangaImage {
  page: number;
  filename: string;
}

export interface Chapter {
  id: string;
  number: number;
  images: MangaImage[];
  pageCount: number;
}

export interface Manga {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface MangaListItem {
  id: string;
  title: string;
  coverUrl: string;
  chapterCount: number;
}

export interface MangaDetail extends Manga {
  coverUrl: string;
}

export interface ChapterDetail extends Chapter {
  imageUrls: string[];
}
