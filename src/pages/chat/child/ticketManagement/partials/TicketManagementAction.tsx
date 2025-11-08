import { PATH } from '@/constant/path';
import { Eye, MessageCircleReply, Trash2, UserPlus } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface IProps {
  id: string;
}

const TicketManagementAction: React.FC<IProps> = ({ id }) => {
  const navigate = useNavigate();
  const handleClickView = () => {
    navigate(PATH.chat.ticketManagementDetails.replace(':id', id));
  };
  return (
    <div className="flex items-center gap-x-3 px-2.5">
      <button onClick={handleClickView}>
        <Eye
          className="shrink-0 cursor-pointer hover:scale-125 transition-all duration-300"
          color="#B36094"
          size={20}
        />
      </button>

      <button>
        <UserPlus
          className="shrink-0 cursor-pointer hover:scale-125 transition-all duration-300"
          color="#B36094"
          size={20}
        />
      </button>

      <button>
        <MessageCircleReply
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

export default TicketManagementAction;
