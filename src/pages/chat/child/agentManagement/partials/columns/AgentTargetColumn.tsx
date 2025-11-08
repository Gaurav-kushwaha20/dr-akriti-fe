import { ColumnDef } from '@tanstack/react-table';
import { useCallback } from 'react';

export type IAgentTargetStatus = 'in_progress' | 'on_track' | 'needs_focus';
export interface IAgentTargetTableData {
  agent_name: string;
  chat_target: string;
  chat_achieved: string;
  ticket_target: string;
  ticket_acheived: string;
  csat_target: string;
  current_csat: string;
  status: IAgentTargetStatus;
}

export const agentTargetData: IAgentTargetTableData[] = [
  {
    agent_name: 'Alice Johnson',
    chat_target: '150',
    chat_achieved: '120',
    ticket_target: '80',
    ticket_acheived: '70',
    csat_target: '95%',
    current_csat: '92%',
    status: 'on_track',
  },
  {
    agent_name: 'Bob Smith',
    chat_target: '130',
    chat_achieved: '90',
    ticket_target: '70',
    ticket_acheived: '50',
    csat_target: '90%',
    current_csat: '82%',
    status: 'needs_focus',
  },
  {
    agent_name: 'Charlie Brown',
    chat_target: '160',
    chat_achieved: '155',
    ticket_target: '100',
    ticket_acheived: '98',
    csat_target: '94%',
    current_csat: '95%',
    status: 'on_track',
  },
  {
    agent_name: 'Dana Lee',
    chat_target: '140',
    chat_achieved: '110',
    ticket_target: '85',
    ticket_acheived: '60',
    csat_target: '92%',
    current_csat: '88%',
    status: 'in_progress',
  },
  {
    agent_name: 'Ethan White',
    chat_target: '120',
    chat_achieved: '75',
    ticket_target: '60',
    ticket_acheived: '40',
    csat_target: '90%',
    current_csat: '80%',
    status: 'needs_focus',
  },
  {
    agent_name: 'Fiona Green',
    chat_target: '150',
    chat_achieved: '145',
    ticket_target: '90',
    ticket_acheived: '89',
    csat_target: '96%',
    current_csat: '97%',
    status: 'on_track',
  },
];

export const AgentTargetColumn = (): ColumnDef<IAgentTargetTableData>[] => {
  const getStatus = useCallback((status: IAgentTargetStatus) => {
    switch (status) {
      case 'in_progress':
        return 'In Progress';

      case 'needs_focus':
        return 'Needs Focus';

      case 'on_track':
        return 'On Track';
    }
  }, []);

  const getStatusCss = useCallback((status: IAgentTargetStatus) => {
    switch (status) {
      case 'in_progress':
        return 'bg-yellow-600';

      case 'needs_focus':
        return 'bg-red-600';

      case 'on_track':
        return 'bg-green-600';
    }
  }, []);
  return [
    {
      header: 'Agent Name',
      accessorKey: 'agent_name',
      size: 400,
    },
    {
      header: 'Chat Target',
      accessorKey: 'chat_target',
      size: 200,
    },
    {
      header: 'Acheived',
      accessorKey: 'chat_achieved',
      size: 200,
    },
    {
      header: 'Ticket Target',
      accessorKey: 'ticket_target',
      size: 200,
    },
    {
      header: 'Acheived',
      accessorKey: 'ticket_acheived',
      size: 200,
    },
    {
      header: 'CSAT target',
      accessorKey: 'csat_target',
      size: 200,
    },
    {
      header: 'Current CSAT',
      accessorKey: 'current_csat',
      size: 200,
    },
    {
      header: 'Status',
      accessorKey: 'status',
      size: 200,
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <span
            className={`inline-block size-2 rounded-full ${getStatusCss(row?.original?.status)}`}
          />
          <p className="typo-manrope-small-body-text-medium text-text-400">
            {getStatus(row?.original?.status)}
          </p>
        </div>
      ),
    },
  ];
};
