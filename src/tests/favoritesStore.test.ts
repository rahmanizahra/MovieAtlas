import { beforeEach, describe, expect, it } from 'vitest';
import { useFavoritesStore } from '../store/favoritesStore';

const favorite = {
  id: 10,
  title: 'Heat',
  poster_path: null,
  backdrop_path: null,
  release_date: '1995-12-15',
  vote_average: 8.0,
};

describe('favorites store', () => {
  beforeEach(() => {
    useFavoritesStore.getState().clearFavorites();
  });

  it('adds and removes favorites', () => {
    useFavoritesStore.getState().addFavorite(favorite);

    expect(useFavoritesStore.getState().favorites).toHaveLength(1);
    expect(useFavoritesStore.getState().isFavorite(10)).toBe(true);

    useFavoritesStore.getState().removeFavorite(10);

    expect(useFavoritesStore.getState().favorites).toHaveLength(0);
  });

  it('does not duplicate favorites', () => {
    useFavoritesStore.getState().addFavorite(favorite);
    useFavoritesStore.getState().addFavorite(favorite);

    expect(useFavoritesStore.getState().favorites).toHaveLength(1);
  });
});
