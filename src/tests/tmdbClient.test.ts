import { afterEach, describe, expect, it, vi } from 'vitest';
import { tmdbRequest, TmdbApiError } from '../api/tmdbClient';

vi.mock('../utils/env', () => ({
  env: { tmdbAccessToken: 'token' },
}));

describe('tmdbRequest', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('passes authorization header and query params', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    } as Response);

    await tmdbRequest('/movie/popular', { page: 2 });

    expect(fetchMock).toHaveBeenCalledWith(
      expect.objectContaining({
        pathname: '/3/movie/popular',
        search: '?page=2',
      }),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer token' }),
      }),
    );
  });

  it('throws a typed error for failed requests', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 401,
    } as Response);

    await expect(tmdbRequest('/movie/popular')).rejects.toBeInstanceOf(TmdbApiError);
  });
});
