import { useSearchParams } from 'react-router-dom';
import { getValidTab } from '@/utils/getValidTabs';
import ContentManagementHeader, { contentManagementTabs } from './ContentManagementHeader';
import Symptomps from './symptomps/Symptomps';
import { categories, IFeatureCategory } from '@/data/featureCategories';
import CategoryManager from './features/Categories';
import { useAddModal } from '@/hooks/useAddModal';
import ModalWrapper from '@/components/ModalWrapper';
import AddFeature from './features/AddFeature';

const ContentManagement = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('for');
  const activeTab = getValidTab<string>(
    activeParamsTab,
    contentManagementTabs,
    contentManagementTabs[0]?.id ?? ''
  );

  const addModal = useAddModal({ searchParams, setSearchParams });
  const handleAddClick = () => {
    addModal.handleOpenModal();
  };

  const findCategoryForTab = (tabId: string) =>
    categories.find((category: IFeatureCategory) => category.id === tabId);

  const tabContent: Record<string, React.JSX.Element> = Object.fromEntries(
    contentManagementTabs.map((tab) => {
      if (tab.id === 'symptoms') return [tab.id, <Symptomps key={tab.id} />];

      const category = findCategoryForTab(tab.id);
      const element = category ? (
        <CategoryManager key={tab.id} category={category} />
      ) : (
        <div key={tab.id}>No content available</div>
      );

      return [tab.id, element];
    })
  );

  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <div className="px-4 py-2">
        <div className="flex items-center justify-between">
          <ContentManagementHeader />

          <button
            type="button"
            className="ml-4 mt-1.5 text-sm text-white bg-secondary-500 rounded-3xl px-3 py-3 whitespace-nowrap"
            onClick={handleAddClick}
          >
            + Add feature
          </button>
        </div>
        <div className="mt-4">{tabContent[activeTab] ?? <div>No content available</div>}</div>
      </div>

      <ModalWrapper
        isOpen={addModal.isOpen}
        name="Create Appointment"
        onOpenChange={addModal.handleCloseModal}
      >
        <AddFeature handleCloseModal={addModal.handleCloseModal} />
      </ModalWrapper>
    </div>
  );
};

export default ContentManagement;
