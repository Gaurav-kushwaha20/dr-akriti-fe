import React from 'react';
import InsightHeader from './partials/InsightHeader';
import { Outlet } from 'react-router-dom';

const Insight: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <InsightHeader />
      <Outlet />
    </div>
  );
};

export default Insight;
