import { fetchCharacters } from '@/api/characters/characters';
import CharacterCard from '@/components/CharacterCard';

async function Characters() {
  const characters = await fetchCharacters();

  return (
    <>
      <h2>Characters</h2>
      <div className="grid grid-cols-4 gap-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </>
  );
}

export default Characters;
