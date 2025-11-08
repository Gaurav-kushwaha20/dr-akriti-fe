import * as yup from 'yup';

export const appointmentSchema = yup.object({
  id: yup.string().required('ID is required'),
  userId: yup.string().required('User ID is required'),
  forDependent: yup.boolean().required(),
  dependentName: yup.string().when('forDependent', {
    is: true,
    then: (schema) =>
      schema
        .required('Dependent name is required')
        .min(2, 'Dependent name must be at least 2 characters'),
    otherwise: (schema) => schema.notRequired().nullable(),
  }),
  start: yup.date().typeError('Start must be a valid date').required('Start date/time is required'),
  end: yup
    .date()
    .typeError('End must be a valid date')
    .required('End date/time is required')
    .min(yup.ref('start'), 'End must be after start'),
  bookingDate: yup
    .date()
    .typeError('Booking date must be a valid date')
    .required('Booking date is required'),
  medicalPerson: yup
    .object({
      id: yup.string().required('Medical person ID is required'),
      name: yup.string().required('Medical person name is required'),
      image: yup
        .string()
        .url('Medical person image must be a valid URL')
        .required('Medical person image is required'),
      specialty: yup.string().notRequired(),
    })
    .required('Medical person is required'),
  patient: yup
    .object({
      id: yup.string().required('Patient ID is required'),
      fullName: yup.string().required('Patient name is required'),
      image: yup
        .string()
        .url('Patient image must be a valid URL')
        .required('Patient image is required'),
    })
    .required('Patient is required'),
  appointmentType: yup
    .mixed()
    .oneOf(['online', 'onsite'], "Appointment type must be 'online' or 'onsite'")
    .required('Appointment type is required'),
  location: yup.string().when('appointmentType', {
    is: 'onsite',
    then: (schema) =>
      schema
        .required('Location is required for onsite appointments')
        .min(2, 'Location must be at least 2 characters'),
    otherwise: (schema) => schema.notRequired().nullable(),
  }),
  notes: yup.string().notRequired().max(1000, 'Notes must be at most 1000 characters'),
});

export type AppointmentSchemaType = yup.InferType<typeof appointmentSchema>;
