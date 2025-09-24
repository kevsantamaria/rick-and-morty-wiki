import { fetchCharacters } from '@/api/characters/characters';
import CharacterCard from '@/components/CharacterCard';
import Search from '@/components/Search';
import Pagination from '@/components/Pagination';

interface Props {
  searchParams?: { name?: string; page?: string };
}

async function Characters({ searchParams }: Props) {
  const currentPage = searchParams?.page ? Number(searchParams.page) : 1;

  const data = await fetchCharacters(currentPage);

  const characters = data.results;
  const info = data.info;
  const numOfPages = info.pages; // Total pages

  return (
    <>
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold m-4 mb-7">Characters</h2>
        <Search placeholder="Searching character" paramKey="name" />
      </div>
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination currentPage={currentPage} numOfPages={numOfPages} />
    </>
  );
}

export default Characters;
