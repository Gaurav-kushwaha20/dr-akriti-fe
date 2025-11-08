import UploadMoodForm from './UploadIntentForm';
import ObservationView from './ObservationView';
import TableAction from '@/components/reusable-component/TableAction';

interface CategoryProps {
  id: string;
  name: string;
  items: {
    id: string;
    name: string;
    icon?: string;
  }[];
}
const CategoryManager: React.FC<{ category: CategoryProps }> = ({ category }) => {
  // console.log(category);
  return (
    <div className="flex gap-4 my-3 items-start overflow-yauto">
      <div className="w-2/3 px-5 rounded-lg bg-white shadow-[0_0_12px_0_rgba(0,0,0,0.04)]">
        {category && (
          <div key={category.id} className="mb-6">
            <h2 className="typo-manrope-large-body-text-semi-bold text-text-700 my-6">
              {category.name}
            </h2>

            {category.items.map((item: any) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-5 border-b border-text-50 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  {item?.icon ? (
                    <span className="typo-manrope-small-body-text-medium text-text-400 inline-block w-32">
                      {item.name}
                    </span>
                  ) : (
                    <span className="typo-manrope-medium-body-text-medium text-text-400 rounded-3xl border px-3 py-2">
                      {item.name}
                    </span>
                  )}

                  {item?.icon && (
                    <span className="text-2xl p-1 rounded-full bg-[#FFF1EF99]">{item?.icon}</span>
                  )}
                </div>
                <div className="text-sm text-gray-500">
                  {/* <PatientActions row={item} /> */}
                  <TableAction />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-1/3 flex flex-col gap-4">
        <UploadMoodForm category={category} />
        <ObservationView category={category} />
      </div>
    </div>
  );
};

export default CategoryManager;
