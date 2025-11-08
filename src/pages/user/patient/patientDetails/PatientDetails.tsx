import imag from '@/assets/imag.png';
import { ExperienceTable } from './ExperienceTable';
import { experienceData } from '../../../../data/experienceData';
import Table from '@/components/Table';
import DocumentSection from './DocumentSection';
import { medicineData } from '../../../../data/medicineData';
import { MedicineColumns } from './MedicineColumns';

const PatientDetails = () => {
  return (
    <div className="bg-white border rounded-2xl overflow-auto no-scrollbar py-5 my-3 px-5">
      <div className="mb-5">
        <h2 className="typo-manrope-large-body-text-semi-bold text-text-500">Patients Details</h2>
      </div>
      <hr className="border" />
      <div className="flex items-center space-x-5">
        <div className="p-6 m-10 ">
          <img src={imag} alt="Patient" className="w-42 h-42 rounded-full mb-3" />
          <h2 className="typography-h4 text-text-500 mb-2">Farida Begum</h2>
        </div>

        <div className="ml-6 flex flex-col justify-center space-y-3 text-text-400">
          <p>Gender: Female</p>
          <p>Age: 28</p>
          <p>Email: georgia.young@example.com</p>
          <p>Phone No: +977 9856-545-681</p>
          <p>Address: Kathmandu, Boudha, Pipal Boata</p>
        </div>
      </div>
      <hr className="border" />
      <div className="mx-7 mt-5">
        <p className="typo-manrope-medium-body-text-bold text-text-500 mt-15 mb-5">Treatment</p>
        <div className=" border-x border-t rounded-t-2xl p-3">
          <h3 className="typo-manrope-large-body-text-semi-bold text-text-500 mb-3">Treatment</h3>
        </div>
        <Table columns={ExperienceTable()} data={experienceData} />
      </div>
      <div className="mx-7 mt-5">
        <p className="typo-manrope-medium-body-text-bold text-text-500 mt-15 mb-5">Medicine</p>
        <div className=" border-x border-t rounded-t-2xl p-3">
          <h3 className="typo-manrope-large-body-text-semi-bold text-text-500 mb-3">Medicine</h3>
        </div>
        <Table columns={MedicineColumns()} data={medicineData} />
      </div>
      <DocumentSection />
    </div>
  );
};

export default PatientDetails;
