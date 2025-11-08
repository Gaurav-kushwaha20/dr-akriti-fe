export interface IInvoice {
  id: string;
  invoiceNumber: string;
  patientName: string;
  doctorName: string;
  amount: string;
  vatPercent: string;
  vatAmount: string;
  totalAmount: string;
  date: string;
  attachment?: string | null;
}
export const invoices: IInvoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    patientName: 'John Doe',
    doctorName: 'Dr. Smith',
    amount: '100.00',
    vatPercent: '13',
    vatAmount: '13.00',
    totalAmount: '113.00',
    date: '2025-10-01',
    attachment: null,
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    patientName: 'Jane Roe',
    doctorName: 'Dr. Adams',
    amount: '200.00',
    vatPercent: '13',
    vatAmount: '26.00',
    totalAmount: '226.00',
    date: '2025-10-05',
    attachment: 'invoice_INV-002.pdf',
  },
  {
    id: '3',
    invoiceNumber: 'INV-003',
    patientName: 'Alice Smith',
    doctorName: 'Dr. Brown',
    amount: '150.00',
    vatPercent: '13',
    vatAmount: '19.50',
    totalAmount: '169.50',
    date: '2025-10-10',
    attachment: null,
  },
];
