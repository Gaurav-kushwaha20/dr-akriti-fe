export interface ISuperAdmin {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
}

const superAdminData: ISuperAdmin[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone: '123-456-7890',
    role: 'Administrator',
  },
];

export default superAdminData;
