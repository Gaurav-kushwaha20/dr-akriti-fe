import { usePostDataMutation } from '@/api/api';
import { ApiResponse } from '@/api/api.error';
import { handleResponse } from '@/utils/handleResponse';
import { useFormik } from 'formik';

interface IProps {
  handleCloseModal: () => void;
}
export const useCreateDepartment = ({ handleCloseModal }: IProps) => {
  const [createDepartment, { isLoading, isError, isSuccess }] = usePostDataMutation();

  const initialValues = {};
  const formik = useFormik({
    initialValues,
    onSubmit: async () => {
      const response = (await createDepartment({
        url: '',
        data: {},
        invalidateTag: [''],
      })) as ApiResponse;
      handleResponse({ response, setErrorCallBack: formik.setErrors, handleCloseModal });
    },
  });
  return { formik, isLoading, isError, isSuccess };
};
