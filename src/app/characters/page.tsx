import { fetchCharacters } from '@/api/characters/characters';
import CharacterCard from '@/components/CharacterCard';

async function Characters() {
  const characters = await fetchCharacters();

  return (
    <>
      <h2 className='text-xl font-bold m-4 mb-7'>Characters</h2>
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </>
  );
}

export default Characters;
