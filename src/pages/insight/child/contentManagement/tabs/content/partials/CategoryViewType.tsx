import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';
import { Grid2x2, List } from 'lucide-react';
import React from 'react';
import { SetURLSearchParams } from 'react-router-dom';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
}

export type CategoryViewType = 'list' | 'grid';
export const categoryViewTypeTabs: ITabConfig<CategoryViewType>[] = [
  {
    id: 'list',
    label: 'List',
    icon: List,
  },
  {
    id: 'grid',
    label: 'Grid',
    icon: Grid2x2,
  },
];
const CategoryView: React.FC<IProps> = ({ searchParams, setSearchParams }) => {
  const viewTypeParams = searchParams.get('view');
  const viewType = getValidTab(viewTypeParams, categoryViewTypeTabs, categoryViewTypeTabs[0]?.id);
  return (
    <div className="flex items-center divide-x divide-text-500 border border-text-500 rounded-[12px] overflow-hidden">
      {categoryViewTypeTabs?.map((item) => (
        <button
          key={item?.id}
          onClick={(e) => {
            e.preventDefault();
            updateSearchParams(searchParams, setSearchParams, { view: item?.id });
          }}
          className={`p-3 ${viewType === item?.id ? 'bg-secondary-500' : ''}`}
        >
          {item?.icon && (
            <item.icon
              className={`shrink-0 ${viewType === item?.id ? 'text-white' : 'text-text-500'}`}
              color={viewType === item?.id ? '#FFFFFF' : '#2E2E2E'}
              size={14}
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryView;
