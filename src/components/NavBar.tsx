import Link from 'next/link';

function NavBar() {
  return (
    <nav className="flex items-center justify-between p-4">
      <Link href="/">
        <h1 className="text-xl font-bold">Rick & Morty Wiki</h1>
      </Link>
      <ul className="flex gap-4 text-xl">
        <li>
          <Link href="/characters">Characters</Link>
        </li>
        <li>
          <Link href="/locations">Locations</Link>
        </li>
        <li>
          <Link href="/episodes">Episodes</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
