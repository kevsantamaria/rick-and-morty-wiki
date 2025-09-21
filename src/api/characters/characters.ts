import api from '@/api/rickandmorty';
import type { Root } from '@/api/characters/types';

export async function fetchCharacters() {
  const { data } = await api.get<Root[]>(
    'https://rickandmortyapi.com/api/character/[1,2,3,4,5,6,7,8,9,10]',
  );
  return data;
}
