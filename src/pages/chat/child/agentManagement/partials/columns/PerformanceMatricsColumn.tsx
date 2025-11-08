import { ColumnDef } from '@tanstack/react-table';
import { Star } from 'lucide-react';

export interface IPerformanceMetricsTableData {
  agent_name: string;
  chat_handled: string;
  avg_response_time: string;
  csat_score: string;
  resolution_rate: string;
  last_active: string;
}

export const performanceMetricsData: IPerformanceMetricsTableData[] = [
  {
    agent_name: 'Alice Johnson',
    chat_handled: '120',
    avg_response_time: '2m 30s',
    csat_score: '95%',
    resolution_rate: '90%',
    last_active: '2025-10-30T09:15:00Z',
  },
  {
    agent_name: 'Bob Smith',
    chat_handled: '80',
    avg_response_time: '3m 10s',
    csat_score: '88%',
    resolution_rate: '85%',
    last_active: '2025-10-29T17:45:00Z',
  },
  {
    agent_name: 'Charlie Brown',
    chat_handled: '150',
    avg_response_time: '2m 05s',
    csat_score: '92%',
    resolution_rate: '93%',
    last_active: '2025-10-30T12:20:00Z',
  },
  {
    agent_name: 'Dana Lee',
    chat_handled: '100',
    avg_response_time: '3m 00s',
    csat_score: '90%',
    resolution_rate: '88%',
    last_active: '2025-10-28T15:30:00Z',
  },
  {
    agent_name: 'Ethan White',
    chat_handled: '130',
    avg_response_time: '2m 50s',
    csat_score: '94%',
    resolution_rate: '91%',
    last_active: '2025-10-30T08:10:00Z',
  },
];

export const PerformanceMetricsColumn = (): ColumnDef<IPerformanceMetricsTableData>[] => {
  return [
    {
      header: 'Agent Name',
      accessorKey: 'agent_name',
      size: 400,
    },
    {
      header: 'Chat Handled',
      accessorKey: 'chat_handled',
      size: 200,
    },
    {
      header: 'Avg Response Time',
      accessorKey: 'avg_response_time',
      size: 200,
    },
    {
      header: 'CSAT Score',
      accessorKey: 'csat_score',
      size: 200,
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <span>{row?.original?.csat_score}</span>
          <Star className="text-yellow-500" size={18} />
        </div>
      ),
    },
    {
      header: 'Resolution Rate',
      accessorKey: 'resolution_rate',
      size: 200,
    },
    {
      header: 'Resolution Rate',
      accessorKey: 'resolution_rate',
      size: 200,
    },
  ];
};
