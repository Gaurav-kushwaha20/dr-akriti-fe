import React from 'react';
import { Filter, Plus, Search, Upload } from 'lucide-react';
import Table from '@/components/Table';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getValidTab } from '@/utils/getValidTabs';
import { agentManagementTab, AgentManagementTab } from './AgentManagementHeader';
import {
  IWorkLoadDistributionTableData,
  WorkListDistributionColumn,
  WorkloadData,
} from './columns/WorkLoadDistributionColumns';
import { AgentListColumn, agentListData, IAgentListTableData } from './columns/AgentListColumn';
import {
  IPerformanceMetricsTableData,
  PerformanceMetricsColumn,
  performanceMetricsData,
} from './columns/PerformanceMatricsColumn';
import {
  AgentTargetColumn,
  agentTargetData,
  IAgentTargetTableData,
} from './columns/AgentTargetColumn';
import {
  agentActivityLog,
  AgentActivityLogsColumn,
  IAgentActivityLogTableData,
} from './columns/AgentActivityLogColumns';
import { PATH } from '@/constant/path';

const AgentManagementTable: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const activeParamsTab = searchParams.get('ticket-management-tab');
  const activeTab = getValidTab<AgentManagementTab>(
    activeParamsTab,
    agentManagementTab,
    agentManagementTab[0].id
  );

  const getTabLabel = () => {
    switch (activeTab) {
      case 'agent-activity-logs':
        return 'Agent Activity Logs';

      case 'agent-list':
        return 'Agent List';

      case 'agent-target':
        return 'Agent Target';

      case 'performance-metrics':
        return 'Performance Metrics';

      case 'workload-distribution':
        return 'Workload Distribution';
    }
  };

  const tabContent: Record<AgentManagementTab, React.JSX.Element> = {
    'agent-list': <Table<IAgentListTableData> columns={AgentListColumn()} data={agentListData} />,
    'workload-distribution': (
      <Table<IWorkLoadDistributionTableData>
        columns={WorkListDistributionColumn()}
        data={WorkloadData}
      />
    ),
    'performance-metrics': (
      <Table<IPerformanceMetricsTableData>
        columns={PerformanceMetricsColumn()}
        data={performanceMetricsData}
      />
    ),
    'agent-target': (
      <Table<IAgentTargetTableData> columns={AgentTargetColumn()} data={agentTargetData} />
    ),
    'agent-activity-logs': (
      <Table<IAgentActivityLogTableData>
        columns={AgentActivityLogsColumn()}
        data={agentActivityLog}
      />
    ),
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden mt-3 shadow-[0_0_2px_0_rgba(0,0,0,0.08),_0_1px_4px_0_rgba(69,75,87,0.12),_0_0_0_1px_rgba(152,161,178,0.1)]">
      <div className=" bg-white rounded-2xl px-5 py-4">
        <p className="typo-manrope-large-body-text-semi-bold text-text-500">{getTabLabel()}</p>
        <div className="py-3 px-5 flex items-center justify-between">
          <div className="relative">
            <input
              type="text"
              className="border border-blue-50 focus:outline-none px-4 py-3.5 pl-10 typo-body-medium text-[#555555] bg-white/50 rounded-[12px]"
            />
            <Search
              size={14}
              className="absolute top-1/2 -translate-y-1/2 left-4"
              color="#555555"
            />
          </div>

          <div className="flex items-center gap-x-5">
            <button className="flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border-[0.6px] border-text-200 rounded-3xl px-3 py-1.5">
              <Upload color="#2a2a2a" size={13} />
              Export
            </button>
            <button className="flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border-[0.6px] border-text-200 rounded-3xl px-3 py-1.5">
              <Filter color="#2a2a2a" size={13} />
              Filter
            </button>
            <button
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.preventDefault();
                navigate(PATH.chat.addAgent);
              }}
              className="size-8 cursor-pointer rounded-full bg-secondary-500 flex items-center justify-center"
            >
              <Plus className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden">
        {tabContent[activeTab] ?? <div>No data available</div>}
      </div>
    </div>
  );
};

export default AgentManagementTable;
