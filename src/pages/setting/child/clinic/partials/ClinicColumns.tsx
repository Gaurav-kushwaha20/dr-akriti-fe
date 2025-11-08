import TableAction from '@/components/reusable-component/TableAction';
import { ColumnDef } from '@tanstack/react-table';
import { Phone } from 'lucide-react';

export interface IClinicTableData {
  clinic_name: string;
  clinic_logo: string;
  clinic_type: 'IVF-Fertility';
  working_hours: string;
  holidays: string;
  appointment_duration: string;
  max_appointments_per_day: string;
  default_doctor: string;
  emergency_contact: string;
}

export const clinicData: IClinicTableData[] = [
  {
    clinic_name: 'City Health Clinic',
    clinic_logo: '/images/clinic1.png',
    clinic_type: 'IVF-Fertility',
    working_hours: '9:00 AM - 6:00 PM',
    holidays: 'Sunday',
    appointment_duration: '30 mins',
    max_appointments_per_day: '40',
    default_doctor: 'Dr. Alice Sharma',
    emergency_contact: '+977-9812345678',
  },
  {
    clinic_name: 'Wellness Care Center',
    clinic_logo: '/images/clinic2.png',
    clinic_type: 'IVF-Fertility',
    working_hours: '10:00 AM - 5:00 PM',
    holidays: 'Saturday',
    appointment_duration: '45 mins',
    max_appointments_per_day: '35',
    default_doctor: 'Dr. Bob Karki',
    emergency_contact: '+977-9801234567',
  },
];

export const ClinicColumns = (): ColumnDef<IClinicTableData>[] => {
  return [
    {
      header: 'Clinic Name',
      accessorKey: 'clinic_name',
      size: 300,
      cell: ({ row }) => <p>{row.original.clinic_name}</p>,
    },
    {
      header: 'Clinic Logo',
      cell: ({ row }) => (
        <div className="size-12 overflow-hidden">
          <img
            src={row?.original?.clinic_logo}
            alt={row?.original?.clinic_name}
            className="w-full h-full"
          />
        </div>
      ),
    },
    {
      header: 'Clinic Type',
      accessorKey: 'clinic_type',
      size: 150,
    },
    {
      header: 'Working Hours',
      accessorKey: 'working_hours',
      size: 180,
    },
    {
      header: 'Holidays',
      accessorKey: 'holidays',
      size: 150,
    },
    {
      header: 'Appointment Duration',
      accessorKey: 'appointment_duration',
      size: 180,
    },
    {
      header: 'Max Appointments/Day',
      accessorKey: 'max_appointments_per_day',
      size: 180,
    },
    {
      header: 'Default Doctor',
      accessorKey: 'default_doctor',
      size: 200,
    },
    {
      header: 'Emergency Contact',
      accessorKey: 'emergency_contact',
      size: 200,
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2 text-blue-600">
          <Phone size={16} />
          <span>{row.original.emergency_contact}</span>
        </div>
      ),
    },
    {
      header: 'Action',
      id: 'actions',
      size: 200,
      cell: () => <TableAction view={{ active: false }} />,
    },
  ];
};
