import { PATH } from '@/constant/path';
import { Eye } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface IProps {
  id: string;
}

const AgentActivityLogAction: React.FC<IProps> = ({ id }) => {
  const navigate = useNavigate();
  const handleClickView = () => {
    navigate(PATH.chat.agentDetails.replace(':id', id));
  };
  return (
    <div className="flex items-center gap-x-2">
      <button onClick={handleClickView}>
        <Eye
          size={20}
          color="#B36094"
          className="shrink-0 cursor-pointer hover:scale-125 transition-all duration-300"
        />
      </button>
      <p className="typo-manrope-small-body-text-medium text-text-400 cursor-pointer">
        View Details
      </p>
    </div>
  );
};

export default AgentActivityLogAction;
