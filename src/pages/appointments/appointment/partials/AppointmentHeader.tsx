import React from 'react';
import { SetURLSearchParams } from 'react-router-dom';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
}

export type AppointmentCategoryTabType = 'all' | 'pending' | 'accepted' | 'completed' | 'cancelled';
export const AppointmentCategoryTabs: ITabConfig<AppointmentCategoryTabType>[] = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'pending',
    label: 'Pending',
  },
  {
    id: 'accepted',
    label: 'Accepted',
  },
  {
    id: 'completed',
    label: 'Completed',
  },
  {
    id: 'cancelled',
    label: 'Cancelled',
  },
];

const AppointmentHeader: React.FC<IProps> = ({ searchParams, setSearchParams }) => {
  const activeParamsTab = searchParams.get('category');

  const activeTab = getValidTab<AppointmentCategoryTabType>(
    activeParamsTab,
    AppointmentCategoryTabs,
    AppointmentCategoryTabs[0].id
  );

  return (
    <div className="w-fit mt-4 flex items-center rounded-[100px] border-[0.4px] border-text-400 overflow-hidden">
      {AppointmentCategoryTabs.map((item, index) => (
        <button
          key={item.id}
          onClick={() =>
            updateSearchParams(searchParams, setSearchParams, {
              category: item.id,
            })
          }
          className={`px-4 py-1 cursor-pointer transition-colors duration-300 ease-in-out ${index !== AppointmentCategoryTabs.length - 1 ? 'border-r border-text-400' : ''} ${
            activeTab === item.id ? 'bg-secondary-500 text-white' : 'text-secondary-800'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default AppointmentHeader;
