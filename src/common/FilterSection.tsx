import { useFilter } from '@/hooks/useFilter';

const Filter = () => {
  const list = ['General', 'Pre-IVF', 'Active-IVF'];
  const { handleCategoryClick, isActive } = useFilter();

  const buttonClass = (active: boolean) =>
    `typography-paragraph-small cursor-pointer rounded-full px-5 py-1 transition duration-200 whitespace-nowrap font-semibold 
                        ${
                          active
                            ? 'bg-secondary-500 text-white border border-secondary-500 font-semibold'
                            : 'text-grey-300 font-normal border-[0.4px] hover:text-secondary-500 hover:border-secondary-500'
                        }`;

  return (
    <div className="my-4 w-full p-2 rounded-full bg-white">
      {list.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide whitespace-nowrap text-center md:flex-wrap md:justify-start md:items-center md:gap-1 md:overflow-x-visible md:whitespace-normal">
          <button
            onClick={() => handleCategoryClick('all')}
            className={buttonClass(isActive('all'))}
          >
            All
          </button>
          {list.map((item: string) => (
            <button
              key={item}
              onClick={() => handleCategoryClick(item)}
              className={buttonClass(isActive(item))}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Filter;
