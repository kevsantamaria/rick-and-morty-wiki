'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

interface Props {
  placeholder: string;
  paramKey: string; // "name"
}

function Search({ placeholder, paramKey }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [term, setTerm] = useState(searchParams.get(paramKey) ?? '');

  useEffect(() => {
    setTerm(searchParams.get(paramKey) ?? '');
  }, [searchParams, paramKey])

  const handleSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value) {
      params.set(paramKey, value);
    } else {
      params.delete(paramKey);
    }

    params.delete('page')
    replace(`${pathname}?${params.toString()}`);
    setTerm('')
    
  };

  
  return (
    <div className="flex gap-4 sm:min-w-100">
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch(term)}
        type="text"
        placeholder={placeholder}
        spellCheck="false"
        className="border-1 border-gray-500 bg-gray-900 w-full rounded p-1 focus:outline-primary selection:bg-secondary"
      />
      <button
        className="font-bold px-5 py-2 bg-secondary text-gray-300 rounded cursor-pointer hover:bg-gray-300 hover:text-secondary transition-colors duration-100"
        onClick={() => handleSearch(term)}
      >
        Search
      </button>
    </div>
  );
}

export default Search;
