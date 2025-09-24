import { LocationResponse, Location } from '@/api/locations/types'

export const fetchLocations = async (page?: number): Promise<LocationResponse> => {
    const res = await fetch(`https://rickandmortyapi.com/api/locations/${page ? `?page=${page}` : ''}`)
    const data: LocationResponse = await res.json();
    return data;
}