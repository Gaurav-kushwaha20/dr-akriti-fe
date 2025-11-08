import TableAction from '@/components/reusable-component/TableAction';
import ObservationView from './ObservationView';
import UploadSymptomsForm from './UploadSymptomsForm';

export interface ISymptomps {
  id: string;
  symptom: string[];
  bodyPart: string;
}

export const symptompsData: ISymptomps[] = [
  {
    id: '1',
    symptom: ['Cramps', 'Headache', 'Dizziness', 'Migranes', 'Acne'],
    bodyPart: 'Head',
  },
  {
    id: '2',
    symptom: ['Cramps', 'Headache', 'Dizziness', 'Migranes', 'Acne'],
    bodyPart: 'Neck',
  },
  {
    id: '3',
    symptom: ['Cramps', 'Headache', 'Dizziness', 'Migranes', 'Acne'],
    bodyPart: 'Body',
  },
  {
    id: '4',
    symptom: ['Cramps', 'Headache', 'Dizziness', 'Migranes', 'Acne'],
    bodyPart: 'Back',
  },
  {
    id: '5',
    symptom: ['Cramps', 'Headache', 'Dizziness', 'Migranes', 'Acne'],
    bodyPart: 'All',
  },
];

const Symptoms = () => {
  return (
    <div className="flex gap-6 my-3 items-start">
      <div className="w-2/3 px-5 rounded-lg bg-white shadow-[0_0_12px_0_rgba(0,0,0,0.04)] overflow-y-auto max-h-[70vh] pr-2">
        <h2 className="typo-manrope-large-body-text-semi-bold text-text-700 my-6">Symptoms</h2>
        {(() => {
          return (
            <div>
              {symptompsData.map((item) => (
                <div className="mb-6 last:mb-0" key={item.id}>
                  <h3 className="typo-manrope-medium-body-text-bold text-text-700 mb-3">
                    {item.bodyPart}
                  </h3>
                  <div>
                    {item.symptom.map((symptom) => (
                      <div
                        key={symptom}
                        className="flex items-center justify-between px-5 py-3 border-b border-text-50 last:border-b-0"
                      >
                        <div className="typo-manrope-medium-body-text-medium text-text-400 rounded-3xl border px-3 py-2">
                          {symptom}
                        </div>
                        <div className="text-sm text-gray-500">
                          <TableAction />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </div>

      <div className="w-1/3 flex flex-col gap-4">
        <UploadSymptomsForm />
        <ObservationView />
      </div>
    </div>
  );
};

export default Symptoms;
