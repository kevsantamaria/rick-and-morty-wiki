import type { CharactersResponse, Character } from '@/api/characters/types';

export async function fetchCharacters(
  page?: number,
  name?: string
): Promise<CharactersResponse> {
  const params = new URLSearchParams();

  if (name) params.set('name', name);
  if (page) params.set('page', page.toString());

  const res = await fetch(
    `https://rickandmortyapi.com/api/character/?${params.toString()}`,
    { cache: 'no-store' }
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

export async function fetchRandomCharacters() {
  try {
    const firstPage = await fetchCharacters();
    const totalPages = firstPage.info.pages;

    const randomPage = Math.floor(Math.random() * totalPages) + 1;
    const pageData = await fetchCharacters(randomPage);

    return pageData.results.sort(() => 0.5 - Math.random()).slice(0, 6);
  } catch (error) {
    console.error('Failed to fetch random characters:', error);
    return []; // devuelve array vacío si falla
  }
}
