import { Episode } from '@/api/episodes/types';
import { IconDeviceTvOld } from '@tabler/icons-react';
import Link from 'next/link';

interface Props {
  episode: Episode;
}

function EpisodeCard({ episode }: Props) {
  return (
    <div className="bg-gray-900 flex flex-col rounded gap-2 text-left shadow-sm p-4">
      <Link href={`/episodes/${episode.id}`}>
        <h3 className="flex gap-2 font-bold hover:text-secondary transition-colors duration-100">
          <IconDeviceTvOld />
          {episode.name}
        </h3>
      </Link>
      <div className="flex flex-col gap-1">
        <div className="flex flex-col">
          <span className="text-foreground-gray text-sm">Chapter:</span>
          <span>{episode.episode}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-foreground-gray text-sm">Air Date:</span>
          <span>{episode.air_date}</span>
        </div>
      </div>
    </div>
  );
}

export default EpisodeCard;
