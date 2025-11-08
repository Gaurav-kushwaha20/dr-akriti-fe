import { ColumnDef } from '@tanstack/react-table';
import { WorkLoadDistribution } from '../actions/WorkLoadDistributionAction';
import ExtendedSwitch from '@/components/extended-components/extended-switch';
import { UserRoundPlus } from 'lucide-react';

export interface IWorkLoadDistributionTableData {
  agent_name: string;
  online_status: boolean;
  active_chats: string;
  max_capacity: string;
  auto_assign: boolean;
}

export const WorkloadData: IWorkLoadDistributionTableData[] = [
  {
    agent_name: 'Alice Johnson',
    online_status: true,
    active_chats: '3',
    max_capacity: 'No',
    auto_assign: true,
  },
  {
    agent_name: 'Bob Smith',
    online_status: false,
    active_chats: '0',
    max_capacity: 'No',
    auto_assign: false,
  },
  {
    agent_name: 'Charlie Brown',
    online_status: true,
    active_chats: '5',
    max_capacity: 'Yes',
    auto_assign: true,
  },
  {
    agent_name: 'Dana Lee',
    online_status: true,
    active_chats: '2',
    max_capacity: 'No',
    auto_assign: true,
  },
  {
    agent_name: 'Ethan White',
    online_status: false,
    active_chats: '0',
    max_capacity: 'No',
    auto_assign: false,
  },
  {
    agent_name: 'Fiona Green',
    online_status: true,
    active_chats: '4',
    max_capacity: 'Yes',
    auto_assign: true,
  },
];

export const WorkListDistributionColumn = (): ColumnDef<IWorkLoadDistributionTableData>[] => {
  return [
    {
      header: 'Agent Name',
      accessorKey: 'agent_name',
      size: 400,
    },
    {
      header: 'Online Status',
      accessorKey: 'online_status',
      size: 200,
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <span
            className={`inline-block size-2 rounded-full ${row?.original?.online_status ? 'bg-green-500' : 'bg-red-500'}`}
          />
          <span className="text-text-400 typo-manrope-small-body-text-medium">
            {row?.original?.online_status ? 'Online' : 'Offline'}
          </span>
        </div>
      ),
    },
    {
      header: 'Active Chat',
      accessorKey: 'active_chats',
      size: 200,
    },
    {
      header: 'Max Capacity',
      accessorKey: 'active_chats',
      size: 200,
    },
    {
      header: 'Auto-Assign',
      accessorKey: 'auto_assign',
      size: 200,
      cell: ({ row }) => <ExtendedSwitch isChecked={row?.original?.auto_assign} />,
    },
    {
      header: 'Manual Assign',
      size: 200,
      cell: ({ row }) =>
        !row?.original?.auto_assign ? (
          <div className="flex items-center gap-x-2">
            <UserRoundPlus color="#B36094" size={18} />
            <p className="typo-manrope-small-body-text-medium text-text-400">Assign Chat</p>
          </div>
        ) : (
          <p className="text-secondary-400">-</p>
        ),
    },
    {
      header: 'Action',
      size: 200,
      cell: () => <WorkLoadDistribution />,
    },
  ];
};
