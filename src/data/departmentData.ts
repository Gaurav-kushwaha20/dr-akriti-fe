export interface IDepartment {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const departmentData: IDepartment[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    icon: '❤️',
    description:
      'Diagnoses and treats diseases of the heart and blood vessels, including heart failure, arrhythmias, and coronary artery disease.',
  },
  {
    id: 'gynecology',
    name: 'Gynecology',
    icon: '🤰',
    description:
      'Provides medical care for the female reproductive system, routine exams, pregnancy-related care and reproductive health.',
  },
  {
    id: 'neurology',
    name: 'Neurology',
    icon: '🧠',
    description:
      'Manages disorders of the nervous system such as stroke, epilepsy, multiple sclerosis, and neuropathies.',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    icon: '👶',
    description:
      'Health care for infants, children and adolescents including preventive care, vaccinations and developmental monitoring.',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    icon: '🦴',
    description:
      'Treats musculoskeletal issues including fractures, joint injuries, arthritis and spine disorders.',
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    icon: '🧴',
    description:
      'Diagnosis and treatment of skin, hair and nail conditions such as eczema, acne, infections and skin cancer.',
  },
  {
    id: 'oncology',
    name: 'Oncology',
    icon: '🎗️',
    description:
      'Provides cancer diagnosis, staging and treatment including chemotherapy, targeted therapies and survivorship care.',
  },
  {
    id: 'ent',
    name: 'ENT (Otolaryngology)',
    icon: '👂',
    description:
      'Ear, nose and throat specialty treating sinus disease, hearing issues, balance disorders and throat conditions.',
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    icon: '👁️',
    description:
      'Eye care including vision correction, cataract surgery, glaucoma management and retinal diseases.',
  },
  {
    id: 'radiology',
    name: 'Radiology',
    icon: '🩻',
    description:
      'Medical imaging services such as X‑ray, CT, MRI and ultrasound used for diagnosis and image‑guided procedures.',
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    icon: '🍽️',
    description:
      'Treats digestive system disorders including GERD, IBD, liver disease and performs endoscopic procedures.',
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology',
    icon: '💨',
    description:
      'Care for lung and respiratory conditions such as asthma, COPD, pneumonia and sleep‑related breathing disorders.',
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    icon: '💧',
    description:
      'Diagnosis and management of kidney diseases, electrolyte disorders and dialysis care.',
  },
  {
    id: 'endocrinology',
    name: 'Endocrinology',
    icon: '⚖️',
    description:
      'Treats hormonal disorders like diabetes, thyroid disease, adrenal and pituitary conditions.',
  },
  {
    id: 'psychiatry',
    name: 'Psychiatry',
    icon: '🧭',
    description:
      'Assessment and treatment of mental health disorders including mood disorders, anxiety, psychosis and addiction.',
  },
  {
    id: 'rheumatology',
    name: 'Rheumatology',
    icon: '🔗',
    description:
      'Manages autoimmune and inflammatory conditions affecting joints and connective tissue such as rheumatoid arthritis.',
  },
  {
    id: 'urology',
    name: 'Urology',
    icon: '🚻',
    description:
      'Treats urinary tract and male reproductive system conditions including kidney stones, UTIs and prostate issues.',
  },
  {
    id: 'emergency',
    name: 'Emergency Medicine',
    icon: '🚑',
    description:
      'Provides immediate care for acute injuries and illnesses, triage and stabilization for urgent medical needs.',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    icon: '🔪',
    description:
      'Surgical management of abdominal, soft tissue and emergency surgical conditions; includes pre- and post‑operative care.',
  },
];
