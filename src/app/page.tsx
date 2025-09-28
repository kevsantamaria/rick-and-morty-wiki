import { fetchRandomCharacters } from '@/api/characters/characters';
import CharacterCard from '@/components/CharacterCard';
import Link from 'next/link';

export default async function Home() {
  const randomCharacters = await fetchRandomCharacters();
  const linkValues = [
    { text: 'Characters', url: '/characters' },
    { text: 'Locations', url: '/locations' },
    { text: 'Episodes', url: '/episodes' },
  ];

  return (
    <main className="mt-6 flex flex-col gap-4 mx-auto max-w-[800px]">
      <h2 className="font-bold text-5xl text-pretty">
        Explore the <span className="text-secondary">Rick and Morty</span> Wiki
      </h2>
      <p className="text-left text-pretty">
        This project is dedicated to learning and experimenting with{' '}
        <span className="font-bold">Next.js 15</span>. The core objective is to
        build a functional application while gaining a deep understanding of the concepts,
        features, and best practices introduced in this framework.
      </p>
      <div className="mt-4 grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {randomCharacters.map((randomCharacter) => (
          <CharacterCard key={randomCharacter.id} character={randomCharacter} />
        ))}
      </div>
      <div className="mt-4 flex items-baseline justify-center gap-2 sm:gap-8">
        {linkValues.map((value) => (
          <Link
          key={value.text}
            href={value.url}
            className="font-bold px-4 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
          >
            {value.text}
          </Link>
        ))}
      </div>
    </main>
  );
}
