import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';

// Define all possible tabs for Bot Training section
export type BotTrainingChild = 'import-content' | 'bot-training' | 'prefix-question';

// Configure the tab labels and ids
export const botTrainingTabs: ITabConfig<BotTrainingChild>[] = [
  {
    id: 'import-content',
    label: 'Import Content',
  },
  {
    id: 'bot-training',
    label: 'Bot Training',
  },
  {
    id: 'prefix-question',
    label: 'Prefix Question',
  },
];

const BotTrainingHeader: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // get current tab from URL
  const activeParamsTab = searchParams.get('bot-training-child');

  // validate current tab or fallback to first one (content)
  const activeTab = getValidTab<BotTrainingChild>(
    activeParamsTab,
    botTrainingTabs,
    botTrainingTabs[0].id
  );

  return (
    <div className="mt-2.5 px-4 py-2.5 flex items-center gap-x-3 bg-white rounded-[100px] shadow-[0_0_12px_0_#0000000A]">
      {botTrainingTabs.map((item) => (
        <button
          key={item.id}
          onClick={() =>
            updateSearchParams(searchParams, setSearchParams, {
              'bot-training-child': item.id,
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

export default BotTrainingHeader;
