import { ColumnDef } from '@tanstack/react-table';
import { IEducation } from '@/data/doctorsData';

export const EducationTable = (): ColumnDef<IEducation>[] => [
  { header: 'Degree', accessorKey: 'degree' },
  { header: 'University', accessorKey: 'university' },
  { header: 'College', accessorKey: 'college' },
  { header: 'Duration', accessorKey: 'duration' },
];
