import { useFormik } from 'formik';
import { usePostDataMutation } from '@/api/api';
import { ApiResponse } from '@/api/api.error';
import {
  DoctorValidationSchemaType,
  step1validationSchema,
  step2validationSchema,
  step3validationSchema,
} from '../schema/doctorValidationSchema';
import { handleResponse } from '@/utils/handleResponse';

interface IProps {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  handleCloseModal: () => void;
}

const useCreateDoctor = ({ step, handleCloseModal }: IProps) => {
  const [createDoctor, { isError, isLoading, isSuccess }] = usePostDataMutation();

  const initialValues: DoctorValidationSchemaType = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: 'Male',
    dateOfBirth: '',
    profilePicture: '',
    designation: '',
    feeCharge: '',
    nmcNumber: '',
    bio: '',
    description: '',
    organizationName: '',
    startDate: '',
    endDate: '',
    degree: '',
    university: '',
    college: '',
    certificateName: '',
    certificateImage: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema:
      step === 0
        ? step1validationSchema
        : step === 1
          ? step2validationSchema
          : step3validationSchema,

    onSubmit: async (values) => {
      const formData = new FormData();

      //step1
      formData.append('firstName', values.firstName || '');
      formData.append('lastName', values.lastName || '');
      formData.append('email', values.email || '');
      formData.append('phone', values.phone || '');

      //step2
      formData.append('feeCharge', values.feeCharge || '');
      formData.append('nmcNumber', values.nmcNumber || '');
      formData.append('bio', values.bio || '');

      //step3
      formData.append('organizationName', values.organizationName || '');
      formData.append('designation', values.designation || '');
      formData.append('startDate', values.startDate || '');
      formData.append('endDate', values.endDate || '');
      formData.append('description', values.description || '');

      //step4
      formData.append('degree', values.degree || '');
      formData.append('university', values.university || '');
      formData.append('college', values.college || '');
      formData.append('startDate', values.startDate || '');
      formData.append('endDate', values.endDate || '');
      formData.append('description', values.description || '');

      //step5
      formData.append('certificateName', values.certificateName || '');
      formData.append('certificateImage', values?.certificateImage || '');

      const response = (await createDoctor({
        url: '',
        data: formData,
        invalidateTag: [''],
      })) as ApiResponse;

      // if ('error' in response && response.error) {
      //   handleErrors(response as ApiResponse, (errors) => {
      //     if (errors.general) {
      //       showErrorMessage(errors.general);
      //     } else {
      //       Object.entries(errors).forEach(([field, msg]) => {
      //         showErrorMessage(`${field}: ${msg}`);
      //       });
      //     }
      //   });
      //   return;
      // }

      // if (response?.data?.status === 'success') {
      //   showSuccessMessage(response.data.message);
      // }
      handleResponse({ response, setErrorCallBack: formik.setErrors, handleCloseModal });
    },
  });

  return { formik, isError, isLoading, isSuccess };
};

export default useCreateDoctor;
