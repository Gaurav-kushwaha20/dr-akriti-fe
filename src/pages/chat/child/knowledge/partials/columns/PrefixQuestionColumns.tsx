import { ColumnDef } from '@tanstack/react-table';
import TranningDataAction from '../actions/TranningDataAction';

export interface IPrefixDataTableData {
  category: string;
  question: string;
  answer: string;
}

export const prefixQuestionData: IPrefixDataTableData[] = [
  {
    category: 'Account Management',
    question: 'How can I reset my password?',
    answer: "You can reset your password by clicking 'Forgot Password' on the login screen.",
  },
  {
    category: 'Payments & Billing',
    question: 'How do I cancel my subscription?',
    answer: "To cancel your subscription, go to your account settings and select 'Cancel Plan'.",
  },
  {
    category: 'General Queries',
    question: 'How can I track my order?',
    answer: "You can track your order from the 'My Orders' page.",
  },
  {
    category: 'Technical Support',
    question: 'How can I contact technical support?',
    answer: 'Our support team will assist you shortly with your technical issue.',
  },
  {
    category: 'Product Information',
    question: 'Does this product come with a warranty?',
    answer: 'Our product comes with a 1-year warranty and 24/7 customer support.',
  },
];

export const PrefixQuestionColumns = (): ColumnDef<IPrefixDataTableData>[] => {
  return [
    {
      header: 'Category',
      accessorKey: 'category',
      size: 200,
    },
    {
      header: 'Question',
      accessorKey: 'question',
      size: 400,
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
      size: 150,
      cell: () => <TranningDataAction />,
    },
  ];
};
