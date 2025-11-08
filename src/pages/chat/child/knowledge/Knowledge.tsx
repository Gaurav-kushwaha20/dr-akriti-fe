import React from 'react';
import KnowledgeHeader from './partials/KnowledgeHeader';
import KnowledgeTable from './partials/KnowledgeTable';

const Knowledge: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <KnowledgeHeader />
      <KnowledgeTable />
    </div>
  );
};

export default Knowledge;
