import { PATH } from '@/constant/path';
import { LayoutDashboard, BookOpen, MessageCircle, Users, Ticket, UserRound } from 'lucide-react';

export const usersHeaderItem = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Super Admin',
    active: false,
    link: PATH.users.superAdmin,
  },

  {
    id: 'dashboard',
    icon: MessageCircle,
    label: 'Admin',
    active: false,
    link: PATH.users.admin,
  },
  {
    id: 'dashboard',
    icon: Users,
    label: 'Doctor',
    active: false,
    link: PATH.users.doctor,
  },
  {
    id: 'patient',
    icon: Ticket,
    label: 'Patient',
    active: false,
    link: PATH.users.patient,
  },
  {
    id: 'dashboard',
    icon: UserRound,
    label: 'Support Team',
    active: false,
    link: '',
  },
  {
    id: 'dashboard',
    icon: BookOpen,
    label: 'Knowledget',
    active: false,
    link: '',
  },
];
