import { ColumnDef } from '@tanstack/react-table';
import TranningDataAction from '../actions/TranningDataAction';
import { useCallback } from 'react';

type ITranningDataStatus = 'active' | 'inactive';
export interface ITranningDataTableData {
  intent_name: string;
  category: string;
  example_count: string;
  status: ITranningDataStatus;
  answer: string;
}

export const tranningData: ITranningDataTableData[] = [
  {
    intent_name: 'Reset Password',
    category: 'Account Management',
    example_count: '12',
    status: 'active',
    answer: "You can reset your password by clicking 'Forgot Password' on the login screen.",
  },
  {
    intent_name: 'Cancel Subscription',
    category: 'Payments & Billing',
    example_count: '8',
    status: 'inactive',
    answer: "To cancel your subscription, go to your account settings and select 'Cancel Plan'.",
  },
  {
    intent_name: 'Track Order',
    category: 'General Queries',
    example_count: '10',
    status: 'active',
    answer: "You can track your order from the 'My Orders' page.",
  },
  {
    intent_name: 'Technical Support Request',
    category: 'Technical Support',
    example_count: '15',
    status: 'active',
    answer: 'Our support team will assist you shortly with your technical issue.',
  },
  {
    intent_name: 'Product Inquiry',
    category: 'Product Information',
    example_count: '9',
    status: 'active',
    answer: 'Our product comes with a 1-year warranty and 24/7 customer support.',
  },
];

export const TranningDataColumns = (): ColumnDef<ITranningDataTableData>[] => {
  const getStatus = useCallback((status: ITranningDataStatus) => {
    switch (status) {
      case 'active':
        return 'Active';

      case 'inactive':
        return 'In Active';
    }
  }, []);

  const getStatusStyele = useCallback((status: ITranningDataStatus) => {
    switch (status) {
      case 'inactive':
        return 'text-primary-500 border-primary-500';

      case 'active':
        return 'text-[#01A601] border-[#01A601]';
    }
  }, []);
  return [
    {
      header: 'Intent Name',
      accessorKey: 'intent_name',
      size: 400,
    },
    {
      header: 'Category',
      accessorKey: 'category',
      size: 200,
    },
    {
      header: 'Example Count',
      accessorKey: 'example_count',
      size: 200,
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
      header: 'Answer',
      accessorKey: 'answer',
      size: 400,
      cell: ({ row }) => (
        <p className="text-gray-600 truncate max-w-[350px]">{row.original.answer}</p>
      ),
    },
    {
      header: 'Action',
      size: 200,
      cell: () => <TranningDataAction />,
    },
  ];
};
