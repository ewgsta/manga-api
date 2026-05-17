export const getBaseUrl = (host?: string): string => {
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http';
  const baseHost = host || 'localhost:3000';
  return `${protocol}://${baseHost}`;
};

export const buildImageUrl = (
  mangaId: string,
  chapterNumber: number,
  filename: string,
  host?: string
): string => {
  const baseUrl = getBaseUrl(host);
  return `${baseUrl}/media/${mangaId}/${chapterNumber}/${filename}`;
};

export const buildCoverUrl = (mangaId: string, host?: string): string => {
  const baseUrl = getBaseUrl(host);
  return `${baseUrl}/media/${mangaId}/cover.jpg`;
};
