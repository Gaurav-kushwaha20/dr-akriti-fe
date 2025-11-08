import React from 'react';
import ContentCategoryHeader, {
  ContentCategoryTabs,
  ContentCategoryTabType,
} from './partials/ContentCategoryHeader';
import { useSearchParams } from 'react-router-dom';
import { getValidTab } from '@/utils/getValidTabs';
import CategoryView, { CategoryViewType, categoryViewTypeTabs } from './partials/CategoryViewType';
import ListView from './partials/ListView';
import GridView from './partials/GridView';

export interface IContentData {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
}

const content: IContentData[] = [
  {
    id: 'content-1',
    category: 'Safe Sex',
    title: '6 Reason for Genital Pimple',
    description:
      "The menstrual cycle is more than just a monthly event; it reflects hormonal balance, fertility, and well-being. Irregular periods, excessive pain, or abnormal bleeding may signal underlying conditions such as polycystic ovarian syndrome (PCOS), thyroid disorders, or anemia. As doctors, we emphasize the importance of monitoring cycles not only for family planning but also as a window into a woman's general health.",
    image: '/insight-content/image-1.png',
  },
  {
    id: 'content-2',
    category: 'Safe Sex',
    title: '6 Reason for Genital Pimple',
    description:
      "The menstrual cycle is more than just a monthly event; it reflects hormonal balance, fertility, and well-being. Irregular periods, excessive pain, or abnormal bleeding may signal underlying conditions such as polycystic ovarian syndrome (PCOS), thyroid disorders, or anemia. As doctors, we emphasize the importance of monitoring cycles not only for family planning but also as a window into a woman's general health.",
    image: '/insight-content/image-2.png',
  },
  {
    id: 'content-3',
    category: 'Safe Sex',
    title: '6 Reason for Genital Pimple',
    description:
      "The menstrual cycle is more than just a monthly event; it reflects hormonal balance, fertility, and well-being. Irregular periods, excessive pain, or abnormal bleeding may signal underlying conditions such as polycystic ovarian syndrome (PCOS), thyroid disorders, or anemia. As doctors, we emphasize the importance of monitoring cycles not only for family planning but also as a window into a woman's general health.",
    image: '/insight-content/image-3.png',
  },
  {
    id: 'content-4',
    category: 'Safe Sex',
    title: '6 Reason for Genital Pimple',
    description:
      "The menstrual cycle is more than just a monthly event; it reflects hormonal balance, fertility, and well-being. Irregular periods, excessive pain, or abnormal bleeding may signal underlying conditions such as polycystic ovarian syndrome (PCOS), thyroid disorders, or anemia. As doctors, we emphasize the importance of monitoring cycles not only for family planning but also as a window into a woman's general health.",
    image: '/insight-content/image-4.png',
  },
];

const Content: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('content-category-tab');
  const activeTab = getValidTab<ContentCategoryTabType>(
    activeParamsTab,
    ContentCategoryTabs,
    ContentCategoryTabs[0].id
  );
  const activeTabLabel = ContentCategoryTabs?.find((item) => item.id === activeTab)?.label;

  // view type
  const viewTypeParams = searchParams.get('view');
  const viewType = getValidTab(viewTypeParams, categoryViewTypeTabs, categoryViewTypeTabs[0]?.id);

  const viewTypeContent: Record<CategoryViewType, React.JSX.Element> = {
    list: <ListView activeTab={activeTabLabel || ''} content={content} />,
    grid: <GridView activeTab={activeTabLabel || ''} content={content} />,
  };

  return (
    <div className="px-0.5 flex-1 overflow-hidden">
      <div className="h-full flex flex-col overflow-hidden mt-3 shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] px-5 rounded-[12px]">
        <p className="py-2.5 typo-manrope-medium-body-text-medium text-text-500">
          Content Category
        </p>
        <div className="flex items-center justify-between">
          <ContentCategoryHeader searchParams={searchParams} setSearchParams={setSearchParams} />
          <CategoryView searchParams={searchParams} setSearchParams={setSearchParams} />
        </div>
        {viewTypeContent[viewType]}
      </div>
    </div>
  );
};

export default Content;
