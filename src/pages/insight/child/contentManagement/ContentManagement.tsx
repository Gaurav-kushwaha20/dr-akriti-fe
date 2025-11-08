import React from 'react';
import ContentManagementHeader, {
  ContentManagementTab,
  contentManagementTabs,
} from './partials/Header';
import { useSearchParams } from 'react-router-dom';
import { getValidTab } from '@/utils/getValidTabs';
import Content from './tabs/content/Content';
import AddContent from './tabs/addContent/AddContent';
import Section from './tabs/section/Section';

const ContentManagement: React.FC = () => {
  const [searchParams] = useSearchParams();
  const contentManagementTabParams = searchParams.get('content-management-tab');
  const activeContentManagementTab = getValidTab(
    contentManagementTabParams,
    contentManagementTabs,
    contentManagementTabs[0].id
  );

  const contentManagementTabContent: Record<ContentManagementTab, React.JSX.Element> = {
    content: <Content />,
    'add-content': <AddContent />,
    section: <Section />,
  };
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ContentManagementHeader />
      {contentManagementTabContent[activeContentManagementTab]}
    </div>
  );
};

export default ContentManagement;
