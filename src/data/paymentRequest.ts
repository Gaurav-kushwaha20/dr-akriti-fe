export type PaymentStatus = 'Requested' | 'Approved';

export interface IPaymentRequest {
  id: string;
  doctor: {
    id: string;
    name: string;
    image: string;
  };
  consultantFee: string;
  vat: string;
  availableBalance: string;
  tds: string;
  netReceivable: string;
  status: PaymentStatus;
  requestedAt?: string;
}

export const paymentRequests: IPaymentRequest[] = [
  {
    id: 'req-001',
    doctor: {
      id: 'doc-001',
      name: 'Dr. Aarti Singh',
      image: 'https://ui-avatars.com/api/?name=Dr.+Aarti+Singh',
    },
    consultantFee: '2000',
    vat: '260',
    availableBalance: '5000',
    tds: '300',
    netReceivable: '1960',
    status: 'Requested',
    requestedAt: '2025-10-20T10:15:00Z',
  },
  {
    id: 'req-002',
    doctor: {
      id: 'doc-002',
      name: 'Dr. Rahul Mehta',
      image: 'https://ui-avatars.com/api/?name=Dr.+Rahul+Mehta',
    },
    consultantFee: '3500',
    vat: '455',
    availableBalance: '1200',
    tds: '525',
    netReceivable: '3430',
    status: 'Approved',
    requestedAt: '2025-10-22T08:30:00Z',
  },
  {
    id: 'req-003',
    doctor: {
      id: 'doc-003',
      name: 'Dr. Sima Kapoor',
      image: 'https://ui-avatars.com/api/?name=Dr.+Sima+Kapoor',
    },
    consultantFee: '1500',
    vat: '195',
    availableBalance: '0',
    tds: '225',
    netReceivable: '1470',
    status: 'Approved',
    requestedAt: '2025-09-15T14:00:00Z',
  },
  {
    id: 'req-004',
    doctor: {
      id: 'doc-004',
      name: 'Dr. Karan Verma',
      image: 'https://ui-avatars.com/api/?name=Dr.+Karan+Verma',
    },
    consultantFee: '5000',
    vat: '650',
    availableBalance: '2500',
    tds: '750',
    netReceivable: '4900',
    status: 'Approved',
    requestedAt: '2025-10-01T09:00:00Z',
  },
  {
    id: 'req-005',
    doctor: {
      id: 'doc-005',
      name: 'Dr. Neha Rao',
      image: 'https://ui-avatars.com/api/?name=Dr.+Neha+Rao',
    },
    consultantFee: '1200',
    vat: '156',
    availableBalance: '600',
    tds: '180',
    netReceivable: '1176',
    status: 'Approved',
    requestedAt: '2025-10-24T12:45:00Z',
  },
  {
    id: 'req-006',
    doctor: {
      id: 'doc-006',
      name: 'Dr. Vikram Iyer',
      image: 'https://ui-avatars.com/api/?name=Dr.+Vikram+Iyer',
    },
    consultantFee: '800',
    vat: '104',
    availableBalance: '300',
    tds: '120',
    netReceivable: '784',
    status: 'Requested',
  },
];
