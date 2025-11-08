import { Pen, Trash2 } from 'lucide-react';
import React from 'react';

interface IProps {
  id: string;
}

const SelectionAction: React.FC<IProps> = () => {
  return (
    <div className="flex items-center gap-x-5">
      <button className="p-3 shadow-[0px_2px_5px_0px_#26334D1F] rounded-[12px] bg-white">
        <Pen className="shrink-0 text-secondary-500" size={18} />
      </button>
      <button className="p-3 shadow-[0px_2px_5px_0px_#26334D1F] rounded-[12px] bg-white">
        <Trash2 className="shrink-0 text-secondary-500" size={18} />
      </button>
    </div>
  );
};

export default SelectionAction;
