export type AppointmentType = 'online' | 'onsite';

export interface Person {
  id: string;
  name: string;
  image: string;
  specialty?: string;
}

export interface Patient {
  id: string;
  fullName: string;
  image: string;
}

export interface IAppointment {
  id: string;
  userId: string;
  forDependent: boolean;
  dependentName?: string;
  appointmentDate: string;
  appointmentStartTime: string;
  appointmentEndTime: string;
  bookingDate: string;
  medicalPerson: Person;
  patient: Patient;
  appointmentType: AppointmentType;
  location?: string;
  notes?: string;
}
