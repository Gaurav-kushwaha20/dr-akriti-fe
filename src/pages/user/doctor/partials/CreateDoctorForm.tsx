import ExtendedMultiStepForm from '@/components/extended-components/ExtendedMultiStepForm';
import { useState } from 'react';
import useCreateDoctor from '../hooks/useCreateDoctor';
import { DoctorValidationSchemaType } from '../schema/doctorValidationSchema';
import Step1Form from './Step1Form';
import Step2Form from './Step2Form';
import Step3Form from './Step3Form';
import Step4Form from './Step4Form';
import Step5Form from './Step5form';

interface IProps {
  handleCloseModal: () => void;
}

const AddDoctorForm = ({ handleCloseModal }: IProps) => {
  const [step, setStep] = useState<number>(0);
  const { formik } = useCreateDoctor({ step, setStep, handleCloseModal });
  console.log('formik errors', formik.errors);

  return (
    <div>
      {/* <ProgressBar/> */}
      <ExtendedMultiStepForm<DoctorValidationSchemaType>
        formik={formik}
        currentStep={step}
        onStepChange={(step) => {
          setStep(step);
        }}
        steps={[
          { content: <Step1Form />, id: 'step1', title: 'Step 1' },
          { content: <Step2Form />, id: 'step2', title: 'Step 2' },
          { content: <Step3Form />, id: 'step3', title: 'Step 3' },
          { content: <Step4Form />, id: 'step4', title: 'Step 4' },
          { content: <Step5Form />, id: 'step5', title: 'Step 5' },
        ]}
      />
    </div>
  );
};

export default AddDoctorForm;
