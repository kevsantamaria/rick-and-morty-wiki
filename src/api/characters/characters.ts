import type { CharactersResponse, Character } from '@/api/characters/types';

export async function fetchCharacters(
  page?: number
): Promise<CharactersResponse> {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/${page ? `?page=${page}` : ''}`
  );
  const data: CharactersResponse = await res.json();
  return data;
}

export async function fetchCharacterById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const data: Character = await res.json();
  return data;
}
