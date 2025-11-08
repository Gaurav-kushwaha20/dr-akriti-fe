import React from 'react';
import ContentCard from './ContentCard';
import { IContentData } from '../Content';

interface IProps {
  activeTab: string;
  content: IContentData[];
}

const GridView: React.FC<IProps> = ({ activeTab, content }) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden py-5 space-y-5">
      <p className="typo-manrope-small-body-text-semi-bold text-text-500">{activeTab}</p>
      <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-5 p-0.5">
        {content?.map((item) => (
          <ContentCard key={item?.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default GridView;
