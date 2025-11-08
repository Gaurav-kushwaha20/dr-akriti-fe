import { IAdmin } from '@/pages/user/admin/Interface/IAdmin';

const adminData: IAdmin[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone: '123-456-7890',
    role: 'Administrator',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
    phone: '987-654-3210',
    role: 'Moderator',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    phone: '555-555-5555',
    role: 'Super Admin',
  },
];

export default adminData;
