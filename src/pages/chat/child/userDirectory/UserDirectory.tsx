import React from 'react';
import UserDirectoryHeader from './partials/UserDirectoryHeader';
import UserDirectoryTable from './partials/UserDirectoryTable';

const UserDirectory: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <UserDirectoryHeader />
      <UserDirectoryTable />
    </div>
  );
};

export default UserDirectory;
