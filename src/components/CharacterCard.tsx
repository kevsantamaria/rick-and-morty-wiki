import Image from 'next/image';
import Link from 'next/link'
import type { Character } from '@/api/characters/types';
import CharacterStatus from '@/components/CharacterStatus';

type Props = {
  character: Character;
};

function CharacterCard({ character }: Props) {
  return (
    <div className="bg-gray-900 flex flex-col rounded gap-2 text-left shadow-sm">
      <div className="flex gap-4 bg-primary p-4 rounded-t h-26">
        <div className='flex-shrink-0'>
          <Image
            className="rounded-full"
            src={character.image}
            alt={character.name}
            width={70}
            height={70}
          />
        </div>
        <div className="flex flex-col justify-start items-start">
          <Link href={`/characters/${character.id}`}>
              <h3 className="font-bold hover:text-secondary transition-colors duration-100">{character.name}</h3>
          </Link>
          <div className="text-foreground-gray flex items-center justify-left gap-1 text-sm">
            <CharacterStatus status={character.status} />
            <span>{character.status}</span>
            {' - '}
            <span>{character.species}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-col">
          <span className="text-foreground-gray text-sm">Last known location:</span>
          <span>{character.location.name}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-foreground-gray text-sm">Origin:</span>
          <span>{character.origin.name}</span>
        </div>
      </div>
    </div>
  );
}

export default CharacterCard;
