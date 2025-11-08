import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

export type AgentManagementTab =
  | 'agent-list'
  | 'workload-distribution'
  | 'performance-metrics'
  | 'agent-target'
  | 'agent-activity-logs';

export const agentManagementTab: ITabConfig<AgentManagementTab>[] = [
  {
    id: 'agent-list',
    label: 'Agent List',
  },
  {
    id: 'workload-distribution',
    label: 'Workload Distribution',
  },
  {
    id: 'performance-metrics',
    label: 'Performance Metrics',
  },
  {
    id: 'agent-target',
    label: 'Agent Target',
  },
  {
    id: 'agent-activity-logs',
    label: 'Agent Activity Logs',
  },
];

const AgentManagementHeader: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('ticket-management-tab');
  const activeTab = getValidTab<AgentManagementTab>(
    activeParamsTab,
    agentManagementTab,
    agentManagementTab[0].id
  );

  return (
    <div className="mt-2.5 px-4 py-2.5 flex items-center gap-x-3 bg-white rounded-[100px]">
      {agentManagementTab?.map((item) => (
        <button
          onClick={() => {
            updateSearchParams(searchParams, setSearchParams, {
              'ticket-management-tab': item?.id,
            });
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

export default AgentManagementHeader;
