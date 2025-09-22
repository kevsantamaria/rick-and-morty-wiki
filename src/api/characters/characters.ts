import type { Character } from '@/api/characters/types';

export async function fetchCharacters() {
  const res = await fetch('https://rickandmortyapi.com/api/character/1,12,289,4,177,6,200');
  const data: Character[] = await res.json();
  return data;
}
