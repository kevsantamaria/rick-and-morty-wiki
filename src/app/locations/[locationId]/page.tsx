import LocationCard from '@/components/LocationCard';
import { fetchLocationById } from '@/api/locations/locations';

interface Props {
  params: { locationId: string };
}

async function SingleLocation({ params }: Props) {
  const location = await fetchLocationById(params.locationId);

  return (
    <div className='flex items-center justify-center'>
      <LocationCard location={location} />
    </div>
  );
}

export default SingleLocation;
