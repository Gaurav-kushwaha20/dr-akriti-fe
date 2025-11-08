import TableAction from '@/components/reusable-component/TableAction';
import { ColumnDef } from '@tanstack/react-table';

export interface IServiceTreatement {
  service: string;
  treatment_type: string;
  max_slot: string;
  default_doctor: string;
  description: string;
}

export const servicTreatementeData: IServiceTreatement[] = [
  {
    service: 'Fertility Consultation',
    treatment_type: 'IVF',
    max_slot: '20',
    default_doctor: 'Dr. Priya Khadka',
    description: 'Initial consultation for fertility assessment and treatment planning.',
  },
  {
    service: 'Ultrasound Scanning',
    treatment_type: 'Diagnostic',
    max_slot: '15',
    default_doctor: 'Dr. Anish Bhatta',
    description: 'Ultrasound scanning for reproductive and pregnancy evaluation.',
  },
];

export const ServiceTreatementColumns = (): ColumnDef<IServiceTreatement>[] => {
  return [
    {
      header: 'Service',
      accessorKey: 'service',
      size: 250,
    },
    {
      header: 'Treatment Type',
      accessorKey: 'treatment_type',
      size: 180,
    },
    {
      header: 'Max Slot',
      accessorKey: 'max_slot',
      size: 150,
    },
    {
      header: 'Default Doctor',
      accessorKey: 'default_doctor',
      size: 200,
    },
    {
      header: 'Description',
      accessorKey: 'description',
      size: 300,
      cell: ({ row }) => (
        <p className="truncate max-w-[280px]" title={row.original.description}>
          {row.original.description}
        </p>
      ),
    },
    {
      header: 'Action',
      id: 'actions',
      size: 180,
      cell: () => <TableAction view={{ active: false }} />,
    },
  ];
};
