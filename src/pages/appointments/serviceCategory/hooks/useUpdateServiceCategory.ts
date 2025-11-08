import { useUpdateDataMutation } from '@/api/api';
import { ApiResponse } from '@/api/api.error';
import { handleResponse } from '@/utils/handleResponse';
import { useFormik } from 'formik';

interface IProps {
  handleCloseModal: () => void;
  id: string;
}

export const useUpdateServiceCategory = ({ handleCloseModal }: IProps) => {
  const [updateServiceCategory, { isError, isLoading, isSuccess }] = useUpdateDataMutation();
  const initialValues = {};
  const formik = useFormik({
    initialValues,
    onSubmit: async () => {
      const response = (await updateServiceCategory({
        url: '',
        data: {},
        invalidateTag: [''],
      })) as ApiResponse;
      handleResponse({ response, setErrorCallBack: formik.setErrors, handleCloseModal });
    },
  });

  return { formik, isError, isLoading, isSuccess };
};
