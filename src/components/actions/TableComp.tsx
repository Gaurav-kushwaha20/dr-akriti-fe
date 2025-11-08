import viewIcon from '../../assets/viewIcon.svg';
import { Link, useNavigate } from 'react-router-dom';
import React from 'react';
import { MdDelete } from 'react-icons/md';
import { PenLine } from 'lucide-react';

interface IProps {
  id: string;
  setactiveId?: React.Dispatch<React.SetStateAction<string>>;
}

interface IEditIconProps {
  updateRoutePath: string;
}

export const ViewIcon = ({ id }: IProps) => {
  const navigate = useNavigate();

  const handleViewClick = (id: string) => {
    navigate(`${id}`);
  };

  return (
    <img
      onClick={() => handleViewClick(id)}
      src={viewIcon}
      className="w-4 h-4 cursor-pointer"
      alt="view"
    />
    // <div>kjfa</div>
  );
};

export const EditIcon = ({ updateRoutePath }: IEditIconProps) => {
  return (
    <Link to={updateRoutePath}>
      <PenLine size={14} className="text-secondary-400 hover:text-secondary-600" />
    </Link>
  );
};

export const DeleteIcon = () => {
  return (
    <div className="bg-gray-200 hover:bg-gray-300 p-2 rounded-full transition-colors duration-300 hover:cursor-pointer">
      <MdDelete size={18} className="text-primary-400 hover:text-primary-600" />
    </div>
  );
};
