import type React from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IProps extends React.InputHTMLAttributes<HTMLInputElement> {
  wrapperClassName?: string;
}

const SearchSection: React.FC<IProps> = ({ wrapperClassName, className, ...props }) => {
  return (
    <div
      className={cn(
        `relative bg-white px-3 border border-border rounded-lg max-w-md`,
        wrapperClassName
      )}
    >
      <Search size={16} className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" />
      <input
        type="text"
        placeholder="Search"
        className={cn(
          `w-full pl-8 py-3 outline-none placeholder:font-[400] text-gray-700 placeholder:text-caption placeholder:text-sm`
        )}
        {...props}
      />
    </div>
  );
};

export default SearchSection;
