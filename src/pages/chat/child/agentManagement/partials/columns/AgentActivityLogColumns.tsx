import { formatDateTime } from '@/lib/utils/format-date';
import { ColumnDef } from '@tanstack/react-table';
import AgentActivityLogAction from '../actions/AgentActivityLogAction';

export interface IAgentActivityLogTableData {
  agent_name: string;
  last_login: string;
  last_activity: string;
  total_chat_handled: string;
  total_resolved_ticket: string;
  missed_chat: string;
}

export const agentActivityLog: IAgentActivityLogTableData[] = [
  {
    agent_name: 'Alice Johnson',
    last_login: '2025-10-30T08:45:00Z',
    last_activity: '2025-10-30T09:10:00Z',
    total_chat_handled: '125',
    total_resolved_ticket: '78',
    missed_chat: '3',
  },
  {
    agent_name: 'Bob Smith',
    last_login: '2025-10-29T22:15:00Z',
    last_activity: '2025-10-30T00:10:00Z',
    total_chat_handled: '95',
    total_resolved_ticket: '60',
    missed_chat: '5',
  },
  {
    agent_name: 'Charlie Brown',
    last_login: '2025-10-30T07:00:00Z',
    last_activity: '2025-10-30T08:50:00Z',
    total_chat_handled: '140',
    total_resolved_ticket: '90',
    missed_chat: '2',
  },
  {
    agent_name: 'Dana Lee',
    last_login: '2025-10-29T21:30:00Z',
    last_activity: '2025-10-29T23:45:00Z',
    total_chat_handled: '110',
    total_resolved_ticket: '72',
    missed_chat: '4',
  },
  {
    agent_name: 'Ethan White',
    last_login: '2025-10-30T09:30:00Z',
    last_activity: '2025-10-30T09:45:00Z',
    total_chat_handled: '160',
    total_resolved_ticket: '100',
    missed_chat: '1',
  },
  {
    agent_name: 'Fiona Green',
    last_login: '2025-10-30T06:50:00Z',
    last_activity: '2025-10-30T08:00:00Z',
    total_chat_handled: '130',
    total_resolved_ticket: '85',
    missed_chat: '2',
  },
];

export const AgentActivityLogsColumn = (): ColumnDef<IAgentActivityLogTableData>[] => {
  return [
    {
      header: 'Agent Name',
      accessorKey: 'agent_name',
      size: 400,
    },
    {
      header: 'Last Login',
      accessorKey: 'last_login',
      size: 400,
      cell: ({ row }) => (
        <p className="typo-manrope-small-body-text-medium text-text-400">
          {formatDateTime(row?.original?.last_login)}
        </p>
      ),
    },
    {
      header: 'Last Activity',
      accessorKey: 'last_activity',
      size: 400,
    },
    {
      header: 'Total Chat Handled',
      accessorKey: 'total_chat_handled',
      size: 200,
    },
    {
      header: 'Total Resolved Ticket',
      accessorKey: 'total_resolved_ticket',
      size: 200,
    },
    {
      header: 'Missed Chat',
      accessorKey: 'missed_chat',
      size: 200,
    },
    {
      header: 'Action',
      size: 200,
      cell: ({ row }) => <AgentActivityLogAction id={row?.original?.agent_name} />,
    },
  ];
};
