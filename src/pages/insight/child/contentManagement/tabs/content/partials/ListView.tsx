import React from 'react';
import { IContentData } from '../Content';
import SearchSection from '@/components/reusable-component/SearchSection';
import ExportButton from '@/components/reusable-component/ExportButton';
import Table from '@/components/Table';
import { ListViewColumn } from './ListViewColumn';

interface IProps {
  activeTab: string;
  content: IContentData[];
}

const ListView: React.FC<IProps> = ({ activeTab, content }) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden py-5 space-y-5">
      <p className="typo-manrope-large-body-text-semi-bold text-text-500">{activeTab}</p>
      <div className="py-3 flex items-center justify-between">
        <SearchSection />
        <ExportButton />
      </div>

      {/* <Table /> */}
      <Table columns={ListViewColumn()} data={content} />
    </div>
  );
};

export default ListView;
