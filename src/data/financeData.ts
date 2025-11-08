export interface IFinance {
  id: string;
  transactionId: string;
  doctorName: string;
  totalFee: string;
  date: string;
}

export const financeData: IFinance[] = [
  {
    id: '1',
    transactionId: 'TXN-1001',
    doctorName: 'Dr. Asha Mehta',
    totalFee: '1500',
    date: '2025-01-15',
  },
  {
    id: '2',
    transactionId: 'TXN-1002',
    doctorName: 'Dr. Rajiv Kapoor',
    totalFee: '2300',
    date: '2025-01-18',
  },
  {
    id: '3',
    transactionId: 'TXN-1003',
    doctorName: 'Dr. Niti Sharma',
    totalFee: '1200',
    date: '2025-02-02',
  },
  {
    id: '4',
    transactionId: 'TXN-1004',
    doctorName: 'Dr. Vikram Singh',
    totalFee: '3200',
    date: '2025-02-10',
  },
  {
    id: '5',
    transactionId: 'TXN-1004',
    doctorName: 'Dr. Vikram Singh',
    totalFee: '3200',
    date: '2025-02-10',
  },
];

export default financeData;
