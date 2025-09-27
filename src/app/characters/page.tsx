import { fetchCharacters } from '@/api/characters/characters';
import CharacterCard from '@/components/CharacterCard';
import Pagination from '@/components/Pagination';
import Search from '@/components/Search';
import Link from 'next/link';

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function Characters({ searchParams }: Props) {
  const params = await searchParams;

  const currentPage = params.page ? Number(params.page) : 1;
  const searchName = Array.isArray(params.name) // Verify if is an array
    ? params.name[0] // take the position '0'
    : params.name ?? ''; // use the string normally or return an empty string

  const data = await fetchCharacters(currentPage, searchName);

  const characters = data.results || [];
  const numOfPages = data.info.pages || 1; // Total pages

  return (
    <>
      <div className="flex flex-col justify-between items-center mb-4 md:mb-0 md:items-baseline md:flex-row">
        <Link href={`/characters`}>
          <h2 className="text-xl font-bold m-4 mb-7 hover:text-secondary transition-colors duration-100">
            Characters
          </h2>
        </Link>
        <Search placeholder="Rick Sanchez" paramKey="name" />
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
