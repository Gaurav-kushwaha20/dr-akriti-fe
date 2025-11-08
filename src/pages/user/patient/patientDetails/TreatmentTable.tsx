import { ColumnDef } from '@tanstack/react-table';
import { IExperience } from '../../../../data/experienceData';

export const TreatmentTable = (): ColumnDef<IExperience>[] => [
  { header: 'Degree', accessorKey: 'organization' },
  { header: 'University', accessorKey: 'designation' },
  { header: 'College', accessorKey: 'description', size: 400 },
  { header: 'Duration', accessorKey: 'duration' },
];
