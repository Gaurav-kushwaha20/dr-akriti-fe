import ExtendedSwitch from '@/components/extended-components/extended-switch';
import TableAction from '@/components/reusable-component/TableAction';
import { ColumnDef } from '@tanstack/react-table';

export interface ISocialMedia {
  id: string;
  platform: string;
  url: string;
  status: 'active' | 'inactive';
}

export const socialMediaData: ISocialMedia[] = [
  {
    id: '1',
    platform: 'Facebook',
    url: 'https://facebook.com/example',
    status: 'active',
  },
  {
    id: '2',
    platform: 'Twitter',
    url: 'https://twitter.com/example',
    status: 'inactive',
  },
  {
    id: '3',
    platform: 'Instagram',
    url: 'https://instagram.com/example',
    status: 'active',
  },
  {
    id: '4',
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/example',
    status: 'active',
  },
  {
    id: '5',
    platform: 'YouTube',
    url: 'https://youtube.com/@example',
    status: 'inactive',
  },
];

export const SocialMediaColumns = (): ColumnDef<ISocialMedia>[] => {
  return [
    {
      header: 'Platform',
      accessorKey: 'platform',
      size: 400,
    },
    {
      header: 'URL',
      accessorKey: 'url',
      size: 400,
    },
    {
      header: 'Status',
      cell: ({ row }) => <ExtendedSwitch isChecked={row?.original?.status === 'active'} />,
      size: 400,
    },
    {
      header: 'Action',
      cell: () => <TableAction view={{ active: false }} />,
      size: 400,
    },
  ];
};
