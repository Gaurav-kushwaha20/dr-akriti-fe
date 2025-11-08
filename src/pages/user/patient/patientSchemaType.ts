import * as Yup from 'yup';

export const patientValidationSchema = Yup.object().shape({
  id: Yup.string().required(),
  userName: Yup.string()
    .required('User name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: Yup.string().required('Email is required').email('Invalid email address'),
  phone: Yup.string()
    .required('Phone number is required')
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  dateTime: Yup.string().required('Date & Time is required'),
  userType: Yup.string().required('User type is required'),
  treatmentInterest: Yup.string().required('Treatment interest is required'),
  lastLogin: Yup.string().required('Last login info is required'),
  status: Yup.string().required('Status is required'),
  isBlocked: Yup.boolean(),
});
export type PatientSchemaType = Yup.InferType<typeof patientValidationSchema>;
