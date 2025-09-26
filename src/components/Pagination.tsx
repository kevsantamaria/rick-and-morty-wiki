'use client'

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface Props {
  currentPage: number;
  numOfPages: number;
}

function Pagination({ currentPage, numOfPages }: Props) {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams)

  const nextPage = currentPage < numOfPages ? currentPage + 1 : null;
  const prevPage = currentPage > 1 ? currentPage - 1 : null;

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    return `?${params.toString()}`;
  };
  
  return (
<>
    <div className="flex justify-center items-center gap-4 mt-6">
      {prevPage && (
        <Link
          href={createPageUrl(prevPage)}
          className="font-bold px-5 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
        >
          Previous
        </Link>
      )}

      {nextPage && (
        <Link
          href={createPageUrl(nextPage)}
          className="font-bold px-5 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
        >
          Next
        </Link>
      )}
    </div>
          <div>
        <span className="bg-gray-300 text-secondary p-2 rounded font-bold">{`${currentPage} / ${numOfPages}`}</span>
      </div>
</>
  );
}

export default Pagination;
