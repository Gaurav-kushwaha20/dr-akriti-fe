import { PATH } from '@/constant/path';
import { Calendar, MessageSquareText, Settings, User2 } from 'lucide-react';
import usersIcon from '../../../assets/usersIcon.svg';
import appointmentIcon from '../../../assets/appointmentIcon.svg';
import doctorIcon from '../../../assets/doctorIcon.svg';
import patients from '../../../assets/patients.svg';

export const mainMenuItems = [
  {
    id: 'dashboard',
    icon: User2,
    label: 'Dashboard',
    active: false,
    link: PATH.dashboard.dashboard,
  },
  {
    id: 'chat',
    icon: MessageSquareText,
    label: 'Chat',
    active: false,
    link: PATH.chat.chat,
  },
  {
    id: 'opd',
    icon: patients,
    label: 'OPD',
    active: false,
    link: PATH.dashboard.dashboard,
  },
  {
    id: 'appointment',
    icon: appointmentIcon,
    label: 'Appointment',
    active: false,
    link: PATH.appointment.appointment,
  },

  {
    id: 'user',
    icon: usersIcon,
    label: 'User',
    active: false,
    link: PATH.users.patient,
  },
  {
    id: 'doctor',
    icon: doctorIcon,
    label: 'Doctor',
    active: false,
    link: '',
  },
  {
    id: 'features',
    icon: Calendar,
    label: 'Feature Management',
    active: false,
    link: PATH.featureManagement.featureManagement,
  },
  {
    id: 'insight',
    icon: Calendar,
    label: 'Insight',
    active: false,
    link: PATH.insight.index,
  },
  {
    id: 'setting',
    icon: Settings,
    label: 'Setting',
    active: false,
    link: PATH.setting.index,
  },
];
