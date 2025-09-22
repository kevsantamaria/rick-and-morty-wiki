import CharacterCard from '@/components/CharacterCard';
import { fetchCharacterById } from '@/api/characters/characters';

interface Props {
  params: { characterId: string };
}

async function SingleCharacter({ params }: Props) {
  const character = await fetchCharacterById(params.characterId);

  return <CharacterCard character={character} />;
}

export default SingleCharacter;
