import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { knowledgeTabs, KnowledgeTab } from './KnowledgeHeader';
import Categories from './Categories';
import BotTranning from './botTranning/BotTranning';
import TranningData from './trainingData/TranningData';
import TrainByPdf from './botTranning/child/trainByPdf/TrainByPdf';
import TrainByAnsQue from './botTranning/child/trainByAnsQue/TrainByAnsQue';
import TrainByPrefix from './botTranning/child/trainByPrefix/TrainByPrefix';
import TranningDataTable from './trainingData/child/trainingData/TranningDataTable';
import PrefixQuestionTable from './trainingData/child/prefixQuestion/PrefixQuestionTable';
import { BotTrainingChild, botTrainingTabs } from './botTranning/partials/BotTrainingHeader';

// export type BotTranningChild = 'train-by-pdf' | 'train-by-ans-que' | 'train-by-prefix';
// export const botTranningChild: ITabConfig<BotTranningChild>[] = [
//   {
//     id: 'train-by-pdf',
//     label: 'Train by pdf',
//   },
//   {
//     id: 'train-by-ans-que',
//     label: 'Train by Answer Question',
//   },
//   {
//     id: 'train-by-prefix',
//     label: 'Train by Prefix',
//   },
// ];
export type TrainingDataChild = 'training-data' | 'prefix-data';
const trainingDataChild: ITabConfig<TrainingDataChild>[] = [
  {
    id: 'training-data',
    label: 'Training Data',
  },
  {
    id: 'prefix-data',
    label: 'Prefix Data',
  },
];

const KnowledgeTable: React.FC = () => {
  const [searchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('knowledge-tab');
  const activeBotTranningChildParams = searchParams.get('bot-training-child');
  const activeTrainingDataParams = searchParams.get('training-data-child');
  const activeTab = getValidTab<KnowledgeTab>(activeParamsTab, knowledgeTabs, knowledgeTabs[0].id);
  const activeBotTranningChild = getValidTab<BotTrainingChild>(
    activeBotTranningChildParams,
    botTrainingTabs,
    botTrainingTabs[0]?.id
  );
  const activeTranningDataChild = getValidTab<TrainingDataChild>(
    activeTrainingDataParams,
    trainingDataChild,
    trainingDataChild[0]?.id
  );

  const botTrainingChildContent: Record<BotTrainingChild, React.JSX.Element> = {
    'import-content': <TrainByPdf />,
    'bot-training': <TrainByAnsQue />,
    'prefix-question': <TrainByPrefix />,
  };

  const trainingDataChildComponent: Record<TrainingDataChild, React.JSX.Element> = {
    'training-data': <TranningDataTable />,
    'prefix-data': <PrefixQuestionTable />,
  };

  // Table content for each tab
  const tabContent: Record<KnowledgeTab, React.JSX.Element> = {
    categories: <Categories />,
    'bot-training': <BotTranning>{botTrainingChildContent[activeBotTranningChild]}</BotTranning>,
    'training-data': (
      <TranningData>{trainingDataChildComponent[activeTranningDataChild]}</TranningData>
    ),
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {tabContent[activeTab] ?? <div>No data available</div>}
    </div>
  );
};

export default KnowledgeTable;
