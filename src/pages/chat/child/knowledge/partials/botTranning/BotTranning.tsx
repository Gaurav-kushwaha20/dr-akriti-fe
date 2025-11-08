import React from 'react';
import BotTrainingHeader from './partials/BotTrainingHeader';

interface IProps {
  children: React.ReactNode;
}

const BotTranning: React.FC<IProps> = ({ children }) => {
  return (
    <div className="px-0.5">
      <div className="rounded-2xl [box-shadow:0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] bg-white">
        <BotTrainingHeader />
        {children}
      </div>
    </div>
  );
};

export default BotTranning;
