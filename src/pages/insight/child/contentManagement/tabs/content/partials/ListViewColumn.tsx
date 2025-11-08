import { ColumnDef } from '@tanstack/react-table';
import { IContentData } from '../Content';
import TableAction from '@/components/reusable-component/TableAction';

export const ListViewColumn = (): ColumnDef<IContentData>[] => {
  return [
    {
      header: 'S.N.',
      cell: ({ row }) => <p>{row?.index + 1}</p>,
    },
    {
      header: 'Category',
      accessorKey: 'category',
      size: 400,
    },
    {
      header: 'Content',
      accessorKey: 'description',
      size: 400,
    },
    {
      header: 'Content',
      cell: () => <TableAction />,
      size: 400,
    },
  ];
};
