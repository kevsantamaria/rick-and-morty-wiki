import {Location} from '@/api/locations/types'

interface Props {
    location: Location
}

function LocationCard({location}: Props) {
  return (
    <div>{location.name}</div>
  )
}

export default LocationCard