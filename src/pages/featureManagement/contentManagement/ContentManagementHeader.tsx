import { categories } from '@/data/featureCategories';
import { getValidTab, ITabConfig } from '@/utils/getValidTabs';
import { updateSearchParams } from '@/utils/updateSearchParams';
import { useSearchParams } from 'react-router-dom';

export const contentManagementTabs: ITabConfig<string>[] = categories.map((cat) => ({
  id: cat.id,
  label: cat.name,
}));

const ContentManagementHeader: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('for');
  const activeTab = getValidTab<string>(
    activeParamsTab,
    contentManagementTabs,
    contentManagementTabs[0].id
  );

  return (
    <div className="mt-2.5 px-4 py-2.5 bg-white rounded-[100px] w-full overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-x-3 min-w-max">
        {categories.map((item) => (
          <button
            onClick={() => {
              updateSearchParams(searchParams, setSearchParams, {
                for: item.id,
              });
            }}
            key={item.id}
            className={`px-4 py-1 border-[0.4px] border-text-100 rounded-[100px] cursor-pointer ${
              activeTab === item.id ? 'bg-secondary-500 text-white' : 'text-secondary-800'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};
export default ContentManagementHeader;
