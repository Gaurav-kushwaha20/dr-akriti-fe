import { IDoctor } from '../pages/user/doctor/Interface/IDoctor';

export interface ICertificate {
  id: string;
  certificateName: string;
  doc: string;
}

export interface IEducation {
  id: string;
  degree: string;
  university: string;
  college: string;
  duration: string;
}

export const doctorsData: IDoctor[] = [
  {
    id: '1',
    profilePicture: 'https://randomuser.me/api/portraits/women/1.jpg',
    firstName: 'Dr. Sarah Johnson',
    lastName: 'Johnson',
    gender: 'Female',
    speciality: 'Cardiologist',
    email: 'sarah.johnson@hospital.com',
    phone: '123-456-7890',
    status: 'Approved',
    department: 'Cardiology',
    address: '123 Main St, Springfield, IL',
  },
  {
    id: '2',
    profilePicture: 'https://randomuser.me/api/portraits/men/1.jpg',
    firstName: 'Dr. Michael Chen',
    lastName: 'Chen',
    gender: 'Male',
    speciality: 'Neurologist',
    email: 'michael.chen@hospital.com',
    phone: '987-654-3210',
    status: 'Pending',
    department: 'Neurology',
    address: '456 Elm St, Springfield, IL',
  },
  {
    id: '3',
    profilePicture: 'https://randomuser.me/api/portraits/women/2.jpg',
    firstName: 'Dr. Emily Rodriguez',
    lastName: 'Rodriguez',
    gender: 'Female',
    speciality: 'Pediatrician',
    email: 'emily.rodriguez@hospital.com',
    phone: '456-789-0123',
    status: 'Rejected',
    department: 'Pediatrics',
    address: '789 Oak St, Springfield, IL',
  },
  {
    id: '4',
    profilePicture: 'https://randomuser.me/api/portraits/men/2.jpg',
    firstName: 'Dr. James Williams',
    lastName: 'Williams',
    gender: 'Male',
    speciality: 'Orthopedic Surgeon',
    email: 'james.williams@hospital.com',
    phone: '321-654-0987',
    status: 'Approved',
    department: 'Orthopedics',
    address: '101 Pine St, Springfield, IL',
  },
  {
    id: '5',
    profilePicture: 'https://randomuser.me/api/portraits/women/3.jpg',
    firstName: 'Dr. Priya Patel',
    lastName: 'Patel',
    gender: 'Female',
    speciality: 'Dermatologist',
    email: 'priya.patel@hospital.com',
    phone: '987-654-3210',
    status: 'Approved',
    department: 'Dermatology',
    address: '202 Maple St, Springfield, IL',
  },
  {
    id: '6',
    profilePicture: 'https://randomuser.me/api/portraits/men/3.jpg',
    firstName: 'Dr. Robert Martinez',
    lastName: 'Martinez',
    gender: 'Male',
    speciality: 'Oncologist',
    email: 'robert.martinez@hospital.com',
    phone: '654-321-0987',
  },
  {
    id: '7',
    profilePicture: 'https://randomuser.me/api/portraits/women/4.jpg',
    firstName: 'Dr. Lisa Anderson',
    lastName: 'Anderson',
    gender: 'Female',
    speciality: 'Gynecologist',
    email: 'lisa.anderson@hospital.com',
    phone: '321-654-0987',
  },
  {
    id: '8',
    profilePicture: 'https://randomuser.me/api/portraits/men/4.jpg',
    firstName: 'Dr. David Kumar',
    lastName: 'Kumar',
    gender: 'Male',
    speciality: 'General Physician',
    email: 'david.kumar@hospital.com',
    phone: '789-012-3456',
  },
];

export const certificateData: ICertificate[] = [
  {
    id: '1',
    certificateName: 'Medical License',
    doc: 'license.pdf',
  },
  {
    id: '2',
    certificateName: 'Board Certification',
    doc: 'board_certification.pdf',
  },
  {
    id: '3',
    certificateName: 'Specialty Training Certificate',
    doc: 'specialty_training.pdf',
  },
];

export const educationData: IEducation[] = [
  {
    id: '1',
    degree: 'MBBS',
    university: 'Harvard Medical School',
    college: 'Harvard University',
    duration: '2005 - 2010',
  },
  {
    id: '2',
    degree: 'MD - Cardiology',
    university: 'Johns Hopkins University',
    college: 'Johns Hopkins University',
    duration: '2010 - 2014',
  },
];
