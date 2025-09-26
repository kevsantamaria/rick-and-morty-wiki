import { LocationResponse, Location } from '@/api/locations/types';

export async function fetchLocations(page?: number, name?: string): Promise<LocationResponse> {
  const params = new URLSearchParams();

  if (name) params.set('name', name);
  if (page) params.set('page', page.toString());
  
  const res = await fetch(
    `https://rickandmortyapi.com/api/location/?${params.toString()}`
  );
  if (!res.ok) throw new Error('Error fetching locations');


  const data: LocationResponse = await res.json();
  return data;
}

export async function fetchLocationById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/location/${id}`);
  const data: Location = await res.json();
  return data;
}