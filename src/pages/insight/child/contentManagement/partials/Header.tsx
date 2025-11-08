import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';

export type ContentManagementTab = 'content' | 'add-content' | 'section';
export const contentManagementTabs: ITabConfig<ContentManagementTab>[] = [
  {
    id: 'content',
    label: 'Content',
  },
  {
    id: 'add-content',
    label: 'Add Content',
  },
  {
    id: 'section',
    label: 'Section',
  },
];

const ContentManagementHeader: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Get current tab from URL
  const activeParamsTab = searchParams.get('content-management-tab');

  // Validate current tab or fallback to the first one
  const activeTab = getValidTab<ContentManagementTab>(
    activeParamsTab,
    contentManagementTabs,
    contentManagementTabs[0].id
  );

  return (
    <div className="mt-2.5 px-4 py-2.5 flex items-center gap-x-3 bg-white rounded-[100px] shadow-[0_0_12px_0_#0000000A]">
      {contentManagementTabs.map((item) => (
        <button
          key={item.id}
          onClick={() =>
            updateSearchParams(searchParams, setSearchParams, {
              'content-management-tab': item.id,
            })
          }
          className={`px-4 py-1.5 border-[0.4px] border-text-100 rounded-[100px] cursor-pointer transition-colors ${
            activeTab === item.id ? 'bg-secondary-500 text-white' : 'text-secondary-800'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ContentManagementHeader;
