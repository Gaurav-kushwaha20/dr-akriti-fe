import React from 'react';
import { SetURLSearchParams } from 'react-router-dom';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
}

export type ContentCategoryTabType =
  | 'all'
  | 'intercourse'
  | 'the-latest'
  | 'the-lowdown-on-late-periods'
  | 'faqs-answer';
export const ContentCategoryTabs: ITabConfig<ContentCategoryTabType>[] = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'intercourse',
    label: 'Intercourse',
  },
  {
    id: 'the-latest',
    label: 'The Latest',
  },
  {
    id: 'the-lowdown-on-late-periods',
    label: 'The Lockdown On Late Periods',
  },
  {
    id: 'faqs-answer',
    label: 'FAQs Answered',
  },
];

const ContentCategoryHeader: React.FC<IProps> = ({ searchParams, setSearchParams }) => {
  // Get current tab from URL
  const activeParamsTab = searchParams.get('content-category-tab');

  // Validate current tab or fallback to the first one
  const activeTab = getValidTab<ContentCategoryTabType>(
    activeParamsTab,
    ContentCategoryTabs,
    ContentCategoryTabs[0].id
  );

  return (
    <div className="w-fit my-2.5 flex items-center rounded-[100px] border-[0.4px] border-text-400 overflow-hidden">
      {ContentCategoryTabs.map((item, index) => (
        <button
          key={item.id}
          onClick={() =>
            updateSearchParams(searchParams, setSearchParams, {
              'content-category-tab': item.id,
            })
          }
          className={`px-4 py-1.5 cursor-pointer transition-colors duration-300 ease-in-out ${index !== ContentCategoryTabs.length - 1 ? 'border-r border-text-400' : ''} ${
            activeTab === item.id ? 'bg-secondary-500 text-white' : 'text-secondary-800'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ContentCategoryHeader;
