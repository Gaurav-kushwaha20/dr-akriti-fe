export interface IMedicine {
  id: string;
  name: string;
  type: string;
  duration: string;
  startDate: string;
  endDate: string;
  status: string;
}

export const medicineData: IMedicine[] = [
  {
    id: '1',
    name: 'Paracetamol',
    type: 'Tablet',
    duration: '7 Days',
    startDate: '2024-01-15',
    endDate: '2024-01-22',
    status: 'Ongoing',
  },
  {
    id: '2',
    name: 'Amoxicillin',
    type: 'Capsule',
    duration: '10 Days',
    startDate: '2024-01-10',
    endDate: '2024-01-20',
    status: 'Completed',
  },
  {
    id: '3',
    name: 'Ibuprofen',
    type: 'Tablet',
    duration: '5 Days',
    startDate: '2024-01-18',
    endDate: '2024-01-23',
    status: 'Completed',
  },
];
