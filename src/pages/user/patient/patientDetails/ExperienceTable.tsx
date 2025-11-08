import { ColumnDef } from '@tanstack/react-table';
import { IExperience } from '../../../../data/experienceData';

export const ExperienceTable = (): ColumnDef<IExperience>[] => [
  { header: 'Organization', accessorKey: 'organization' },
  { header: 'Dr. Name', accessorKey: 'designation' },
  { header: 'Description', accessorKey: 'description', size: 400 },
  { header: 'Duration', accessorKey: 'duration' },

  //   {
  //     id: "action",
  //     header: "Action",
  //     cell: ({ row }) => <PatientActions row={row.original} />,
  //   },
];
