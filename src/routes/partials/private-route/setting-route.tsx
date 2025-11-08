import { PATH } from '@/constant/path';
import AddressSetting from '@/pages/setting/child/address/AddressSetting';
import AiChatSetting from '@/pages/setting/child/ai-chat/AiChatSetting';
import AppointmentSetting from '@/pages/setting/child/appointment/AppointmentSetting';
import ClinicSetting from '@/pages/setting/child/clinic/ClinicSetting';
import CreateClinic from '@/pages/setting/child/clinic/create/CreateClinic';
import UpdateClinic from '@/pages/setting/child/clinic/update/UpdateClinic';
import GeneralSetting from '@/pages/setting/child/general/GeneralSetting';
import InvoiceBillingSetting from '@/pages/setting/child/invoice-billing/InvoiceBillingSetting';
import NotificationRemainderSetting from '@/pages/setting/child/notification-remainder/NotificationRemainderSetting';
import PatientSetting from '@/pages/setting/child/patient/PatientSetting';
import SecuritySetting from '@/pages/setting/child/security/SecuritySetting';
import ServiceTreatementSetting from '@/pages/setting/child/service-treatment/ServiceTreatementSetting';
import SocialMediaSetting from '@/pages/setting/child/social-media/SocialMediaSetting';
import Setting from '@/pages/setting/Setting';

export const settingRoutes = [
  {
    path: PATH.setting.index,
    element: <Setting />,
    children: [
      {
        index: true,
        element: <GeneralSetting />,
      },
      {
        path: PATH.setting.address,
        element: <AddressSetting />,
      },
      {
        path: PATH.setting.socialMedia,
        element: <SocialMediaSetting />,
      },
      {
        path: PATH.setting.clinic,
        element: <ClinicSetting />,
        children: [
          {
            path: PATH.setting.createClinic,
            element: <CreateClinic />,
          },
          {
            path: PATH.setting.updateClinic,
            element: <UpdateClinic />,
          },
        ],
      },
      {
        path: PATH.setting.security,
        element: <SecuritySetting />,
      },
      {
        path: PATH.setting.notification,
        element: <NotificationRemainderSetting />,
      },
      {
        path: PATH.setting.invoice,
        element: <InvoiceBillingSetting />,
      },
      {
        path: PATH.setting.service,
        element: <ServiceTreatementSetting />,
      },
      {
        path: PATH.setting.aiChat,
        element: <AiChatSetting />,
      },
      {
        path: PATH.setting.appointment,
        element: <AppointmentSetting />,
      },
      {
        path: PATH.setting.patient,
        element: <PatientSetting />,
      },
    ],
  },
];
