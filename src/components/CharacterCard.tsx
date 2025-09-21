import Image from 'next/image';
import type { Character } from '@/api/characters/types';

type Props = {
  character: Character;
};

function CharacterCard({ character }: Props) {
  return (
    <div className="flex">
      <div>
        <Image
          className="rounded-full"
          src={character.image}
          alt={character.name}
          width={70}
          height={70}
        />
      </div>
      <div>
        <h3 className='font-bold'>{character.name}</h3>
        <span>{character.status}</span>
        <span>{character.location.name}</span>
      </div>
    </div>
  );
}

export default CharacterCard;
