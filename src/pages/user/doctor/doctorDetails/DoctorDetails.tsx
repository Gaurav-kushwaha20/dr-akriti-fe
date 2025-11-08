import imag from '@/assets/imag.png';
import { ExperienceTable } from './ExperienceTable';
import { experienceData } from '../../../../data/experienceData';
import Table from '@/components/Table';
import DocumentSection from './DocumentSection';
import { Pen, UserCheck, X } from 'lucide-react';
import { EducationTable } from './EducationTable';
import { educationData } from '@/data/doctorsData';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import ModalWrapper from '@/components/ModalWrapper';
import RejectDoctorForm from './RejectDoctorForm';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { PATH } from '@/constant/path';
import UpdateDoctor from '../partials/UpdateDoctor';

const isVerified = false;

const DoctorDetails = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const addModal = useAddModal({ searchParams, setSearchParams });
  const handleAddClick = () => {
    addModal.handleOpenModal();
  };

  const updateModal = useUpdateModal({ searchParams, setSearchParams });
  const handleUpdateClick = () => {
    updateModal.handleOpenModal('1');
  };

  const navigation = useNavigate();
  return (
    <div className="bg-white border rounded-2xl overflow-auto no-scrollbar py-5 my-3 px-5">
      <div className="mb-5">
        <h2 className="typo-manrope-large-body-text-semi-bold text-text-500">Doctor Details</h2>
      </div>
      <hr className="border" />
      <div className="flex items-center space-x-5">
        <div className="p-6 m-10 ">
          <img src={imag} alt="Patient" className="w-40 h-40 rounded-full mb-3" />
          <h2 className="typo-manrope-large-body-text-bold text-text-500 mb-2">Dr. Farida Begum</h2>
        </div>
        <div className="ml-6 flex flex-col justify-center space-y-3 text-text-400">
          <p>
            <span className="inline-block w-36">Gender:</span>
            <span>Female</span>
          </p>
          <p>
            <span className="inline-block w-36">Age:</span>
            <span>28</span>
          </p>
          <p>
            <span className="inline-block w-36">Email:</span>
            <span>georgia.young@example.com</span>
          </p>
          <p>
            <span className="inline-block w-36">Phone No:</span>
            <span>+977 9856-545-681</span>
          </p>
          <p>
            <span className="inline-block w-36">Address:</span>
            <span>Kathmandu, Boudha, Pipal Boata</span>
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa fugiat, expedita id eaque
            amet error esse obcaecati facere alias eos voluptatum excepturi?
          </p>
        </div>
      </div>
      <hr className="border" />

      <div className="mx-7 mt-5">
        <p className="typo-manrope-medium-body-text-bold text-text-500 mt-10 mb-5">Education</p>
        <div className=" border-x border-t rounded-t-2xl p-3">
          <h3 className="typo-manrope-large-body-text-semi-bold text-text-500 mb-3">Education</h3>
        </div>
        <Table columns={EducationTable()} data={educationData} />
      </div>
      <div className="mx-7 mt-5">
        <p className="typo-manrope-medium-body-text-bold text-text-500 mt-15 mb-5">Experience</p>
        <div className=" border-x border-t rounded-t-2xl p-3">
          <h3 className="typo-manrope-large-body-text-semi-bold text-text-500 mb-3">Experience</h3>
        </div>
        <Table columns={ExperienceTable()} data={experienceData} />
      </div>
      <DocumentSection />

      {isVerified ? (
        <div className="w-full flex justify-end">
          <button
            className="typo-manrope-medium-body-text-regular bg-white text-secondary-500 border border-secondary-500 px-6 py-3 rounded-3xl mt-10 mb-5 mr-5 inline-flex items-center cursor-pointer"
            onClick={handleUpdateClick}
          >
            <Pen size={15} className="mr-2" /> Edit
          </button>
          <button
            className="typo-manrope-medium-body-text-regular text-secondary-500 rounded-lg mt-10 mb-5 cursor-pointer"
            onClick={() => navigation(PATH.users.doctor)}
          >
            Back to List
          </button>
        </div>
      ) : (
        <div className="w-full flex justify-between items-center mt-10 mb-5">
          <div>
            <button
              className="typo-manrope-medium-body-text-regular bg-white text-secondary-500 border border-secondary-500 px-6 py-3 rounded-3xl inline-flex items-center cursor-pointer"
              onClick={handleUpdateClick}
            >
              <Pen size={15} className="mr-2" /> Edit
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <button
              className="typo-manrope-medium-body-text-regular bg-white text-error border border-error px-6 py-3 rounded-3xl inline-flex items-center cursor-pointer"
              onClick={handleAddClick}
            >
              <X size={19} className="mr-2" /> Rejected
            </button>
            <button className="typo-manrope-medium-body-text-regular text-white bg-secondary-500 rounded-3xl px-4 py-3 inline-flex items-center cursor-pointer">
              <UserCheck size={19} className="mr-2" /> Verify as Doctor
            </button>
          </div>
        </div>
      )}
      <ModalWrapper
        isOpen={addModal.isOpen}
        name="Not Verified"
        description="Send message to the user with a reason"
        onOpenChange={addModal.handleCloseModal}
      >
        <RejectDoctorForm handleCloseModal={addModal.handleCloseModal} />
      </ModalWrapper>

      <ModalWrapper
        isOpen={updateModal.isOpen}
        name="Update Appointment"
        onOpenChange={updateModal.handleCloseModal}
      >
        <UpdateDoctor handleCloseModal={updateModal.handleCloseModal} id={updateModal.updateId} />
      </ModalWrapper>
    </div>
  );
};

export default DoctorDetails;
