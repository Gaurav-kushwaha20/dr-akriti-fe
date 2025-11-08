const AUTH_PATH = {
  login: '/login',
  forgotPassword: '/forgot-password',
  changePassword: '/change-password',
  resetPassword: '/reset-password',
  verifyOtp: '/verify-otp',
};
const DASHBOARD_PATH = {
  dashboard: '/dashboard',
  user: '/user',
  chat: '/chat',
  settings: '/settings',
};
const USERS_PATH = {
  users: '/users',
  superAdmin: '/users/super-admin',
  admin: '/users/admin',
  staff: '/users/staff',
  patient: '/users/patient',
  patientDetails: '/users/patient/details/:id',
  doctor: '/users/doctor',
  doctorDetails: '/users/doctor/details/:id',
  knowledget: '/users/knowledget',
};
const APPOINTMENT_PATH = {
  dashboard: '/appointment/dashboard',
  appointments: '/appointments',
  appointment: '/appointment',
  serviceCategory: '/appointment/service-category',
  department: '/appointment/department',
  doctor: '/appointment/doctor',
  patient: '/appointment/patient',
  review: '/appointment/review',
  paymentRequest: '/appointment/payment-request',
  verification: '/appointment/verification',
  invoice: '/appointment/invoice',
};
const CHAT_PATH = {
  chat: '/chat',
  dashboard: '/chat/dashboard',
  activeChat: '/chat/active-chat',
  userDirectory: '/chat/user-directory',
  userDirectoryDetails: '/chat/user-directory/details/:id',
  ticketManagement: '/chat/ticket-management',
  ticketManagementDetails: '/chat/ticket-management/details/:id',
  agentManagement: '/chat/agent-management',
  addAgent: '/chat/agent-management/add',
  agentDetails: '/chat/agent-management/details/:id',
  knowledge: '/chat/knowledge',
};
const FEATURE_MANAGEMENT_PATH = {
  dashboard: '/feature-management/dashboard',
  featureManagement: '/feature-management',
  contentManagement: '/feature-management/content-management',
  appData: '/feature-management/app-data',
};

const INSIGHT = {
  index: '/insight',
  dashboard: '/insight',
  appData: '/insight/app-data',
  contentManagement: '/insight/content-management',
};

const SETTING = {
  index: '/setting',
  general: '/setting',
  address: '/setting/address',
  socialMedia: '/setting/social-media',
  clinic: '/setting/clinic',
  createClinic: '/setting/clinic/create',
  updateClinic: '/setting/clinic/update/:id',
  security: '/setting/security',
  notification: '/setting/notification-remainder',
  invoice: '/setting/invoice-billing',
  service: '/setting/service-treatment',
  aiChat: '/setting/ai-chat',
  appointment: '/setting/appointment',
  patient: '/setting/patient',
};
export const PATH = {
  auth: AUTH_PATH,
  dashboard: DASHBOARD_PATH,
  users: USERS_PATH,
  chat: CHAT_PATH,
  appointment: APPOINTMENT_PATH,
  featureManagement: FEATURE_MANAGEMENT_PATH,
  insight: INSIGHT,
  setting: SETTING,
};
