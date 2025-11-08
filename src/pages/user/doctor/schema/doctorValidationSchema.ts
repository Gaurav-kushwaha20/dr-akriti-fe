import * as yup from 'yup';

export const step1validationSchema = yup.object({
  firstName: yup.string().required('Name is required'),
  lastName: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  gender: yup.string().required('Gender is required'),
  dateOfBirth: yup.string().required('Date of Birth is required'),
  profilePicture: yup.string().required('Profile Picture is required'),
});
export const step2validationSchema = yup.object({
  feeCharge: yup.string().required('Fee Charge is required'),
  nmcNumber: yup.string().required('NMC Number is required'),
  bio: yup.string().required('Bio is required'),
});
export const step3validationSchema = yup.object({
  organizationName: yup.string().required('Organization Name is required'),
  designation: yup.string(),
  startDate: yup.string().required('City is required'),
  endDate: yup.string().required('State is required'),
  description: yup.string().required('Zip Code is required'),
});
export const step4validationSchema = yup.object({
  degree: yup.string().required('Degree is required'),
  university: yup.string().required('University is required'),
  college: yup.string().required('College is required'),
  startDate: yup.string().required('Start Date is required'),
  endDate: yup.string().required('End Date is required'),
  description: yup.string().required('Description is required'),
});
export const step5validationSchema = yup.object({
  certificateName: yup.string().required('Certificate Name is required'),
  certificateImage: yup.string().required('Certificate Image is required'),
});

export const doctorValidationSchema = step1validationSchema
  .concat(step2validationSchema)
  .concat(step3validationSchema)
  .concat(step4validationSchema)
  .concat(step5validationSchema);
export type Step1ValidationSchemaType = yup.InferType<typeof step1validationSchema>;
export type Step2ValidationSchemaType = yup.InferType<typeof step2validationSchema>;
export type Step3ValidationSchemaType = yup.InferType<typeof step3validationSchema>;
export type Step4ValidationSchemaType = yup.InferType<typeof step4validationSchema>;
export type Step5ValidationSchemaType = yup.InferType<typeof step5validationSchema>;
export type DoctorValidationSchemaType = yup.InferType<typeof doctorValidationSchema>;
