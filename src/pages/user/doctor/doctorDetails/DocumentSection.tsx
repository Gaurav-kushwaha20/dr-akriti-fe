import { certificateData } from '@/data/doctorsData';

const DocumentSection = () => {
  return (
    <div className="p-10">
      <p>Documents</p>
      <hr className="border my-5" />
      <div className="flex flex-col gap-7 mx-3">
        {certificateData.map((doc) => (
          <p key={doc.id}>
            <span className="inline-block w-72">{doc.certificateName}:</span>
            <span className="hover:underline underline-offset-2 hover:text-blue-600">
              {doc.doc}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default DocumentSection;
