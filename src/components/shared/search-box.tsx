import { useState, ChangeEvent } from 'react';
import { cn } from '@/lib/utils';
import useSearch from '@/hooks/useSearch';
import { IoSearchOutline } from 'react-icons/io5';

interface ISearchBoxProps {
  placeholder?: string;
  className?: string;
}

const SearchBox = ({ placeholder = 'Search', className }: ISearchBoxProps) => {
  const { search, handleSearch } = useSearch();
  const [inputValue, setInputValue] = useState(search);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.length === 0 || value.length >= 2) {
      handleSearch(value);
    }
  };

  return (
    <div className="relative">
      <IoSearchOutline className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-secondary-text h-5 w-5" />
      <input
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        className={cn(
          'border border-[#868FA029] rounded-3xl px-6 py-2 text-secondary-text font-normal pl-10 text-sm min-w=[280px] focus:outline-none',
          className
        )}
      />
    </div>
  );
};

export default SearchBox;
