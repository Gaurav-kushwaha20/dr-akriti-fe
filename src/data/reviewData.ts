export interface IReview {
  id: string;
  user: { id: string; name: string; image?: string };
  doctor: { id: string; name: string; specialty?: string; image?: string };
  rating: number;
  description: string;
  date: string;
}

export const reviewData: IReview[] = [
  {
    id: 'r1',
    user: {
      id: 'u1',
      name: 'Asha Mehta',
      image: 'https://ui-avatars.com/api/?name=Asha+Mehta',
    },
    doctor: {
      id: 'd1',
      name: 'Dr. Rajiv Kapoor',
      specialty: 'Cardiology',
      image: 'https://ui-avatars.com/api/?name=Dr.+Rajiv+Kapoor',
    },
    rating: 5,
    description: 'Thorough consultation, explained tests clearly and followed up promptly.',
    date: '2025-10-20T10:15:00.000Z',
  },
  {
    id: 'r2',
    user: {
      id: 'u2',
      name: 'Neha Sharma',
      image: 'https://ui-avatars.com/api/?name=Neha+Sharma',
    },
    doctor: {
      id: 'd2',
      name: 'Dr. Priya Nair',
      specialty: 'Dermatology',
      image: 'https://ui-avatars.com/api/?name=Dr.+Priya+Nair',
    },
    rating: 4,
    description: 'Effective treatment for acne. Waiting time was slightly long.',
    date: '2025-09-05T14:30:00.000Z',
  },
  {
    id: 'r3',
    user: {
      id: 'u3',
      name: 'Rahul Gupta',
      image: 'https://ui-avatars.com/api/?name=Rahul+Gupta',
    },
    doctor: {
      id: 'd3',
      name: 'Dr. Vikram Singh',
      specialty: 'Orthopedics',
      image: 'https://ui-avatars.com/api/?name=Dr.+Vikram+Singh',
    },
    rating: 3,
    description: 'Good diagnosis but follow-up scheduling was confusing.',
    date: '2025-07-12T09:00:00.000Z',
  },
  {
    id: 'r4',
    user: {
      id: 'u4',
      name: 'Sonal Patel',
      image: 'https://ui-avatars.com/api/?name=Sonal+Patel',
    },
    doctor: {
      id: 'd4',
      name: 'Dr. Meera Joshi',
      specialty: 'Pediatrics',
      image: 'https://ui-avatars.com/api/?name=Dr.+Meera+Joshi',
    },
    rating: 5,
    description: 'Compassionate with children and very patient. Highly recommend.',
    date: '2025-06-01T11:45:00.000Z',
  },
  {
    id: 'r5',
    user: {
      id: 'u5',
      name: 'Karan Verma',
      image: 'https://ui-avatars.com/api/?name=Karan+Verma',
    },
    doctor: {
      id: 'd1',
      name: 'Dr. Rajiv Kapoor',
      specialty: 'Cardiology',
      image: 'https://ui-avatars.com/api/?name=Dr.+Rajiv+Kapoor',
    },
    rating: 4,
    description: 'Professional care; prescription helped. Parking was difficult.',
    date: '2025-05-18T16:20:00.000Z',
  },
  {
    id: 'r6',
    user: {
      id: 'u6',
      name: 'Pooja Rao',
      image: 'https://ui-avatars.com/api/?name=Pooja+Rao',
    },
    doctor: {
      id: 'd5',
      name: 'Dr. Sanjay Kulkarni',
      specialty: 'ENT',
      image: 'https://ui-avatars.com/api/?name=Dr.+Sanjay+Kulkarni',
    },
    rating: 2,
    description: 'Treatment did not improve symptoms as expected.',
    date: '2025-03-08T08:10:00.000Z',
  },
  {
    id: 'r7',
    user: {
      id: 'u7',
      name: 'Vikash Kumar',
      image: 'https://ui-avatars.com/api/?name=Vikash+Kumar',
    },
    doctor: {
      id: 'd6',
      name: 'Dr. Ananya Bose',
      specialty: 'General Medicine',
      image: 'https://ui-avatars.com/api/?name=Dr.+Ananya+Bose',
    },
    rating: 5,
    description: 'Quick, clear, and effective. Good bedside manner.',
    date: '2024-12-22T13:05:00.000Z',
  },
  {
    id: 'r8',
    user: {
      id: 'u8',
      name: 'Rhea Iyer',
      image: 'https://ui-avatars.com/api/?name=Rhea+Iyer',
    },
    doctor: {
      id: 'd2',
      name: 'Dr. Priya Nair',
      specialty: 'Dermatology',
      image: 'https://ui-avatars.com/api/?name=Dr.+Priya+Nair',
    },
    rating: 4,
    description: 'Friendly staff and clear aftercare instructions.',
    date: '2024-11-02T10:00:00.000Z',
  },
];

export default reviewData;
