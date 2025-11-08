import { Eye, Pen, Trash2 } from 'lucide-react';
import React from 'react';

const CategoriesAction: React.FC = () => {
  return (
    <div className="flex items-center gap-x-3 px-2.5">
      <button>
        <Eye
          className="shrink-0 cursor-pointer hover:scale-125 transition-all duration-300"
          color="#B36094"
          size={20}
        />
      </button>

      <button>
        <Pen
          className="shrink-0 cursor-pointer hover:scale-125 transition-all duration-300"
          color="#B36094"
          size={20}
        />
      </button>

      <button>
        <Trash2
          className="shrink-0 cursor-pointer hover:scale-125 transition-all duration-300"
          color="#D0021B"
          size={20}
        />
      </button>
    </div>
  );
};

export default CategoriesAction;
