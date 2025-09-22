import CharacterCard from '@/components/CharacterCard';
import { fetchCharacterById } from '@/api/characters/characters';

interface Props {
  params: { characterId: string };
}

async function SingleCharacter({ params }: Props) {
  const character = await fetchCharacterById(params.characterId);

  return (
    <div className='flex items-center justify-center'>
      <CharacterCard character={character} />
    </div>
  );
}

export default SingleCharacter;
