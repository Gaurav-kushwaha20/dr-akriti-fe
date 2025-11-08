import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { PATH } from '@/constant/path';
import {
  BellDot,
  Grid2x2,
  MessageCircle,
  ReceiptText,
  ShieldAlert,
  UsersRound,
  UserStar,
} from 'lucide-react';

const settingsHeader = [
  {
    id: 'General',
    icon: Grid2x2,
    label: 'General',
    active: false,
    link: PATH.setting.general,
  },
  {
    id: 'address',
    icon: UserStar,
    label: 'Address',
    active: false,
    link: PATH.setting.address,
  },
  {
    id: 'social-media',
    icon: MessageCircle,
    label: 'Social Media',
    active: false,
    link: PATH.setting.socialMedia,
  },
  {
    id: 'clinic',
    icon: UsersRound,
    label: 'Clinic',
    active: false,
    link: PATH.setting.clinic,
  },
  {
    id: 'security',
    icon: ShieldAlert,
    label: 'Security',
    active: false,
    link: PATH.setting.security,
  },
  {
    id: 'notification-remainder',
    icon: BellDot,
    label: 'Notification/Remainder',
    active: false,
    link: PATH.setting.notification,
  },
  {
    id: 'invoice-billing',
    icon: ReceiptText,
    label: 'Invoice/Billing',
    active: false,
    link: PATH.setting.invoice,
  },
  {
    id: 'service-treatment',
    icon: ReceiptText,
    label: 'Service/Treatment',
    active: false,
    link: PATH.setting.service,
  },
  {
    id: 'ai-chat',
    icon: ReceiptText,
    label: 'Ai Chat',
    active: false,
    link: PATH.setting.aiChat,
  },
  {
    id: 'appointment',
    icon: ReceiptText,
    label: 'Appointment',
    active: false,
    link: PATH.setting.appointment,
  },
  {
    id: 'Patient',
    icon: ReceiptText,
    label: 'Patient',
    active: false,
    link: PATH.setting.patient,
  },
];

const SettingHeader = () => {
  const { pathname } = useLocation();
  return (
    <section className="w-full px-4 border-b-2 border-b-[#EDEFF2] bg-white">
      <div
        style={{
          scrollbarWidth: 'none',
        }}
        className="flex gap-2 overflow-x-auto py-3 lg:gap-4"
      >
        {settingsHeader.map((item) => {
          const isActive = pathname === item.link;
          const Icon = item.icon;
          return (
            <Link
              key={item.link}
              to={item.link}
              className={cn(
                'flex items-center gap-2 px-4 py-3 border-b-2 transition duration-200 flex-shrink-0',
                isActive
                  ? 'text-secondary-500 border-b-secondary-500 font-semibold'
                  : 'text-black-300 border-b-transparent hover:text-secondary-500 hover:border-b-secondary-500'
              )}
            >
              {Icon && <Icon size={20} />}
              <p className="whitespace-nowrap">{item.label}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default SettingHeader;
