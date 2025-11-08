import { ColumnDef } from '@tanstack/react-table';
import { useCallback } from 'react';
import { formatDateTime } from '@/lib/utils/format-date';
import TableAction from '@/components/reusable-component/TableAction';
import { MessageCircleReply, UserPlus } from 'lucide-react';

export type IUserDirectoryStatusType =
  | 'new_message'
  | 'chat_completed'
  | 'human_joined'
  | 'bot_responded';
export type IUserDirectoryUserType = 'all' | 'general' | 'pre_ivf' | 'active_ivf';
export interface IUserDirectoryTableData {
  username: string;
  email: string;
  phone: string;
  date_time: string;
  usertype: IUserDirectoryUserType;
  treatment_interest: string;
  chat_handler: string;
  status: IUserDirectoryStatusType;
}

export const userDirectoryTableData: IUserDirectoryTableData[] = [
  {
    username: 'Riya Basnet',
    email: 'riya.basnet@example.com',
    phone: '+977-9812345678',
    date_time: '2025-10-24T09:15:00Z',
    usertype: 'general',
    treatment_interest: 'IVF Consultation',
    chat_handler: 'Admin 1',
    status: 'new_message',
  },
  {
    username: 'Anil Shrestha',
    email: 'anil.shrestha@example.com',
    phone: '+977-9801122334',
    date_time: '2025-10-23T14:20:00Z',
    usertype: 'pre_ivf',
    treatment_interest: 'Fertility Checkup',
    chat_handler: 'Admin 2',
    status: 'human_joined',
  },
  {
    username: 'Sita Rai',
    email: 'sita.rai@example.com',
    phone: '+977-9845098765',
    date_time: '2025-10-22T11:05:00Z',
    usertype: 'active_ivf',
    treatment_interest: 'Embryo Transfer',
    chat_handler: 'Dr. K. Sharma',
    status: 'chat_completed',
  },
  {
    username: 'Pratik Thapa',
    email: 'pratik.thapa@example.com',
    phone: '+977-9867543210',
    date_time: '2025-10-24T08:30:00Z',
    usertype: 'general',
    treatment_interest: 'Infertility Counselling',
    chat_handler: 'Admin 3',
    status: 'bot_responded',
  },
  {
    username: 'Nisha KC',
    email: 'nisha.kc@example.com',
    phone: '+977-9811223344',
    date_time: '2025-10-23T10:45:00Z',
    usertype: 'pre_ivf',
    treatment_interest: 'IVF Cost Inquiry',
    chat_handler: 'Admin 1',
    status: 'new_message',
  },
  {
    username: 'Suman Gurung',
    email: 'suman.gurung@example.com',
    phone: '+977-9823344556',
    date_time: '2025-10-21T16:00:00Z',
    usertype: 'active_ivf',
    treatment_interest: 'Egg Retrieval',
    chat_handler: 'Dr. A. Joshi',
    status: 'human_joined',
  },
  {
    username: 'Pooja Shrestha',
    email: 'pooja.shrestha@example.com',
    phone: '+977-9845123987',
    date_time: '2025-10-24T09:00:00Z',
    usertype: 'general',
    treatment_interest: 'Fertility Diet Plan',
    chat_handler: 'Admin 2',
    status: 'bot_responded',
  },
  {
    username: 'Rajesh Karki',
    email: 'rajesh.karki@example.com',
    phone: '+977-9804455667',
    date_time: '2025-10-22T13:15:00Z',
    usertype: 'pre_ivf',
    treatment_interest: 'Semen Analysis',
    chat_handler: 'Dr. P. Adhikari',
    status: 'chat_completed',
  },
  {
    username: 'Mina Lama',
    email: 'mina.lama@example.com',
    phone: '+977-9811677889',
    date_time: '2025-10-24T07:55:00Z',
    usertype: 'all',
    treatment_interest: 'General Consultation',
    chat_handler: 'Admin 3',
    status: 'new_message',
  },
  {
    username: 'Kiran Shah',
    email: 'kiran.shah@example.com',
    phone: '+977-9822334455',
    date_time: '2025-10-23T12:25:00Z',
    usertype: 'active_ivf',
    treatment_interest: 'Follow-up Session',
    chat_handler: 'Dr. K. Sharma',
    status: 'human_joined',
  },
];

export const UserDirectoryColumn = (): ColumnDef<IUserDirectoryTableData>[] => {
  const getStatus = useCallback((status: IUserDirectoryStatusType) => {
    switch (status) {
      case 'new_message':
        return 'New Message';

      case 'bot_responded':
        return 'Bot Responded';

      case 'chat_completed':
        return 'Chat Completed';

      case 'human_joined':
        return 'Human Joined';
    }
  }, []);

  const getStatusStyele = useCallback((status: IUserDirectoryStatusType) => {
    switch (status) {
      case 'human_joined':
        return 'text-primary-500 border-primary-500';

      case 'bot_responded':
        return 'text-secondary-500 border-secondary-500';

      case 'chat_completed':
        return 'text-[#01A601] border-[#01A601]';

      case 'new_message':
        return 'text-[#B98600] border-[#B98600]';
    }
  }, []);

  const getUserType = useCallback((userType: IUserDirectoryUserType) => {
    switch (userType) {
      case 'active_ivf':
        return 'Active IVF';

      case 'all':
        return 'All';

      case 'general':
        return 'General';

      case 'pre_ivf':
        return 'Pre IVF';
    }
  }, []);
  return [
    {
      header: 'User Name',
      accessorKey: 'username',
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
      header: 'Date & Time',
      accessorKey: 'date_time',
      size: 200,
      cell: ({ row }) => <span>{formatDateTime(row?.original?.date_time)}</span>,
    },
    {
      header: 'User Type',
      accessorKey: 'usertype',
      size: 200,
      cell: ({ row }) => <p>{getUserType(row?.original?.usertype)}</p>,
    },
    {
      header: 'Treatement Interest',
      accessorKey: 'treatment_interest',
      size: 200,
    },
    {
      header: 'Chat Handler',
      accessorKey: 'chat_handler',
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
    // {
    //   header: 'Action',
    //   size: 200,
    //   cell: ({ row }) => <UserDirectoryAction id={row?.original?.username} />,
    // },
    {
      header: 'Action',
      size: 200,
      cell: () => (
        <TableAction
          edit={{ active: false }}
          actionList={[
            {
              icon: UserPlus,
              toolTip: 'Add User',
            },
            {
              icon: MessageCircleReply,
              toolTip: 'Reply',
            },
          ]}
        />
      ),
    },
  ];
};
