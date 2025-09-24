import { LocationResponse, Location } from '@/api/locations/types';

export async function fetchLocations(page?: number): Promise<LocationResponse> {
  const res = await fetch(
    `https://rickandmortyapi.com/api/location/${page ? `?page=${page}` : ''}`
  );
  const data: LocationResponse = await res.json();
  return data;
}

export async function fetchLocationById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/location/${id}`);
  const data: Location = await res.json();
  return data;
}