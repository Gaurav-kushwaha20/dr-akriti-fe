export interface IExperience {
  id: string;
  organization: string;
  designation: string;
  description: string;
  duration: string;
}

export const experienceData: IExperience[] = [
  {
    id: '1',
    organization: 'Greenfield Community Clinic',
    designation: 'Volunteer Health Coordinator',
    description:
      'Organized community outreach programs, coordinated volunteer schedules, and assisted with patient intake and basic health screenings.',
    duration: 'Jan 2020 - Dec 2021',
  },
  {
    id: '2',
    organization: 'Sunrise Rehabilitation Center',
    designation: 'Patient Support Specialist',
    description:
      'Provided one-on-one patient support during rehabilitation sessions, documented progress, and collaborated with therapists to adjust care plans.',
    duration: 'Mar 2018 - Nov 2019',
  },
  {
    id: '3',
    organization: 'Riverside Home Care',
    designation: 'Home Care Assistant',
    description:
      'Delivered in-home assistance including medication reminders, mobility support, and daily living activities for elderly patients.',
    duration: 'Jun 2016 - Feb 2018',
  },
];
