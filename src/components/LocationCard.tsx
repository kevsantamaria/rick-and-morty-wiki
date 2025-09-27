import { Location } from '@/api/locations/types';
import { IconPlanet } from '@tabler/icons-react';
import Link from 'next/link';

interface Props {
  location: Location;
}

function LocationCard({ location }: Props) {
  return (
    <div className="bg-gray-900 flex flex-col rounded gap-2 text-left shadow-sm p-4">
      <Link href={`/locations/${location.id}`}>
        <h3 className="flex gap-2 font-bold hover:text-secondary transition-colors duration-100">
          <IconPlanet />
          {location.name}
        </h3>
      </Link>
      <div className="flex flex-col gap-1">
        <div className="flex flex-col">
          <span className="text-foreground-gray text-sm">Dimension:</span>
          <span>{location.dimension}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-foreground-gray text-sm">Type:</span>
          <span>{location.type}</span>
        </div>
      </div>
    </div>
  );
}

export default LocationCard;
