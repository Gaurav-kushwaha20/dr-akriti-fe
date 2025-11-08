import { Outlet } from 'react-router-dom';
import HeaderSection from '../../common/HeaderSection';
import { usersHeaderItem } from './UserHeaderItems';

const Users = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <HeaderSection items={usersHeaderItem} />
      <div className="flex-1 flex flex-col px-6 py-2 overflow-y-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default Users;
