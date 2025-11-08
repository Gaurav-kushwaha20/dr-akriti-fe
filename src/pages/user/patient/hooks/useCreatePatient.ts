import { usePostDataMutation } from '@/api/api';
import { ApiResponse } from '@/api/api.error';
import { handleResponse } from '@/utils/handleResponse';
import { useFormik } from 'formik';

interface IProps {
  handleCloseModal: () => void;
}

export const useCreatePatient = ({ handleCloseModal }: IProps) => {
  const [createPatient, { isError, isLoading, isSuccess }] = usePostDataMutation();
  const initialValues = {};
  const formik = useFormik({
    initialValues,
    onSubmit: async () => {
      const response = (await createPatient({
        url: '',
        data: {},
        invalidateTag: [''],
      })) as ApiResponse;
      handleResponse({ response, setErrorCallBack: formik.setErrors, handleCloseModal });
    },
  });

  return { formik, isError, isLoading, isSuccess };
};
