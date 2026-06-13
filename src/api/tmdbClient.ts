import { env } from '../utils/env';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export class TmdbApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = 'TmdbApiError';
  }
}

export async function tmdbRequest<T>(
  path: string,
  params: Record<string, string | number | undefined> = {},
  requestInit?: RequestInit,
): Promise<T> {
  if (!env.tmdbAccessToken) {
    throw new TmdbApiError('Missing TMDB access token. Add VITE_TMDB_ACCESS_TOKEN to your environment.');
  }

  const url = new URL(`${TMDB_BASE_URL}${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url, {
    ...requestInit,
    headers: {
      Authorization: `Bearer ${env.tmdbAccessToken}`,
      'Content-Type': 'application/json',
      ...requestInit?.headers,
    },
  });

  if (!response.ok) {
    throw new TmdbApiError(`TMDB request failed with status ${response.status}`, response.status);
  }

  return response.json() as Promise<T>;
}
