import { cn } from '@/lib/utils';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';
import { useSearchParams } from 'react-router-dom';

interface TabHeaderProps<T extends string> {
  tabName: string;
  tabData: ITabConfig<T>[];
  onChange?: (activeTab: T) => void;
  className?: string;
}

export const TabHeader = <T extends string>({
  tabName,
  tabData,
  onChange,
  className,
}: TabHeaderProps<T>) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get(tabName);
  const activeTab = getValidTab<T>(activeParamsTab, tabData, tabData[0].id);

  const handleClick = (tabId: T) => {
    updateSearchParams(searchParams, setSearchParams, { [tabName]: tabId });
    onChange?.(tabId);
  };

  return (
    <div className="my-2.5 px-4 py-2.5 flex items-center gap-x-3 bg-white rounded-[100px]">
      {tabData.map((item) => (
        <button
          key={item.id}
          onClick={() => handleClick(item.id)}
          className={cn(
            `px-4 py-1.5 border border-text-100 rounded-[100px] cursor-pointer typo-manrope-small-body-text-medium transition-colors ${
              activeTab === item.id
                ? 'bg-secondary-500 text-white typo-manrope-small-body-text-semi-bold'
                : 'text-secondary-800 hover:bg-secondary-50'
            }`,
            className
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};
