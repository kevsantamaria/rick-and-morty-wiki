import { fetchLocations } from '@/api/locations/locations';
import LocationCard from '@/components/LocationCard';
import Pagination from '@/components/Pagination';
import Search from '@/components/Search';

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function Locations({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = params.page ? Number(params.page) : 1;
  const searchName = Array.isArray(params.name) // Verify if is an array
    ? params.name[0] // take the position '0'
    : params.name ?? ''; // use the string normally or return an empty string

  const data = await fetchLocations(currentPage, searchName);

  const locations = data.results || [];
  const info = data.info || { pages: 1 };
  const numOfPages = info.pages; // Total pages

  return (
    <>
      <div className="flex flex-col justify-between items-center mb-4 md:mb-0 md:items-baseline md:flex-row">
        <h2 className="text-xl font-bold m-4 mb-7">Locations</h2>
        <Search placeholder="Citadel of Ricks" paramKey="name" />
      </div>
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {locations.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>

      <Pagination currentPage={currentPage} numOfPages={numOfPages} />
    </>
  );
}

export default Locations;
