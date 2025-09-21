import type { Character } from '@/api/characters/types';

export async function fetchCharacters() {
  const res = await fetch('https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7');
  const data: Character[] = await res.json();
  return data;
}
