export interface IDoctor {
  id: string;
  profilePicture: string;
  firstName: string;
  lastName: string;
  gender: 'Male' | 'Female';
  speciality: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  status?: 'Approved' | 'Pending' | 'Rejected';
  department?: string;
  address?: string;
  feeCharge?: string;
  nmcNumber?: string;
  bio?: string;
  organizationName?: string;
  designation?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  degree?: string;
  university?: string;
  college?: string;
  certificateName?: string;
  certificateImage?: string;
}
