import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

type UserDirectoryTab = 'all' | 'general' | 'pre-ivf' | 'active-ivf';

const userDirectoryTab: ITabConfig<UserDirectoryTab>[] = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'general',
    label: 'General',
  },
  {
    id: 'pre-ivf',
    label: 'Pre-IVF',
  },
  {
    id: 'active-ivf',
    label: 'Active IVF',
  },
];

const UserDirectoryHeader: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('user-directory-tab');
  const activeTab = getValidTab<UserDirectoryTab>(
    activeParamsTab,
    userDirectoryTab,
    userDirectoryTab[0].id
  );

  return (
    <div className="mt-2.5 px-4 py-2.5 flex items-center gap-x-3 bg-white rounded-[100px] shadow-[0_0_12px_0_#0000000A]">
      {userDirectoryTab?.map((item) => (
        <button
          onClick={() => {
            updateSearchParams(searchParams, setSearchParams, { 'user-directory-tab': item?.id });
          }}
          key={item?.id}
          className={`px-4 py-1.5 border-[0.4px] border-text-100 rounded-[100px] cursor-pointer ${activeTab === item?.id ? 'bg-secondary-500 text-white' : 'text-secondary-800'}`}
        >
          {item?.label}
        </button>
      ))}
    </div>
  );
};

export default UserDirectoryHeader;
