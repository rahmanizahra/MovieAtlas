import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchBar } from '../components/SearchBar';
import { renderWithProviders } from './testUtils';

describe('SearchBar', () => {
  it('emits typed values and submits current query', async () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn();
    renderWithProviders(<SearchBar value="" onChange={onChange} onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText(/search movies/i), 'dune');
    await userEvent.keyboard('{Enter}');

    expect(onChange).toHaveBeenLastCalledWith('dune');
    expect(onSubmit).toHaveBeenCalledWith('dune');
  });

  it('clears the search value', async () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn();
    renderWithProviders(<SearchBar value="heat" onChange={onChange} onSubmit={onSubmit} />);

    await userEvent.click(screen.getByRole('button', { name: /clear search/i }));

    expect(onChange).toHaveBeenCalledWith('');
    expect(onSubmit).toHaveBeenCalledWith('');
  });
});
