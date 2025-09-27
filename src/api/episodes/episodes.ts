import type { EpisodeResponse, Episode } from '@/api/episodes/types';

export async function fetchEpisodes(
  page?: number,
  name?: string
): Promise<EpisodeResponse> {
  const params = new URLSearchParams();

  if (name) params.set('name', name);
  if (page) params.set('page', page.toString());

  const res = await fetch(
    `https://rickandmortyapi.com/api/episode/?${params.toString()}`
  );
  if (!res.ok) throw new Error('Error fetching episodes');
  
  const data: EpisodeResponse = await res.json();
  return data;
}

export async function fetchEpisodeById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/episode/${id}`);
  const data: Episode = await res.json();
  return data;
}
