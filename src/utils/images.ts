const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export function getImageUrl(path: string | null | undefined, size = 'w500') {
  if (!path) {
    return undefined;
  }

  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function getPosterAlt(title: string) {
  return `${title} poster`;
}
