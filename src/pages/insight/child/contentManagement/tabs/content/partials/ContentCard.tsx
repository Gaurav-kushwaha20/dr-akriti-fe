import React from 'react';
import { IContentData } from '../Content';
import { Eye, PenLine, Trash2 } from 'lucide-react';

interface IProps {
  data: IContentData;
}

const ContentCard: React.FC<IProps> = ({ data }) => {
  return (
    <div className="shadow-[0px_0px_4px_0px_#00000029] px-5 py-6 rounded-[20px]">
      <div className="flex items-center justify-between">
        <p className="typo-manrope-medium-body-text-bold text-text-500">{data?.category}</p>
        <div className="flex items-center gap-x-6">
          <button className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition duration-200 text-gray-600 hover:text-gray-800">
            <Eye size={18} color="#B36094" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition duration-200 text-gray-600 hover:text-gray-800">
            <PenLine size={18} color="#B36094" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition duration-200 text-gray-600 hover:text-gray-800">
            <Trash2 size={18} color="#B36094" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-x-3">
        <div className="w-32 h-36 overflow-hidden shrink-0">
          <img src={data?.image} alt={data?.title} className="w-full h-full object-cover" />
        </div>
        <div className="space-y-1.5">
          <p className="typo-manrope-small-body-text-medium text-text-500">{data?.title}</p>
          <p className="typo-manrope-small-body-text-regular text-text-300">{data?.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
