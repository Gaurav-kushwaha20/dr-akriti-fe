export interface CategoryItem {
  id: string;
  name: string;
  icon?: string;
}

export interface IFeatureCategory {
  id: string;
  name: string;
  items: CategoryItem[];
}

export const categories: IFeatureCategory[] = [
  {
    id: 'mood',
    name: 'Mood',
    items: [
      { id: '0', name: 'Amazing', icon: '🤩' },
      { id: '1', name: 'Happy', icon: '😊' },
      { id: '2', name: 'Sad', icon: '😢' },
      { id: '3', name: 'Angry', icon: '😠' },
      { id: '4', name: 'Anxious', icon: '😰' },
    ],
  },
  {
    id: 'symptoms',
    name: 'Symptoms',
    items: [],
  },
  {
    id: 'water-intake',
    name: 'Water Intake',
    items: [
      { id: '1', name: '0 liters', icon: '💧' },
      { id: '2', name: '1 liter', icon: '🫗' },
      { id: '3', name: '2 liters', icon: '🫗' },
      { id: '4', name: '3 liters', icon: '🫗' },
      { id: '5', name: '4 liters', icon: '🫗' },
      { id: '6', name: '5 liters', icon: '🫗' },
    ],
  },
  {
    id: 'sleep-quality',
    name: 'Sleep Quality',
    items: [
      { id: '1', name: 'Well Rested', icon: '😊' },
      { id: '2', name: 'Okay', icon: '😐' },
      { id: '3', name: 'Tired', icon: '😴' },
      { id: '4', name: 'Poor', icon: '😵' },
    ],
  },
  {
    id: 'sleep-hours',
    name: 'Sleep hours',
    items: [
      { id: '1', name: '2 hrs' },
      { id: '2', name: '3 hrs' },
      { id: '3', name: '4 hrs' },
      { id: '4', name: '4 hrs' },
      { id: '5', name: '5 hrs' },
      { id: '6', name: '6 hrs' },
    ],
  },
  {
    id: 'intercourse',
    name: 'Intercourse',
    items: [
      { id: '1', name: 'unprotected', icon: '❤️' },
      { id: '2', name: 'protected', icon: '❤️' },
      { id: '3', name: 'orgasm', icon: '❤️' },
    ],
  },
  {
    id: 'supplements',
    name: 'Supplements',
    items: [
      { id: '1', name: 'Folic Acid' },
      { id: '2', name: 'Vitamin D' },
      { id: '3', name: 'Omega-3/DHA' },
      { id: '4', name: 'Probiotics' },
    ],
  },
  {
    id: 'vaginal-discharge',
    name: 'Vaginal Discharge',
    items: [
      { id: '1', name: 'No Discharge' },
      { id: '2', name: 'Creamy' },
      { id: '3', name: 'Sticky' },
      { id: '4', name: 'Clump White' },
    ],
  },
];
