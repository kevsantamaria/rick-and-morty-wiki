import api from '@/api/rickandmorty';
import type { Root } from '@/api/characters/types';

async function fetchCharacters() {
  const { data } = await api.get<Root[]>(
    'https://rickandmortyapi.com/api/character'
  );
  return data;
}
