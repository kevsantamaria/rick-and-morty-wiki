import EpisodeCard from '@/components/EpisodeCard';
import { fetchEpisodeById } from '@/api/episodes/episodes';

interface Props {
  params: { episodeId: string };
}

async function SingleEpisode({ params }: Props) {
  const episode = await fetchEpisodeById(params.episodeId);

  return (
    <div className='flex items-center justify-center'>
      <EpisodeCard episode={episode} />
    </div>
  );
}

export default SingleEpisode;
