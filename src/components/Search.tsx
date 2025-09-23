'use client';

import { useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

interface Props {
  placeholder: string;
  paramKey: string;
}

function Search({ placeholder, paramKey = 'name' }: Props) {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const [term, setTerm] = useState(searchParams.get(paramKey) ?? '');

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);

    if (term) {
      params.set(paramKey, term);
    } else {
      params.delete(paramKey);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex gap-4">
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        type="text"
        placeholder={placeholder}
        className="border-1 border-gray-500 bg-gray-900 rounded min-w-60 p-1"
      />
      <button
        className="font-bold px-5 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
        onClick={() => handleSearch}
      >
        Search
      </button>
    </div>
  );
}

export default Search;
