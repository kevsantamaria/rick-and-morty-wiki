import type { Character } from '@/api/characters/types';

export async function fetchCharacters() {
  const res = await fetch('https://rickandmortyapi.com/api/character/1,12,289,4,177,6,200,187,55,222,16,49,8,10,51,87,42,15,18,67');
  const data: Character[] = await res.json();
  return data;
}

export async function fetchCharacterById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const data: Character = await res.json();
  return data;
}
