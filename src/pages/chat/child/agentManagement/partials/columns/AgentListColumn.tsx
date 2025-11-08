import { ColumnDef } from '@tanstack/react-table';
import { useCallback } from 'react';
import { AgentListAction } from '../actions/AgentListAction';

export type AgentListStatus = 'active' | 'inactive';
export interface IAgentListTableData {
  agent_name: string;
  email: string;
  phone: string;
  is_admin: boolean;
  status: AgentListStatus;
}

export const agentListData: IAgentListTableData[] = [
  {
    agent_name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone: '+1-555-123-4567',
    is_admin: true,
    status: 'active',
  },
  {
    agent_name: 'Bob Smith',
    email: 'bob.smith@example.com',
    phone: '+1-555-234-5678',
    is_admin: false,
    status: 'inactive',
  },
  {
    agent_name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    phone: '+1-555-345-6789',
    is_admin: false,
    status: 'active',
  },
  {
    agent_name: 'Dana Lee',
    email: 'dana.lee@example.com',
    phone: '+1-555-456-7890',
    is_admin: true,
    status: 'inactive',
  },
  {
    agent_name: 'Ethan White',
    email: 'ethan.white@example.com',
    phone: '+1-555-567-8901',
    is_admin: false,
    status: 'active',
  },
];

export const AgentListColumn = (): ColumnDef<IAgentListTableData>[] => {
  const getStatus = useCallback((status: AgentListStatus) => {
    switch (status) {
      case 'active':
        return 'Active';

      case 'inactive':
        return 'In Active';
    }
  }, []);

  const getStatusStyele = useCallback((status: AgentListStatus) => {
    switch (status) {
      case 'inactive':
        return 'text-primary-500 border-primary-500';

      case 'active':
        return 'text-[#01A601] border-[#01A601]';
    }
  }, []);

  return [
    {
      header: 'Agent Name',
      accessorKey: 'agent_name',
      size: 400,
    },
    {
      header: 'Email',
      accessorKey: 'email',
      size: 400,
    },
    {
      header: 'Phone',
      accessorKey: 'phone',
      size: 400,
    },
    {
      header: 'Status',
      accessorKey: 'status',
      size: 200,
      cell: ({ row }) => (
        <span
          className={`inline-block px-3.5 py-1 border-[0.2px] rounded-[40px] typo-manrope-small-body-text-medium ${getStatusStyele(row?.original?.status)}`}
        >
          {getStatus(row?.original?.status)}
        </span>
      ),
    },
    {
      header: 'Action',
      size: 200,
      cell: ({ row }) => <AgentListAction id={row?.original?.agent_name} />,
    },
  ];
};
