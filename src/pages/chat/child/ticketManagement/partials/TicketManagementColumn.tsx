import { ColumnDef } from '@tanstack/react-table';
import { useCallback } from 'react';
import TableAction from '@/components/reusable-component/TableAction';
import { NavigateFunction } from 'react-router-dom';
import { PATH } from '@/constant/path';

export type TicketManagementStatusType = 'new' | 'waiting' | 'in_progress' | 'resolved';

export interface ITicketManagementTableData {
  id: string;
  username: string;
  assigned_agent: string;
  created_date: string;
  last_updated: string;
  status: TicketManagementStatusType;
}

export const ticketManagementData: ITicketManagementTableData[] = [
  {
    id: 'TCKT-001',
    username: 'gaurav123',
    assigned_agent: 'Agent_1',
    created_date: '2025-10-25T10:15:00Z',
    last_updated: '2025-10-26T09:00:00Z',
    status: 'new',
  },
  {
    id: 'TCKT-002',
    username: 'johndoe',
    assigned_agent: 'Agent_2',
    created_date: '2025-10-20T14:45:00Z',
    last_updated: '2025-10-22T16:00:00Z',
    status: 'waiting',
  },
  {
    id: 'TCKT-003',
    username: 'janesmith',
    assigned_agent: 'Agent_3',
    created_date: '2025-10-18T08:30:00Z',
    last_updated: '2025-10-28T12:15:00Z',
    status: 'in_progress',
  },
  {
    id: 'TCKT-004',
    username: 'rohan_dev',
    assigned_agent: 'Agent_4',
    created_date: '2025-10-15T11:00:00Z',
    last_updated: '2025-10-29T18:45:00Z',
    status: 'resolved',
  },
  {
    id: 'TCKT-005',
    username: 'priya45',
    assigned_agent: 'Agent_2',
    created_date: '2025-10-28T09:20:00Z',
    last_updated: '2025-10-30T10:00:00Z',
    status: 'new',
  },
];

interface IProps {
  navigate: NavigateFunction;
}

export const TicketManagementColumn = ({
  navigate,
}: IProps): ColumnDef<ITicketManagementTableData>[] => {
  const handleClickView = (id: string) => {
    navigate(PATH.chat.userDirectoryDetails.replace(':id', id));
  };
  const getStatus = useCallback((status: TicketManagementStatusType) => {
    switch (status) {
      case 'new':
        return 'New';

      case 'in_progress':
        return 'In Progress';

      case 'resolved':
        return 'Resolved';

      case 'waiting':
        return 'Waiting';
    }
  }, []);

  const getStatusStyele = useCallback((status: TicketManagementStatusType) => {
    switch (status) {
      case 'new':
        return 'text-primary-500 border-primary-500';

      case 'in_progress':
        return 'text-secondary-500 border-secondary-500';

      case 'resolved':
        return 'text-[#01A601] border-[#01A601]';

      case 'waiting':
        return 'text-[#B98600] border-[#B98600]';
    }
  }, []);
  return [
    {
      header: 'Id',
      accessorKey: 'id',
      size: 200,
    },
    {
      header: 'Username',
      accessorKey: 'username',
      size: 400,
    },
    {
      header: 'Assigned Agent',
      accessorKey: 'assigned_agent',
      size: 400,
    },
    {
      header: 'Created At',
      accessorKey: 'id',
      size: 200,
      cell: ({ row }) => <span>{row?.original?.created_date?.split('T')[0]}</span>,
    },
    {
      header: 'Last Updated',
      accessorKey: 'last_updated',
      size: 200,
      cell: ({ row }) => <span>{row?.original?.last_updated?.split('T')[0]}</span>,
    },
    {
      header: 'Status',
      accessorKey: 'status',
      size: 200,
      cell: ({ row }) => (
        <span
          className={`inline-block px-3.5 py-1 border-[0.2px] rounded-[40px] typo-manrope-small-body-text-medium  ${getStatusStyele(
            row?.original?.status
          )}`}
        >
          {getStatus(row?.original?.status)}
        </span>
      ),
    },
    {
      header: 'Action',
      size: 200,
      cell: ({ row }) => (
        <TableAction
          view={{
            active: true,
            onClick: (e) => {
              e.preventDefault();
              handleClickView(row?.original?.id);
            },
          }}
        />
      ),
    },
  ];
};
