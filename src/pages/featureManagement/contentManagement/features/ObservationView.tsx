const ObservationView = ({ category }: { category: any }) => {
  return (
    <div className="bg-white rounded-lg shadow-[0_0_12px_0_rgba(0,0,0,0.04)] p-4">
      <div className="flex items-center justify-between">
        <p className="typo-manrope-large-body-text-semi-bold text-text-500">{category.name} View</p>
        <button className="typo-manrope-medium-body-text-regular text-red-600 underline">
          Remove
        </button>
      </div>
      <div className="w-full mt-4 rounded-[60px] shadow-[inset_0_0_8px_0_#0000001F]">
        <div className="flex flex-wrap gap-2 px-6 py-4">
          {category.items.map((item: { id: string; name: string; icon?: string }) => (
            <div key={item.id} className="flex flex-col items-center">
              {item.icon ? (
                <>
                  <span className="text-4xl rounded-full p-2 bg-[#FFF1EF99]">{item.icon}</span>
                  <span className="typo-manrope-small-body-text-medium text-text-400">
                    {item.name}
                  </span>
                </>
              ) : (
                <span className="typo-manrope-small-body-text-regular text-text-400 border break-words rounded-2xl px-3 py-2">
                  {item.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ObservationView;
