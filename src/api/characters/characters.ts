import type { CharactersResponse, Character } from '@/api/characters/types';

export async function fetchCharacters(
  page?: number,
  name?: string
): Promise<CharactersResponse> {
  const params = new URLSearchParams();

  if (name) params.set('name', name);
  if (page) params.set('page', page.toString());

  const res = await fetch(
    `https://rickandmortyapi.com/api/character/?${params.toString()}`
  );
  if (!res.ok) throw new Error('Error fetching characters');

  const data: CharactersResponse = await res.json();
  return data;
}

export async function fetchCharacterById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const data: Character = await res.json();
  return data;
}
