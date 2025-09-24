import { fetchLocations } from '@/api/locations/locations';
import LocationCard from '@/components/LocationCard';
import Pagination from '@/components/Pagination';
import Search from '@/components/Search';

interface Props {
  searchParams?: { name?: string; page?: string };
}

async function Locations({ searchParams }: Props) {
  const currentPage = searchParams?.page ? Number(searchParams.page) : 1;

  const data = await fetchLocations(currentPage);

  const locations = data.results;
  const info = data.info;
  const numOfPages = info.pages; // Total pages

  return (
    <>
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold m-4 mb-7">Locations</h2>
        <Search placeholder="Searching location" paramKey="name" />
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
