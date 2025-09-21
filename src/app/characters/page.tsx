import { fetchCharacters } from '@/api/characters/characters';
import type { Root as Character } from '@/api/characters/types';
import Image from 'next/image';

async function Characters() {
  const characters = await fetchCharacters();

  return (
    <>
      <h2>Characters</h2>
      <div className="grid grid-cols-4 gap-4">
        {characters.map((character: Character) => (
          <div key={character.id}>
            <Image
              src={character.image}
              alt={character.name}
              width={200}
              height={200}
            />
            <h3>{character.name}</h3>
          </div>
        ))}
      </div>
    </>
  );
}

export default Characters;
