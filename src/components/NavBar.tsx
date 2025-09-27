'use client';

import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import Link from 'next/link';
import { useState } from 'react';
import { IconMenu, IconX } from '@tabler/icons-react';

function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between p-4">
      <Link href="/">
        <h1 className="text-2xl text-secondary font-bold">Rick & Morty Wiki</h1>
      </Link>
      <ul className="hidden md:flex gap-4 text-xl">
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

      {/* Burger button */}
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex">
        {isOpen ? <IconX /> : <IconMenu />}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-11 right-4 bg-gray-900 border shadow-lg rounded-sm p-2 md:hidden">
          <ul className="flex flex-col gap-2">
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
        </div>
      )}
    </nav>
  );
}

export default NavBar;
