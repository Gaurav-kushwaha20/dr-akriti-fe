import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';

export type KnowledgeTab = 'categories' | 'bot-training' | 'training-data';

export const knowledgeTabs: ITabConfig<KnowledgeTab>[] = [
  {
    id: 'categories',
    label: 'Categories',
  },
  {
    id: 'bot-training',
    label: 'Bot Training',
  },
  {
    id: 'training-data',
    label: 'Training Data',
  },
];

const KnowledgeHeader: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('knowledge-tab');
  const activeTab = getValidTab<KnowledgeTab>(activeParamsTab, knowledgeTabs, knowledgeTabs[0].id);

  return (
    <div className="mt-2.5 px-4 py-2.5 flex items-center gap-x-3 bg-white rounded-[100px]">
      {knowledgeTabs.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            updateSearchParams(searchParams, setSearchParams, {
              'knowledge-tab': item.id,
            });
          }}
          className={`px-4 py-1.5 border-[0.4px] border-text-100 rounded-[100px] cursor-pointer ${
            activeTab === item.id ? 'bg-secondary-500 text-white' : 'text-secondary-800'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default KnowledgeHeader;
