'use client';

import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import Link from 'next/link';

function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between p-4">
      <Link href="/">
        <h1 className="text-2xl text-secondary font-bold">Rick & Morty Wiki</h1>
      </Link>
      <ul className="flex gap-4 text-xl">
        <li>
          <Link
            className={clsx(
              'hover:text-secondary transition-colors duration-100',
              {
                'text-secondary': pathname === '/characters',
              }
            )}
            href="/characters"
          >
            Characters
          </Link>
        </li>
        <li>
          <Link
            className={clsx(
              'hover:text-secondary transition-colors duration-100',
              {
                'text-secondary': pathname === '/locations',
              }
            )}
            href="/locations"
          >
            Locations
          </Link>
        </li>
        <li>
          <Link
            className={clsx(
              'hover:text-secondary transition-colors duration-100',
              {
                'text-secondary': pathname === '/episodes',
              }
            )}
            href="/episodes"
          >
            Episodes
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
