import api from '@/api/rickandmorty';
import type { Character } from '@/api/characters/types';

export async function fetchCharacters() {
  const { data } = await api.get<Character[]>(
    'https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7',
  );
  return data;
}
