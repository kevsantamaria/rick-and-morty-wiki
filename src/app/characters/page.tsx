import { fetchCharacters } from '@/api/characters/characters';
import CharacterCard from '@/components/CharacterCard';
import Search from '@/components/Search';
import Link from 'next/link';

interface Props {
  searchParams?: { name?: string; page?: string };
}

async function Characters({ searchParams }: Props) {
  const currentPage = searchParams?.page ? Number(searchParams.page) : 1;
  const data = await fetchCharacters(currentPage);
  const characters = data.results;
  const info = data.info;

  const nextPage = currentPage < info.pages ? currentPage + 1 : null;
  const prevPage = currentPage > 1 ? currentPage - 1 : null;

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

      <div className="flex justify-center items-center gap-4 mt-6">
        {prevPage && (
          <Link
            href={`?page=${prevPage}`}
            className="font-bold px-5 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
          >
            Previous
          </Link>
        )}

        {nextPage && (
          <Link
            href={`?page=${nextPage}`}
            className="font-bold px-5 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
          >
            Next
          </Link>
        )}
      </div>
      <div>
        <span className='bg-gray-300 text-secondary p-2 rounded font-bold'>{`${currentPage} / ${info.pages}`}</span>
      </div>
    </>
  );
}

export default Characters;
