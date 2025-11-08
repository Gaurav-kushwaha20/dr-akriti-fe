import * as yup from 'yup';

export const adminSchema = yup.object({
  id: yup.string().required('ID is required'),
  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters')
    .required(),
  email: yup.string().email('Please enter a valid email address').required(),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
    .required(),
  role: yup.string().required('Role is required'),
});

export type AdminSchemaType = yup.InferType<typeof adminSchema>;
