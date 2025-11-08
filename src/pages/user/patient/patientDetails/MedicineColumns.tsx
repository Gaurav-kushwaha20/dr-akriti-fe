import { ColumnDef } from '@tanstack/react-table';
import { IMedicine } from '../../../../data/medicineData';

export const MedicineColumns = (): ColumnDef<IMedicine>[] => [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Type', accessorKey: 'type' },
  { header: 'Duration', accessorKey: 'duration' },
  { header: 'Start Date', accessorKey: 'startDate' },
  { header: 'End Date', accessorKey: 'endDate' },
  { header: 'Status', accessorKey: 'status' },
];
