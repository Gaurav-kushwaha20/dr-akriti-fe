import { ColumnDef } from '@tanstack/react-table';
import CategoriesAction from '../actions/CategoriesAction';

export interface ICategoriesTableData {
  category_name: string;
  total_intents: string;
  last_updated: string;
}

export const categoriesData: ICategoriesTableData[] = [
  {
    category_name: 'General Queries',
    total_intents: '25',
    last_updated: '2025-10-25T10:30:00Z',
  },
  {
    category_name: 'Account Management',
    total_intents: '18',
    last_updated: '2025-10-27T14:15:00Z',
  },
  {
    category_name: 'Payments & Billing',
    total_intents: '30',
    last_updated: '2025-10-20T09:45:00Z',
  },
  {
    category_name: 'Technical Support',
    total_intents: '22',
    last_updated: '2025-10-29T11:20:00Z',
  },
  {
    category_name: 'Product Information',
    total_intents: '15',
    last_updated: '2025-10-28T08:50:00Z',
  },
];

export const CategoriesColumn = (): ColumnDef<ICategoriesTableData>[] => {
  return [
    {
      header: 'Category Name',
      accessorKey: 'category_name',
      size: 400,
    },
    {
      header: 'Total Upload',
      accessorKey: 'total_intents',
      size: 400,
    },
    {
      header: 'Last Updated',
      accessorKey: 'last_updated',
      size: 400,
    },
    {
      header: 'Action',
      size: 200,
      cell: () => <CategoriesAction />,
    },
  ];
};
