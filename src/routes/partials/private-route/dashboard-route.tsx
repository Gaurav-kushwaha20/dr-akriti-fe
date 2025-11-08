import { PATH } from '@/constant/path';
import ChangePassword from '@/pages/changePassword/ChangePassword';
import Dashboard from '@/pages/dashboard/Dashboard';
import Patients from '@/pages/user/patient/Patient';
import PatientDetails from '@/pages/user/patient/patientDetails/PatientDetails';
import Users from '@/pages/user/Users';
import Doctor from '@/pages/user/doctor/Doctor';
import Admin from '@/pages/user/admin/Admin';
import SuperAdmin from '@/pages/user/superAdmin/SuperAdmin';
import Appointments from '@/pages/appointments/Appointments';
import Appointment from '@/pages/appointments/appointment/Appointment';
import ServiceCategory from '@/pages/appointments/serviceCategory/ServiceCategory';
import Department from '@/pages/appointments/department/Department';
import Review from '@/pages/appointments/review/Review';
import Verification from '@/pages/appointments/verification/Verification';
import DoctorDetails from '@/pages/user/doctor/doctorDetails/DoctorDetails';
import PaymentRequest from '@/pages/appointments/paymentRequest/PaymentRequest';
import Invoice from '@/pages/appointments/invoice/Invoice';
import Doctors from '@/pages/appointments/doctor/Doctors';

export const dashboardRoutes = [
  {
    path: PATH.dashboard.dashboard,
    element: <Dashboard />,
  },
  {
    path: PATH.auth.changePassword,
    element: <ChangePassword />,
  },

  // USERS SECTION
  {
    path: '/users',
    element: <Users />,
    children: [
      {
        path: PATH.users.superAdmin,
        element: <SuperAdmin />,
      },
      {
        path: PATH.users.admin,
        element: <Admin />,
      },
      {
        path: PATH.users.staff,
        element: <ChangePassword />,
      },
      {
        path: PATH.users.patientDetails,
        element: <PatientDetails />,
      },
      {
        path: PATH.users.patient,
        element: <Patients />,
      },
      {
        path: PATH.users.doctorDetails,
        element: <DoctorDetails />,
      },
      {
        path: PATH.users.doctor,
        element: <Doctor />,
      },
      {
        path: PATH.users.knowledget,
        element: <ChangePassword />,
      },
    ],
  },

  //Appointment Section
  {
    path: '/appointment',
    element: <Appointments />,
    children: [
      {
        path: PATH.appointment.dashboard,
        element: <Dashboard />,
      },
      {
        path: PATH.appointment.appointment,
        element: <Appointment />,
      },
      {
        path: PATH.appointment.serviceCategory,
        element: <ServiceCategory />,
      },
      {
        path: PATH.appointment.department,
        element: <Department />,
      },
      {
        path: PATH.appointment.doctor,
        element: <Doctors />,
      },
      {
        path: PATH.appointment.patient,
        element: <Patients />,
      },
      {
        path: PATH.appointment.review,
        element: <Review />,
      },
      {
        path: PATH.appointment.paymentRequest,
        element: <PaymentRequest />,
      },
      {
        path: PATH.appointment.verification,
        element: <Verification />,
      },
      {
        path: `${PATH.appointment.verification}/:id`,
        element: <DoctorDetails />,
      },
      {
        path: PATH.appointment.invoice,
        element: <Invoice />,
      },
    ],
  },
];
