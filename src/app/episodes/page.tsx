import { fetchEpisodes } from '@/api/episodes/episodes';
import EpisodeCard from '@/components/EpisodeCard';
import Pagination from '@/components/Pagination';
import Search from '@/components/Search';
import Link from 'next/link';

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function Episodes({ searchParams }: Props) {
  const params = await searchParams;

  const currentPage = params.page ? Number(params.page) : 1;
  const searchName = Array.isArray(params.name) // Verify if is an array
    ? params.name[0] // take the position '0'
    : params.name ?? ''; // use the string normally or return an empty string

  const data = await fetchEpisodes(currentPage, searchName);

  const episodes = data.results || [];
  const numOfPages = data.info.pages || 1; // Total pages

  return (
    <>
      <div className="flex flex-col justify-between items-center mb-4 md:mb-0 md:items-baseline md:flex-row">
        <Link href={`/episodes`}>
          <h2 className="text-xl font-bold m-4 mb-7 hover:text-secondary transition-colors duration-100">
            Episodes
          </h2>
        </Link>
        <Search placeholder="Rickmurai Jack" paramKey="name" />
      </div>
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>

      <Pagination currentPage={currentPage} numOfPages={numOfPages} />
    </>
  );
}

export default Episodes;
