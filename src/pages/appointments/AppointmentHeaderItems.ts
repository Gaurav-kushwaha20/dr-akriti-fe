import { PATH } from '@/constant/path';
import { BookOpen, LayoutDashboard, MessageCircle, Ticket, User, Users } from 'lucide-react';

export const appointmentHeader = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    active: false,
    link: PATH.appointment.dashboard,
  },
  {
    id: 'appointment',
    icon: User,
    label: 'Appointment',
    active: false,
    link: PATH.appointment.appointment,
  },
  {
    id: 'serviceCategory',
    icon: MessageCircle,
    label: 'Service Category',
    active: false,
    link: PATH.appointment.serviceCategory,
  },
  {
    id: 'department',
    icon: Users,
    label: 'Department',
    active: false,
    link: PATH.appointment.department,
  },
  {
    id: 'doctor',
    icon: Ticket,
    label: 'Doctor',
    active: false,
    link: PATH.appointment.doctor,
  },
  {
    id: 'patient',
    icon: User,
    label: 'Patient',
    active: false,
    link: PATH.appointment.patient,
  },
  {
    id: 'review',
    icon: BookOpen,
    label: 'Review',
    active: false,
    link: PATH.appointment.review,
  },
  {
    id: 'paymentRequest',
    icon: BookOpen,
    label: 'Payment Request',
    active: false,
    link: PATH.appointment.paymentRequest,
  },
  {
    id: 'verification',
    icon: BookOpen,
    label: 'Verification',
    active: false,
    link: PATH.appointment.verification,
  },
  {
    id: 'invoice',
    icon: BookOpen,
    label: 'Invoice',
    active: false,
    link: PATH.appointment.invoice,
  },
];
