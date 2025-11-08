import { ColumnDef } from '@tanstack/react-table';
import SelectionAction from './SelectionAction';
import ExtendedSwitch from '@/components/extended-components/extended-switch';

export type SelectionStatus = 'active' | 'inactive';

export interface ISelectionTableData {
  selection_name: string;
  selection_type: string;
  status: SelectionStatus;
}

export const selectionData: ISelectionTableData[] = [
  {
    selection_name: 'Product Category',
    selection_type: 'Dropdown',
    status: 'active',
  },
  {
    selection_name: 'User Role',
    selection_type: 'Radio',
    status: 'inactive',
  },
  {
    selection_name: 'Language Options',
    selection_type: 'Multi-select',
    status: 'active',
  },
  {
    selection_name: 'Payment Method',
    selection_type: 'Dropdown',
    status: 'active',
  },
  {
    selection_name: 'Country List',
    selection_type: 'Dropdown',
    status: 'inactive',
  },
];

export const SelectionColumns = (): ColumnDef<ISelectionTableData>[] => {
  return [
    {
      header: 'Selection Name',
      accessorKey: 'selection_name',
      size: 400,
    },
    {
      header: 'Selection Type',
      accessorKey: 'selection_type',
      size: 200,
    },
    {
      header: 'Status',
      accessorKey: 'status',
      size: 200,
      cell: ({ row }) => (
        <ExtendedSwitch
          className="data-[state=checked]:bg-[#FF6F61]"
          isChecked={row?.original?.status === 'active'}
        />
      ),
    },
    {
      header: 'Action',
      size: 200,
      cell: ({ row }) => <SelectionAction id={row?.original?.selection_name} />,
    },
  ];
};
