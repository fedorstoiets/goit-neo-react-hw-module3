import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App.jsx';

const STORAGE_KEY = 'phonebook-contacts';

function fillForm(name, number) {
  fireEvent.change(screen.getByLabelText('Name', { exact: true }), { target: { value: name } });
  fireEvent.change(screen.getByLabelText('Number', { exact: true }), { target: { value: number } });
}

function submitForm() {
  fireEvent.click(screen.getByRole('button', { name: 'Add contact' }));
}

function search(value) {
  fireEvent.change(screen.getByRole('searchbox'), { target: { value } });
}

describe('Phonebook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders the four supplied contacts on the first visit', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Phonebook' })).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText('Rosie Simpson')).toBeTruthy();
    expect(screen.getByText('443-89-12')).toBeTruthy();
    expect(screen.getByText('Annie Copeland')).toBeTruthy();
  });

  it('filters by name case-insensitively and restores the list when cleared', () => {
    render(<App />);
    search('hErMiOnE');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Hermione Kline')).toBeTruthy();
    expect(screen.queryByText('Rosie Simpson')).toBeNull();
    search('443-89-12');
    expect(screen.getByText('No matching contacts.')).toBeTruthy();
    search('');
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('adds a trimmed contact with a unique ID, saves it and clears the form', async () => {
    render(<App />);
    fillForm('  Alex Morgan  ', ' 555-12-34 ');
    submitForm();
    expect(await screen.findByText('Alex Morgan')).toBeTruthy();
    expect(screen.getByText('555-12-34')).toBeTruthy();
    await waitFor(() => {
      expect(screen.getByLabelText('Name', { exact: true }).value).toBe('');
      expect(screen.getByLabelText('Number', { exact: true }).value).toBe('');
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      expect(stored).toHaveLength(5);
      expect(stored[4]).toEqual({
        id: expect.any(String),
        name: 'Alex Morgan',
        number: '555-12-34',
      });
      expect(new Set(stored.map(({ id }) => id)).size).toBe(5);
    });
  });

  it('shows required validation errors and does not add an empty contact', async () => {
    render(<App />);
    submitForm();
    expect(await screen.findByText('Name is required')).toBeTruthy();
    expect(await screen.findByText('Number is required')).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('validates the minimum length of both fields', async () => {
    render(<App />);
    fillForm('Al', '12');
    submitForm();
    expect(await screen.findByText('Name must be at least 3 characters')).toBeTruthy();
    expect(await screen.findByText('Number must be at least 3 characters')).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('validates the maximum length of both fields', async () => {
    render(<App />);
    fillForm('A'.repeat(51), '1'.repeat(51));
    submitForm();
    expect(await screen.findByText('Name must be at most 50 characters')).toBeTruthy();
    expect(await screen.findByText('Number must be at most 50 characters')).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('accepts inclusive 3 and 50 character boundaries', async () => {
    render(<App />);
    fillForm('Ava', '1'.repeat(50));
    submitForm();
    expect(await screen.findByText('Ava')).toBeTruthy();
    fillForm('B'.repeat(50), '123');
    submitForm();
    expect(await screen.findByText('B'.repeat(50))).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
  });

  it('deletes the correct contact while filtered', () => {
    render(<App />);
    search('rosie');
    fireEvent.click(screen.getByRole('button', { name: 'Delete Rosie Simpson' }));
    expect(screen.getByText('No matching contacts.')).toBeTruthy();
    search('');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.queryByText('Rosie Simpson')).toBeNull();
  });

  it('restores added contacts and remembers deletions after remount', async () => {
    const { unmount } = render(<App />);
    fillForm('Alex Morgan', '555-12-34');
    submitForm();
    await screen.findByText('Alex Morgan');
    fireEvent.click(screen.getByRole('button', { name: 'Delete Rosie Simpson' }));
    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      expect(stored).toHaveLength(4);
      expect(stored.some(({ name }) => name === 'Alex Morgan')).toBe(true);
      expect(stored.some(({ name }) => name === 'Rosie Simpson')).toBe(false);
    });
    unmount();
    render(<App />);
    expect(screen.getByText('Alex Morgan')).toBeTruthy();
    expect(screen.queryByText('Rosie Simpson')).toBeNull();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('persists an intentionally empty list without restoring the starter contacts', async () => {
    const { unmount } = render(<App />);
    for (const button of screen.getAllByRole('button', { name: /^Delete / })) {
      fireEvent.click(button);
    }
    expect(screen.getByText('No contacts yet. Add your first contact.')).toBeTruthy();
    await waitFor(() => expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual([]));
    unmount();
    render(<App />);
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.getByText('No contacts yet. Add your first contact.')).toBeTruthy();
  });

  it.each(['not-json', '{"name":"not-an-array"}', '[{"name":"broken"}]'])(
    'recovers from invalid saved data: %s',
    async (stored) => {
      localStorage.setItem(STORAGE_KEY, stored);
      render(<App />);
      expect(screen.getAllByRole('listitem')).toHaveLength(4);
      await waitFor(() => expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toHaveLength(4));
    },
  );
});
