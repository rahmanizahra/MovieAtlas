import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MovieCard } from '../components/MovieCard';
import { renderWithProviders } from './testUtils';

const movie = {
  id: 1,
  title: 'Interstellar',
  overview: 'Space exploration.',
  poster_path: '/poster.jpg',
  backdrop_path: '/backdrop.jpg',
  release_date: '2014-11-07',
  vote_average: 8.4,
  vote_count: 100,
  genre_ids: [12],
};

describe('MovieCard', () => {
  it('renders movie metadata and detail link', () => {
    renderWithProviders(<MovieCard movie={movie} />);

    expect(screen.getByText('Interstellar')).toBeInTheDocument();
    expect(screen.getByText('2014')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view details/i })).toHaveAttribute('href', '/movie/1');
  });

  it('toggles favorite from accessible button', async () => {
    const onToggleFavorite = vi.fn();
    renderWithProviders(<MovieCard movie={movie} onToggleFavorite={onToggleFavorite} />);

    await userEvent.click(screen.getByRole('button', { name: /add interstellar/i }));

    expect(onToggleFavorite).toHaveBeenCalledWith(movie);
  });
});
