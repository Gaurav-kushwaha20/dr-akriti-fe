export interface IServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  slug?: string;
}

export const serviceCategoryData: IServiceCategory[] = [
  {
    id: 'general-consultation',
    name: 'General Consultation',
    icon: 'stethoscope',
    slug: 'general-consultation',
    description:
      'Primary care visits for routine health checks, symptom evaluation, medication reviews and basic treatment planning.',
  },
  {
    id: 'diagnostic-consultations',
    name: 'Diagnostic & Consultations',
    icon: 'microscope',
    slug: 'diagnostic-consultations',
    description:
      'Diagnostic tests and interpretation (labs, imaging) combined with specialist or physician consultations to determine diagnosis and next steps.',
  },
  {
    id: 'specialist-care',
    name: 'Specialist Care',
    icon: 'user-md',
    slug: 'specialist-care',
    description:
      'Care from medical specialists (cardiology, dermatology, orthopedics, etc.) for advanced evaluation, procedures and ongoing management.',
  },
];

export default serviceCategoryData;
